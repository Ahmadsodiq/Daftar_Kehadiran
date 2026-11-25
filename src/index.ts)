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

app.get('/', (c) => {
  return c.html(renderHTML(DAFTAR_18_LEMBAGA));
});

app.get('/api/settings', async (c) => {
  const settings = await c.env.DB.prepare(
    'SELECT nama_kegiatan, penyelenggara, nomor_surat, alamat_kop, tanggal, tempat FROM settings WHERE id = 1'
  ).first();
  return c.json(settings);
});

app.post('/api/attendance', async (c) => {
  const body = await c.req.json();
  const { nama, nip_nuptk, jabatan, asal_instansi, no_hp, ttd_base64 } = body;

  if (!nama || !jabatan || !asal_instansi || !ttd_base64) {
    return c.json({ error: 'Data wajib belum lengkap' }, 400);
  }

  await c.env.DB.prepare(
    `INSERT INTO attendance (nama, nip_nuptk, jabatan, asal_instansi, no_hp, ttd_base64) 
     VALUES (?, ?, ?, ?, ?, ?)`
  )
    .bind(nama, nip_nuptk || '-', jabatan, asal_instansi, no_hp || '-', ttd_base64)
    .run();

  return c.json({ success: true });
});

app.post('/api/admin/data', async (c) => {
  const { pin } = await c.req.json();
  const settings: any = await c.env.DB.prepare('SELECT * FROM settings WHERE id = 1').first();

  if (!settings || settings.admin_pin !== pin) {
    return c.json({ error: 'PIN Admin salah' }, 401);
  }

  const { results } = await c.env.DB.prepare('SELECT * FROM attendance ORDER BY id DESC').all();
  return c.json({ settings, attendance: results });
});

app.delete('/api/admin/attendance/:id', async (c) => {
  const pin = c.req.header('x-admin-pin');
  const settings: any = await c.env.DB.prepare('SELECT admin_pin FROM settings WHERE id = 1').first();
  if (!settings || settings.admin_pin !== pin) return c.json({ error: 'Unauthorized' }, 401);

  const id = c.req.param('id');
  await c.env.DB.prepare('DELETE FROM attendance WHERE id = ?').bind(id).run();
  return c.json({ success: true });
});

app.put('/api/admin/settings', async (c) => {
  const pin = c.req.header('x-admin-pin');
  const settings: any = await c.env.DB.prepare('SELECT admin_pin FROM settings WHERE id = 1').first();
  if (!settings || settings.admin_pin !== pin) return c.json({ error: 'Unauthorized' }, 401);

  const { nama_kegiatan, penyelenggara, nomor_surat, alamat_kop, tanggal, tempat, new_pin } = await c.req.json();
  await c.env.DB.prepare(
    `UPDATE settings SET nama_kegiatan = ?, penyelenggara = ?, nomor_surat = ?, alamat_kop = ?, tanggal = ?, tempat = ?, admin_pin = ? WHERE id = 1`
  )
    .bind(nama_kegiatan, penyelenggara, nomor_surat, alamat_kop, tanggal, tempat, new_pin || pin)
    .run();

  return c.json({ success: true });
});

export default app;
