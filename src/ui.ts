export function renderHTML(
  lembagaList: string[],
  jabatanList: string[],
  jabatanPengawas: string[]
) {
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
      .neu-card { box-shadow: none !important; border: none !important; background: white !important; padding: 0 !important; border-radius: 0 !important; }
      table { width: 100% !important; border-collapse: collapse !important; border-radius: 0 !important; }
      table, th, td { border: 1px solid #334155 !important; }
    }

  </style>
</head>
<body class="p-4 md:p-8">
  <div class="max-w-5xl mx-auto">
    
    <!-- Header & Navigasi Switcher -->
    <header class="neu-card p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 no-print">
      <div class="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <img id="header-logo" src="" alt="Logo KKM" class="hidden w-16 h-16 object-contain shrink-0 drop-shadow-sm" />
        <div>
          <div class="inline-block mb-1.5">
            <span class="px-3 py-1 text-xs font-semibold text-emerald-800 bg-emerald-200/70 rounded-full">
              E-Presensi PKKM
            </span>
          </div>
          <h1 id="header-kegiatan" class="text-xl md:text-2xl font-bold text-slate-800">PKKM Tahunan Se-KKM MTsN 2 Jember</h1>
          <p id="header-penyelenggara" class="text-xs md:text-sm font-semibold text-emerald-700 mt-0.5">KELOMPOK KERJA MADRASAH TSANAWIYAH NEGERI 2 JEMBER</p>
        </div>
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
    <main id="view-pengunjung" class="fade-slide max-w-2xl mx-auto">
      <div class="neu-card p-6 md:p-8">
        <div class="flex flex-wrap gap-4 justify-between items-center pb-5 mb-6 border-b border-emerald-900/10 text-sm text-slate-600">
          <div>📅 Tanggal: <strong id="info-tanggal" class="text-slate-800">-</strong></div>
          <div>📍 Tempat: <strong id="info-tempat" class="text-slate-800">-</strong></div>
        </div>

        <form id="form-absensi" class="space-y-5">
          <!-- LANGKAH 1: PILIH LEMBAGA -->
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">1. Pilih Asal Lembaga / Unsur *</label>
            <select id="asal" onchange="handleLembagaChange()" required class="neu-inset w-full px-4 py-3.5 text-sm font-semibold text-slate-800">
              <option value="">-- Pilih Lembaga (1 - 18) atau Pengawas Madrasah --</option>
              <optgroup label="18 Lembaga Peserta PKKM">
                ${optionsHTML}
              </optgroup>
              <optgroup label="Tim Penilai & Induk KKM">
                <option value="Pengawas Madrasah (Tim Penilai)">Pengawas Madrasah (Tim Penilai)</option>
                <option value="MTsN 2 Jember (Induk KKM)">MTsN 2 Jember (Induk KKM)</option>
              </optgroup>
            </select>

            <!-- Status Slot Utusan / Penilai -->
            <div id="slot-status-box" class="hidden mt-3 p-3.5 rounded-2xl bg-white/50 border border-emerald-800/10">
              <p id="slot-status-title" class="text-xs font-semibold text-slate-600 mb-2">Status Kehadiran:</p>
              <div id="slot-badges" class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"></div>
            </div>
          </div>

          <!-- LANGKAH 2: ISI NAMA -->
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">2. Nama Lengkap & Gelar *</label>
            <input type="text" id="nama" required placeholder="Contoh: Drs. H. Ahmad Fauzi, M.Pd." class="neu-inset w-full px-4 py-3.5 text-sm" />
          </div>

          <!-- LANGKAH 3: PILIH JABATAN -->
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">3. Pilih Jabatan *</label>
            <select id="jabatan" required class="neu-inset w-full px-4 py-3.5 text-sm font-medium text-slate-800">
              <option value="">-- Pilih Jabatan --</option>
              <option value="Kepala Madrasah">Kepala Madrasah</option>
              <option value="Waka Kurikulum">Waka Kurikulum</option>
              <option value="Operator Madrasah">Operator Madrasah</option>
              <option value="Penilai 1">Penilai 1</option>
              <option value="Penilai 2">Penilai 2</option>
            </select>
          </div>

          <!-- LANGKAH 4: TANDA TANGAN -->
          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">4. Tanda Tangan Digital *</label>
              <button type="button" onclick="clearCanvas()" class="neu-btn px-3 py-1 text-xs font-semibold text-rose-600">
                Ulangi TTD
              </button>
            </div>
            <div class="neu-inset p-2 bg-white/70">
              <canvas id="sig-canvas" class="w-full h-44 rounded-xl cursor-crosshair touch-none"></canvas>
            </div>
            <p class="text-xs text-slate-500 mt-1.5">Bubuhkan tanda tangan menggunakan jari atau stylus pada kotak di atas.</p>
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
        <p class="text-sm text-slate-500 mb-6">Masukkan PIN untuk memantau kehadiran peserta & tim penilai</p>
        <input type="password" id="admin-pin-input" placeholder="Masukkan PIN Admin" class="neu-inset w-full px-4 py-3 text-center text-lg tracking-widest mb-4" />
        <button onclick="loginAdmin()" class="neu-btn-green w-full py-3 font-semibold">Masuk Dashboard</button>
      </div>

      <!-- Konten Utama Admin -->
      <div id="admin-panel" class="hidden space-y-6">
        <!-- Kop Surat Resmi (Print/PDF) -->
        <div class="print-only mb-5">
          <!-- Bagian Atas Kop (Di Atas Garis) -->
          <div class="flex items-center justify-center gap-4 border-b-4 border-double border-slate-900 pb-3">
            <img id="print-logo" src="" alt="Logo KKM" class="hidden w-16 h-16 object-contain" />
            <div class="text-center">
              <h2 class="text-base font-bold uppercase leading-snug">KEMENTERIAN AGAMA KABUPATEN JEMBER</h2>
              <h3 id="print-penyelenggara" class="text-lg font-bold uppercase leading-snug">KELOMPOK KERJA MADRASAH TSANAWIYAH NEGERI 2 JEMBER</h3>
              <p id="print-alamat" class="text-xs mt-0.5">Jalan Merak Nomor 11 Jember 68116; Telepon (0331) 482926</p>
            </div>
          </div>

          <!-- Judul Dokumen & Tanggal (Di Bawah Garis) -->
          <div class="text-center mt-4">
            <div class="text-sm font-bold underline uppercase" id="print-kegiatan">DAFTAR HADIR PKKM TAHUNAN SE-KKM MTsN 2 JEMBER</div>
            <div class="text-xs mt-1">Tanggal: <span id="print-tanggal">-</span></div>
          </div>
        </div>

          <div class="text-center mt-3">
            <div class="text-sm font-bold underline uppercase" id="print-kegiatan">DAFTAR HADIR PKKM TAHUNAN SE-KKM MTsN 2 JEMBER</div>
            <div class="text-xs mt-1">Tanggal: <span id="print-tanggal">-</span></div>
          </div>
        </div>

        <!-- Ringkasan Statistik -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 no-print">
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500">Lembaga Lengkap (3/3)</p>
            <p class="text-2xl font-bold text-emerald-700 mt-1"><span id="stat-lengkap">0</span> / 18</p>
          </div>
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500">Utusan Lembaga Hadir</p>
            <p class="text-2xl font-bold text-slate-800 mt-1"><span id="stat-total">0</span> / 54</p>
          </div>
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500">Pengawas / Tim Penilai</p>
            <p class="text-2xl font-bold text-emerald-800 mt-1"><span id="stat-penilai">0</span> / 2</p>
          </div>
          <div class="neu-card p-4 flex flex-col justify-center gap-2">
            <button onclick="window.print()" class="neu-btn-green py-2 px-3 text-xs font-semibold">🖨️ Cetak Daftar Hadir</button>
            <button onclick="exportCSV()" class="neu-btn py-2 px-3 text-xs font-semibold text-emerald-800">📥 Export Excel (CSV)</button>
          </div>
        </div>

        <!-- Monitoring Checklist 18 Lembaga -->
        <div class="neu-card p-6 no-print">
          <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
            <h3 class="font-bold text-base text-slate-800">Matriks Kehadiran 18 Lembaga (K: Kamad, W: Waka Kurikulum, O: Operator)</h3>
            <span class="text-xs text-emerald-700 font-semibold">Hijau Penuh = 3 Utusan Lengkap</span>
          </div>
          <div id="grid-18-lembaga" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs"></div>
        </div>

        <!-- Tabel Daftar Hadir -->
        <div class="neu-card p-6 overflow-x-auto">
          <div class="flex flex-wrap gap-3 justify-between items-center mb-4 no-print">
            <h3 class="font-bold text-lg text-slate-800">Rekapitulasi Peserta Hadir</h3>
            <div class="flex gap-2">
              <select id="filter-lembaga" onchange="applyFilter()" class="neu-inset px-3 py-1.5 text-xs">
                <option value="ALL">Semua Lembaga & Penilai</option>
                ${optionsHTML}
                <option value="Pengawas Madrasah (Tim Penilai)">Pengawas Madrasah (Tim Penilai)</option>
                <option value="MTsN 2 Jember (Induk KKM)">MTsN 2 Jember (Induk KKM)</option>
              </select>
              <button onclick="toggleSettingsModal()" class="neu-btn px-3 py-1.5 text-xs font-semibold text-emerald-700">
                ⚙️ Pengaturan & Logo
              </button>
            </div>
          </div>

          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="border-b-2 border-emerald-800/20 text-emerald-900 bg-emerald-50/40">
                <th class="py-2.5 px-2 text-center w-10">No</th>
                <th class="py-2.5 px-2">Asal Lembaga / Unsur</th>
                <th class="py-2.5 px-2">Nama Lengkap</th>
                <th class="py-2.5 px-2">Jabatan</th>
                <th class="py-2.5 px-2 text-center">Tanda Tangan</th>
                <th class="py-2.5 px-2 text-center no-print">Aksi</th>
              </tr>
            </thead>
            <tbody id="table-body" class="divide-y divide-slate-300/50"></tbody>
          </table>
        </div>

        <!-- Form Pengaturan Acara & Upload Logo Transparan -->
        <div id="settings-box" class="hidden neu-card p-6 no-print">
          <h3 class="font-bold text-base text-slate-800 mb-4">Pengaturan Logo KKM & Informasi Kegiatan</h3>
          
          <!-- Upload Logo Auto-Transparent PNG -->
          <div class="p-4 rounded-2xl bg-white/50 border border-emerald-800/10 mb-5 flex flex-col sm:flex-row items-center gap-4">
            <div class="w-20 h-20 rounded-2xl neu-inset flex items-center justify-center p-2 shrink-0">
              <img id="preview-logo" src="" alt="Preview" class="hidden max-w-full max-h-full object-contain" />
              <span id="preview-placeholder" class="text-xs text-slate-400 text-center">Belum ada logo</span>
            </div>
            <div class="flex-1 text-center sm:text-left">
              <label class="block text-sm font-bold text-slate-700 mb-1">Upload Logo KKM (Otomatis Transparan PNG)</label>
              <p class="text-xs text-slate-500 mb-2">Background putih di luar lingkaran logo otomatis dihapus menjadi transparan.</p>
              <input type="file" id="logo-file-input" accept="image/*" onchange="processLogoToTransparentPNG(event)" class="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-600 file:text-white hover:file:bg-emerald-700 cursor-pointer" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <input type="text" id="set-kegiatan" placeholder="Nama Kegiatan" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-penyelenggara" placeholder="Nama Penyelenggara (Kop)" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-alamat" placeholder="Alamat Kop Surat" class="neu-inset px-4 py-2.5" />
            <input type="date" id="set-tanggal" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-tempat" placeholder="Tempat Kegiatan" class="neu-inset px-4 py-2.5" />
            <input type="text" id="set-pin" placeholder="PIN Baru (Opsional)" class="neu-inset px-4 py-2.5" />
            <button onclick="saveSettings()" class="neu-btn-green py-2.5 font-semibold md:col-span-2">Simpan Perubahan & Logo</button>
          </div>
        </div>
      </div>
    </section>
  </div>

  <script>
    const MASTER_18_LEMBAGA = ${JSON.stringify(lembagaList)};
    const MASTER_JABATAN = ${JSON.stringify(jabatanList)};
    const MASTER_PENGAWAS = ${JSON.stringify(jabatanPengawas)};
    let slotsCache = [];
    let currentPin = '';
    let attendanceCache = [];
    let currentLogoBase64 = '';
    let isDrawing = false;
    let hasSigned = false;

    function applyLogoUI(base64) {
      const hLogo = document.getElementById('header-logo');
      const pLogo = document.getElementById('print-logo');
      const prevLogo = document.getElementById('preview-logo');
      const prevPlace = document.getElementById('preview-placeholder');

      if (base64 && base64.startsWith('data:image')) {
        hLogo.src = base64;
        hLogo.classList.remove('hidden');
        pLogo.src = base64;
        pLogo.classList.remove('hidden');
        if (prevLogo) {
          prevLogo.src = base64;
          prevLogo.classList.remove('hidden');
          prevPlace.classList.add('hidden');
        }
      }
    }

    // Konversi otomatis gambar upload menjadi PNG transparan (hapus background putih luar)
    function processLogoToTransparentPNG(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const maxSize = 260;
          const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);

          const offCanvas = document.createElement('canvas');
          offCanvas.width = w;
          offCanvas.height = h;
          const oCtx = offCanvas.getContext('2d');
          oCtx.drawImage(img, 0, 0, w, h);

          const imgData = oCtx.getImageData(0, 0, w, h);
          const data = imgData.data;
          const visited = new Uint8Array(w * h);
          const queue = [];

          const isNearWhite = (idx) => {
            const r = data[idx], g = data[idx + 1], b = data[idx + 2];
            return r > 225 && g > 225 && b > 225;
          };

          // Mulai flood-fill dari 4 sisi tepi gambar agar area dalam logo tetap terjaga
          for (let x = 0; x < w; x++) {
            queue.push(x, (h - 1) * w + x);
          }
          for (let y = 0; y < h; y++) {
            queue.push(y * w, y * w + (w - 1));
          }

          while (queue.length > 0) {
            const pos = queue.pop();
            if (visited[pos]) continue;
            visited[pos] = 1;

            const pxIdx = pos * 4;
            if (isNearWhite(pxIdx)) {
              data[pxIdx + 3] = 0; // Jadikan transparan
              const x = pos % w;
              const y = Math.floor(pos / w);
              if (x > 0) queue.push(pos - 1);
              if (x < w - 1) queue.push(pos + 1);
              if (y > 0) queue.push(pos - w);
              if (y < h - 1) queue.push(pos + w);
            }
          }

          oCtx.putImageData(imgData, 0, 0);
          currentLogoBase64 = offCanvas.toDataURL('image/png');
          applyLogoUI(currentLogoBase64);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    async function initData() {
      const [resSet, resSlots] = await Promise.all([
        fetch('/api/settings'),
        fetch('/api/slots')
      ]);
      const data = await resSet.json();
      slotsCache = await resSlots.json();

      if (data) {
        document.getElementById('header-kegiatan').innerText = data.nama_kegiatan;
        document.getElementById('header-penyelenggara').innerText = data.penyelenggara;
        document.getElementById('info-tanggal').innerText = data.tanggal;
        document.getElementById('info-tempat').innerText = data.tempat;

        document.getElementById('print-kegiatan').innerText = 'DAFTAR HADIR ' + data.nama_kegiatan;
        document.getElementById('print-penyelenggara').innerText = data.penyelenggara;
        document.getElementById('print-alamat').innerText = data.alamat_kop;
        document.getElementById('print-tanggal').innerText = data.tanggal;

        if (data.logo_base64) {
          currentLogoBase64 = data.logo_base64;
          applyLogoUI(data.logo_base64);
        }
      }
    }
    initData();

    function handleLembagaChange() {
      const lembaga = document.getElementById('asal').value;
      const statusBox = document.getElementById('slot-status-box');
      const statusTitle = document.getElementById('slot-status-title');
      const badgesContainer = document.getElementById('slot-badges');
      const jabatanSelect = document.getElementById('jabatan');

      if (!lembaga) {
        statusBox.classList.add('hidden');
        return;
      }

      if (lembaga === 'Pengawas Madrasah (Tim Penilai)') {
        statusBox.classList.remove('hidden');
        statusTitle.innerText = 'Status Kehadiran Pengawas Madrasah (Tim Penilai):';
        badgesContainer.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs';
        const terisi = slotsCache.filter((s) => s.asal_instansi === lembaga);

        badgesContainer.innerHTML = MASTER_PENGAWAS.map((jab) => {
          const found = terisi.find((t) => t.jabatan === jab);
          return \`
            <div class="p-2 rounded-xl border \${
              found
                ? 'bg-emerald-100/80 border-emerald-400 text-emerald-900'
                : 'bg-white border-slate-200 text-slate-600'
            }">
              <div class="font-bold">\${jab}</div>
              <div class="text-[11px] truncate">\${found ? '✅ ' + found.nama : '⏳ Belum hadir'}</div>
            </div>
          \`;
        }).join('');

        jabatanSelect.innerHTML = '<option value="">-- Pilih Posisi Penilai --</option>' +
          MASTER_PENGAWAS.map((jab) => {
            const found = terisi.find((t) => t.jabatan === jab);
            return \`<option value="\${jab}" \${found ? 'disabled' : ''}>\${jab} \${found ? '(Sudah Hadir)' : ''}</option>\`;
          }).join('');
        return;
      }

      if (lembaga === 'MTsN 2 Jember (Induk KKM)') {
        statusBox.classList.add('hidden');
        jabatanSelect.innerHTML = \`
          <option value="">-- Pilih Jabatan --</option>
          <option value="Kepala MTsN 2 Jember / Ketua KKM">Kepala MTsN 2 Jember / Ketua KKM</option>
          <option value="Pengurus / Panitia KKM">Pengurus / Panitia KKM</option>
        \`;
        return;
      }

      statusBox.classList.remove('hidden');
      statusTitle.innerText = 'Status Kehadiran Utusan Lembaga Ini:';
      badgesContainer.className = 'grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs';
      const terisi = slotsCache.filter((s) => s.asal_instansi === lembaga);

      badgesContainer.innerHTML = MASTER_JABATAN.map((jab) => {
        const found = terisi.find((t) => t.jabatan === jab);
        return \`
          <div class="p-2 rounded-xl border \${
            found
              ? 'bg-emerald-100/80 border-emerald-400 text-emerald-900'
              : 'bg-white border-slate-200 text-slate-600'
          }">
            <div class="font-bold">\${jab}</div>
            <div class="text-[11px] truncate">\${found ? '✅ ' + found.nama : '⏳ Belum hadir'}</div>
          </div>
        \`;
      }).join('');

      jabatanSelect.innerHTML = '<option value="">-- Pilih Jabatan Utusan --</option>' +
        MASTER_JABATAN.map((jab) => {
          const found = terisi.find((t) => t.jabatan === jab);
          return \`<option value="\${jab}" \${found ? 'disabled' : ''}>\${jab} \${found ? '(Sudah Hadir)' : ''}</option>\`;
        }).join('');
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

      const btn = document.getElementById('btn-submit');
      btn.disabled = true;
      btn.innerText = 'Menyimpan...';

      const payload = {
        asal_instansi: document.getElementById('asal').value,
        nama: document.getElementById('nama').value,
        jabatan: document.getElementById('jabatan').value,
        ttd_base64: canvas.toDataURL('image/png')
      };

      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await res.json();
      if (res.ok) {
        alert('Terima kasih! Kehadiran ' + payload.jabatan + ' (' + payload.asal_instansi + ') berhasil dicatat.');
        document.getElementById('form-absensi').reset();
        document.getElementById('slot-status-box').classList.add('hidden');
        clearCanvas();
        await initData();
      } else {
        alert(result.error || 'Gagal menyimpan data.');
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
      document.getElementById('set-alamat').value = data.settings.alamat_kop;
      document.getElementById('set-tanggal').value = data.settings.tanggal;
      document.getElementById('set-tempat').value = data.settings.tempat;
      if (data.settings.logo_base64) {
        currentLogoBase64 = data.settings.logo_base64;
        applyLogoUI(data.settings.logo_base64);
      }

      updateDashboard(data.attendance);
    }

    function updateDashboard(rows) {
      let lengkapCount = 0;
      const gridHTML = MASTER_18_LEMBAGA.map((lembaga) => {
        const peserta = rows.filter((r) => r.asal_instansi === lembaga);
        const hasKamad = peserta.some((p) => p.jabatan === 'Kepala Madrasah');
        const hasWaka = peserta.some((p) => p.jabatan === 'Waka Kurikulum');
        const hasOps = peserta.some((p) => p.jabatan === 'Operator Madrasah');
        const total = peserta.length;
        if (total === 3) lengkapCount++;

        let cardStyle = 'bg-white/40 text-slate-500 border-slate-300/60';
        if (total === 3) cardStyle = 'bg-emerald-600 text-white border-emerald-700 shadow-sm';
        else if (total > 0) cardStyle = 'bg-emerald-100/80 text-emerald-950 border-emerald-400';

        return \`
          <div class="p-2.5 rounded-xl border transition-all \${cardStyle}">
            <div class="font-bold truncate" title="\${lembaga}">\${lembaga}</div>
            <div class="flex justify-between items-center mt-1.5 text-[11px] font-semibold">
              <span>\${total}/3 Utusan</span>
              <span class="tracking-wider">
                \${hasKamad ? 'K✓' : 'K·'} \${hasWaka ? 'W✓' : 'W·'} \${hasOps ? 'O✓' : 'O·'}
              </span>
            </div>
          </div>
        \`;
      }).join('');

      document.getElementById('grid-18-lembaga').innerHTML = gridHTML;
      document.getElementById('stat-lengkap').innerText = lengkapCount;

      const utusan18 = rows.filter((r) => MASTER_18_LEMBAGA.includes(r.asal_instansi));
      document.getElementById('stat-total').innerText = utusan18.length;

      const penilaiCount = rows.filter((r) => r.asal_instansi === 'Pengawas Madrasah (Tim Penilai)').length;
      document.getElementById('stat-penilai').innerText = penilaiCount;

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
          <td class="py-2.5 px-2 font-semibold text-emerald-900">\${r.asal_instansi}</td>
          <td class="py-2.5 px-2 font-bold text-slate-800">\${r.nama}</td>
          <td class="py-2.5 px-2">\${r.jabatan}</td>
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
      await initData();
      loginAdmin();
    }

    function toggleSettingsModal() {
      document.getElementById('settings-box').classList.toggle('hidden');
    }

    async function saveSettings() {
      const payload = {
        nama_kegiatan: document.getElementById('set-kegiatan').value,
        penyelenggara: document.getElementById('set-penyelenggara').value,
        alamat_kop: document.getElementById('set-alamat').value,
        tanggal: document.getElementById('set-tanggal').value,
        tempat: document.getElementById('set-tempat').value,
        new_pin: document.getElementById('set-pin').value,
        logo_base64: currentLogoBase64
      };
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-pin': currentPin },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        if (payload.new_pin) currentPin = payload.new_pin;
        alert('Pengaturan dan logo berhasil disimpan!');
        initData();
      }
    }

    function exportCSV() {
      let csv = 'No,Asal Lembaga / Unsur,Nama Lengkap,Jabatan,Waktu Hadir\\n';
      attendanceCache.forEach((r, i) => {
        csv += \`\${i+1},"\${r.asal_instansi}","\${r.nama}","\${r.jabatan}","\${r.waktu_hadir}"\\n\`;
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
