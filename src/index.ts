import { Hono } from 'hono';
import { renderVisitorHTML, renderAdminHTML, renderCardHTML } from './ui';

type Bindings = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('*', async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
});

function checkEventSchedule(ev: any): { open: boolean; reason?: string } {
  if (!ev || !ev.is_active) {
    return { open: false, reason: 'Sesi daftar hadir telah dinonaktifkan / diarsipkan oleh panitia.' };
  }
  if (!ev.start_time && !ev.end_time) {
    return { open: true };
  }

  const nowUtc = new Date();
  const wibDate = new Date(nowUtc.getTime() + 7 * 3600 * 1000);
  const todayStr = wibDate.toISOString().slice(0, 10);
  const nowTime = wibDate.toISOString().slice(11, 16);

  if (ev.event_date && todayStr < ev.event_date) {
    return {
      open: false,
      reason: `Daftar hadir baru akan dibuka pada tanggal ${ev.event_date}${ev.start_time ? ' pukul ' + ev.start_time + ' WIB' : ''}.`
    };
  }
  if (ev.event_date && todayStr > ev.event_date && ev.end_time) {
    return {
      open: false,
      reason: `Batas waktu pengisian daftar hadir telah berakhir pada ${ev.event_date} pukul ${ev.end_time} WIB.`
    };
  }
  if (ev.event_date === todayStr || !ev.event_date) {
    if (ev.start_time && nowTime < ev.start_time) {
      return {
        open: false,
        reason: `Sesi daftar hadir belum dibuka. Jadwal buka: pukul ${ev.start_time} WIB.`
      };
    }
    if (ev.end_time && nowTime > ev.end_time) {
      return {
        open: false,
        reason: `Sesi daftar hadir telah ditutup otomatis pada pukul ${ev.end_time} WIB.`
      };
    }
  }
  return { open: true };
}

function parseInvitedList(raw: string) {
  if (!raw || !raw.trim()) return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const sep = line.includes(';') ? ';' : line.includes('\t') ? '\t' : ',';
      const parts = line.split(sep).map((p) => p.trim());
      return {
        nama: parts[0] || '',
        instansi: parts[1] || '',
        jabatan: parts[2] || ''
      };
    })
    .filter((item) => item.nama.length > 0);
}

// ---- Validasi kehadiran (server-side, jangan hanya mengandalkan browser) ----

// Gelar yang diabaikan saat membandingkan nama, supaya "Drs. H. Ahmad Fauzi, M.Pd."
// cocok dengan "Ahmad Fauzi" di daftar undangan. Hanya untuk pencocokan, nama
// asli yang diketik peserta tetap disimpan apa adanya.
const GELAR_TOKENS = new Set([
  'dr', 'drs', 'h', 'hj', 'kh', 'ust', 'ustadz', 'ustadzah', 'prof', 'ir',
  'spd', 'mpd', 'spdi', 'mpdi', 'sag', 'mag', 'ssi', 'msi', 'se', 'sh',
  'mh', 'mm', 'phd', 'st', 'mt', 'sos', 'mhum', 'spsi', 'mpsi'
]);

function normalizeNameForMatch(raw: string): string {
  return (raw || '')
    .toLowerCase()
    .replace(/[.,;:'"()\-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 0 && !GELAR_TOKENS.has(t))
    .join(' ');
}

function normalizeTextForMatch(raw: string): string {
  return (raw || '')
    .toLowerCase()
    .replace(/[.,;:'"()\-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .join(' ');
}

function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3;
  const p1 = (lat1 * Math.PI) / 180;
  const p2 = (lat2 * Math.PI) / 180;
  const dp = ((lat2 - lat1) * Math.PI) / 180;
  const dl = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dp / 2) * Math.sin(dp / 2) +
    Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

// Menolak payload gambar kosong / palsu sederhana: harus data URL gambar yang
// sah dan cukup besar untuk sebuah coretan TTD atau foto. Ini bukan verifikasi
// wajah — foto yang benar-benar diambil dari kamera lain tetap bisa lolos.
function isRealImageDataUrl(value: any, minBase64Length: number): boolean {
  if (typeof value !== 'string') return false;
  const m = value.match(/^data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]+)$/);
  return !!m && m[2].length >= minBase64Length;
}

// ---- Kode QR check-in panitia ----
// Isi QR peserta: "CHK:<event_id>:<token>" (token 32 karakter heksa acak).
// Token disimpan di tabel checkin_tokens (lihat migrations/0001_checkin_tokens.sql)
// dan hanya berlaku bila dipindai lewat mode Scan admin yang sudah login PIN.
function makeCheckinToken(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function parseCheckinCode(raw: any): string | null {
  if (typeof raw !== 'string') return null;
  const t = raw.trim();
  if (t.startsWith('CHK:')) {
    const parts = t.split(':');
    const token = parts[parts.length - 1] || '';
    return /^[0-9a-f]{32}$/i.test(token) ? token.toLowerCase() : null;
  }
  if (/^[0-9a-f]{32}$/i.test(t)) return t.toLowerCase();
  return null;
}

function clientIp(c: any): string {
  return (
    c.req.header('cf-connecting-ip') ||
    (c.req.header('x-forwarded-for') || '').split(',')[0].trim() ||
    'unknown'
  );
}

// Pembatas percobaan berbasis memori (per isolate Worker, jadi best-effort:
// cukup untuk memperlambat spam / tebakan PIN, bukan pengaman absolut).
type AttemptEntry = { count: number; firstAt: number; lockedUntil: number };
const attemptStore = new Map<string, AttemptEntry>();

function noteAttempt(key: string, limit: number, windowMs: number, lockMs: number): boolean {
  const now = Date.now();
  const entry = attemptStore.get(key);
  if (entry && entry.lockedUntil > now) return false;
  if (!entry || now - entry.firstAt > windowMs) {
    attemptStore.set(key, { count: 1, firstAt: now, lockedUntil: 0 });
    return true;
  }
  entry.count += 1;
  if (entry.count > limit) {
    entry.lockedUntil = now + lockMs;
    return false;
  }
  return true;
}

function clearAttempts(key: string) {
  attemptStore.delete(key);
}

function isLocked(key: string): boolean {
  const entry = attemptStore.get(key);
  return !!entry && entry.lockedUntil > Date.now();
}

app.get('/', (c) => {
  return c.html(renderVisitorHTML());
});

app.get('/admin', (c) => {
  c.header('X-Robots-Tag', 'noindex, nofollow');
  return c.html(renderAdminHTML());
});

// Kartu QR pribadi peserta (dibuka dari tautan yang dibagikan panitia lewat WA).
// Halaman ini hanya menampilkan QR; pencatatan hadir tetap lewat mode Scan admin.
app.get('/kartu', (c) => {
  return c.html(renderCardHTML());
});

// Data kartu QR berdasarkan token (token adalah kuncinya; tanpa token yang sah
// tidak ada data yang ditampilkan).
app.get('/api/card', async (c) => {
  const eventId = Number(c.req.query('e'));
  const token = parseCheckinCode(c.req.query('t'));
  if (!eventId || !token) return c.json({ error: 'Kartu tidak ditemukan.' }, 404);

  const row: any = await c.env.DB.prepare(
    'SELECT * FROM checkin_tokens WHERE event_id = ? AND token = ?'
  )
    .bind(eventId, token)
    .first();
  if (!row) return c.json({ error: 'Kartu tidak ditemukan.' }, 404);

  const event: any = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?').bind(eventId).first();
  if (!event) return c.json({ error: 'Acara tidak ditemukan.' }, 404);

  return c.json({
    event_id: eventId,
    event_title: event.title,
    organizer: event.organizer,
    event_date: event.event_date,
    location_name: event.location_name,
    nama: row.nama,
    instansi: row.instansi,
    jabatan: row.jabatan,
    token: row.token,
    checked_in: !!row.used_at,
    checked_in_at: row.used_at || null
  });
});

app.get('/api/public-events', async (c) => {
  const eventParam = c.req.query('event');
  const cfg: any = await c.env.DB.prepare(
    'SELECT active_event_id, second_active_event_id FROM global_config WHERE id = 1'
  ).first();

  const id1 = cfg?.active_event_id || null;
  const id2 = cfg?.second_active_event_id || null;

  const slotIds: number[] = [];
  if (id1) slotIds.push(id1);
  if (id2 && id2 !== id1) slotIds.push(id2);

  let activeEvents: any[] = [];
  if (slotIds.length > 0) {
    const placeholders = slotIds.map(() => '?').join(',');
    const { results } = await c.env.DB.prepare(
      `SELECT * FROM events WHERE id IN (${placeholders}) AND is_active = 1 ORDER BY id ASC`
    )
      .bind(...slotIds)
      .all();
    activeEvents = (results || []).map((ev: any) => ({
      ...ev,
      schedule_status: checkEventSchedule(ev),
      invited_parsed: parseInvitedList(ev.invited_list)
    }));
  }

  let selectedEvent: any = null;
  if (eventParam) {
    const rawEv: any = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?')
      .bind(Number(eventParam))
      .first();
    if (rawEv) {
      selectedEvent = {
        ...rawEv,
        schedule_status: checkEventSchedule(rawEv),
        invited_parsed: parseInvitedList(rawEv.invited_list)
      };
    }
  }
  if (!selectedEvent && activeEvents.length > 0) {
    selectedEvent = activeEvents.find((e: any) => e.id === id1) || activeEvents[0];
  }

  return c.json({
    active_events: activeEvents,
    selected_event: selectedEvent,
    primary_id: id1,
    secondary_id: id2
  });
});

app.post('/api/attendance', async (c) => {
  const body = await c.req.json();
  const { event_id, nama, instansi, jabatan, nip, phone, ttd_base64, selfie_base64, distance_meters, gps_lat, gps_lng } = body;

  if (!event_id || !nama || typeof nama !== 'string' || nama.trim().length < 3 || nama.trim().length > 100) {
    return c.json({ error: 'Nama peserta wajib diisi (minimal 3 huruf).' }, 400);
  }
  if (/https?:\/\/|[<>]/.test(nama)) {
    return c.json({ error: 'Nama peserta tidak valid.' }, 400);
  }
  const namaTrim = nama.trim();
  const instansiTrim = typeof instansi === 'string' ? instansi.trim() : '-';
  const jabatanTrim = typeof jabatan === 'string' ? jabatan.trim() : '-';

  // Batasi percobaan per nama+acara (bukan per IP, karena banyak peserta bisa
  // berbagi satu WiFi di aula): maksimal 5 percobaan per 10 menit per nama.
  if (!noteAttempt(`att:${event_id}:${normalizeNameForMatch(namaTrim)}`, 5, 10 * 60 * 1000, 10 * 60 * 1000)) {
    return c.json({ error: 'Terlalu banyak percobaan untuk nama ini. Coba lagi 10 menit lagi.' }, 429);
  }

  const event: any = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?').bind(event_id).first();
  if (!event) return c.json({ error: 'Acara tidak ditemukan.' }, 404);

  const sched = checkEventSchedule(event);
  if (!sched.open) {
    return c.json({ error: sched.reason || 'Daftar hadir sedang ditutup.' }, 403);
  }

  // Cocokkan undangan dengan nama yang dinormalisasi (gelar & tanda baca
  // diabaikan), supaya "Drs. H. Ahmad Fauzi, M.Pd." cocok dengan "Ahmad Fauzi".
  if (event.restrict_to_invited) {
    const invited = parseInvitedList(event.invited_list);
    if (invited.length > 0) {
      const wanted = normalizeNameForMatch(namaTrim);
      const matched = invited.some((inv) => normalizeNameForMatch(inv.nama) === wanted);
      if (!matched) {
        return c.json(
          { error: `Nama "${namaTrim}" tidak tercantum dalam daftar undangan acara ini.` },
          403
        );
      }
    }
  }

  // Anti-duplikat SELALU diberlakukan di server (tidak lagi bergantung pada
  // toggle di Customizer yang bisa mati tanpa sengaja): nama yang sama dari
  // lembaga yang sama, setelah dinormalisasi, hanya boleh tercatat sekali.
  // NIP yang sama — bila diisi — juga dihitung duplikat.
  const { results: existingRows } = await c.env.DB.prepare(
    'SELECT nama, instansi, nip FROM attendances WHERE event_id = ?'
  )
    .bind(event_id)
    .all();
  const wantedName = normalizeNameForMatch(namaTrim);
  const wantedInstansi = normalizeTextForMatch(instansiTrim);
  const nipClean = typeof nip === 'string' ? nip.replace(/[\s-]/g, '') : '';
  const isDup = (existingRows || []).some((row: any) => {
    if (normalizeNameForMatch(row.nama) === wantedName && normalizeTextForMatch(row.instansi) === wantedInstansi) {
      return true;
    }
    if (nipClean && typeof row.nip === 'string' && row.nip.replace(/[\s-]/g, '') === nipClean) {
      return true;
    }
    return false;
  });
  if (isDup) {
    return c.json({ error: 'Data atas nama "' + namaTrim + '" sudah tercatat pada daftar hadir acara ini.' }, 409);
  }

  // Bila kolom NIP / No HP diaktifkan di acara, isinya wajib dan harus wajar.
  if (event.show_nip) {
    if (!nipClean || nipClean.length < 5 || nipClean.length > 30 || !/^[A-Za-z0-9]+$/.test(nipClean)) {
      return c.json({ error: 'NIP / NUPTK / NIK wajib diisi dengan benar.' }, 400);
    }
  }
  if (event.show_phone) {
    const phoneDigits = typeof phone === 'string' ? phone.replace(/[^0-9]/g, '') : '';
    const phoneOk =
      phoneDigits.length >= 9 && phoneDigits.length <= 15 && /^(08|628)/.test(phoneDigits);
    if (!phoneOk) {
      return c.json({ error: 'Nomor WhatsApp / HP wajib diisi dengan benar (contoh: 081234567890).' }, 400);
    }
  }

  if (event.show_ttd && !isRealImageDataUrl(ttd_base64, 500)) {
    return c.json({ error: 'Tanda tangan digital wajib dibubuhkan (bukan kanvas kosong).' }, 400);
  }
  if (event.show_selfie && !isRealImageDataUrl(selfie_base64, 3000)) {
    return c.json({ error: 'Foto wajah (selfie) wajib diambil dari kamera.' }, 400);
  }

  // Verifikasi GPS DI SERVER: jarak dihitung ulang dari koordinat yang dikirim
  // peserta, bukan percaya pada angka distance_meters dari browser. Bila
  // koordinat acara belum pernah diisi panitia (0), pemeriksaan dilewati
  // supaya tidak memblokir semua peserta.
  let serverDistance: number | null = null;
  if (event.gps_enabled && Number(event.gps_lat) !== 0 && Number(event.gps_lng) !== 0) {
    const lat = Number(gps_lat);
    const lng = Number(gps_lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return c.json({ error: 'Lokasi GPS wajib diaktifkan dan diizinkan untuk mengisi daftar hadir.' }, 403);
    }
    serverDistance = haversineMeters(lat, lng, Number(event.gps_lat), Number(event.gps_lng));
    const maxRadius = Number(event.gps_radius_meters) || 100;
    if (serverDistance > maxRadius) {
      return c.json({ error: `Anda berada di luar radius lokasi acara (${serverDistance} meter, maksimal ${maxRadius} meter).` }, 403);
    }
  }

  const ins = await c.env.DB.prepare(
    `INSERT INTO attendances (event_id, nama, instansi, jabatan, nip, phone, ttd_base64, selfie_base64, distance_meters)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      event_id,
      namaTrim,
      instansiTrim || '-',
      jabatanTrim || '-',
      nip || '-',
      phone || '-',
      ttd_base64 || '',
      selfie_base64 || '',
      serverDistance !== null ? serverDistance : distance_meters !== undefined ? distance_meters : null
    )
    .run();

  const wibNow = new Date(Date.now() + 7 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16) + ' WIB';

  return c.json({
    success: true,
    ticket: {
      attendance_id: ins.meta.last_row_id,
      ticket_code: `HDR-${event_id}-${ins.meta.last_row_id}`,
      nama: namaTrim,
      instansi: instansiTrim || '-',
      jabatan: jabatanTrim || '-',
      event_title: event.title,
      organizer: event.organizer,
      event_date: event.event_date,
      location_name: event.location_name,
      timestamp: wibNow,
      enable_certificate: !!event.enable_certificate,
      sign_name: event.sign_name || '',
      sign_title: event.sign_title || '',
      sign_nip: event.sign_nip || ''
    }
  });
});

// ---- Login admin: email + password ----
// Password disimpan sebagai hash PBKDF2-SHA256 (100.000 iterasi, salt acak per akun).
// Setelah login, server memberi token sesi (berlaku 12 jam) yang dikirim browser
// di header "x-admin-token" pada setiap permintaan admin.
const SESSION_HOURS = 12;

function toHex(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(new ArrayBuffer(hex.length / 2));
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
}

async function hashPassword(password: string, saltHex?: string) {
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 },
    key,
    256
  );
  return { hash: toHex(bits), salt: toHex(salt) };
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function normEmail(raw: any): string {
  return typeof raw === 'string' ? raw.trim().toLowerCase() : '';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function ensureAuthTables(db: D1Database) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS admin_sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL
    )`)
  ]);
}

async function createSession(db: D1Database, userId: number): Promise<string> {
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const expires = new Date(Date.now() + SESSION_HOURS * 3600 * 1000).toISOString();
  await db.prepare("DELETE FROM admin_sessions WHERE expires_at < ?").bind(new Date().toISOString()).run();
  await db.prepare('INSERT INTO admin_sessions (token, user_id, expires_at) VALUES (?, ?, ?)')
    .bind(token, userId, expires)
    .run();
  return token;
}

// Mengembalikan data admin yang sedang login, atau null bila token tidak sah / kedaluwarsa.
async function getAdmin(c: any): Promise<{ id: number; email: string } | null> {
  const token = c.req.header('x-admin-token') || '';
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  try {
    const row: any = await c.env.DB.prepare(
      `SELECT u.id, u.email FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > ?`
    )
      .bind(token, new Date().toISOString())
      .first();
    return row ? { id: row.id, email: row.email } : null;
  } catch (_) {
    return null;
  }
}

async function verifyPin(c: any) {
  return !!(await getAdmin(c));
}

// Apakah sudah ada akun admin? Dipakai halaman login untuk memilih form
// "Masuk" atau "Buat akun admin pertama".
app.get('/api/admin/auth-status', async (c) => {
  await ensureAuthTables(c.env.DB);
  const row: any = await c.env.DB.prepare('SELECT COUNT(*) AS n FROM admin_users').first();
  return c.json({ has_admin: !!(row && row.n > 0) });
});

// Buat akun admin PERTAMA. Hanya bisa dipakai saat belum ada akun sama sekali,
// dan wajib menyertakan PIN lama (global_config.admin_pin) sebagai bukti pemilik.
app.post('/api/admin/setup', async (c) => {
  const ip = clientIp(c);
  if (isLocked(`login:${ip}`)) {
    return c.json({ error: 'Terlalu banyak percobaan yang salah. Coba lagi 15 menit lagi.' }, 429);
  }
  await ensureAuthTables(c.env.DB);
  const existing: any = await c.env.DB.prepare('SELECT COUNT(*) AS n FROM admin_users').first();
  if (existing && existing.n > 0) {
    return c.json({ error: 'Akun admin sudah ada. Silakan masuk dengan email dan password.' }, 403);
  }
  const b = await c.req.json().catch(() => ({} as any));
  const email = normEmail(b.email);
  const password = typeof b.password === 'string' ? b.password : '';
  const pin = typeof b.pin === 'string' ? b.pin.trim() : '';

  const cfg: any = await c.env.DB.prepare('SELECT admin_pin FROM global_config WHERE id = 1').first().catch(() => null);
  if (!cfg || !cfg.admin_pin || cfg.admin_pin !== pin) {
    noteAttempt(`login:${ip}`, 5, 15 * 60 * 1000, 15 * 60 * 1000);
    return c.json({ error: 'PIN lama salah. PIN ini ada di tabel global_config (kolom admin_pin).' }, 401);
  }
  if (!isValidEmail(email)) return c.json({ error: 'Format email tidak valid.' }, 400);
  if (password.length < 8) return c.json({ error: 'Password minimal 8 karakter.' }, 400);

  const { hash, salt } = await hashPassword(password);
  const res: any = await c.env.DB.prepare(
    'INSERT INTO admin_users (email, password_hash, password_salt) VALUES (?, ?, ?)'
  )
    .bind(email, hash, salt)
    .run();
  clearAttempts(`login:${ip}`);
  const token = await createSession(c.env.DB, Number(res.meta.last_row_id));
  return c.json({ token, email });
});

// Login: kunci setelah 5 kali salah dalam 15 menit (best-effort per isolate Worker).
app.post('/api/admin/login', async (c) => {
  const ip = clientIp(c);
  if (isLocked(`login:${ip}`)) {
    return c.json({ error: 'Terlalu banyak percobaan yang salah. Coba lagi 15 menit lagi.' }, 429);
  }
  await ensureAuthTables(c.env.DB);
  const b = await c.req.json().catch(() => ({} as any));
  const email = normEmail(b.email);
  const password = typeof b.password === 'string' ? b.password : '';

  const user: any = await c.env.DB.prepare(
    'SELECT id, email, password_hash, password_salt FROM admin_users WHERE email = ?'
  )
    .bind(email)
    .first();
  // Hitung hash meski email tidak terdaftar, supaya waktu respons sama.
  const { hash } = await hashPassword(password, user ? user.password_salt : '00'.repeat(16));
  if (!user || !safeEqual(hash, user.password_hash)) {
    noteAttempt(`login:${ip}`, 5, 15 * 60 * 1000, 15 * 60 * 1000);
    return c.json({ error: 'Email atau password salah.' }, 401);
  }
  clearAttempts(`login:${ip}`);
  const token = await createSession(c.env.DB, user.id);
  return c.json({ token, email: user.email });
});

app.post('/api/admin/logout', async (c) => {
  const token = c.req.header('x-admin-token') || '';
  if (token) {
    await c.env.DB.prepare('DELETE FROM admin_sessions WHERE token = ?').bind(token).run().catch(() => null);
  }
  return c.json({ success: true });
});

// Ganti password akun yang sedang login (wajib password lama).
app.post('/api/admin/change-password', async (c) => {
  const admin = await getAdmin(c);
  if (!admin) return c.json({ error: 'Unauthorized' }, 401);
  const b = await c.req.json().catch(() => ({} as any));
  const oldPw = typeof b.old_password === 'string' ? b.old_password : '';
  const newPw = typeof b.new_password === 'string' ? b.new_password : '';
  if (newPw.length < 8) return c.json({ error: 'Password baru minimal 8 karakter.' }, 400);
  const user: any = await c.env.DB.prepare('SELECT password_hash, password_salt FROM admin_users WHERE id = ?')
    .bind(admin.id)
    .first();
  const { hash } = await hashPassword(oldPw, user.password_salt);
  if (!safeEqual(hash, user.password_hash)) return c.json({ error: 'Password lama salah.' }, 401);
  const next = await hashPassword(newPw);
  await c.env.DB.prepare('UPDATE admin_users SET password_hash = ?, password_salt = ? WHERE id = ?')
    .bind(next.hash, next.salt, admin.id)
    .run();
  // Keluarkan sesi lain milik akun ini.
  await c.env.DB.prepare('DELETE FROM admin_sessions WHERE user_id = ? AND token != ?')
    .bind(admin.id, c.req.header('x-admin-token') || '')
    .run();
  return c.json({ success: true });
});

// Tambah akun admin lain (hanya oleh admin yang sudah login).
app.post('/api/admin/users', async (c) => {
  const admin = await getAdmin(c);
  if (!admin) return c.json({ error: 'Unauthorized' }, 401);
  const b = await c.req.json().catch(() => ({} as any));
  const email = normEmail(b.email);
  const password = typeof b.password === 'string' ? b.password : '';
  if (!isValidEmail(email)) return c.json({ error: 'Format email tidak valid.' }, 400);
  if (password.length < 8) return c.json({ error: 'Password minimal 8 karakter.' }, 400);
  const dup: any = await c.env.DB.prepare('SELECT id FROM admin_users WHERE email = ?').bind(email).first();
  if (dup) return c.json({ error: 'Email ini sudah terdaftar sebagai admin.' }, 409);
  const { hash, salt } = await hashPassword(password);
  await c.env.DB.prepare('INSERT INTO admin_users (email, password_hash, password_salt) VALUES (?, ?, ?)')
    .bind(email, hash, salt)
    .run();
  return c.json({ success: true });
});

// ---- Mode Scan check-in panitia ----

// Buat kode QR untuk semua undangan acara ini (yang belum punya kode dilewati
// yang sudah ada, jadi aman dipanggil ulang bila daftar undangan bertambah).
app.post('/api/admin/events/:id/generate-tokens', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  const event: any = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?').bind(id).first();
  if (!event) return c.json({ error: 'Acara tidak ditemukan.' }, 404);

  const invited = parseInvitedList(event.invited_list);
  const { results: existing } = await c.env.DB.prepare(
    'SELECT nama, instansi FROM checkin_tokens WHERE event_id = ?'
  )
    .bind(id)
    .all();
  const have = new Set(
    (existing || []).map((r: any) => normalizeNameForMatch(r.nama) + '|' + normalizeTextForMatch(r.instansi))
  );

  let created = 0;
  for (const inv of invited) {
    const key = normalizeNameForMatch(inv.nama) + '|' + normalizeTextForMatch(inv.instansi || '-');
    if (have.has(key)) continue;
    await c.env.DB.prepare(
      'INSERT INTO checkin_tokens (event_id, nama, instansi, jabatan, token) VALUES (?, ?, ?, ?, ?)'
    )
      .bind(id, inv.nama, inv.instansi || '-', inv.jabatan || '-', makeCheckinToken())
      .run();
    have.add(key);
    created += 1;
  }
  return c.json({ success: true, created, total: invited.length });
});

// Daftar kode QR acara ini (hanya admin).
app.get('/api/admin/events/:id/tokens', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  const { results } = await c.env.DB.prepare(
    'SELECT id, event_id, nama, instansi, jabatan, token, used_at, attendance_id FROM checkin_tokens WHERE event_id = ? ORDER BY nama ASC'
  )
    .bind(id)
    .all();
  return c.json(results || []);
});

// Pindai QR peserta (dipanggil dari mode Scan admin yang sudah login PIN).
// QR saja tidak cukup: permintaan ini wajib membawa PIN admin, dan bila GPS
// acara diaktifkan, lokasi pemindai (panitia di pintu) diverifikasi di server.
app.post('/api/admin/checkin-scan', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const body = await c.req.json();
  const eventId = Number(body.event_id);
  const token = parseCheckinCode(body.token);
  if (!eventId || !token) return c.json({ error: 'Kode QR tidak valid.' }, 400);

  const event: any = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?').bind(eventId).first();
  if (!event) return c.json({ error: 'Acara tidak ditemukan.' }, 404);

  const sched = checkEventSchedule(event);
  if (!sched.open) {
    return c.json({ error: sched.reason || 'Daftar hadir sedang ditutup.' }, 403);
  }

  const row: any = await c.env.DB.prepare(
    'SELECT * FROM checkin_tokens WHERE event_id = ? AND token = ?'
  )
    .bind(eventId, token)
    .first();
  if (!row) return c.json({ error: 'Kode QR tidak dikenal untuk acara ini.' }, 404);
  if (row.used_at) {
    return c.json({ error: `"${row.nama}" sudah tercatat hadir.`, already_checked_in: true }, 409);
  }

  // Bila peserta sudah mengisi form manual sebelumnya, jangan catat ganda:
  // tandai kode QR-nya sebagai terpakai dengan data kehadiran yang sudah ada.
  const { results: existingRows } = await c.env.DB.prepare(
    'SELECT id, nama, instansi FROM attendances WHERE event_id = ?'
  )
    .bind(eventId)
    .all();
  const dup = (existingRows || []).find(
    (r: any) =>
      normalizeNameForMatch(r.nama) === normalizeNameForMatch(row.nama) &&
      normalizeTextForMatch(r.instansi) === normalizeTextForMatch(row.instansi)
  );
  if (dup) {
    await c.env.DB.prepare(
      "UPDATE checkin_tokens SET used_at = datetime('now'), attendance_id = ? WHERE id = ?"
    )
      .bind(dup.id, row.id)
      .run();
    return c.json({ error: `"${row.nama}" sudah tercatat hadir (lewat form).`, already_checked_in: true }, 409);
  }

  // Verifikasi GPS pemindai di server (panitia berdiri di pintu acara).
  let serverDistance: number | null = null;
  if (event.gps_enabled && Number(event.gps_lat) !== 0 && Number(event.gps_lng) !== 0) {
    const lat = Number(body.gps_lat);
    const lng = Number(body.gps_lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return c.json({ error: 'Lokasi GPS pemindai wajib aktif untuk mode Scan.' }, 403);
    }
    serverDistance = haversineMeters(lat, lng, Number(event.gps_lat), Number(event.gps_lng));
    const maxRadius = Number(event.gps_radius_meters) || 100;
    if (serverDistance > maxRadius) {
      return c.json({ error: `Pemindai berada di luar radius lokasi acara (${serverDistance} meter, maksimal ${maxRadius} meter).` }, 403);
    }
  }

  const ins = await c.env.DB.prepare(
    `INSERT INTO attendances (event_id, nama, instansi, jabatan, nip, phone, ttd_base64, selfie_base64, distance_meters)
     VALUES (?, ?, ?, ?, '-', '-', '', '', ?)`
  )
    .bind(eventId, row.nama, row.instansi, row.jabatan, serverDistance)
    .run();

  await c.env.DB.prepare(
    "UPDATE checkin_tokens SET used_at = datetime('now'), attendance_id = ? WHERE id = ?"
  )
    .bind(ins.meta.last_row_id, row.id)
    .run();

  const wibNow = new Date(Date.now() + 7 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16) + ' WIB';
  return c.json({
    success: true,
    ticket: {
      attendance_id: ins.meta.last_row_id,
      ticket_code: `HDR-${eventId}-${ins.meta.last_row_id}`,
      nama: row.nama,
      instansi: row.instansi,
      jabatan: row.jabatan,
      event_title: event.title,
      organizer: event.organizer,
      event_date: event.event_date,
      location_name: event.location_name,
      timestamp: wibNow
    }
  });
});

// Init Admin: Muat seluruh acara beserta jumlah peserta masing-masing untuk History
app.post('/api/admin/init', async (c) => {
  const admin = await getAdmin(c);
  if (!admin) return c.json({ error: 'Sesi login berakhir. Silakan masuk lagi.' }, 401);
  const cfg: any = (await c.env.DB.prepare('SELECT * FROM global_config WHERE id = 1').first()) || {};

  const { results: events } = await c.env.DB.prepare(`
    SELECT e.*, (SELECT COUNT(*) FROM attendances a WHERE a.event_id = e.id) AS attendee_count
    FROM events e
    ORDER BY e.event_date DESC, e.id DESC
  `).all();

  const targetEventId = cfg.active_event_id || (events[0] as any)?.id || 1;
  const { results: attendances } = await c.env.DB.prepare(
    'SELECT * FROM attendances WHERE event_id = ? ORDER BY id ASC'
  )
    .bind(targetEventId)
    .all();

  return c.json({
    active_event_id: cfg.active_event_id || null,
    second_active_event_id: cfg.second_active_event_id || null,
    admin_email: admin.email,
    events,
    attendances
  });
});

app.get('/api/admin/attendances/:eventId', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const eventId = c.req.param('eventId');
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM attendances WHERE event_id = ? ORDER BY id ASC'
  )
    .bind(eventId)
    .all();
  return c.json(results);
});

// Export Backup Lengkap (Semua Acara + Semua Peserta + TTD)
app.get('/api/admin/backup', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const { results: events } = await c.env.DB.prepare('SELECT * FROM events ORDER BY id ASC').all();
  const { results: attendances } = await c.env.DB.prepare('SELECT * FROM attendances ORDER BY id ASC').all();
  return c.json({
    exported_at: new Date().toISOString(),
    app: 'E-Presensi-Digital',
    events,
    attendances
  });
});

// Restore Arsip Kegiatan dari File Backup JSON (Menambahkan acara & peserta tanpa menimpa data baru)
app.post('/api/admin/restore-event', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const { event, attendances } = await c.req.json();
  if (!event || !event.title) return c.json({ error: 'Format data acara tidak valid.' }, 400);

  const insEv = await c.env.DB.prepare(
    `INSERT INTO events (
      title, organizer, kop_header_top, kop_address, event_date, start_time, end_time, location_name,
      theme_color, logo_base64, instansi_mode, instansi_label, instansi_options,
      jabatan_mode, jabatan_label, jabatan_options, invited_list, restrict_to_invited,
      enable_certificate, print_zigzag, show_nip, show_phone, show_ttd, show_selfie,
      gps_enabled, gps_lat, gps_lng, gps_radius_meters, prevent_duplicate, nomor_surat,
      sign_place_date, sign_title, sign_name, sign_nip, is_active
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`
  )
    .bind(
      event.title,
      event.organizer || 'MTs. "UNGGULAN" Al-Qodiri I Jember',
      event.kop_header_top || '',
      event.kop_address || '',
      event.event_date || new Date().toISOString().slice(0, 10),
      event.start_time || '',
      event.end_time || '',
      event.location_name || '-',
      event.theme_color || 'emerald',
      event.logo_base64 || '',
      event.instansi_mode || 'text',
      event.instansi_label || 'Asal Lembaga',
      event.instansi_options || '',
      event.jabatan_mode || 'text',
      event.jabatan_label || 'Jabatan',
      event.jabatan_options || '',
      event.invited_list || '',
      event.restrict_to_invited ? 1 : 0,
      event.enable_certificate ? 1 : 0,
      event.print_zigzag !== 0 ? 1 : 0,
      event.show_nip ? 1 : 0,
      event.show_phone ? 1 : 0,
      event.show_ttd !== 0 ? 1 : 0,
      event.show_selfie ? 1 : 0,
      event.gps_enabled ? 1 : 0,
      Number(event.gps_lat) || 0,
      Number(event.gps_lng) || 0,
      Number(event.gps_radius_meters) || 100,
      event.prevent_duplicate !== 0 ? 1 : 0,
      event.nomor_surat || '',
      event.sign_place_date || '',
      event.sign_title || '',
      event.sign_name || '',
      event.sign_nip || ''
    )
    .run();

  const newEventId = insEv.meta.last_row_id;
  let restoredCount = 0;

  if (Array.isArray(attendances)) {
    for (const a of attendances) {
      await c.env.DB.prepare(
        `INSERT INTO attendances (event_id, nama, instansi, jabatan, nip, phone, ttd_base64, selfie_base64, distance_meters, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          newEventId,
          a.nama || '-',
          a.instansi || '-',
          a.jabatan || '-',
          a.nip || '-',
          a.phone || '-',
          a.ttd_base64 || '',
          a.selfie_base64 || '',
          a.distance_meters !== undefined ? a.distance_meters : null,
          a.created_at || new Date().toISOString()
        )
        .run();
      restoredCount++;
    }
  }

  return c.json({ success: true, new_event_id: newEventId, restored_count: restoredCount });
});

app.post('/api/admin/events', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const { title, organizer, event_date, location_name } = await c.req.json();

  const res = await c.env.DB.prepare(
    `INSERT INTO events (title, organizer, event_date, location_name, instansi_mode, jabatan_mode, show_ttd, show_selfie, gps_enabled, prevent_duplicate, is_active, print_zigzag)
     VALUES (?, ?, ?, ?, 'text', 'text', 1, 0, 0, 1, 1, 1)`
  )
    .bind(
      title || 'Kegiatan Baru',
      organizer || 'MTs. "UNGGULAN" Al-Qodiri I Jember',
      event_date || new Date().toISOString().slice(0, 10),
      location_name || 'Aula Madrasah'
    )
    .run();

  return c.json({ success: true, id: res.meta.last_row_id });
});

app.put('/api/admin/active-slots', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const { slot, event_id } = await c.req.json();
  const val = event_id ? Number(event_id) : null;

  if (slot === 1) {
    await c.env.DB.prepare('UPDATE global_config SET active_event_id = ? WHERE id = 1').bind(val).run();
  } else if (slot === 2) {
    await c.env.DB.prepare('UPDATE global_config SET second_active_event_id = ? WHERE id = 1').bind(val).run();
  }

  if (val) {
    await c.env.DB.prepare('UPDATE events SET is_active = 1 WHERE id = ?').bind(val).run();
  }
  return c.json({ success: true });
});

app.put('/api/admin/events/:id/toggle-active', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  const { is_active } = await c.req.json();
  const statusVal = is_active ? 1 : 0;

  await c.env.DB.prepare('UPDATE events SET is_active = ? WHERE id = ?').bind(statusVal, id).run();

  if (!statusVal) {
    await c.env.DB.prepare('UPDATE global_config SET active_event_id = NULL WHERE active_event_id = ?').bind(id).run();
    await c.env.DB.prepare('UPDATE global_config SET second_active_event_id = NULL WHERE second_active_event_id = ?').bind(id).run();
  }
  return c.json({ success: true });
});

app.put('/api/admin/events/:id', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  const b = await c.req.json();
  const statusVal = b.is_active ? 1 : 0;

  await c.env.DB.prepare(
    `UPDATE events SET 
      title = ?, organizer = ?, kop_header_top = ?, kop_address = ?,
      event_date = ?, start_time = ?, end_time = ?, location_name = ?,
      theme_color = ?, logo_base64 = ?,
      instansi_mode = ?, instansi_label = ?, instansi_options = ?,
      jabatan_mode = ?, jabatan_label = ?, jabatan_options = ?,
      invited_list = ?, restrict_to_invited = ?, enable_certificate = ?, print_zigzag = ?,
      show_nip = ?, show_phone = ?, show_ttd = ?, show_selfie = ?,
      gps_enabled = ?, gps_lat = ?, gps_lng = ?, gps_radius_meters = ?,
      prevent_duplicate = ?, nomor_surat = ?, sign_place_date = ?,
      sign_title = ?, sign_name = ?, sign_nip = ?, is_active = ?
     WHERE id = ?`
  )
    .bind(
      b.title,
      b.organizer,
      b.kop_header_top,
      b.kop_address,
      b.event_date,
      b.start_time || '',
      b.end_time || '',
      b.location_name,
      b.theme_color || 'emerald',
      b.logo_base64 || '',
      b.instansi_mode,
      b.instansi_label,
      b.instansi_options,
      b.jabatan_mode,
      b.jabatan_label,
      b.jabatan_options,
      b.invited_list || '',
      b.restrict_to_invited ? 1 : 0,
      b.enable_certificate ? 1 : 0,
      b.print_zigzag ? 1 : 0,
      b.show_nip ? 1 : 0,
      b.show_phone ? 1 : 0,
      b.show_ttd ? 1 : 0,
      b.show_selfie ? 1 : 0,
      b.gps_enabled ? 1 : 0,
      Number(b.gps_lat) || 0,
      Number(b.gps_lng) || 0,
      Number(b.gps_radius_meters) || 100,
      b.prevent_duplicate ? 1 : 0,
      b.nomor_surat || '',
      b.sign_place_date || '',
      b.sign_title || '',
      b.sign_name || '',
      b.sign_nip || '',
      statusVal,
      id
    )
    .run();

  if (!statusVal) {
    await c.env.DB.prepare('UPDATE global_config SET active_event_id = NULL WHERE active_event_id = ?').bind(id).run();
    await c.env.DB.prepare('UPDATE global_config SET second_active_event_id = NULL WHERE second_active_event_id = ?').bind(id).run();
  }

  return c.json({ success: true });
});

app.delete('/api/admin/events/:id', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM attendances WHERE event_id = ?').bind(id).run();
  await c.env.DB.prepare('DELETE FROM events WHERE id = ?').bind(id).run();
  await c.env.DB.prepare('UPDATE global_config SET active_event_id = NULL WHERE active_event_id = ?').bind(id).run();
  await c.env.DB.prepare('UPDATE global_config SET second_active_event_id = NULL WHERE second_active_event_id = ?').bind(id).run();
  return c.json({ success: true });
});

app.put('/api/admin/attendance/:id', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  const { nama, instansi, jabatan, nip, phone } = await c.req.json();

  await c.env.DB.prepare(
    'UPDATE attendances SET nama = ?, instansi = ?, jabatan = ?, nip = ?, phone = ? WHERE id = ?'
  )
    .bind(nama.trim(), instansi || '-', jabatan || '-', nip || '-', phone || '-', id)
    .run();

  return c.json({ success: true });
});

app.delete('/api/admin/attendance/:id', async (c) => {
  if (!(await verifyPin(c))) return c.json({ error: 'Unauthorized' }, 401);
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM attendances WHERE id = ?').bind(id).run();
  return c.json({ success: true });
});

export default app;
