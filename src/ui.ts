export function renderHTML() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>E-Presensi Digital Multi-Acara</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-base: #e7f0eb;
      --shadow-light: #ffffff;
      --shadow-dark: #c4d3cb;
      --accent-1: #10b981;
      --accent-2: #059669;
      --accent-text: #065f46;
      --accent-badge: rgba(16, 185, 129, 0.16);
    }
    body[data-theme="teal"] {
      --bg-base: #e5eff1;
      --shadow-dark: #c1d1d5;
      --accent-1: #14b8a6;
      --accent-2: #0f766e;
      --accent-text: #115e59;
      --accent-badge: rgba(20, 184, 166, 0.16);
    }
    body[data-theme="blue"] {
      --bg-base: #e7eef6;
      --shadow-dark: #c3cedc;
      --accent-1: #3b82f6;
      --accent-2: #1d4ed8;
      --accent-text: #1e40af;
      --accent-badge: rgba(59, 130, 246, 0.16);
    }
    body[data-theme="amber"] {
      --bg-base: #f2eee6;
      --shadow-dark: #d5cfc2;
      --accent-1: #f59e0b;
      --accent-2: #b45309;
      --accent-text: #92400e;
      --accent-badge: rgba(245, 158, 11, 0.18);
    }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: var(--bg-base);
      color: #1e293b;
      min-height: 100vh;
      transition: background-color 0.4s ease;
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
      border: 1px solid rgba(255,255,255,0.5);
      transition: all 0.25s ease;
    }
    .neu-inset:focus {
      outline: none;
      box-shadow: inset 6px 6px 12px var(--shadow-dark), inset -6px -6px 12px var(--shadow-light), 0 0 0 2px var(--accent-1);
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
    .neu-btn-accent {
      background: linear-gradient(135deg, var(--accent-1), var(--accent-2));
      color: white;
      border-radius: 16px;
      box-shadow: 6px 6px 14px rgba(0, 0, 0, 0.16), -4px -4px 10px var(--shadow-light);
      transition: all 0.25s ease;
    }
    .neu-btn-accent:hover:not(:disabled) {
      transform: translateY(-1px);
      filter: brightness(1.04);
    }
    .neu-btn-accent:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .accent-text { color: var(--accent-text); }
    .accent-badge { background: var(--accent-badge); color: var(--accent-text); }
    .fade-slide {
      animation: fadeSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes fadeSlide {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    /* Toggle Switch WordPress Style */
    .wp-switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }
    .wp-switch input { opacity: 0; width: 0; height: 0; }
    .wp-slider {
      position: absolute;
      cursor: pointer;
      inset: 0;
      background-color: #cbd5e1;
      transition: .3s;
      border-radius: 24px;
    }
    .wp-slider:before {
      position: absolute;
      content: "";
      height: 18px;
      width: 18px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: .3s;
      border-radius: 50%;
    }
    input:checked + .wp-slider { background-color: var(--accent-2); }
    input:checked + .wp-slider:before { transform: translateX(20px); }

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
<body class="p-4 md:p-8" data-theme="emerald">
  <div class="max-w-5xl mx-auto">
    
    <!-- Header Dinamis Menyesuaikan Acara -->
    <header class="neu-card p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 no-print">
      <div class="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <img id="header-logo" src="" alt="Logo Acara" class="hidden w-16 h-16 object-contain shrink-0 drop-shadow-sm" />
        <div>
          <div class="inline-block mb-1.5">
            <span class="px-3 py-1 text-xs font-semibold accent-badge rounded-full">
              E-Presensi Digital
            </span>
          </div>
          <h1 id="header-title" class="text-xl md:text-2xl font-bold text-slate-800">Memuat Acara...</h1>
          <p id="header-organizer" class="text-xs md:text-sm font-semibold accent-text mt-0.5">-</p>
        </div>
      </div>

      <div class="neu-inset p-1.5 flex gap-2 shrink-0">
        <button id="tab-pengunjung" onclick="switchView('pengunjung')" class="px-4 py-2 rounded-xl text-sm font-semibold transition-all neu-btn-accent">
          Form Pengunjung
        </button>
        <button id="tab-admin" onclick="switchView('admin')" class="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 transition-all">
          Dashboard Admin
        </button>
      </div>
    </header>

    <!-- ================= VIEW 1: DASHBOARD PENGUNJUNG ================= -->
    <main id="view-pengunjung" class="fade-slide max-w-2xl mx-auto">
      <div class="neu-card p-6 md:p-8">
        <!-- Info Tanggal & Tempat -->
        <div class="flex flex-wrap gap-4 justify-between items-center pb-5 mb-6 border-b border-slate-400/20 text-sm text-slate-600">
          <div>📅 Tanggal: <strong id="info-date" class="text-slate-800">-</strong></div>
          <div>📍 Tempat: <strong id="info-location" class="text-slate-800">-</strong></div>
        </div>

        <!-- Banner Validasi Jarak GPS (Aktif jika acara mengaktifkan Geofencing) -->
        <div id="gps-banner" class="hidden mb-6 p-4 rounded-2xl border text-xs">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div id="gps-status-title" class="font-bold text-sm">Mendeteksi Lokasi GPS...</div>
              <div id="gps-status-desc" class="mt-0.5 opacity-90">Pastikan izin lokasi (GPS) di browser Anda aktif.</div>
            </div>
            <button type="button" onclick="checkUserLocation()" class="neu-btn px-3 py-1.5 font-semibold shrink-0">
              🔄 Cek Ulang
            </button>
          </div>
        </div>

        <form id="form-absensi" class="space-y-5">
          <!-- Field 1: Instansi / Lembaga (Dinamis) -->
          <div id="wrap-instansi">
            <label id="lbl-instansi" class="block text-sm font-semibold text-slate-700 mb-2">Asal Lembaga / Instansi *</label>
            <div id="input-instansi-container"></div>
          </div>

          <!-- Field 2: Nama Lengkap (Selalu Aktif) -->
          <div>
            <label class="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap & Gelar *</label>
            <input type="text" id="field-nama" required placeholder="Contoh: Drs. H. Ahmad Fauzi, M.Pd." class="neu-inset w-full px-4 py-3.5 text-sm" />
          </div>

          <!-- Field 3: Jabatan / Peran (Dinamis) -->
          <div id="wrap-jabatan">
            <label id="lbl-jabatan" class="block text-sm font-semibold text-slate-700 mb-2">Jabatan *</label>
            <div id="input-jabatan-container"></div>
          </div>

          <!-- Field 4: NIP / NIK (Opsional via Customizer) -->
          <div id="wrap-nip" class="hidden">
            <label class="block text-sm font-semibold text-slate-700 mb-2">NIP / NUPTK / NIK</label>
            <input type="text" id="field-nip" placeholder="Masukkan nomor identitas" class="neu-inset w-full px-4 py-3.5 text-sm" />
          </div>

          <!-- Field 5: Nomor HP / WhatsApp (Opsional via Customizer) -->
          <div id="wrap-phone" class="hidden">
            <label class="block text-sm font-semibold text-slate-700 mb-2">Nomor WhatsApp / HP</label>
            <input type="tel" id="field-phone" placeholder="08xxxxxxxxxx" class="neu-inset w-full px-4 py-3.5 text-sm" />
          </div>

          <!-- Field 6: Live Camera Selfie (Absen Wajah) -->
          <div id="wrap-selfie" class="hidden">
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">Foto Wajah Kehadiran (Selfie Kamera) *</label>
              <button type="button" id="btn-retake-selfie" onclick="startCamera()" class="hidden neu-btn px-3 py-1 text-xs font-semibold text-rose-600">
                Ulangi Foto
              </button>
            </div>
            <div class="neu-inset p-3 bg-white/60 text-center">
              <video id="camera-video" autoplay playsinline class="hidden w-full max-h-64 rounded-xl object-cover mx-auto bg-slate-900"></video>
              <img id="selfie-preview" src="" alt="Hasil Selfie" class="hidden w-48 h-48 rounded-2xl object-cover mx-auto shadow" />
              <div id="camera-placeholder" class="py-6">
                <button type="button" onclick="startCamera()" class="neu-btn px-4 py-2.5 text-xs font-bold accent-text">
                  📷 Buka Kamera Depan
                </button>
              </div>
              <button type="button" id="btn-snap-selfie" onclick="captureSelfie()" class="hidden mt-3 neu-btn-accent px-5 py-2 text-xs font-bold">
                📸 Ambil Foto Wajah
              </button>
            </div>
          </div>

          <!-- Field 7: Tanda Tangan Digital -->
          <div id="wrap-ttd">
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">Tanda Tangan Digital *</label>
              <button type="button" onclick="clearCanvas()" class="neu-btn px-3 py-1 text-xs font-semibold text-rose-600">
                Ulangi TTD
              </button>
            </div>
            <div class="neu-inset p-2 bg-white/70">
              <canvas id="sig-canvas" class="w-full h-44 rounded-xl cursor-crosshair touch-none"></canvas>
            </div>
          </div>

          <button type="submit" id="btn-submit" class="neu-btn-accent w-full py-3.5 font-bold text-base tracking-wide">
            Simpan Daftar Kehadiran
          </button>
        </form>
      </div>
    </main>

    <!-- ================= VIEW 2: DASHBOARD ADMIN (WORDPRESS-STYLE CMS) ================= -->
    <section id="view-admin" class="hidden fade-slide">
      <!-- Login PIN Box -->
      <div id="admin-login-box" class="neu-card p-8 max-w-md mx-auto text-center">
        <div class="w-14 h-14 rounded-2xl accent-badge flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          🔒
        </div>
        <h2 class="text-xl font-bold text-slate-800 mb-1">Panel Kontrol Admin</h2>
        <p class="text-sm text-slate-500 mb-6">Kelola daftar hadir, acara, dan kustomisasi form</p>
        <input type="password" id="admin-pin-input" placeholder="Masukkan PIN Admin" class="neu-inset w-full px-4 py-3 text-center text-lg tracking-widest mb-4" />
        <button onclick="loginAdmin()" class="neu-btn-accent w-full py-3 font-semibold">Masuk Dashboard</button>
      </div>

      <!-- Konten Utama Admin -->
      <div id="admin-panel" class="hidden space-y-6">
        
        <!-- Kop Surat Resmi (Hanya muncul saat Print/PDF) -->
        <div class="print-only mb-5">
          <div class="flex items-center justify-center gap-4 border-b-4 border-double border-slate-900 pb-3">
            <img id="print-logo" src="" alt="Logo" class="hidden w-16 h-16 object-contain" />
            <div class="text-center">
              <h2 id="print-kop-top" class="text-base font-bold uppercase leading-snug">KEMENTERIAN AGAMA KABUPATEN JEMBER</h2>
              <h3 id="print-organizer" class="text-lg font-bold uppercase leading-snug">-</h3>
              <p id="print-address" class="text-xs mt-0.5">-</p>
            </div>
          </div>
          <div class="text-center mt-4">
            <div class="text-sm font-bold underline uppercase" id="print-title">DAFTAR HADIR KEGIATAN</div>
            <div class="text-xs mt-1">Tanggal: <span id="print-date">-</span> | Tempat: <span id="print-location">-</span></div>
          </div>
        </div>

        <!-- Bar Pemilih Acara & Navigasi Sub-Tab Admin -->
        <div class="neu-card p-5 flex flex-col md:flex-row justify-between items-center gap-4 no-print">
          <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span class="text-xs font-bold text-slate-500">Acara Dikelola:</span>
            <select id="admin-event-selector" onchange="switchManagedEvent()" class="neu-inset px-3 py-2 text-xs font-bold text-slate-800 flex-1 md:w-64"></select>
            <button onclick="createNewEventPrompt()" class="neu-btn px-3 py-2 text-xs font-bold accent-text" title="Buat Acara Baru">
              + Acara Baru
            </button>
          </div>

          <div class="flex gap-2 shrink-0">
            <button id="subtab-rekap" onclick="switchAdminSubTab('rekap')" class="px-3.5 py-2 rounded-xl text-xs font-bold neu-btn-accent">
              📋 Rekap Kehadiran
            </button>
            <button id="subtab-customizer" onclick="switchAdminSubTab('customizer')" class="px-3.5 py-2 rounded-xl text-xs font-bold neu-btn text-slate-700">
              🎛️ Customizer Form & Acara
            </button>
          </div>
        </div>

        <!-- SUB-TAB A: REKAP KEHADIRAN -->
        <div id="admin-sub-rekap" class="space-y-6">
          <div class="grid grid-cols-2 md:grid-cols-3 gap-4 no-print">
            <div class="neu-card p-4 text-center">
              <p class="text-xs text-slate-500">Total Peserta Hadir</p>
              <p id="stat-total" class="text-2xl font-bold accent-text mt-1">0</p>
            </div>
            <div class="neu-card p-4 text-center">
              <p class="text-xs text-slate-500">Status Acara Ini</p>
              <div id="active-status-area" class="mt-1.5"></div>
            </div>
            <div class="neu-card p-4 col-span-2 md:col-span-1 flex flex-col justify-center gap-2">
              <button onclick="window.print()" class="neu-btn-accent py-2 px-3 text-xs font-semibold">🖨️ Cetak / Simpan PDF</button>
              <button onclick="exportCSV()" class="neu-btn py-2 px-3 text-xs font-semibold accent-text">📥 Export Excel (CSV)</button>
            </div>
          </div>

          <div class="neu-card p-6 overflow-x-auto">
            <h3 class="font-bold text-lg text-slate-800 mb-4 no-print">Daftar Peserta Hadir</h3>
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr id="table-head-row" class="border-b-2 border-slate-400/30 text-slate-800 bg-white/40"></tr>
              </thead>
              <tbody id="table-body" class="divide-y divide-slate-300/50"></tbody>
            </table>
          </div>
        </div>

        <!-- SUB-TAB B: WORDPRESS-STYLE CUSTOMIZER -->
        <div id="admin-sub-customizer" class="hidden space-y-6 no-print">
          <div class="neu-card p-6 space-y-6">
            <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-400/20 pb-4">
              <div>
                <h3 class="font-bold text-lg text-slate-800">Customizer Tampilan & Modul Kehadiran</h3>
                <p class="text-xs text-slate-500">Atur header, tema warna, serta aktif/nonaktifkan kolom formulir untuk acara ini.</p>
              </div>
              <button onclick="deleteCurrentEvent()" class="neu-btn px-3 py-1.5 text-xs font-semibold text-rose-600">
                🗑️ Hapus Acara Ini
              </button>
            </div>

            <!-- 1. Identitas Header & Tema -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Judul Acara</label>
                <input type="text" id="cust-title" class="neu-inset w-full px-4 py-2.5" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Instansi Penyelenggara</label>
                <input type="text" id="cust-organizer" class="neu-inset w-full px-4 py-2.5" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Baris Atas Kop Surat (Cetak)</label>
                <input type="text" id="cust-kop-top" class="neu-inset w-full px-4 py-2.5" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Alamat Kop Surat (Cetak)</label>
                <input type="text" id="cust-kop-address" class="neu-inset w-full px-4 py-2.5" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Tanggal Pelaksanaan</label>
                <input type="date" id="cust-date" class="neu-inset w-full px-4 py-2.5" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Tempat Kegiatan</label>
                <input type="text" id="cust-location" class="neu-inset w-full px-4 py-2.5" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Tema Warna Neumorphism</label>
                <select id="cust-theme" class="neu-inset w-full px-4 py-2.5">
                  <option value="emerald">Hijau Emerald (Default Madrasah)</option>
                  <option value="teal">Hijau Tosca / Teal</option>
                  <option value="blue">Biru Profesional</option>
                  <option value="amber">Emas / Cokelat Hangat</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">Ganti PIN Admin (Opsional)</label>
                <input type="text" id="cust-pin" placeholder="Kosongkan jika tidak diubah" class="neu-inset w-full px-4 py-2.5" />
              </div>
            </div>

            <!-- Upload Logo Auto-Transparent PNG -->
            <div class="p-4 rounded-2xl bg-white/50 border border-slate-300/60 flex flex-col sm:flex-row items-center gap-4">
              <div class="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center p-1.5 shrink-0">
                <img id="cust-logo-preview" src="" class="hidden max-w-full max-h-full object-contain" />
                <span id="cust-logo-placeholder" class="text-[11px] text-slate-400 text-center">No Logo</span>
              </div>
              <div class="flex-1 text-center sm:text-left">
                <label class="block text-xs font-bold text-slate-700 mb-1">Logo Acara (Otomatis PNG Transparan)</label>
                <input type="file" accept="image/*" onchange="processLogoToTransparentPNG(event)" class="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-600 file:text-white cursor-pointer" />
              </div>
            </div>

            <!-- 2. Sakelar Modul Kehadiran (On/Off) -->
            <div class="border-t border-slate-400/20 pt-5">
              <h4 class="font-bold text-sm text-slate-800 mb-3">Modul & Kolom Formulir Pengunjung</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                  <div>
                    <div class="font-bold text-slate-800">📷 Absen Foto Wajah (Selfie Live)</div>
                    <div class="text-slate-500">Kamera depan langsung (kompresi ringan)</div>
                  </div>
                  <label class="wp-switch">
                    <input type="checkbox" id="tog-selfie" />
                    <span class="wp-slider"></span>
                  </label>
                </div>

                <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                  <div>
                    <div class="font-bold text-slate-800">✍️ Tanda Tangan Digital</div>
                    <div class="text-slate-500">Canvas tanda tangan layar sentuh</div>
                  </div>
                  <label class="wp-switch">
                    <input type="checkbox" id="tog-ttd" />
                    <span class="wp-slider"></span>
                  </label>
                </div>

                <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                  <div>
                    <div class="font-bold text-slate-800">🆔 Kolom NIP / NUPTK / NIK</div>
                    <div class="text-slate-500">Tampilkan input nomor identitas</div>
                  </div>
                  <label class="wp-switch">
                    <input type="checkbox" id="tog-nip" />
                    <span class="wp-slider"></span>
                  </label>
                </div>

                <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                  <div>
                    <div class="font-bold text-slate-800">📱 Kolom Nomor WhatsApp / HP</div>
                    <div class="text-slate-500">Tampilkan input kontak peserta</div>
                  </div>
                  <label class="wp-switch">
                    <input type="checkbox" id="tog-phone" />
                    <span class="wp-slider"></span>
                  </label>
                </div>
              </div>
            </div>

            <!-- 3. Pengaturan Kolom Instansi & Jabatan -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-400/20 pt-5 text-xs">
              <div class="p-4 rounded-2xl bg-white/40 space-y-2.5">
                <div class="font-bold text-sm text-slate-800">Pengaturan Kolom 1 (Asal Lembaga / Kelas)</div>
                <select id="cust-instansi-mode" class="neu-inset w-full px-3 py-2">
                  <option value="dropdown">Pilihan Dropdown (Daftar Khusus)</option>
                  <option value="text">Ketik Teks Bebas</option>
                  <option value="hidden">Sembunyikan Kolom Ini</option>
                </select>
                <input type="text" id="cust-instansi-label" placeholder="Label Kolom (misal: Asal Lembaga / Kelas)" class="neu-inset w-full px-3 py-2" />
                <textarea id="cust-instansi-options" rows="3" placeholder="Daftar pilihan dipisah koma (contoh: Kelas 7A, Kelas 7B, Kelas 8A)" class="neu-inset w-full p-2.5"></textarea>
              </div>

              <div class="p-4 rounded-2xl bg-white/40 space-y-2.5">
                <div class="font-bold text-sm text-slate-800">Pengaturan Kolom 2 (Jabatan / Unsur)</div>
                <select id="cust-jabatan-mode" class="neu-inset w-full px-3 py-2">
                  <option value="dropdown">Pilihan Dropdown (Daftar Khusus)</option>
                  <option value="text">Ketik Teks Bebas</option>
                  <option value="hidden">Sembunyikan Kolom Ini</option>
                </select>
                <input type="text" id="cust-jabatan-label" placeholder="Label Kolom (misal: Jabatan / Status)" class="neu-inset w-full px-3 py-2" />
                <textarea id="cust-jabatan-options" rows="3" placeholder="Daftar pilihan dipisah koma (contoh: Guru, Wali Murid, Tamu)" class="neu-inset w-full p-2.5"></textarea>
              </div>
            </div>

            <!-- 4. Pengaturan Validasi Jarak GPS (Geofencing) -->
            <div class="p-4 rounded-2xl bg-white/50 border border-slate-300/60 space-y-3 text-xs">
              <div class="flex justify-between items-center">
                <div>
                  <div class="font-bold text-sm text-slate-800">📍 Pembatasan Jarak Lokasi (GPS Geofencing)</div>
                  <div class="text-slate-500">Kunci tombol absen jika peserta berada di luar radius lokasi acara.</div>
                </div>
                <label class="wp-switch">
                  <input type="checkbox" id="tog-gps" />
                  <span class="wp-slider"></span>
                </label>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2">
                <input type="text" id="cust-lat" placeholder="Latitude" class="neu-inset px-3 py-2" />
                <input type="text" id="cust-lng" placeholder="Longitude" class="neu-inset px-3 py-2" />
                <input type="number" id="cust-radius" placeholder="Radius (Meter)" class="neu-inset px-3 py-2" />
                <button type="button" onclick="captureEventGPS()" class="neu-btn px-3 py-2 font-bold accent-text">
                  📌 Ambil Lokasi Saya
                </button>
              </div>
            </div>

            <button onclick="saveEventCustomization()" class="neu-btn-accent w-full py-3.5 font-bold text-sm">
              💾 Simpan Semua Pengaturan Acara
            </button>
          </div>
        </div>

      </div>
    </section>
  </div>

  <script>
    let activeEvent = null;
    let currentPin = '';
    let allEvents = [];
    let managedEventId = null;
    let currentAttendances = [];
    let editLogoBase64 = '';

    // State Kamera & GPS Pengunjung
    let cameraStream = null;
    let capturedSelfieBase64 = '';
    let userDistanceMeters = null;
    let isLocationValid = true;

    // State Canvas TTD
    let isDrawing = false;
    let hasSigned = false;

    // ================= INISIALISASI PENGUNJUNG =================
    async function loadActiveEvent() {
      const res = await fetch('/api/active-event');
      activeEvent = await res.json();
      if (!activeEvent) return;

      // Terapkan Tema & Header
      document.body.setAttribute('data-theme', activeEvent.theme_color || 'emerald');
      document.getElementById('header-title').innerText = activeEvent.title;
      document.getElementById('header-organizer').innerText = activeEvent.organizer;
      document.getElementById('info-date').innerText = activeEvent.event_date;
      document.getElementById('info-location').innerText = activeEvent.location_name;

      const hLogo = document.getElementById('header-logo');
      if (activeEvent.logo_base64) {
        hLogo.src = activeEvent.logo_base64;
        hLogo.classList.remove('hidden');
      } else {
        hLogo.classList.add('hidden');
      }

      // Render Kolom Instansi Dinamis
      const wrapInst = document.getElementById('wrap-instansi');
      const contInst = document.getElementById('input-instansi-container');
      document.getElementById('lbl-instansi').innerText = (activeEvent.instansi_label || 'Asal Lembaga') + ' *';
      if (activeEvent.instansi_mode === 'hidden') {
        wrapInst.classList.add('hidden');
      } else {
        wrapInst.classList.remove('hidden');
        if (activeEvent.instansi_mode === 'dropdown') {
          const opts = (activeEvent.instansi_options || '').split(',').map(s => s.trim()).filter(Boolean);
          contInst.innerHTML = \`<select id="field-instansi" required class="neu-inset w-full px-4 py-3.5 text-sm font-medium">
            <option value="">-- Pilih \${activeEvent.instansi_label} --</option>
            \${opts.map(o => \`<option value="\${o}">\${o}</option>\`).join('')}
          </select>\`;
        } else {
          contInst.innerHTML = \`<input type="text" id="field-instansi" required placeholder="Masukkan \${activeEvent.instansi_label}" class="neu-inset w-full px-4 py-3.5 text-sm" />\`;
        }
      }

      // Render Kolom Jabatan Dinamis
      const wrapJab = document.getElementById('wrap-jabatan');
      const contJab = document.getElementById('input-jabatan-container');
      document.getElementById('lbl-jabatan').innerText = (activeEvent.jabatan_label || 'Jabatan') + ' *';
      if (activeEvent.jabatan_mode === 'hidden') {
        wrapJab.classList.add('hidden');
      } else {
        wrapJab.classList.remove('hidden');
        if (activeEvent.jabatan_mode === 'dropdown') {
          const opts = (activeEvent.jabatan_options || '').split(',').map(s => s.trim()).filter(Boolean);
          contJab.innerHTML = \`<select id="field-jabatan" required class="neu-inset w-full px-4 py-3.5 text-sm font-medium">
            <option value="">-- Pilih \${activeEvent.jabatan_label} --</option>
            \${opts.map(o => \`<option value="\${o}">\${o}</option>\`).join('')}
          </select>\`;
        } else {
          contJab.innerHTML = \`<input type="text" id="field-jabatan" required placeholder="Masukkan \${activeEvent.jabatan_label}" class="neu-inset w-full px-4 py-3.5 text-sm" />\`;
        }
      }

      // Sakelar Modul Lainnya
      document.getElementById('wrap-nip').classList.toggle('hidden', !activeEvent.show_nip);
      document.getElementById('wrap-phone').classList.toggle('hidden', !activeEvent.show_phone);
      document.getElementById('wrap-selfie').classList.toggle('hidden', !activeEvent.show_selfie);
      document.getElementById('wrap-ttd').classList.toggle('hidden', !activeEvent.show_ttd);
      if (activeEvent.show_ttd) setTimeout(resizeCanvas, 150);

      // Cek Geofencing GPS
      if (activeEvent.gps_enabled) {
        document.getElementById('gps-banner').classList.remove('hidden');
        checkUserLocation();
      } else {
        document.getElementById('gps-banner').classList.add('hidden');
        isLocationValid = true;
        document.getElementById('btn-submit').disabled = false;
      }
    }
    loadActiveEvent();

    // ================= VALIDASI JARAK GPS (HAVERSINE) =================
    function calculateHaversine(lat1, lon1, lat2, lon2) {
      const R = 6371e3; // meter
      const p1 = lat1 * Math.PI / 180;
      const p2 = lat2 * Math.PI / 180;
      const dp = (lat2 - lat1) * Math.PI / 180;
      const dl = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dp/2) * Math.sin(dp/2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl/2) * Math.sin(dl/2);
      return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function checkUserLocation() {
      const banner = document.getElementById('gps-banner');
      const title = document.getElementById('gps-status-title');
      const desc = document.getElementById('gps-status-desc');
      const btn = document.getElementById('btn-submit');

      banner.className = 'mb-6 p-4 rounded-2xl border text-xs bg-amber-50 border-amber-300 text-amber-900';
      title.innerText = '📡 Mendeteksi posisi GPS Anda...';
      btn.disabled = true;

      if (!navigator.geolocation) {
        title.innerText = '❌ Browser tidak mendukung GPS';
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const dist = calculateHaversine(
            pos.coords.latitude,
            pos.coords.longitude,
            activeEvent.gps_lat,
            activeEvent.gps_lng
          );
          userDistanceMeters = dist;
          const maxRad = activeEvent.gps_radius_meters || 100;

          if (dist <= maxRad) {
            isLocationValid = true;
            btn.disabled = false;
            banner.className = 'mb-6 p-4 rounded-2xl border text-xs bg-emerald-50 border-emerald-400 text-emerald-900';
            title.innerText = \`✅ Lokasi Terverifikasi (\${dist} meter dari lokasi acara)\`;
            desc.innerText = \`Anda berada di dalam radius yang diizinkan (maksimal \${maxRad} meter).\`;
          } else {
            isLocationValid = false;
            btn.disabled = true;
            banner.className = 'mb-6 p-4 rounded-2xl border text-xs bg-rose-50 border-rose-400 text-rose-900';
            title.innerText = \`⛔ Di Luar Area Acara (\${dist} meter dari lokasi)\`;
            desc.innerText = \`Presensi hanya dapat diisi dalam radius maksimal \${maxRad} meter dari titik acara.\`;
          }
        },
        () => {
          title.innerText = '⚠️ Izin Lokasi Ditolak';
          desc.innerText = 'Aktifkan GPS dan izinkan akses lokasi pada browser, lalu tekan Cek Ulang.';
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }

    // ================= KAMERA SELFIE (KOMPRESI RINGAN KE D1) =================
    async function startCamera() {
      capturedSelfieBase64 = '';
      document.getElementById('selfie-preview').classList.add('hidden');
      document.getElementById('btn-retake-selfie').classList.add('hidden');
      document.getElementById('camera-placeholder').classList.add('hidden');

      const video = document.getElementById('camera-video');
      video.classList.remove('hidden');
      document.getElementById('btn-snap-selfie').classList.remove('hidden');

      try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 480 } },
          audio: false
        });
        video.srcObject = cameraStream;
      } catch (err) {
        alert('Tidak dapat mengakses kamera. Pastikan izin kamera diaktifkan.');
      }
    }

    function captureSelfie() {
      const video = document.getElementById('camera-video');
      const snapCanvas = document.createElement('canvas');
      snapCanvas.width = 300;
      snapCanvas.height = 300;
      const sCtx = snapCanvas.getContext('2d');

      // Crop persegi tengah & mirror
      const minSide = Math.min(video.videoWidth, video.videoHeight);
      const sx = (video.videoWidth - minSide) / 2;
      const sy = (video.videoHeight - minSide) / 2;
      sCtx.translate(300, 0);
      sCtx.scale(-1, 1);
      sCtx.drawImage(video, sx, sy, minSide, minSide, 0, 0, 300, 300);

      // Kompresi JPEG 70% (~12-16 KB per foto)
      capturedSelfieBase64 = snapCanvas.toDataURL('image/jpeg', 0.7);

      if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
      }

      video.classList.add('hidden');
      document.getElementById('btn-snap-selfie').classList.add('hidden');
      const prev = document.getElementById('selfie-preview');
      prev.src = capturedSelfieBase64;
      prev.classList.remove('hidden');
      document.getElementById('btn-retake-selfie').classList.remove('hidden');
    }

    // ================= CANVAS TANDA TANGAN =================
    const canvas = document.getElementById('sig-canvas');
    const ctx = canvas.getContext('2d');
    function resizeCanvas() {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      ctx.scale(ratio, ratio);
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#0f172a';
    }
    window.addEventListener('resize', resizeCanvas);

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

    // ================= SUBMIT KEHADIRAN =================
    document.getElementById('form-absensi').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (activeEvent.gps_enabled && !isLocationValid) {
        return alert('Anda berada di luar radius lokasi acara.');
      }
      if (activeEvent.show_selfie && !capturedSelfieBase64) {
        return alert('Mohon ambil foto wajah terlebih dahulu.');
      }
      if (activeEvent.show_ttd && !hasSigned) {
        return alert('Mohon bubuhkan tanda tangan digital terlebih dahulu.');
      }

      const btn = document.getElementById('btn-submit');
      btn.disabled = true;
      btn.innerText = 'Menyimpan...';

      const payload = {
        event_id: activeEvent.id,
        nama: document.getElementById('field-nama').value,
        instansi: document.getElementById('field-instansi')?.value || '-',
        jabatan: document.getElementById('field-jabatan')?.value || '-',
        nip: document.getElementById('field-nip')?.value || '-',
        phone: document.getElementById('field-phone')?.value || '-',
        ttd_base64: activeEvent.show_ttd ? canvas.toDataURL('image/png') : '',
        selfie_base64: activeEvent.show_selfie ? capturedSelfieBase64 : '',
        distance_meters: userDistanceMeters
      };

      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        alert('Terima kasih! Kehadiran Anda berhasil dicatat.');
        document.getElementById('form-absensi').reset();
        clearCanvas();
        capturedSelfieBase64 = '';
        document.getElementById('selfie-preview').classList.add('hidden');
        document.getElementById('btn-retake-selfie').classList.add('hidden');
        document.getElementById('camera-placeholder').classList.remove('hidden');
      } else {
        alert(data.error || 'Gagal menyimpan kehadiran.');
      }
      btn.disabled = false;
      btn.innerText = 'Simpan Daftar Kehadiran';
    });

    // ================= NAVIGASI TAB UTAMA =================
    function switchView(view) {
      const vP = document.getElementById('view-pengunjung');
      const vA = document.getElementById('view-admin');
      const tP = document.getElementById('tab-pengunjung');
      const tA = document.getElementById('tab-admin');

      if (view === 'pengunjung') {
        vP.classList.remove('hidden');
        vA.classList.add('hidden');
        tP.className = 'px-4 py-2 rounded-xl text-sm font-semibold transition-all neu-btn-accent';
        tA.className = 'px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 transition-all';
        loadActiveEvent();
      } else {
        vP.classList.add('hidden');
        vA.classList.remove('hidden');
        tA.className = 'px-4 py-2 rounded-xl text-sm font-semibold transition-all neu-btn-accent';
        tP.className = 'px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 transition-all';
      }
    }

    // ================= DASHBOARD ADMIN & WORDPRESS CUSTOMIZER =================
    async function loginAdmin() {
      const pin = document.getElementById('admin-pin-input').value;
      const res = await fetch('/api/admin/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin })
      });

      if (!res.ok) return alert('PIN Admin salah!');
      const data = await res.json();
      currentPin = pin;
      allEvents = data.events;
      managedEventId = data.active_event_id;
      currentAttendances = data.attendances;

      document.getElementById('admin-login-box').classList.add('hidden');
      document.getElementById('admin-panel').classList.remove('hidden');

      renderEventSelector();
      loadEventIntoAdminUI(managedEventId, currentAttendances);
    }

    function renderEventSelector() {
      const sel = document.getElementById('admin-event-selector');
      sel.innerHTML = allEvents.map(ev => \`
        <option value="\${ev.id}" \${ev.id === managedEventId ? 'selected' : ''}>
          \${ev.title} \${ev.id === activeEvent?.id ? '(AKTIF)' : ''}
        </option>
      \`).join('');
    }

    async function switchManagedEvent() {
      managedEventId = Number(document.getElementById('admin-event-selector').value);
      const res = await fetch('/api/admin/attendances/' + managedEventId, {
        headers: { 'x-admin-pin': currentPin }
      });
      currentAttendances = await res.json();
      loadEventIntoAdminUI(managedEventId, currentAttendances);
    }

    function loadEventIntoAdminUI(eventId, rows) {
      const ev = allEvents.find(e => e.id === eventId);
      if (!ev) return;

      // Update Status Aktif
      const statusArea = document.getElementById('active-status-area');
      if (ev.id === activeEvent?.id) {
        statusArea.innerHTML = '<span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white">● Tampil di Pengunjung</span>';
      } else {
        statusArea.innerHTML = \`<button onclick="activateEvent(\${ev.id})" class="neu-btn px-3 py-1 text-xs font-bold accent-text">Aktifkan Acara Ini</button>\`;
      }

      // Isi Form Customizer
      document.getElementById('cust-title').value = ev.title;
      document.getElementById('cust-organizer').value = ev.organizer;
      document.getElementById('cust-kop-top').value = ev.kop_header_top || '';
      document.getElementById('cust-kop-address').value = ev.kop_address || '';
      document.getElementById('cust-date').value = ev.event_date;
      document.getElementById('cust-location').value = ev.location_name;
      document.getElementById('cust-theme').value = ev.theme_color || 'emerald';

      editLogoBase64 = ev.logo_base64 || '';
      const prev = document.getElementById('cust-logo-preview');
      const place = document.getElementById('cust-logo-placeholder');
      if (editLogoBase64) {
        prev.src = editLogoBase64;
        prev.classList.remove('hidden');
        place.classList.add('hidden');
      } else {
        prev.classList.add('hidden');
        place.classList.remove('hidden');
      }

      document.getElementById('tog-selfie').checked = !!ev.show_selfie;
      document.getElementById('tog-ttd').checked = !!ev.show_ttd;
      document.getElementById('tog-nip').checked = !!ev.show_nip;
      document.getElementById('tog-phone').checked = !!ev.show_phone;

      document.getElementById('cust-instansi-mode').value = ev.instansi_mode || 'dropdown';
      document.getElementById('cust-instansi-label').value = ev.instansi_label || '';
      document.getElementById('cust-instansi-options').value = ev.instansi_options || '';

      document.getElementById('cust-jabatan-mode').value = ev.jabatan_mode || 'dropdown';
      document.getElementById('cust-jabatan-label').value = ev.jabatan_label || '';
      document.getElementById('cust-jabatan-options').value = ev.jabatan_options || '';

      document.getElementById('tog-gps').checked = !!ev.gps_enabled;
      document.getElementById('cust-lat').value = ev.gps_lat || '';
      document.getElementById('cust-lng').value = ev.gps_lng || '';
      document.getElementById('cust-radius').value = ev.gps_radius_meters || 100;

      // Update Kop Cetak
      document.getElementById('print-kop-top').innerText = ev.kop_header_top || '';
      document.getElementById('print-organizer').innerText = ev.organizer;
      document.getElementById('print-address').innerText = ev.kop_address || '';
      document.getElementById('print-title').innerText = 'DAFTAR HADIR ' + ev.title;
      document.getElementById('print-date').innerText = ev.event_date;
      document.getElementById('print-location').innerText = ev.location_name;
      const pLogo = document.getElementById('print-logo');
      if (ev.logo_base64) {
        pLogo.src = ev.logo_base64;
        pLogo.classList.remove('hidden');
      } else {
        pLogo.classList.add('hidden');
      }

      // Render Tabel Dinamis
      document.getElementById('stat-total').innerText = rows.length;
      const headRow = document.getElementById('table-head-row');
      headRow.innerHTML = \`
        <th class="py-2.5 px-2 text-center w-10">No</th>
        <th class="py-2.5 px-2">Nama Lengkap</th>
        \${ev.instansi_mode !== 'hidden' ? \`<th class="py-2.5 px-2">\${ev.instansi_label}</th>\` : ''}
        \${ev.jabatan_mode !== 'hidden' ? \`<th class="py-2.5 px-2">\${ev.jabatan_label}</th>\` : ''}
        \${ev.show_selfie ? '<th class="py-2.5 px-2 text-center">Foto Wajah</th>' : ''}
        \${ev.show_ttd ? '<th class="py-2.5 px-2 text-center">Tanda Tangan</th>' : ''}
        <th class="py-2.5 px-2 text-center no-print">Aksi</th>
      \`;

      const tbody = document.getElementById('table-body');
      tbody.innerHTML = rows.map((r, i) => \`
        <tr>
          <td class="py-2 px-2 text-center">\${i + 1}</td>
          <td class="py-2 px-2">
            <div class="font-bold text-slate-800">\${r.nama}</div>
            \${r.distance_meters !== null ? \`<div class="text-[11px] text-emerald-700 no-print">📍 Jarak: \${r.distance_meters}m</div>\` : ''}
          </td>
          \${ev.instansi_mode !== 'hidden' ? \`<td class="py-2 px-2">\${r.instansi}</td>\` : ''}
          \${ev.jabatan_mode !== 'hidden' ? \`<td class="py-2 px-2">\${r.jabatan}</td>\` : ''}
          \${ev.show_selfie ? \`<td class="py-2 px-2 text-center"><img src="\${r.selfie_base64}" class="w-12 h-12 rounded-lg object-cover mx-auto" /></td>\` : ''}
          \${ev.show_ttd ? \`<td class="py-2 px-2 text-center"><img src="\${r.ttd_base64}" class="h-10 mx-auto object-contain" /></td>\` : ''}
          <td class="py-2 px-2 text-center no-print">
            <button onclick="deleteAttendance(\${r.id})" class="text-xs text-rose-600 font-semibold hover:underline">Hapus</button>
          </td>
        </tr>
      \`).join('');
    }

    function switchAdminSubTab(tab) {
      const rBox = document.getElementById('admin-sub-rekap');
      const cBox = document.getElementById('admin-sub-customizer');
      const bR = document.getElementById('subtab-rekap');
      const bC = document.getElementById('subtab-customizer');

      if (tab === 'rekap') {
        rBox.classList.remove('hidden');
        cBox.classList.add('hidden');
        bR.className = 'px-3.5 py-2 rounded-xl text-xs font-bold neu-btn-accent';
        bC.className = 'px-3.5 py-2 rounded-xl text-xs font-bold neu-btn text-slate-700';
      } else {
        rBox.classList.add('hidden');
        cBox.classList.remove('hidden');
        bC.className = 'px-3.5 py-2 rounded-xl text-xs font-bold neu-btn-accent';
        bR.className = 'px-3.5 py-2 rounded-xl text-xs font-bold neu-btn text-slate-700';
      }
    }

    async function createNewEventPrompt() {
      const title = prompt('Masukkan Nama Acara Baru (Contoh: Rapat Komite Madrasah):');
      if (!title) return;
      const res = await fetch('/api/admin/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-pin': currentPin },
        body: JSON.stringify({ title })
      });
      if (res.ok) {
        await loadActiveEvent();
        await loginAdmin();
        switchAdminSubTab('customizer');
      }
    }

    async function activateEvent(id) {
      await fetch('/api/admin/active-event/' + id, {
        method: 'PUT',
        headers: { 'x-admin-pin': currentPin }
      });
      await loadActiveEvent();
      renderEventSelector();
      loadEventIntoAdminUI(managedEventId, currentAttendances);
      alert('Acara berhasil diaktifkan untuk halaman pengunjung!');
    }

    function captureEventGPS() {
      if (!navigator.geolocation) return alert('Browser tidak mendukung GPS.');
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          document.getElementById('cust-lat').value = pos.coords.latitude.toFixed(6);
          document.getElementById('cust-lng').value = pos.coords.longitude.toFixed(6);
          alert('Koordinat lokasi acara berhasil diambil!');
        },
        () => alert('Gagal mengambil lokasi GPS. Pastikan izin lokasi aktif.'),
        { enableHighAccuracy: true }
      );
    }

    function processLogoToTransparentPNG(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const maxSize = 240;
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
          const isNearWhite = (idx) => data[idx] > 225 && data[idx + 1] > 225 && data[idx + 2] > 225;

          for (let x = 0; x < w; x++) queue.push(x, (h - 1) * w + x);
          for (let y = 0; y < h; y++) queue.push(y * w, y * w + (w - 1));

          while (queue.length > 0) {
            const pos = queue.pop();
            if (visited[pos]) continue;
            visited[pos] = 1;
            const pxIdx = pos * 4;
            if (isNearWhite(pxIdx)) {
              data[pxIdx + 3] = 0;
              const x = pos % w, y = Math.floor(pos / w);
              if (x > 0) queue.push(pos - 1);
              if (x < w - 1) queue.push(pos + 1);
              if (y > 0) queue.push(pos - w);
              if (y < h - 1) queue.push(pos + w);
            }
          }
          oCtx.putImageData(imgData, 0, 0);
          editLogoBase64 = offCanvas.toDataURL('image/png');
          const prev = document.getElementById('cust-logo-preview');
          prev.src = editLogoBase64;
          prev.classList.remove('hidden');
          document.getElementById('cust-logo-placeholder').classList.add('hidden');
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    async function saveEventCustomization() {
      const payload = {
        title: document.getElementById('cust-title').value,
        organizer: document.getElementById('cust-organizer').value,
        kop_header_top: document.getElementById('cust-kop-top').value,
        kop_address: document.getElementById('cust-kop-address').value,
        event_date: document.getElementById('cust-date').value,
        location_name: document.getElementById('cust-location').value,
        theme_color: document.getElementById('cust-theme').value,
        logo_base64: editLogoBase64,
        instansi_mode: document.getElementById('cust-instansi-mode').value,
        instansi_label: document.getElementById('cust-instansi-label').value,
        instansi_options: document.getElementById('cust-instansi-options').value,
        jabatan_mode: document.getElementById('cust-jabatan-mode').value,
        jabatan_label: document.getElementById('cust-jabatan-label').value,
        jabatan_options: document.getElementById('cust-jabatan-options').value,
        show_nip: document.getElementById('tog-nip').checked,
        show_phone: document.getElementById('tog-phone').checked,
        show_ttd: document.getElementById('tog-ttd').checked,
        show_selfie: document.getElementById('tog-selfie').checked,
        gps_enabled: document.getElementById('tog-gps').checked,
        gps_lat: document.getElementById('cust-lat').value,
        gps_lng: document.getElementById('cust-lng').value,
        gps_radius_meters: document.getElementById('cust-radius').value,
        new_pin: document.getElementById('cust-pin').value
      };

      const res = await fetch('/api/admin/events/' + managedEventId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-pin': currentPin },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        if (payload.new_pin && payload.new_pin.trim().length >= 4) {
          currentPin = payload.new_pin.trim();
        }
        alert('Kustomisasi acara berhasil disimpan!');
        await loadActiveEvent();
        await loginAdmin();
      }
    }

    async function deleteCurrentEvent() {
      if (allEvents.length <= 1) return alert('Minimal harus tersisa 1 acara.');
      if (!confirm('Hapus acara ini beserta seluruh data kehadirannya?')) return;
      await fetch('/api/admin/events/' + managedEventId, {
        method: 'DELETE',
        headers: { 'x-admin-pin': currentPin }
      });
      await loadActiveEvent();
      await loginAdmin();
    }

    async function deleteAttendance(id) {
      if (!confirm('Hapus data peserta ini?')) return;
      await fetch('/api/admin/attendance/' + id, {
        method: 'DELETE',
        headers: { 'x-admin-pin': currentPin }
      });
      switchManagedEvent();
    }

    function exportCSV() {
      let csv = 'No,Nama Lengkap,Lembaga/Instansi,Jabatan,NIP,No HP,Jarak GPS (m),Waktu Hadir\\n';
      currentAttendances.forEach((r, i) => {
        csv += \`\${i+1},"\${r.nama}","\${r.instansi}","\${r.jabatan}","\${r.nip}","\${r.phone}","\${r.distance_meters ?? '-'}","\${r.created_at}"\\n\`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Daftar_Hadir_Kegiatan.csv';
      a.click();
    }
  </script>
</body>
</html>`;
}
