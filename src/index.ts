import { Hono } from 'hono';
import { renderHTML } from './ui';

type Bindings = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Bindings }>();

export const DAFTAR_18_LEMBAGA = [
  "1. MTs Al Kawtsar",
  "2. MTs Al Hidayah",
  "3. MTs Al Azhar",
  "4. MTs Al Alawiyah",
  "5. MTs Al Hakam",
  "6. MTs Al Qodiri",
  "7. MTs Bustanul Ulum",
  "8. MTs Bahrul Ulum",
  "9. MTs Fathurrahman",
  "10. MTs Darunnajah",
  "11. MTs Kholid Bin Walid",
  "12. MTs Miftahus Sa'adah",
  "13. MTs Masyitoh",
  "14. MTs Nurul Falah",
  "15. MTs Nurul Yaqin",
  "16. MTs Sunan Ampel",
  "17. MTs Raudlatul Ulum",
  "18. MTs Unggulan Nuris"
];

export const JABATAN_UTUSAN = [
  "Kepala Madrasah",
  "Waka Kurikulum",
  "Operator Madrasah"
];

export const JABATAN_PENGAWAS = [
  "Penilai 1",
  "Penilai 2"
];

app.get('/', (c) => {
  return c.html(renderHTML(DAFTAR_18_LEMBAGA, JABATAN_UTUSAN, JABATAN_PENGAWAS));
});

// Ambil Info Kegiatan & Logo
app.get('/api/settings', async (c) => {
  const settings = await c.env.DB.prepare(
    'SELECT nama_kegiatan, penyelenggara, alamat_kop, tanggal, tempat, logo_base64 FROM settings WHERE id = 1'
  ).first();
  return c.json(settings);
});

// Cek Jabatan yang sudah terisi per Lembaga / Pengawas
app.get('/api/slots', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT asal_instansi, jabatan, nama FROM attendance'
  ).all();
  return c.json(results);
});

// Simpan Kehadiran Pengunjung
app.post('/api/attendance', async (c) => {
  const body = await c.req.json();
  const { asal_instansi, nama, jabatan, ttd_base64 } = body;

  if (!asal_instansi || !nama || !jabatan || !ttd_base64) {
    return c.json({ error: 'Semua kolom wajib diisi dan ditandatangani.' }, 400);
  }

  const isSlotLocked =
    DAFTAR_18_LEMBAGA.includes(asal_instansi) ||
    asal_instansi === 'Pengawas Madrasah (Tim Penilai)';

  if (isSlotLocked) {
    const existing = await c.env.DB.prepare(
      'SELECT nama FROM attendance WHERE asal_instansi = ? AND jabatan = ?'
    )
      .bind(asal_instansi, jabatan)
      .first();

    if (existing) {
      return c.json(
        { error: `Jabatan ${jabatan} (${asal_instansi}) sudah diisi oleh ${existing.nama}.` },
        409
      );
    }
  }

  await c.env.DB.prepare(
    `INSERT INTO attendance (asal_instansi, nama, jabatan, ttd_base64) VALUES (?, ?, ?, ?)`
  )
    .bind(asal_instansi, nama.trim(), jabatan, ttd_base64)
    .run();

  return c.json({ success: true });
});

// Admin: Ambil Data & Pengaturan
app.post('/api/admin/data', async (c) => {
  const { pin } = await c.req.json();
  const settings: any = await c.env.DB.prepare('SELECT * FROM settings WHERE id = 1').first();

  if (!settings || settings.admin_pin !== pin) {
    return c.json({ error: 'PIN Admin salah' }, 401);
  }

  const { results } = await c.env.DB.prepare('SELECT * FROM attendance ORDER BY id ASC').all();
  return c.json({ settings, attendance: results });
});

// Admin: Hapus Data Peserta
app.delete('/api/admin/attendance/:id', async (c) => {
  const pin = c.req.header('x-admin-pin');
  const settings: any = await c.env.DB.prepare('SELECT admin_pin FROM settings WHERE id = 1').first();
  if (!settings || settings.admin_pin !== pin) return c.json({ error: 'Unauthorized' }, 401);

  const id = c.req.param('id');
  await c.env.DB.prepare('DELETE FROM attendance WHERE id = ?').bind(id).run();
  return c.json({ success: true });
});

// Admin: Update Pengaturan Acara & Logo PNG Transparan
app.put('/api/admin/settings', async (c) => {
  const pin = c.req.header('x-admin-pin');
  const settings: any = await c.env.DB.prepare('SELECT admin_pin FROM settings WHERE id = 1').first();
  if (!settings || settings.admin_pin !== pin) return c.json({ error: 'Unauthorized' }, 401);

  const { nama_kegiatan, penyelenggara, alamat_kop, tanggal, tempat, new_pin, logo_base64 } = await c.req.json();
  await c.env.DB.prepare(
    `UPDATE settings SET nama_kegiatan = ?, penyelenggara = ?, alamat_kop = ?, tanggal = ?, tempat = ?, admin_pin = ?, logo_base64 = ? WHERE id = 1`
  )
    .bind(
      nama_kegiatan,
      penyelenggara,
      alamat_kop,
      tanggal,
      tempat,
      new_pin || pin,
      logo_base64 !== undefined ? logo_base64 : settings.logo_base64
    )
    .run();

  return c.json({ success: true });
});

export default app;
