export function renderHTML(lembagaList: string[]) {
  const optionsHTML = lembagaList
    .map((item) => `<option value="${item}">${item}</option>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Daftar Hadir PKKM - KKM MTsN 2 Jember</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-base: #e7f0eb;
      --shadow-light: #ffffff;
      --shadow-dark: #c4d3cb;
      --emerald-primary: #059669;
      --emerald-soft: #10b981;
    }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: var(--bg-base);
      color: #1e293b;
      min-height: 100vh;
    }
    .neu-card {
      background: var(--bg-base);
      border-radius: 24px;
      box-shadow: 9px 9px 18px var(--shadow-dark), -9px -9px 18px var(--shadow-light);
      transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .neu-inset {
      background: var(--bg-base);
      border-radius: 16px;
      box-shadow: inset 5px 5px 10px var(--shadow-dark), inset -5px -5px 10px var(--shadow-light);
      border: 1px solid rgba(255,255,255,0.45);
      transition: all 0.25s ease;
    }
    .neu-inset:focus {
      outline: none;
      box-shadow: inset 6px 6px 12px var(--shadow-dark), inset -6px -6px 12px var(--shadow-light), 0 0 0 2px var(--emerald-soft);
    }
    .neu-btn {
      background: var(--bg-base);
      border-radius: 14px;
      box-shadow: 5px 5px 10px var(--shadow-dark), -5px -5px 10px var(--shadow-light);
      transition: all 0.2s ease;
    }
    .neu-btn:active {
      box-shadow: inset 4px 4px 8px var(--shadow-dark), inset -4px -4px 8px var(--shadow-light);
    }
    .neu-btn-green {
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      border-radius: 16px;
      box-shadow: 6px 6px 14px rgba(5, 150, 105, 0.35), -4px -4px 10px var(--shadow-light);
      transition: all 0.25s ease;
    }
    .neu-btn-green:hover {
      transform: translateY(-1px);
      box-shadow: 8px 8px 16px rgba(5, 150, 105, 0.45), -4px -4px 10px var(--shadow-light);
    }
    .fade-slide {
      animation: fadeSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes fadeSlide {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .print-only { display: none; }
    @media print {
      .no-print { display: none !important; }
      .print-only { display: block !important; }
      body { background: white !important; padding: 0 !important; }
      .neu-card { box-shadow: none !important; border: none !important; background: white !important; padding: 0 !important; }
      table, th, td { border: 1px solid #334155 !important; }
    }
  </style>
</head>
<body class="p-4 md:p-8">
  <div class="max-w-5xl mx-auto">
    
    <!-- Header & Navigasi Switcher -->
    <header class="neu-card p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 no-print">
      <div class="text-center md:text-left">
        <div class="flex flex-wrap justify-center md:justify-start items-center gap-2 mb-2">
          <span class="px-3 py-1 text-xs font-semibold text-emerald-800 bg-emerald-200/70 rounded-full">
            E-Presensi PKKM
          </span>
          <span id="badge-surat" class="px-3 py-1 text-xs font-medium text-slate-600 bg-white/60 rounded-full">
            No: B-54/KKMTs.13.32.02/11/2026
          </span>
        </div>
        <h1 id="header-kegiatan" class="text-xl md:text-2xl font-bold text-slate-800">PKKM Tahunan Se-KKM MTsN 2 Jember</h1>
        <p id="header-penyelenggara" class="text-xs md:text-sm font-semibold text-emerald-700 mt-0.5">KELOMPOK KERJA MADRASAH TSANAWIYAH NEGERI 2 JEMBER</p>
      </div>

      <div class="neu-inset p-1.5 flex gap-2 shrink-0">
        <button id="tab-pengunjung" onclick="switchView('pengunjung')" class="px-4 py-2 rounded-xl text-sm font-semibold transition-all bg-emerald-600 text-white shadow">
          Form Pengunjung
        </button>
        <button id="tab-admin" onclick="switchView('admin')" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-all">
          Dashboard Admin
        </button>
      </div>
    </header>

    <!-- ================= VIEW 1: DASHBOARD PENGUNJUNG ================= -->
    <main id="view-pengunjung" class="fade-slide max-w-3xl mx-auto">
      <div class="neu-card p-6 md:p-8">
        <div class="flex flex-wrap gap-4 justify-between items-center pb-5 mb-6 border-b border-emerald-900/10 text-sm text-slate-600">
          <div>📅 Tanggal: <strong id="info-tanggal" class="text-slate-800">-</strong></div>
          <div>📍 Tempat: <strong id="info-tempat" class="text-slate-800">-</strong></div>
        </div>

        <form id="form-absensi" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Asal Lembaga Madrasah (Se-KKM MTsN 2 Jember) *</label>
            <select id="asal" onchange="toggleCustomInstansi()" required class="neu-inset w-full px-4 py-3 text-sm font-medium text-slate-800">
              <option value="">-- Pilih Lembaga Madrasah (1 - 18) --</option>
              <optgroup label="Daftar 18 Madrasah Se-KKM MTsN 2 Jember">
                ${optionsHTML}
              </optgroup>
              <optgroup label="Unsur Kemenag / Penilai">
                <option value="Kemenag Kab. Jember / Tim Penilai">Kemenag Kab. Jember / Tim Penilai</option>
                <option value="MTsN 2 Jember (Induk KKM)">MTsN 2 Jember (Induk KKM)</option>
                <option value="LAINNYA">Instansi Lainnya (Ketik Manual)...</option>
              </optgroup>
            </select>
            <input type="text" id="asal-custom" placeholder="Tuliskan nama instansi Anda..." class="hidden neu-inset w-full px-4 py-3 text-sm mt-3" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap & Gelar *</label>
              <input type="text" id="nama" required placeholder="Contoh: Drs. H. Ahmad Fauzi, M.Pd." class="neu-inset w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Jabatan / Unsur *</label>
              <select id="jabatan" required class="neu-inset w-full px-4 py-3 text-sm">
                <option value="">-- Pilih Jabatan --</option>
                <option value="Kepala Madrasah">Kepala Madrasah</option>
                <option value="Tim Penilai / Pengawas Madrasah">Tim Penilai / Pengawas Madrasah</option>
                <option value="Wakil Kepala Madrasah">Wakil Kepala Madrasah</option>
                <option value="Operator / Bendahara / TU">Operator / Bendahara / TU</option>
                <option value="Pendidik / Tim Sukses PKKM">Pendidik / Tim Sukses PKKM</option>
                <option value="Ketua Yayasan / Komite">Ketua Yayasan / Komite</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">NIP / NUPTK / PegID</label>
              <input type="text" id="nip" placeholder="Opsional" class="neu-inset w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Nomor WhatsApp</label>
              <input type="tel" id="hp" placeholder="08xxxxxxxxxx" class="neu-inset w-full px-4 py-3 text-sm" />
            </div>
          </div>

          <!-- Area Tanda Tangan Digital -->
          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">Tanda Tangan Digital *</label>
              <button type="button" onclick="clearCanvas()" class="neu-btn px-3 py-1 text-xs font-semibold text-rose-600">
                Ulangi TTD
              </button>
            </div>
            <div class="neu-inset p-2 bg-white/60">
              <canvas id="sig-canvas" class="w-full h-44 rounded-xl cursor-crosshair touch-none"></canvas>
            </div>
            <p class="text-xs text-slate-500 mt-1.5">Silakan tanda tangan menggunakan jari atau stylus pada kotak di atas.</p>
          </div>

          <button type="submit" id="btn-submit" class="neu-btn-green w-full py-3.5 font-bold text-base tracking-wide">
            Simpan Daftar Kehadiran
          </button>
        </form>
      </div>
    </main>

    <!-- ================= VIEW 2: DASHBOARD ADMIN ================= -->
    <section id="view-admin" class="hidden fade-slide">
      <!-- Login PIN Box -->
      <div id="admin-login-box" class="neu-card p-8 max-w-md mx-auto text-center">
        <div class="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          🔒
        </div>
        <h2 class="text-xl font-bold text-slate-800 mb-1">Akses Panitia / Admin KKM</h2>
        <p class="text-sm text-slate-500 mb-6">Masukkan PIN untuk memantau kehadiran 18 lembaga</p>
        <input type="password" id="admin-pin-input" placeholder="Masukkan PIN Admin" class="neu-inset w-full px-4 py-3 text-center text-lg tracking-widest mb-4" />
        <button onclick="loginAdmin()" class="neu-btn-green w-full py-3 font-semibold">Masuk Dashboard</button>
      </div>

      <!-- Konten Utama Admin -->
      <div id="admin-panel" class="hidden space-y-6">
        <!-- Kop Surat Resmi (Hanya muncul saat Print/PDF) -->
        <div class="print-only text-center border-b-4 border-double border-slate-900 pb-3 mb-4">
          <h2 class="text-base font-bold uppercase">KEMENTERIAN AGAMA KABUPATEN JEMBER</h2>
          <h3 id="print-penyelenggara" class="text-lg font-bold uppercase">KELOMPOK KERJA MADRASAH TSANAWIYAH NEGERI 2 JEMBER</h3>
          <p id="print-alamat" class="text-xs">Jalan Merak Nomor 11 Jember 68116; Telepon (0331) 482926</p>
          <div class="mt-3 text-sm font-bold underline uppercase" id="print-kegiatan">DAFTAR HADIR PKKM TAHUNAN SE-KKM MTsN 2 JEMBER</div>
          <div class="text-xs mt-1">Nomor: <span id="print-surat">B-54/KKMTs.13.32.02/11/2026</span> | Tanggal: <span id="print-tanggal">-</span></div>
        </div>

        <!-- Ringkasan Statistik -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 no-print">
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500">Lembaga Hadir</p>
            <p class="text-2xl font-bold text-emerald-700 mt-1"><span id="stat-lembaga">0</span> / 18</p>
          </div>
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500">Total Peserta Hadir</p>
            <p id="stat-total" class="text-2xl font-bold text-slate-800 mt-1">0</p>
          </div>
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500">Tim Penilai / Pengawas</p>
            <p id="stat-penilai" class="text-2xl font-bold text-slate-800 mt-1">0</p>
          </div>
          <div class="neu-card p-4 flex flex-col justify-center gap-2">
            <button onclick="window.print()" class="neu-btn-green py-2 px-3 text-xs font-semibold">🖨️ Cetak Daftar Hadir</button>
            <button onclick="exportCSV()" class="neu-btn py-2 px-3 text-xs font-semibold text-emerald-800">📥 Export Excel (CSV)</button>
          </div>
        </div>

        <!-- Monitoring Checklist 18 Lembaga -->
        <div class="neu-card p-6 no-print">
          <div class="flex justify-between items-center mb-3">
            <h3 class="font-bold text-base text-slate-800">Status Kehadiran 18 Lembaga KKM MTsN 2 Jember</h3>
            <span class="text-xs text-emerald-700 font-semibold">Hijau = Sudah Hadir</span>
          </div>
          <div id="grid-18-lembaga" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs"></div>
        </div>

        <!-- Tabel Daftar Hadir -->
        <div class="neu-card p-6 overflow-x-auto">
          <div class="flex flex-wrap gap-3 justify-between items-center mb-4 no-print">
            <h3 class="font-bold text-lg text-slate-800">Rekapitulasi Peserta Hadir</h3>
            <div class="flex gap-2">
              <select id="filter-lembaga" onchange="applyFilter()" class="neu-inset px-3 py-1.5 text-xs">
                <option value="ALL">Semua Lembaga</option>
                ${optionsHTML}
                <option value="Kemenag Kab. Jember / Tim Penilai">Tim Penilai / Kemenag</option>
              </select>
              <button onclick="toggleSettingsModal()" class="neu-btn px-3 py-1.5 text-xs font-semibold text-emerald-700">
                ⚙️ Pengaturan
              </button>
            </div>
          </div>

          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="border-b-2 border-emerald-800/20 text-emerald-900 bg-emerald-50/40">
                <th class="py-2.5 px-2 text-center w-10">No</th>
                <th class="py-2.5 px-2">Nama & NIP/NUPTK</th>
                <th class="py-2.5 px-2">Jabatan</th>
                <th class="py-2.5 px-2">Asal Lembaga</th>
                <th class="py-2.5 px-2 text-center">Tanda Tangan</th>
                <th class="py-2.5 px-2 text-center no-print">Aksi</th>
              </tr>
            </thead>
            <tbody id="table-body" class="divide-y divide-slate-300/50"></tbody>
          </table>
        </div>

        <!-- Form Pengaturan Acara -->
        <div id="settings-box" class="hidden neu-card p-6 no-print">
          <h3 class="font-bold text-base text-slate-800 mb-4">Pengaturan Informasi Surat & Kegiatan</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <input type="text" id="set-kegiatan" placeholder="Nama Kegiatan" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-penyelenggara" placeholder="Nama Penyelenggara (Kop)" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-surat" placeholder="Nomor Surat" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-alamat" placeholder="Alamat Kop Surat" class="neu-inset px-4 py-2.5" />
            <input type="date" id="set-tanggal" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-tempat" placeholder="Tempat Kegiatan" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-pin" placeholder="PIN Baru (Opsional)" class="neu-inset px-4 py-2.5" />
            <button onclick="saveSettings()" class="neu-btn-green py-2.5 font-semibold">Simpan Perubahan</button>
          </div>
        </div>
      </div>
    </section>
  </div>

  <script>
    const MASTER_18_LEMBAGA = ${JSON.stringify(lembagaList)};
    let currentPin = '';
    let attendanceCache = [];
    let isDrawing = false;
    let hasSigned = false;

    async function loadSettings() {
      const res = await fetch('/api/settings');
      const data = await res.json();
      if (data) {
        document.getElementById('header-kegiatan').innerText = data.nama_kegiatan;
        document.getElementById('header-penyelenggara').innerText = data.penyelenggara;
        document.getElementById('badge-surat').innerText = 'No: ' + data.nomor_surat;
        document.getElementById('info-tanggal').innerText = data.tanggal;
        document.getElementById('info-tempat').innerText = data.tempat;

        document.getElementById('print-kegiatan').innerText = 'DAFTAR HADIR ' + data.nama_kegiatan;
        document.getElementById('print-penyelenggara').innerText = data.penyelenggara;
        document.getElementById('print-alamat').innerText = data.alamat_kop;
        document.getElementById('print-surat').innerText = data.nomor_surat;
        document.getElementById('print-tanggal').innerText = data.tanggal;
      }
    }
    loadSettings();

    function toggleCustomInstansi() {
      const val = document.getElementById('asal').value;
      const customInput = document.getElementById('asal-custom');
      if (val === 'LAINNYA') {
        customInput.classList.remove('hidden');
        customInput.required = true;
      } else {
        customInput.classList.add('hidden');
        customInput.required = false;
      }
    }

    function switchView(view) {
      const vPengunjung = document.getElementById('view-pengunjung');
      const vAdmin = document.getElementById('view-admin');
      const tPengunjung = document.getElementById('tab-pengunjung');
      const tAdmin = document.getElementById('tab-admin');

      if (view === 'pengunjung') {
        vPengunjung.classList.remove('hidden');
        vAdmin.classList.add('hidden');
        tPengunjung.className = 'px-4 py-2 rounded-xl text-sm font-semibold transition-all bg-emerald-600 text-white shadow';
        tAdmin.className = 'px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-all';
      } else {
        vPengunjung.classList.add('hidden');
        vAdmin.classList.remove('hidden');
        tAdmin.className = 'px-4 py-2 rounded-xl text-sm font-semibold transition-all bg-emerald-600 text-white shadow';
        tPengunjung.className = 'px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-all';
      }
    }

    // Canvas Tanda Tangan
    const canvas = document.getElementById('sig-canvas');
    const ctx = canvas.getContext('2d');
    function resizeCanvas() {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#064e3b';
    }
    window.addEventListener('resize', resizeCanvas);
    setTimeout(resizeCanvas, 200);

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    canvas.addEventListener('pointerdown', (e) => {
      isDrawing = true;
      hasSigned = true;
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      const pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    });
    window.addEventListener('pointerup', () => { isDrawing = false; });

    function clearCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasSigned = false;
    }

    document.getElementById('form-absensi').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!hasSigned) return alert('Mohon bubuhkan tanda tangan terlebih dahulu.');

      const asalSelect = document.getElementById('asal').value;
      const asalFinal = asalSelect === 'LAINNYA' ? document.getElementById('asal-custom').value : asalSelect;

      const btn = document.getElementById('btn-submit');
      btn.disabled = true;
      btn.innerText = 'Menyimpan...';

      const payload = {
        nama: document.getElementById('nama').value,
        nip_nuptk: document.getElementById('nip').value,
        jabatan: document.getElementById('jabatan').value,
        asal_instansi: asalFinal,
        no_hp: document.getElementById('hp').value,
        ttd_base64: canvas.toDataURL('image/png')
      };

      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert('Terima kasih! Kehadiran untuk ' + asalFinal + ' berhasil dicatat.');
        document.getElementById('form-absensi').reset();
        toggleCustomInstansi();
        clearCanvas();
      } else {
        alert('Gagal menyimpan data.');
      }
      btn.disabled = false;
      btn.innerText = 'Simpan Daftar Kehadiran';
    });

    async function loginAdmin() {
      const pin = document.getElementById('admin-pin-input').value;
      const res = await fetch('/api/admin/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin })
      });

      if (!res.ok) return alert('PIN Admin salah!');
      const data = await res.json();
      currentPin = pin;
      attendanceCache = data.attendance;

      document.getElementById('admin-login-box').classList.add('hidden');
      document.getElementById('admin-panel').classList.remove('hidden');

      document.getElementById('set-kegiatan').value = data.settings.nama_kegiatan;
      document.getElementById('set-penyelenggara').value = data.settings.penyelenggara;
      document.getElementById('set-surat').value = data.settings.nomor_surat;
      document.getElementById('set-alamat').value = data.settings.alamat_kop;
      document.getElementById('set-tanggal').value = data.settings.tanggal;
      document.getElementById('set-tempat').value = data.settings.tempat;

      updateDashboard(data.attendance);
    }

    function updateDashboard(rows) {
      // Hitung berapa dari 18 lembaga yang sudah hadir
      let hadirCount = 0;
      const gridHTML = MASTER_18_LEMBAGA.map((lembaga) => {
        const pesertaLembaga = rows.filter((r) => r.asal_instansi === lembaga);
        const isHadir = pesertaLembaga.length > 0;
        if (isHadir) hadirCount++;
        return \`
          <div class="p-2.5 rounded-xl border transition-all \${
            isHadir
              ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
              : 'bg-white/40 text-slate-500 border-slate-300/60'
          }">
            <div class="font-bold truncate" title="\${lembaga}">\${lembaga}</div>
            <div class="text-[11px] mt-0.5 opacity-90">\${isHadir ? '✓ ' + pesertaLembaga.length + ' Hadir' : 'Belum hadir'}</div>
          </div>
        \`;
      }).join('');

      document.getElementById('grid-18-lembaga').innerHTML = gridHTML;
      document.getElementById('stat-lembaga').innerText = hadirCount;
      document.getElementById('stat-total').innerText = rows.length;
      document.getElementById('stat-penilai').innerText = rows.filter((r) => r.jabatan.includes('Penilai')).length;

      renderTable(rows);
    }

    function applyFilter() {
      const filterVal = document.getElementById('filter-lembaga').value;
      if (filterVal === 'ALL') {
        renderTable(attendanceCache);
      } else {
        renderTable(attendanceCache.filter((r) => r.asal_instansi === filterVal));
      }
    }

    function renderTable(rows) {
      const tbody = document.getElementById('table-body');
      tbody.innerHTML = rows.map((r, i) => \`
        <tr class="hover:bg-emerald-500/5">
          <td class="py-2.5 px-2 text-center font-medium">\${i + 1}</td>
          <td class="py-2.5 px-2">
            <div class="font-bold text-slate-800">\${r.nama}</div>
            <div class="text-xs text-slate-500">\${r.nip_nuptk || '-'}</div>
          </td>
          <td class="py-2.5 px-2">\${r.jabatan}</td>
          <td class="py-2.5 px-2 font-medium text-emerald-900">\${r.asal_instansi}</td>
          <td class="py-2.5 px-2 text-center">
            <img src="\${r.ttd_base64}" class="h-10 mx-auto object-contain" />
          </td>
          <td class="py-2.5 px-2 text-center no-print">
            <button onclick="deleteRow(\${r.id})" class="text-xs text-rose-600 font-semibold hover:underline">Hapus</button>
          </td>
        </tr>
      \`).join('');
    }

    async function deleteRow(id) {
      if (!confirm('Hapus data peserta ini?')) return;
      await fetch('/api/admin/attendance/' + id, {
        method: 'DELETE',
        headers: { 'x-admin-pin': currentPin }
      });
      loginAdmin();
    }

    function toggleSettingsModal() {
      document.getElementById('settings-box').classList.toggle('hidden');
    }

    async function saveSettings() {
      const payload = {
        nama_kegiatan: document.getElementById('set-kegiatan').value,
        penyelenggara: document.getElementById('set-penyelenggara').value,
        nomor_surat: document.getElementById('set-surat').value,
        alamat_kop: document.getElementById('set-alamat').value,
        tanggal: document.getElementById('set-tanggal').value,
        tempat: document.getElementById('set-tempat').value,
        new_pin: document.getElementById('set-pin').value
      };
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-pin': currentPin },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        if (payload.new_pin) currentPin = payload.new_pin;
        alert('Pengaturan berhasil diperbarui!');
        loadSettings();
      }
    }

    function exportCSV() {
      let csv = 'No,Nama,NIP/NUPTK,Jabatan,Asal Lembaga,No HP,Waktu Hadir\\n';
      attendanceCache.forEach((r, i) => {
        csv += \`\${i+1},"\${r.nama}","\${r.nip_nuptk}","\${r.jabatan}","\${r.asal_instansi}","\${r.no_hp}","\${r.waktu_hadir}"\\n\`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Daftar_Hadir_PKKM_KKM_MTsN2_Jember.csv';
      a.click();
    }
  </script>
</body>
</html>`;
}
