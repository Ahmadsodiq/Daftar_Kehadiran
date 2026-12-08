import { Hono } from 'hono';
import { renderVisitorHTML, renderAdminHTML } from './ui';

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

app.get('/', (c) => {
  return c.html(renderVisitorHTML());
});

app.get('/admin', (c) => {
  c.header('X-Robots-Tag', 'noindex, nofollow');
  return c.html(renderAdminHTML());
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
  const { event_id, nama, instansi, jabatan, nip, phone, ttd_base64, selfie_base64, distance_meters } = body;

  if (!event_id || !nama) {
    return c.json({ error: 'Nama peserta wajib diisi.' }, 400);
  }

  const event: any = await c.env.DB.prepare('SELECT * FROM events WHERE id = ?').bind(event_id).first();
  if (!event) return c.json({ error: 'Acara tidak ditemukan.' }, 404);

  const sched = checkEventSchedule(event);
  if (!sched.open) {
    return c.json({ error: sched.reason || 'Daftar hadir sedang ditutup.' }, 403);
  }

  if (event.restrict_to_invited) {
    const invited = parseInvitedList(event.invited_list);
    if (invited.length > 0) {
      const matched = invited.some(
        (inv) => inv.nama.toLowerCase().trim() === nama.toLowerCase().trim()
      );
      if (!matched) {
        return c.json(
          { error: `Nama "${nama.trim()}" tidak tercantum dalam daftar undangan acara ini.` },
          403
        );
      }
    }
  }

  if (event.prevent_duplicate) {
    const dup = await c.env.DB.prepare(
      'SELECT id FROM attendances WHERE event_id = ? AND LOWER(TRIM(nama)) = LOWER(TRIM(?)) AND LOWER(TRIM(instansi)) = LOWER(TRIM(?))'
    )
      .bind(event_id, nama, instansi || '-')
      .first();

    if (dup) {
      return c.json({ error: 'Data atas nama "' + nama.trim() + '" sudah tercatat pada daftar hadir acara ini.' }, 409);
    }
  }

  if (event.show_ttd && !ttd_base64) {
    return c.json({ error: 'Tanda tangan digital wajib diisi.' }, 400);
  }
  if (event.show_selfie && !selfie_base64) {
    return c.json({ error: 'Foto wajah (selfie) wajib diambil.' }, 400);
  }

  const ins = await c.env.DB.prepare(
    `INSERT INTO attendances (event_id, nama, instansi, jabatan, nip, phone, ttd_base64, selfie_base64, distance_meters)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      event_id,
      nama.trim(),
      instansi || '-',
      jabatan || '-',
      nip || '-',
      phone || '-',
      ttd_base64 || '',
      selfie_base64 || '',
      distance_meters !== undefined ? distance_meters : null
    )
    .run();

  const wibNow = new Date(Date.now() + 7 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16) + ' WIB';

  return c.json({
    success: true,
    ticket: {
      attendance_id: ins.meta.last_row_id,
      ticket_code: `HDR-${event_id}-${ins.meta.last_row_id}`,
      nama: nama.trim(),
      instansi: instansi || '-',
      jabatan: jabatan || '-',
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

async function verifyPin(c: any) {
  const pin = c.req.header('x-admin-pin');
  const cfg: any = await c.env.DB.prepare('SELECT admin_pin FROM global_config WHERE id = 1').first();
  return cfg && cfg.admin_pin === pin;
}

// Init Admin: Muat seluruh acara beserta jumlah peserta masing-masing untuk History
app.post('/api/admin/init', async (c) => {
  const { pin } = await c.req.json();
  const cfg: any = await c.env.DB.prepare('SELECT * FROM global_config WHERE id = 1').first();

  if (!cfg || cfg.admin_pin !== pin) {
    return c.json({ error: 'PIN Admin salah!' }, 401);
  }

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

  if (b.new_pin && b.new_pin.trim().length >= 4) {
    await c.env.DB.prepare('UPDATE global_config SET admin_pin = ? WHERE id = 1')
      .bind(b.new_pin.trim())
      .run();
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
