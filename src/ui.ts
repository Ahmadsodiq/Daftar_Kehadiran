const SHARED_STYLES = `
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
      border: 1px solid rgba(100,116,139,0.35);
      transition: all 0.25s ease;
    }
    .neu-inset:focus {
      outline: none;
      box-shadow: inset 6px 6px 12px var(--shadow-dark), inset -6px -6px 12px var(--shadow-light), 0 0 0 2px var(--accent-1);
    }
    .neu-inset::placeholder {
      color: #64748b;
      opacity: 1;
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

    #qrcode-box img, #qrcode-box canvas {
      margin: 0 auto;
      border-radius: 12px;
    }

    .print-only { display: none; }
    @media print {
      .no-print { display: none !important; }
      .print-only { display: block !important; }
      body { background: white !important; padding: 0 !important; }
      .neu-card { box-shadow: none !important; border: none !important; background: white !important; padding: 0 !important; border-radius: 0 !important; }
      table { width: 100% !important; border-collapse: collapse !important; border-radius: 0 !important; page-break-inside: auto; }
      tr { page-break-inside: avoid !important; page-break-after: auto; }
      thead { display: table-header-group; }
      table, th, td { border: 1px solid #334155 !important; }
      #print-signature-block { page-break-inside: avoid !important; }
    }
  </style>
`;

export function renderVisitorHTML() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Daftar Hadir Kegiatan — E-Presensi Digital</title>
  <link id="event-favicon" rel="icon" type="image/png" href="data:," />
  ${SHARED_STYLES}
</head>
<body class="p-4 md:p-8" data-theme="emerald">
  <div class="max-w-2xl mx-auto">
    
    <header class="neu-card p-6 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div class="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <img id="header-logo" src="" alt="Logo Acara" class="hidden w-16 h-16 object-contain shrink-0 drop-shadow-sm" />
        <div>
          <div class="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1.5">
            <span class="px-3 py-1 text-xs font-semibold accent-badge rounded-full">
              E-Presensi Digital
            </span>
            <span id="kiosk-badge" class="hidden px-3 py-1 text-xs font-bold bg-amber-200/80 text-amber-900 rounded-full">
              🔒 Mode Kiosk Aktif
            </span>
          </div>
          <h1 id="header-title" class="text-xl md:text-2xl font-bold text-slate-800">Memuat Acara...</h1>
          <p id="header-organizer" class="text-xs md:text-sm font-semibold accent-text mt-0.5">-</p>
        </div>
      </div>

      <a id="admin-entry-link" href="/admin" class="neu-btn px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 shrink-0">
        ⚙️ Admin
      </a>
    </header>

    <main class="fade-slide">
      <div id="dual-event-switcher" class="hidden neu-card p-4 mb-6">
        <p class="text-xs font-bold text-slate-600 mb-2.5 text-center">📌 Terdapat 2 Kegiatan Aktif Hari Ini — Pilih Kegiatan yang Anda Ikuti:</p>
        <div id="dual-event-buttons" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
      </div>

      <div id="event-closed-box" class="hidden neu-card p-8 text-center space-y-3">
        <div class="w-16 h-16 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto text-3xl font-bold">
          ⏳
        </div>
        <h2 id="closed-title" class="text-xl font-bold text-slate-800">Daftar Hadir Ditutup / Nonaktif</h2>
        <p id="closed-desc" class="text-sm text-slate-600 max-w-md mx-auto">
          Sesi pengisian daftar hadir untuk kegiatan ini telah dinonaktifkan atau di luar jadwal jam buka.
        </p>
      </div>

      <div id="ticket-success-box" class="hidden neu-card p-6 md:p-8 text-center space-y-5 fade-slide">
        <div class="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-3xl font-bold">
          ✅
        </div>
        <div>
          <span id="ticket-code-badge" class="px-3 py-1 rounded-full text-xs font-mono font-bold accent-badge">HDR-0-0</span>
          <h2 class="text-xl font-bold text-slate-800 mt-2">Kehadiran Berhasil Tercatat!</h2>
          <p class="text-xs text-slate-500 mt-1">Simpan bukti kehadiran digital ini atau isi presensi untuk peserta berikutnya.</p>
        </div>

        <div class="neu-inset p-4 text-left text-xs space-y-2 bg-white/50">
          <div class="flex justify-between"><span class="text-slate-500">Nama Peserta:</span><strong id="tk-nama" class="text-slate-800">-</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Instansi / Lembaga:</span><strong id="tk-instansi" class="text-slate-800">-</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Jabatan:</span><strong id="tk-jabatan" class="text-slate-800">-</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Kegiatan:</span><strong id="tk-event" class="text-slate-800 text-right max-w-[60%]">-</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Waktu Tercatat:</span><strong id="tk-time" class="accent-text">-</strong></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <button type="button" onclick="downloadTicketImage(false)" class="neu-btn py-3 font-bold text-slate-800">
            🎟️ Unduh Kartu Bukti Hadir
          </button>
          <button type="button" id="btn-download-cert" onclick="downloadTicketImage(true)" class="hidden neu-btn-accent py-3 font-bold">
            🏆 Unduh E-Sertifikat PNG
          </button>
        </div>

        <button type="button" onclick="resetAfterTicket()" class="neu-btn w-full py-3 text-xs font-bold accent-text">
          ➕ Isi Daftar Hadir Peserta Lain
        </button>
      </div>

      <div id="visitor-form-card" class="neu-card p-6 md:p-8">
        <div class="flex flex-wrap gap-3 justify-between items-center pb-5 mb-6 border-b border-slate-400/20 text-xs sm:text-sm text-slate-600">
          <div>📅 Tanggal: <strong id="info-date" class="text-slate-800">-</strong></div>
          <div id="info-time-wrap" class="hidden">⏰ Jadwal: <strong id="info-time" class="accent-text">-</strong></div>
          <div>📍 Tempat: <strong id="info-location" class="text-slate-800">-</strong></div>
        </div>

        <div id="gps-banner" class="hidden mb-6 p-4 rounded-2xl border text-xs">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div id="gps-status-title" class="font-bold text-sm">Mendeteksi Lokasi GPS...</div>
              <div id="gps-status-desc" class="mt-0.5 opacity-90">Pastikan izin lokasi (GPS) di browser Anda aktif.</div>
            </div>
            <button type="button" onclick="checkUserLocation()" class="neu-btn px-4 py-2.5 font-semibold shrink-0">
              🔄 Cek Ulang
            </button>
          </div>
        </div>

        <form id="form-absensi" class="space-y-5">
          <div>
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">Nama Lengkap & Gelar <span class="text-rose-600">*</span></label>
              <span id="invited-hint-badge" class="hidden text-[11px] font-semibold accent-text">✨ Ketik nama untuk isi otomatis</span>
            </div>
            <input type="text" id="field-nama" list="invited-datalist" oninput="handleInvitedAutocomplete()" required placeholder="Contoh: Drs. H. Ahmad Fauzi, M.Pd." class="neu-inset w-full px-4 py-3.5 text-sm" />
            <datalist id="invited-datalist"></datalist>
          </div>

          <div id="wrap-instansi">
            <label id="lbl-instansi" class="block text-sm font-semibold text-slate-700 mb-2">Asal Lembaga / Instansi <span class="text-rose-600">*</span></label>
            <div id="input-instansi-container"></div>
          </div>

          <div id="wrap-jabatan">
            <label id="lbl-jabatan" class="block text-sm font-semibold text-slate-700 mb-2">Jabatan <span class="text-rose-600">*</span></label>
            <div id="input-jabatan-container"></div>
          </div>

          <div id="wrap-nip" class="hidden">
            <label class="block text-sm font-semibold text-slate-700 mb-2">NIP / NUPTK / NIK</label>
            <input type="text" id="field-nip" placeholder="Masukkan nomor identitas" class="neu-inset w-full px-4 py-3.5 text-sm" />
          </div>

          <div id="wrap-phone" class="hidden">
            <label class="block text-sm font-semibold text-slate-700 mb-2">Nomor WhatsApp / HP</label>
            <input type="tel" id="field-phone" placeholder="08xxxxxxxxxx" class="neu-inset w-full px-4 py-3.5 text-sm" />
          </div>

          <div id="wrap-selfie" class="hidden">
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">Foto Wajah Kehadiran (Selfie Kamera) <span class="text-rose-600">*</span></label>
              <button type="button" id="btn-retake-selfie" onclick="startCamera()" class="hidden neu-btn px-4 py-2.5 text-sm font-semibold text-rose-600">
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

          <div id="wrap-ttd">
            <div class="flex justify-between items-center mb-2">
              <label class="text-sm font-semibold text-slate-700">Tanda Tangan Digital <span class="text-rose-600">*</span></label>
              <button type="button" onclick="clearCanvas()" class="neu-btn px-4 py-2.5 text-sm font-semibold text-rose-600">
                Ulangi TTD
              </button>
            </div>
            <div class="neu-inset p-2 bg-white/70 relative">
              <canvas id="sig-canvas" class="w-full h-44 rounded-xl cursor-crosshair touch-none"></canvas>
              <div id="sig-hint" class="absolute inset-0 flex items-center justify-center pointer-events-none text-sm font-medium text-slate-400 select-none">✍️ Tanda tangan di sini</div>
            </div>
          </div>

          <button type="submit" id="btn-submit" class="neu-btn-accent w-full py-3.5 font-bold text-base tracking-wide">
            Simpan Daftar Kehadiran
          </button>
        </form>
      </div>
    </main>
  </div>

  <script>
    let publicActiveEvents = [];
    let activeEvent = null;
    let lastTicketData = null;

    let cameraStream = null;
    let capturedSelfieBase64 = '';
    let userDistanceMeters = null;
    let userLat = null;
    let userLng = null;
    let isLocationValid = true;
    let isDrawing = false;
    let hasSigned = false;

    function applyKioskBadge() {
      const isKiosk = localStorage.getItem('pkkm_kiosk_locked') === '1';
      document.getElementById('kiosk-badge').classList.toggle('hidden', !isKiosk);
      document.getElementById('admin-entry-link').innerText = isKiosk ? '🔓 Buka Kiosk' : '⚙️ Admin';
    }

    function setEventFavicon(logoDataUrl) {
      if (!logoDataUrl) return;
      let link = document.getElementById('event-favicon');
      if (!link) {
        link = document.createElement('link');
        link.id = 'event-favicon';
        link.rel = 'icon';
        link.type = 'image/png';
        document.head.appendChild(link);
      }
      link.href = logoDataUrl;
    }

    async function loadPublicEvents(overrideEventId) {
      applyKioskBadge();
      const params = new URLSearchParams(window.location.search);
      const targetId = overrideEventId || params.get('event');
      const apiUrl = targetId ? '/api/public-events?event=' + encodeURIComponent(targetId) : '/api/public-events';

      const res = await fetch(apiUrl);
      const data = await res.json();

      publicActiveEvents = data.active_events || [];
      activeEvent = data.selected_event;

      const dualBox = document.getElementById('dual-event-switcher');
      const dualBtns = document.getElementById('dual-event-buttons');
      const closedBox = document.getElementById('event-closed-box');
      const formCard = document.getElementById('visitor-form-card');
      const ticketBox = document.getElementById('ticket-success-box');

      ticketBox.classList.add('hidden');

      if (!activeEvent) {
        dualBox.classList.add('hidden');
        formCard.classList.add('hidden');
        closedBox.classList.remove('hidden');
        document.getElementById('header-title').innerText = 'E-Presensi Digital';
        document.getElementById('header-organizer').innerText = 'Belum Ada Sesi Kegiatan Dibuka';
        document.getElementById('closed-title').innerText = 'Belum Ada Sesi Daftar Hadir Aktif';
        document.getElementById('closed-desc').innerText = 'Saat ini seluruh sesi daftar hadir sedang dinonaktifkan atau belum dibuka oleh panitia.';
        return;
      }

      if (publicActiveEvents.length > 1) {
        dualBox.classList.remove('hidden');
        dualBtns.innerHTML = publicActiveEvents.map((ev, idx) => {
          const isSelected = ev.id === activeEvent.id;
          return \`
            <button type="button" onclick="selectVisitorEvent(\${ev.id})"
              class="p-3 rounded-2xl text-left transition-all border \${
                isSelected
                  ? 'neu-btn-accent border-transparent shadow-md'
                  : 'neu-btn border-slate-300/60 text-slate-700 hover:border-emerald-400'
              }">
              <div class="text-[10px] uppercase tracking-wider opacity-85 font-bold">
                \${isSelected ? '● Sedang Dipilih' : 'Event ' + (idx + 1)}
              </div>
              <div class="text-xs font-bold truncate mt-0.5">\${ev.title}</div>
              <div class="text-[11px] opacity-80 truncate">📍 \${ev.location_name}</div>
            </button>
          \`;
        }).join('');
      } else {
        dualBox.classList.add('hidden');
      }

      document.body.setAttribute('data-theme', activeEvent.theme_color || 'emerald');
      document.getElementById('header-title').innerText = activeEvent.title;
      document.getElementById('header-organizer').innerText = activeEvent.organizer;

      const hLogo = document.getElementById('header-logo');
      if (activeEvent.logo_base64) {
        hLogo.src = activeEvent.logo_base64;
        hLogo.classList.remove('hidden');
        setEventFavicon(activeEvent.logo_base64);
      } else {
        hLogo.classList.add('hidden');
      }

      const sched = activeEvent.schedule_status || { open: !!activeEvent.is_active };
      if (!sched.open) {
        formCard.classList.add('hidden');
        closedBox.classList.remove('hidden');
        document.getElementById('closed-title').innerText = 'Daftar Hadir Kegiatan Tidak Tersedia';
        document.getElementById('closed-desc').innerText = sched.reason || 'Sesi pengisian presensi ditutup.';
        return;
      }

      closedBox.classList.add('hidden');
      formCard.classList.remove('hidden');
      applySelectedEventToForm(activeEvent);
    }

    function selectVisitorEvent(eventId) {
      const found = publicActiveEvents.find(e => e.id === eventId);
      if (!found) return;
      activeEvent = found;
      loadPublicEvents(eventId);
    }

    function formatTanggalID(iso) {
      if (!iso) return '-';
      const m = String(iso).match(/^(\\d{4})-(\\d{2})-(\\d{2})/);
      if (!m) return iso;
      const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      const hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()];
      const bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'][d.getMonth()];
      return hari + ', ' + d.getDate() + ' ' + bulan + ' ' + d.getFullYear();
    }

    function applySelectedEventToForm(ev) {
      document.getElementById('info-date').innerText = formatTanggalID(ev.event_date);
      document.getElementById('info-location').innerText = ev.location_name;

      const timeWrap = document.getElementById('info-time-wrap');
      if (ev.start_time || ev.end_time) {
        timeWrap.classList.remove('hidden');
        document.getElementById('info-time').innerText = \`\${ev.start_time || '00:00'} - \${ev.end_time || 'Selesai'} WIB\`;
      } else {
        timeWrap.classList.add('hidden');
      }

      const invited = ev.invited_parsed || [];
      const datalist = document.getElementById('invited-datalist');
      const hintBadge = document.getElementById('invited-hint-badge');
      if (invited.length > 0) {
        hintBadge.classList.remove('hidden');
        datalist.innerHTML = invited.map(p => \`<option value="\${p.nama}">\${p.instansi ? p.instansi + ' - ' : ''}\${p.jabatan || ''}</option>\`).join('');
      } else {
        hintBadge.classList.add('hidden');
        datalist.innerHTML = '';
      }

      const wrapInst = document.getElementById('wrap-instansi');
      const contInst = document.getElementById('input-instansi-container');
      document.getElementById('lbl-instansi').innerHTML = (ev.instansi_label || 'Asal Lembaga') + ' <span class="text-rose-600">*</span>';
      if (ev.instansi_mode === 'hidden') {
        wrapInst.classList.add('hidden');
      } else {
        wrapInst.classList.remove('hidden');
        if (ev.instansi_mode === 'dropdown') {
          const opts = (ev.instansi_options || '').split(',').map(s => s.trim()).filter(Boolean);
          contInst.innerHTML = \`<select id="field-instansi" required class="neu-inset w-full px-4 py-3.5 text-sm font-medium">
            <option value="">-- Pilih \${ev.instansi_label} --</option>
            \${opts.map(o => \`<option value="\${o}">\${o}</option>\`).join('')}
          </select>\`;
        } else {
          contInst.innerHTML = \`<input type="text" id="field-instansi" required placeholder="Masukkan \${ev.instansi_label}" class="neu-inset w-full px-4 py-3.5 text-sm" />\`;
        }
      }

      const wrapJab = document.getElementById('wrap-jabatan');
      const contJab = document.getElementById('input-jabatan-container');
      document.getElementById('lbl-jabatan').innerHTML = (ev.jabatan_label || 'Jabatan') + ' <span class="text-rose-600">*</span>';
      if (ev.jabatan_mode === 'hidden') {
        wrapJab.classList.add('hidden');
      } else {
        wrapJab.classList.remove('hidden');
        if (ev.jabatan_mode === 'dropdown') {
          const opts = (ev.jabatan_options || '').split(',').map(s => s.trim()).filter(Boolean);
          contJab.innerHTML = \`<select id="field-jabatan" required class="neu-inset w-full px-4 py-3.5 text-sm font-medium">
            <option value="">-- Pilih \${ev.jabatan_label} --</option>
            \${opts.map(o => \`<option value="\${o}">\${o}</option>\`).join('')}
          </select>\`;
        } else {
          contJab.innerHTML = \`<input type="text" id="field-jabatan" required placeholder="Masukkan \${ev.jabatan_label}" class="neu-inset w-full px-4 py-3.5 text-sm" />\`;
        }
      }

      document.getElementById('wrap-nip').classList.toggle('hidden', !ev.show_nip);
      document.getElementById('wrap-phone').classList.toggle('hidden', !ev.show_phone);
      document.getElementById('wrap-selfie').classList.toggle('hidden', !ev.show_selfie);
      document.getElementById('wrap-ttd').classList.toggle('hidden', !ev.show_ttd);
      if (ev.show_ttd) setTimeout(resizeCanvas, 150);

      if (ev.gps_enabled) {
        document.getElementById('gps-banner').classList.remove('hidden');
        checkUserLocation();
      } else {
        document.getElementById('gps-banner').classList.add('hidden');
        isLocationValid = true;
        document.getElementById('btn-submit').disabled = false;
      }
    }

    // Samakan dengan normalisasi di server: gelar & tanda baca diabaikan saat
    // mencocokkan nama, supaya "Ahmad Fauzi" menemukan "Drs. H. Ahmad Fauzi, M.Pd."
    function normalizeNameClient(raw) {
      const gelar = new Set(['dr','drs','h','hj','kh','ust','ustadz','ustadzah','prof','ir','spd','mpd','spdi','mpdi','sag','mag','ssi','msi','se','sh','mh','mm','phd','st','mt','sos','mhum','spsi','mpsi']);
      return (raw || '').toLowerCase().replace(/[.,;:'"()\-]/g, ' ').split(/\s+/).filter(t => t && !gelar.has(t)).join(' ');
    }

    function handleInvitedAutocomplete() {
      if (!activeEvent || !activeEvent.invited_parsed) return;
      const typed = normalizeNameClient(document.getElementById('field-nama').value);
      const found = activeEvent.invited_parsed.find(p => normalizeNameClient(p.nama) === typed);
      if (!found) return;

      const fInst = document.getElementById('field-instansi');
      const fJab = document.getElementById('field-jabatan');
      if (fInst && found.instansi) fInst.value = found.instansi;
      if (fJab && found.jabatan) fJab.value = found.jabatan;
    }

    loadPublicEvents();

    function calculateHaversine(lat1, lon1, lat2, lon2) {
      const R = 6371e3;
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
      // Sampai lokasi berhasil diverifikasi, peserta belum boleh submit.
      // (Sebelumnya nilai awalnya true, jadi submit lewat tombol Enter bisa
      // lolos sebelum GPS selesai diperiksa.)
      isLocationValid = false;
      userLat = null;
      userLng = null;

      if (!navigator.geolocation) {
        title.innerText = '❌ Browser tidak mendukung GPS';
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          userLat = pos.coords.latitude;
          userLng = pos.coords.longitude;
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
          isLocationValid = false;
          userLat = null;
          userLng = null;
          title.innerText = '⚠️ Izin Lokasi Ditolak';
          desc.innerText = 'Aktifkan GPS dan izinkan akses lokasi pada browser, lalu tekan Cek Ulang.';
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }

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

      const minSide = Math.min(video.videoWidth, video.videoHeight);
      const sx = (video.videoWidth - minSide) / 2;
      const sy = (video.videoHeight - minSide) / 2;
      sCtx.translate(300, 0);
      sCtx.scale(-1, 1);
      sCtx.drawImage(video, sx, sy, minSide, minSide, 0, 0, 300, 300);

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
      document.getElementById('sig-hint').classList.add('hidden');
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
      document.getElementById('sig-hint').classList.remove('hidden');
    }

    document.getElementById('form-absensi').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!activeEvent || !activeEvent.is_active) {
        return alert('Daftar hadir untuk acara ini sudah dinonaktifkan.');
      }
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
        distance_meters: userDistanceMeters,
        gps_lat: userLat,
        gps_lng: userLng
      };

      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.ticket) {
        lastTicketData = data.ticket;
        document.getElementById('form-absensi').reset();
        clearCanvas();
        capturedSelfieBase64 = '';
        document.getElementById('selfie-preview').classList.add('hidden');
        document.getElementById('btn-retake-selfie').classList.add('hidden');
        document.getElementById('camera-placeholder').classList.remove('hidden');

        document.getElementById('ticket-code-badge').innerText = data.ticket.ticket_code;
        document.getElementById('tk-nama').innerText = data.ticket.nama;
        document.getElementById('tk-instansi').innerText = data.ticket.instansi;
        document.getElementById('tk-jabatan').innerText = data.ticket.jabatan;
        document.getElementById('tk-event').innerText = data.ticket.event_title;
        document.getElementById('tk-time').innerText = data.ticket.timestamp;
        document.getElementById('btn-download-cert').classList.toggle('hidden', !data.ticket.enable_certificate);

        document.getElementById('visitor-form-card').classList.add('hidden');
        document.getElementById('ticket-success-box').classList.remove('hidden');
      } else {
        alert(data.error || 'Gagal menyimpan kehadiran.');
      }
      btn.disabled = false;
      btn.innerText = 'Simpan Daftar Kehadiran';
    });

    function resetAfterTicket() {
      document.getElementById('ticket-success-box').classList.add('hidden');
      document.getElementById('visitor-form-card').classList.remove('hidden');
      if (activeEvent?.show_ttd) setTimeout(resizeCanvas, 120);
    }

    function downloadTicketImage(isCert) {
      if (!lastTicketData) return;
      const t = lastTicketData;
      const c = document.createElement('canvas');

      if (!isCert) {
        c.width = 640;
        c.height = 480;
        const g = c.getContext('2d');
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, 640, 480);
        g.strokeStyle = '#059669';
        g.lineWidth = 10;
        g.strokeRect(14, 14, 612, 452);

        g.fillStyle = '#059669';
        g.fillRect(14, 14, 612, 76);
        g.fillStyle = '#ffffff';
        g.font = 'bold 20px sans-serif';
        g.textAlign = 'center';
        g.fillText('BUKTI KEHADIRAN DIGITAL', 320, 48);
        g.font = '13px monospace';
        g.fillText('KODE VERIFIKASI: ' + t.ticket_code, 320, 72);

        g.fillStyle = '#0f172a';
        g.textAlign = 'left';
        g.font = 'bold 18px sans-serif';
        g.fillText(t.event_title.slice(0, 48), 40, 130);
        g.fillStyle = '#059669';
        g.font = 'bold 13px sans-serif';
        g.fillText(t.organizer.slice(0, 58), 40, 152);

        g.strokeStyle = '#cbd5e1';
        g.lineWidth = 1;
        g.beginPath(); g.moveTo(40, 172); g.lineTo(600, 172); g.stroke();

        const rows = [
          ['Nama Peserta', t.nama],
          ['Instansi / Lembaga', t.instansi],
          ['Jabatan', t.jabatan],
          ['Tanggal & Lokasi', formatTanggalID(t.event_date) + ' | ' + t.location_name],
          ['Waktu Tercatat', t.timestamp]
        ];
        rows.forEach((r, idx) => {
          const y = 208 + idx * 44;
          g.fillStyle = '#64748b';
          g.font = '13px sans-serif';
          g.fillText(r[0], 40, y);
          g.fillStyle = '#0f172a';
          g.font = 'bold 14px sans-serif';
          g.fillText(': ' + String(r[1]).slice(0, 45), 195, y);
        });

        const link = document.createElement('a');
        link.download = 'Bukti_Hadir_' + t.ticket_code + '.png';
        link.href = c.toDataURL('image/png');
        link.click();
      } else {
        c.width = 1000;
        c.height = 700;
        const g = c.getContext('2d');
        g.fillStyle = '#fffdf8';
        g.fillRect(0, 0, 1000, 700);

        g.strokeStyle = '#065f46';
        g.lineWidth = 16;
        g.strokeRect(24, 24, 952, 652);
        g.strokeStyle = '#d97706';
        g.lineWidth = 3;
        g.strokeRect(42, 42, 916, 616);

        g.textAlign = 'center';
        g.fillStyle = '#065f46';
        g.font = 'bold 18px sans-serif';
        g.fillText(t.organizer.toUpperCase(), 500, 105);

        g.fillStyle = '#b45309';
        g.font = 'bold 42px serif';
        g.fillText('SERTIFIKAT KEHADIRAN', 500, 168);

        g.fillStyle = '#64748b';
        g.font = '14px monospace';
        g.fillText('Nomor Verifikasi: ' + t.ticket_code, 500, 198);

        g.fillStyle = '#334155';
        g.font = '18px sans-serif';
        g.fillText('Diberikan dengan hormat kepada:', 500, 250);

        g.fillStyle = '#0f172a';
        g.font = 'bold 34px serif';
        g.fillText(t.nama, 500, 305);

        g.fillStyle = '#475569';
        g.font = '17px sans-serif';
        g.fillText(\`\${t.jabatan} — \${t.instansi}\`, 500, 340);

        g.fillStyle = '#334155';
        g.font = '18px sans-serif';
        g.fillText('Telah berpartisipasi aktif sebagai PESERTA dalam kegiatan:', 500, 395);

        g.fillStyle = '#065f46';
        g.font = 'bold 24px sans-serif';
        g.fillText(t.event_title, 500, 435);

        g.fillStyle = '#475569';
        g.font = '16px sans-serif';
        g.fillText(\`Diselenggarakan pada \${t.event_date} bertempat di \${t.location_name}\`, 500, 470);

        g.textAlign = 'left';
        g.fillStyle = '#1e293b';
        g.font = '15px sans-serif';
        g.fillText(t.sign_title || 'Panitia Pelaksana,', 640, 535);
        g.font = 'bold 16px sans-serif';
        g.fillText(t.sign_name || t.organizer, 640, 610);
        if (t.sign_nip) {
          g.font = '14px sans-serif';
          g.fillText('NIP. ' + t.sign_nip, 640, 632);
        }

        const link = document.createElement('a');
        link.download = 'E_Sertifikat_' + t.nama.replace(/\\s+/g, '_') + '.png';
        link.href = c.toDataURL('image/png');
        link.click();
      }
    }
  </script>
</body>
</html>`;
}

// =========================================================================
// 2. HALAMAN DASHBOARD ADMIN (/admin) — DENGAN HISTORY KEGIATAN & BACKUP JSON
// =========================================================================
export function renderAdminHTML() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Panel Admin & History — E-Presensi Digital</title>
  <link id="event-favicon" rel="icon" type="image/png" href="data:," />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"></script>
  ${SHARED_STYLES}
</head>
<body class="p-4 md:p-8" data-theme="emerald">
  <div class="max-w-5xl mx-auto">

    <header class="neu-card p-5 mb-6 flex flex-wrap justify-between items-center gap-4 no-print">
      <div>
        <span class="px-3 py-1 text-xs font-semibold accent-badge rounded-full">Panel Kontrol & Arsip Panitia</span>
        <h1 class="text-xl font-bold text-slate-800 mt-1">Dashboard Admin E-Presensi</h1>
      </div>
      <button type="button" id="logout-btn" onclick="logoutAdmin()" class="hidden neu-btn px-4 py-2.5 text-xs font-bold text-red-600">Keluar</button>
      <a href="/" class="neu-btn px-4 py-2.5 text-xs font-bold accent-text">
        ← Kembali ke Form Pengunjung
      </a>
    </header>

    <!-- Kotak Login Email + Password -->
    <div id="admin-login-box" class="neu-card p-8 max-w-md mx-auto text-center fade-slide">
      <div class="w-14 h-14 rounded-2xl accent-badge flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
        🔒
      </div>
      <h2 id="login-title" class="text-xl font-bold text-slate-800 mb-1">Masuk Panel Panitia</h2>
      <p id="login-subtitle" class="text-sm text-slate-500 mb-6">Masuk dengan email dan password untuk mengelola acara, melihat history, dan cetak laporan</p>
      <form id="login-form" onsubmit="event.preventDefault(); submitLogin();" class="space-y-3 text-left">
        <input type="email" id="admin-email-input" autocomplete="username" required placeholder="Email admin" class="neu-inset w-full px-4 py-3" />
        <input type="password" id="admin-password-input" autocomplete="current-password" required placeholder="Password" class="neu-inset w-full px-4 py-3" />
        <div id="setup-fields" class="hidden space-y-3">
          <input type="password" id="admin-password2-input" autocomplete="new-password" placeholder="Ulangi password (min. 8 karakter)" class="neu-inset w-full px-4 py-3" />
          <input type="password" id="admin-oldpin-input" autocomplete="off" placeholder="PIN admin lama (untuk verifikasi)" class="neu-inset w-full px-4 py-3" />
          <p class="text-xs text-slate-500">Belum ada akun admin. Buat akun pertama dengan memasukkan PIN admin lama sebagai bukti bahwa Anda panitia.</p>
        </div>
        <button type="submit" id="login-submit" class="neu-btn-accent w-full py-3 font-semibold">Masuk Dashboard</button>
      </form>
    </div>

    <!-- Konten Utama Admin -->
    <div id="admin-panel" class="hidden space-y-6 fade-slide">
      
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
          <div id="print-nomor-surat" class="hidden text-xs font-semibold mt-0.5">Nomor: -</div>
          <div class="text-xs mt-1">Tanggal: <span id="print-date">-</span> | Tempat: <span id="print-location">-</span></div>
        </div>
      </div>

      <!-- Bar Pemilih Acara, QR Code, History & Customizer -->
      <div class="neu-card p-5 flex flex-col lg:flex-row justify-between items-center gap-4 no-print">
        <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <span class="text-xs font-bold text-slate-500">Acara:</span>
          <select id="admin-event-selector" onchange="switchManagedEvent()" class="neu-inset px-3 py-2 text-xs font-bold text-slate-800 flex-1 lg:w-64"></select>
          <button onclick="createNewEventPrompt()" class="neu-btn px-3 py-2 text-xs font-bold accent-text" title="Buat Acara Baru">
            + Baru
          </button>
        </div>

        <div class="flex flex-wrap justify-center gap-2 shrink-0">
          <button onclick="openQRModal()" class="neu-btn px-3 py-2 text-xs font-bold text-slate-800">
            📲 QR
          </button>
          <button onclick="openScanModal()" class="neu-btn px-3 py-2 text-xs font-bold text-slate-800">
            📷 Scan
          </button>
          <button onclick="openTokensModal()" class="neu-btn px-3 py-2 text-xs font-bold text-slate-800">
            🎫 QR Undangan
          </button>
          <button onclick="toggleKioskLock()" id="btn-kiosk-toggle" class="neu-btn px-3 py-2 text-xs font-bold text-amber-800">
            🔒 Kiosk
          </button>
          <button id="subtab-rekap" onclick="switchAdminSubTab('rekap')" class="px-3.5 py-2 rounded-xl text-xs font-bold neu-btn-accent">
            📋 Rekap
          </button>
          <button id="subtab-history" onclick="switchAdminSubTab('history')" class="px-3.5 py-2 rounded-xl text-xs font-bold neu-btn text-slate-700">
            🗂️ History
          </button>
          <button id="subtab-customizer" onclick="switchAdminSubTab('customizer')" class="px-3.5 py-2 rounded-xl text-xs font-bold neu-btn text-slate-700">
            🎛️ Customizer
          </button>
        </div>
      </div>

      <!-- SUB-TAB A: REKAP KEHADIRAN -->
      <div id="admin-sub-rekap" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 no-print">
          <div class="neu-card p-4 text-center flex flex-col justify-center">
            <p class="text-xs text-slate-500">Total Peserta Hadir</p>
            <p id="stat-total" class="text-3xl font-bold accent-text mt-1">0</p>
            <div id="stat-invited-summary" class="hidden mt-1.5 text-xs font-semibold text-slate-600"></div>
          </div>
          <div class="neu-card p-4 text-center">
            <p class="text-xs text-slate-500 mb-2">Status & Slot Event di Pengunjung</p>
            <div id="active-status-area" class="space-y-1.5"></div>
          </div>
          <div class="neu-card p-4 flex flex-col justify-center gap-2">
            <button onclick="window.print()" class="neu-btn-accent py-2 px-3 text-xs font-semibold">🖨️ Cetak / Simpan PDF</button>
            <button onclick="exportCSV()" class="neu-btn py-2 px-3 text-xs font-semibold accent-text">📥 Export Excel (CSV)</button>
            <div class="flex items-center justify-between pt-1 px-1 text-[11px] font-semibold text-slate-600">
              <span>📡 Live Monitor (12d)</span>
              <label class="wp-switch scale-75 origin-right">
                <input type="checkbox" id="tog-live-refresh" onchange="toggleLiveRefresh()" checked />
                <span class="wp-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div id="unattended-panel" class="hidden neu-card p-5 no-print">
          <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
            <h4 class="font-bold text-sm text-rose-800">⏳ Daftar Undangan Belum Hadir (<span id="unattended-count">0</span> orang)</h4>
            <button onclick="copyUnattendedNames()" class="neu-btn px-3 py-1.5 text-xs font-bold text-slate-700">
              📋 Salin Nama untuk Pengingat WA
            </button>
          </div>
          <div id="unattended-list-chips" class="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto"></div>
        </div>

        <div class="neu-card p-6 overflow-x-auto">
          <div class="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4 no-print">
            <div class="flex items-center gap-3">
              <h3 class="font-bold text-lg text-slate-800">Daftar Peserta Hadir</h3>
              <span id="print-mode-badge" class="px-2.5 py-1 rounded-full text-[11px] font-bold accent-badge">Mode SPJ Zig-Zag</span>
            </div>
            <input type="text" id="search-attendee" oninput="renderFilteredTable()" placeholder="🔍 Cari nama / lembaga / jabatan..." class="neu-inset px-4 py-2 text-xs w-full sm:w-64" />
          </div>

          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr id="table-head-row" class="border-b-2 border-slate-400/30 text-slate-800 bg-white/40"></tr>
            </thead>
            <tbody id="table-body" class="divide-y divide-slate-300/50"></tbody>
          </table>

          <div id="print-signature-block" class="print-only mt-8">
            <div class="flex justify-end pr-6">
              <div class="text-left text-xs leading-relaxed min-w-[220px]">
                <div id="print-sign-place-date">Jember, 26 November 2026</div>
                <div id="print-sign-title" class="font-semibold">Ketua KKM MTsN 2 Jember,</div>
                <div class="h-16"></div>
                <div id="print-sign-name" class="font-bold underline uppercase">-</div>
                <div id="print-sign-nip">NIP. -</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SUB-TAB B: HISTORY KEGIATAN LAMPAU & BACKUP ARSIP -->
      <div id="admin-sub-history" class="hidden space-y-6 no-print">
        <div class="neu-card p-6 space-y-5">
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-400/20 pb-4">
            <div>
              <h3 class="font-bold text-lg text-slate-800">🗂️ Riwayat & Arsip Kegiatan Lampau</h3>
              <p class="text-xs text-slate-500 mt-0.5">Seluruh kegiatan yang pernah dibuat tersimpan di sini agar mudah dicetak ulang kapan saja tanpa takut lupa.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="downloadFullBackupJSON()" class="neu-btn-accent px-4 py-2 text-xs font-bold">
                💾 Unduh Backup Lengkap (JSON)
              </button>
              <label class="neu-btn px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer">
                📂 Pulihkan Arsip (JSON)
                <input type="file" accept=".json" onchange="restoreFromBackupJSON(event)" class="hidden" />
              </label>
            </div>
          </div>

          <!-- Filter Bulan & Pencarian Arsip -->
          <div class="flex flex-col sm:flex-row gap-3">
            <input type="month" id="history-filter-month" onchange="renderHistoryList()" class="neu-inset px-4 py-2.5 text-xs font-semibold text-slate-700" />
            <input type="text" id="history-search-input" oninput="renderHistoryList()" placeholder="🔍 Cari nama kegiatan atau tempat pelaksanaan..." class="neu-inset px-4 py-2.5 text-xs flex-1" />
            <button onclick="resetHistoryFilter()" class="neu-btn px-4 py-2.5 text-xs font-semibold text-slate-600">
              Semua Tanggal
            </button>
          </div>

          <!-- Daftar Kartu History -->
          <div id="history-cards-container" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
        </div>
      </div>

      <!-- SUB-TAB C: WORDPRESS-STYLE CUSTOMIZER -->
      <div id="admin-sub-customizer" class="hidden space-y-6 no-print">
        <div class="neu-card p-6 space-y-6">
          <div class="flex flex-wrap justify-between items-center gap-2 border-b border-slate-400/20 pb-4">
            <div>
              <h3 class="font-bold text-lg text-slate-800">Customizer Tampilan, Jadwal, Undangan & Cetak</h3>
              <p class="text-xs text-slate-500">Sesuaikan seluruh komponen acara layaknya CMS WordPress.</p>
            </div>
            <button onclick="deleteCurrentEvent()" class="neu-btn px-3 py-1.5 text-xs font-semibold text-rose-600">
              🗑️ Hapus Permanen
            </button>
          </div>

          <div class="p-4 rounded-2xl bg-white/60 border border-emerald-600/20 flex justify-between items-center">
            <div>
              <div class="font-bold text-sm text-slate-800">🟢 Status Event Aktif (Buka Formulir Kehadiran)</div>
              <div class="text-xs text-slate-500">Matikan sakelar ini untuk menutup formulir pengunjung dan memindahkan acara ke History tanpa menghapus data.</div>
            </div>
            <label class="wp-switch">
              <input type="checkbox" id="tog-event-active" />
              <span class="wp-slider"></span>
            </label>
          </div>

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
              <label class="block text-xs font-bold text-slate-600 mb-1">Nomor Surat / Lampiran (Opsional Cetak)</label>
              <input type="text" id="cust-nomor-surat" placeholder="Kosongkan jika tidak perlu nomor surat" class="neu-inset w-full px-4 py-2.5" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">Tanggal Pelaksanaan</label>
              <input type="date" id="cust-date" class="neu-inset w-full px-4 py-2.5" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">⏰ Jam Buka Otomatis (WIB - Opsional)</label>
              <input type="time" id="cust-start-time" class="neu-inset w-full px-4 py-2.5" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 mb-1">⏰ Jam Tutup Otomatis (WIB - Opsional)</label>
              <input type="time" id="cust-end-time" class="neu-inset w-full px-4 py-2.5" />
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
            <div class="md:col-span-2">
              <label class="block text-xs font-bold text-slate-600 mb-1">Akun Admin (<span id="admin-email-label"></span>)</label>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="changePassword()" class="neu-btn px-4 py-2.5 text-xs font-bold accent-text">Ganti Password Saya</button>
                <button type="button" onclick="addAdminUser()" class="neu-btn px-4 py-2.5 text-xs font-bold accent-text">Tambah Akun Admin</button>
              </div>
            </div>
          </div>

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

          <div class="p-4 rounded-2xl bg-white/50 border border-slate-300/60 space-y-3 text-xs">
            <div class="flex flex-wrap justify-between items-center gap-2">
              <div>
                <div class="font-bold text-sm text-slate-800">📋 Daftar Undangan / Peserta Terdaftar (Opsional)</div>
                <div class="text-slate-500">Format per baris: <code>Nama Lengkap, Asal Lembaga, Jabatan</code>. Mengaktifkan autocomplete & rekap belum hadir.</div>
              </div>
              <label class="neu-btn px-3 py-1.5 font-bold accent-text cursor-pointer">
                📂 Impor File CSV/TXT
                <input type="file" accept=".csv,.txt" onchange="importInvitedCSV(event)" class="hidden" />
              </label>
            </div>
            <textarea id="cust-invited-list" rows="4" placeholder="Contoh:&#10;Drs. H. Ahmad Fauzi, MTs. Al-Qodiri I Jember, Kepala Madrasah&#10;Siti Aminah S.Pd., MTsN 2 Jember, Waka Kurikulum" class="neu-inset w-full p-3 font-mono text-xs"></textarea>
            <div class="flex justify-between items-center pt-1">
              <div>
                <div class="font-bold text-slate-800">🔐 Wajib Terdaftar di Daftar Undangan</div>
                <div class="text-slate-500">Jika aktif, nama di luar daftar undangan di atas akan ditolak saat absen.</div>
              </div>
              <label class="wp-switch">
                <input type="checkbox" id="tog-restrict-invited" />
                <span class="wp-slider"></span>
              </label>
            </div>
          </div>

          <div class="border-t border-slate-400/20 pt-5">
            <h4 class="font-bold text-sm text-slate-800 mb-3">Modul Kehadiran, Sertifikat & Format Cetak</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                <div>
                  <div class="font-bold text-slate-800">📑 Format Cetak TTD Zig-Zag (SPJ)</div>
                  <div class="text-slate-500">Kolom TTD Ganjil Kiri & Genap Kanan saat print</div>
                </div>
                <label class="wp-switch">
                  <input type="checkbox" id="tog-zigzag" />
                  <span class="wp-slider"></span>
                </label>
              </div>

              <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                <div>
                  <div class="font-bold text-slate-800">🏆 E-Sertifikat / Piagam Instan</div>
                  <div class="text-slate-500">Tombol unduh sertifikat otomatis setelah absen</div>
                </div>
                <label class="wp-switch">
                  <input type="checkbox" id="tog-certificate" />
                  <span class="wp-slider"></span>
                </label>
              </div>

              <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center">
                <div>
                  <div class="font-bold text-slate-800">🛡️ Cegah Absen Ganda (Anti-Duplikat)</div>
                  <div class="text-slate-500">Tolak jika nama & instansi sama sudah absen</div>
                </div>
                <label class="wp-switch">
                  <input type="checkbox" id="tog-duplicate" />
                  <span class="wp-slider"></span>
                </label>
              </div>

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

              <div class="p-3.5 rounded-2xl bg-white/50 flex justify-between items-center sm:col-span-2">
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

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-400/20 pt-5 text-xs">
            <div class="p-4 rounded-2xl bg-white/40 space-y-2.5">
              <div class="font-bold text-sm text-slate-800">Kolom 1 (Asal Lembaga / Kelas)</div>
              <select id="cust-instansi-mode" class="neu-inset w-full px-3 py-2">
                <option value="dropdown">Pilihan Dropdown (Daftar Khusus)</option>
                <option value="text">Ketik Teks Bebas</option>
                <option value="hidden">Sembunyikan Kolom Ini</option>
              </select>
              <input type="text" id="cust-instansi-label" placeholder="Label Kolom" class="neu-inset w-full px-3 py-2" />
              <textarea id="cust-instansi-options" rows="3" placeholder="Daftar pilihan dipisah koma" class="neu-inset w-full p-2.5"></textarea>
            </div>

            <div class="p-4 rounded-2xl bg-white/40 space-y-2.5">
              <div class="font-bold text-sm text-slate-800">Kolom 2 (Jabatan / Unsur)</div>
              <select id="cust-jabatan-mode" class="neu-inset w-full px-3 py-2">
                <option value="dropdown">Pilihan Dropdown (Daftar Khusus)</option>
                <option value="text">Ketik Teks Bebas</option>
                <option value="hidden">Sembunyikan Kolom Ini</option>
              </select>
              <input type="text" id="cust-jabatan-label" placeholder="Label Kolom" class="neu-inset w-full px-3 py-2" />
              <textarea id="cust-jabatan-options" rows="3" placeholder="Daftar pilihan dipisah koma" class="neu-inset w-full p-2.5"></textarea>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/40 border border-slate-300/60 space-y-3 text-xs">
            <div class="font-bold text-sm text-slate-800">🖋️ Blok Pengesahan Tanda Tangan (Lembar Cetak / PDF & E-Sertifikat)</div>
            <p class="text-slate-500">Kosongkan "Nama Pejabat" jika tidak ingin menampilkan blok pengesahan di bawah tabel cetak.</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input type="text" id="cust-sign-place-date" placeholder="Tempat & Tanggal (misal: Jember, 26 November 2026)" class="neu-inset px-3 py-2" />
              <input type="text" id="cust-sign-title" placeholder="Jabatan (misal: Ketua KKM MTsN 2 Jember,)" class="neu-inset px-3 py-2" />
              <input type="text" id="cust-sign-name" placeholder="Nama Pejabat & Gelar" class="neu-inset px-3 py-2" />
              <input type="text" id="cust-sign-nip" placeholder="NIP (opsional)" class="neu-inset px-3 py-2" />
            </div>
          </div>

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
  </div>

  <!-- MODAL 1: GENERATOR QR CODE ACARA -->
  <div id="qr-modal" class="hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 no-print">
    <div class="neu-card max-w-sm w-full p-6 text-center space-y-4 fade-slide">
      <div class="flex justify-between items-center">
        <span class="px-3 py-1 text-xs font-bold accent-badge rounded-full">Scan Daftar Hadir</span>
        <button onclick="closeQRModal()" class="text-slate-500 hover:text-slate-800 font-bold text-lg">✕</button>
      </div>

      <div class="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
        <img id="qr-logo" src="" class="hidden w-12 h-12 object-contain mx-auto" />
        <div>
          <h4 id="qr-event-title" class="font-bold text-sm text-slate-800 leading-snug">-</h4>
          <p id="qr-event-org" class="text-[11px] text-emerald-700 font-semibold mt-0.5">-</p>
        </div>
        <div id="qrcode-box" class="py-2 flex justify-center"></div>
        <p id="qr-url-text" class="text-[10px] text-slate-500 break-all font-mono">-</p>
      </div>

      <div class="grid grid-cols-2 gap-2.5 text-xs">
        <button onclick="downloadQRPoster()" class="neu-btn-accent py-2.5 font-bold">📥 Unduh Poster QR</button>
        <button onclick="closeQRModal()" class="neu-btn py-2.5 font-semibold text-slate-700">Tutup</button>
      </div>
    </div>
  </div>

  <!-- MODAL 3: SCAN CHECK-IN PANITIA -->
  <div id="scan-modal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
    <div class="neu-card max-w-md w-full p-6 space-y-4 fade-slide">
      <div class="flex justify-between items-center">
        <span class="px-3 py-1 text-xs font-bold accent-badge rounded-full">📷 Scan Check-in Panitia</span>
        <button onclick="closeScanModal()" class="text-slate-500 hover:text-slate-800 font-bold text-lg">✕</button>
      </div>
      <p id="scan-gps-status" class="text-[11px] font-semibold text-slate-500">📡 Mendeteksi lokasi pemindai...</p>
      <div class="rounded-2xl overflow-hidden bg-slate-900">
        <video id="scan-video" autoplay playsinline muted class="w-full aspect-[4/3] object-cover"></video>
      </div>
      <canvas id="scan-canvas" class="hidden"></canvas>
      <div id="scan-result" class="hidden p-4 rounded-2xl text-sm font-bold text-center"></div>
      <div class="flex gap-2">
        <input type="text" id="scan-manual-input" placeholder="Atau ketik / tempel kode QR manual" class="neu-inset flex-1 px-3.5 py-2.5 text-sm" />
        <button onclick="manualCheckinScan()" class="neu-btn-accent px-4 py-2.5 text-xs font-bold shrink-0">Catat</button>
      </div>
      <p class="text-[11px] text-slate-500 text-center">Arahkan kamera ke QR pribadi peserta. Satu QR hanya bisa dipakai sekali — bila sudah tercatat, layar akan memberitahu.</p>
      <button onclick="closeScanModal()" class="neu-btn w-full py-2.5 text-xs font-semibold text-slate-700">Tutup Scan</button>
    </div>
  </div>

  <!-- MODAL 4: QR UNDANGAN PER PESERTA -->
  <div id="tokens-modal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
    <div class="neu-card max-w-lg w-full p-6 space-y-4 fade-slide max-h-[85vh] overflow-y-auto">
      <div class="flex justify-between items-center">
        <span class="px-3 py-1 text-xs font-bold accent-badge rounded-full">🎫 QR Undangan per Peserta</span>
        <button onclick="closeTokensModal()" class="text-slate-500 hover:text-slate-800 font-bold text-lg">✕</button>
      </div>
      <p class="text-xs text-slate-500">Satu QR untuk satu undangan. Bagikan tautan kartu ke peserta lewat WA — peserta membuka tautan itu dan menunjukkan QR-nya di pintu untuk dipindai panitia.</p>
      <div class="flex gap-2">
        <button onclick="generateCheckinTokens()" class="neu-btn-accent flex-1 py-2.5 text-xs font-bold">✨ Buat / Perbarui Kode QR</button>
        <button onclick="loadCheckinTokens()" class="neu-btn px-4 py-2.5 text-xs font-semibold text-slate-700">🔄 Muat Ulang</button>
      </div>
      <div id="tokens-list" class="space-y-3 text-xs"></div>
      <button onclick="closeTokensModal()" class="neu-btn w-full py-2.5 text-xs font-semibold text-slate-700">Tutup</button>
    </div>
  </div>

  <!-- MODAL 2: EDIT DATA PESERTA -->
  <div id="edit-att-modal" class="hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
    <div class="neu-card max-w-md w-full p-6 space-y-4 fade-slide">
      <div class="flex justify-between items-center border-b border-slate-400/20 pb-3">
        <h4 class="font-bold text-base text-slate-800">✏️ Edit Data Peserta</h4>
        <button onclick="closeEditModal()" class="text-slate-500 hover:text-slate-800 font-bold text-lg">✕</button>
      </div>
      <input type="hidden" id="edit-att-id" />
      <div class="space-y-3 text-xs">
        <div>
          <label class="block font-bold text-slate-600 mb-1">Nama Lengkap & Gelar</label>
          <input type="text" id="edit-att-nama" class="neu-inset w-full px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block font-bold text-slate-600 mb-1">Asal Lembaga / Instansi</label>
          <input type="text" id="edit-att-instansi" class="neu-inset w-full px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label class="block font-bold text-slate-600 mb-1">Jabatan / Unsur</label>
          <input type="text" id="edit-att-jabatan" class="neu-inset w-full px-3.5 py-2.5 text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block font-bold text-slate-600 mb-1">NIP / Identitas</label>
            <input type="text" id="edit-att-nip" class="neu-inset w-full px-3.5 py-2.5 text-sm" />
          </div>
          <div>
            <label class="block font-bold text-slate-600 mb-1">No. HP / WA</label>
            <input type="text" id="edit-att-phone" class="neu-inset w-full px-3.5 py-2.5 text-sm" />
          </div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2.5 pt-2 text-xs">
        <button onclick="closeEditModal()" class="neu-btn py-2.5 font-semibold text-slate-600">Batal</button>
        <button onclick="saveEditedAttendance()" class="neu-btn-accent py-2.5 font-bold">Simpan Perubahan</button>
      </div>
    </div>
  </div>

  <script>
    let currentPin = '';
    let allEvents = [];
    let managedEventId = null;
    let primarySlotId = null;
    let secondarySlotId = null;
    let currentAttendances = [];
    let currentUnattended = [];
    let editLogoBase64 = '';
    let liveRefreshTimer = null;

    function setEventFavicon(logoDataUrl) {
      if (!logoDataUrl) return;
      let link = document.getElementById('event-favicon');
      if (!link) {
        link = document.createElement('link');
        link.id = 'event-favicon';
        link.rel = 'icon';
        link.type = 'image/png';
        document.head.appendChild(link);
      }
      link.href = logoDataUrl;
    }

    function updateKioskButtonUI() {
      const isKiosk = localStorage.getItem('pkkm_kiosk_locked') === '1';
      const btn = document.getElementById('btn-kiosk-toggle');
      if (btn) {
        btn.innerText = isKiosk ? '🔓 Buka Kiosk' : '🔒 Kiosk';
      }
    }

    function toggleKioskLock() {
      const isKiosk = localStorage.getItem('pkkm_kiosk_locked') === '1';
      if (isKiosk) {
        localStorage.removeItem('pkkm_kiosk_locked');
        alert('Mode Kiosk dibuka.');
      } else {
        localStorage.setItem('pkkm_kiosk_locked', '1');
        alert('Mode Kiosk diaktifkan pada perangkat ini.');
      }
      updateKioskButtonUI();
    }

    function openQRModal() {
      const ev = allEvents.find(e => e.id === managedEventId);
      if (!ev) return;

      const eventUrl = window.location.origin + '/?event=' + ev.id;
      document.getElementById('qr-event-title').innerText = ev.title;
      document.getElementById('qr-event-org').innerText = ev.organizer;
      document.getElementById('qr-url-text').innerText = eventUrl;

      const qrLogo = document.getElementById('qr-logo');
      if (ev.logo_base64) {
        qrLogo.src = ev.logo_base64;
        qrLogo.classList.remove('hidden');
      } else {
        qrLogo.classList.add('hidden');
      }

      const box = document.getElementById('qrcode-box');
      box.innerHTML = '';
      new QRCode(box, {
        text: eventUrl,
        width: 210,
        height: 210,
        colorDark: '#064e3b',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });

      document.getElementById('qr-modal').classList.remove('hidden');
    }

    function closeQRModal() {
      document.getElementById('qr-modal').classList.add('hidden');
    }

    function downloadQRPoster() {
      const ev = allEvents.find(e => e.id === managedEventId);
      const qrCanvas = document.querySelector('#qrcode-box canvas');
      if (!qrCanvas) return alert('QR Code belum siap.');

      const poster = document.createElement('canvas');
      poster.width = 600;
      poster.height = 760;
      const pCtx = poster.getContext('2d');

      pCtx.fillStyle = '#ffffff';
      pCtx.fillRect(0, 0, 600, 760);
      pCtx.strokeStyle = '#059669';
      pCtx.lineWidth = 12;
      pCtx.strokeRect(18, 18, 564, 724);

      pCtx.fillStyle = '#059669';
      pCtx.font = 'bold 20px sans-serif';
      pCtx.textAlign = 'center';
      pCtx.fillText('SCAN QR CODE DAFTAR HADIR', 300, 75);

      pCtx.fillStyle = '#0f172a';
      pCtx.font = 'bold 24px sans-serif';
      pCtx.fillText((ev?.title || 'Kegiatan').slice(0, 42), 300, 120);

      pCtx.fillStyle = '#475569';
      pCtx.font = '16px sans-serif';
      pCtx.fillText((ev?.organizer || '').slice(0, 52), 300, 152);

      pCtx.drawImage(qrCanvas, 135, 195, 330, 330);

      pCtx.fillStyle = '#065f46';
      pCtx.font = 'bold 18px sans-serif';
      pCtx.fillText('Arahkan Kamera HP Anda ke QR Code Ini', 300, 580);

      pCtx.fillStyle = '#64748b';
      pCtx.font = '14px monospace';
      pCtx.fillText(window.location.origin + '/?event=' + (ev?.id || 1), 300, 620);

      const link = document.createElement('a');
      link.download = 'QR_Daftar_Hadir_' + (ev?.id || 1) + '.png';
      link.href = poster.toDataURL('image/png');
      link.click();
    }

    // =========================================================================
    // MODE SCAN CHECK-IN PANITIA + QR UNDANGAN
    // =========================================================================
    let scanStream = null;
    let scanRaf = null;
    let scanActive = false;
    let scanLat = null;
    let scanLng = null;
    let lastScanToken = '';
    let lastScanAt = 0;

    function parseCheckinCodeClient(raw) {
      if (!raw) return null;
      const t = String(raw).trim();
      if (t.indexOf('CHK:') === 0) {
        const parts = t.split(':');
        const token = parts[parts.length - 1] || '';
        return /^[0-9a-f]{32}$/i.test(token) ? token.toLowerCase() : null;
      }
      if (/^[0-9a-f]{32}$/i.test(t)) return t.toLowerCase();
      return null;
    }

    function showScanResult(ok, text) {
      const el = document.getElementById('scan-result');
      el.classList.remove('hidden');
      el.className = 'p-4 rounded-2xl text-sm font-bold text-center ' + (ok
        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
        : 'bg-rose-100 text-rose-800 border border-rose-300');
      el.innerText = text;
    }

    async function openScanModal() {
      if (!managedEventId) return alert('Pilih acara dulu.');
      document.getElementById('scan-modal').classList.remove('hidden');
      document.getElementById('scan-result').classList.add('hidden');
      scanActive = true;
      scanLat = null;
      scanLng = null;
      const gpsEl = document.getElementById('scan-gps-status');
      gpsEl.innerText = '📡 Mendeteksi lokasi pemindai...';
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            scanLat = pos.coords.latitude;
            scanLng = pos.coords.longitude;
            gpsEl.innerText = '✅ Lokasi pemindai terdeteksi (GPS aktif)';
          },
          () => { gpsEl.innerText = '⚠️ GPS pemindai tidak aktif — scan akan ditolak bila acara mewajibkan GPS.'; },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      } else {
        gpsEl.innerText = '⚠️ Browser ini tidak mendukung GPS.';
      }
      await startScanCamera();
    }

    async function startScanCamera() {
      try {
        if (typeof jsQR === 'undefined') {
          return alert('Pustaka pemindai (jsQR) belum termuat. Periksa koneksi internet lalu buka ulang mode Scan.');
        }
        scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        const video = document.getElementById('scan-video');
        video.srcObject = scanStream;
        await video.play();
        scanTick();
      } catch (err) {
        alert('Tidak dapat mengakses kamera. Pastikan izin kamera diaktifkan dan gunakan HTTPS.');
      }
    }

    function scanTick() {
      if (!scanActive) return;
      const video = document.getElementById('scan-video');
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        const canvas = document.getElementById('scan-canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code && code.data) {
          const token = parseCheckinCodeClient(code.data);
          if (token) doCheckinScan(token);
        }
      }
      scanRaf = requestAnimationFrame(scanTick);
    }

    function stopScanCamera() {
      scanActive = false;
      if (scanRaf) cancelAnimationFrame(scanRaf);
      scanRaf = null;
      if (scanStream) {
        scanStream.getTracks().forEach(t => t.stop());
        scanStream = null;
      }
      const video = document.getElementById('scan-video');
      if (video) video.srcObject = null;
    }

    function closeScanModal() {
      stopScanCamera();
      document.getElementById('scan-modal').classList.add('hidden');
    }

    function manualCheckinScan() {
      const raw = document.getElementById('scan-manual-input').value;
      const token = parseCheckinCodeClient(raw);
      if (!token) return alert('Kode tidak valid. Tempel kode QR lengkap (CHK:...) atau 32 karakter kodenya.');
      document.getElementById('scan-manual-input').value = '';
      doCheckinScan(token);
    }

    async function doCheckinScan(token) {
      // Abaikan pemindaian ganda dari frame kamera yang sama (5 detik).
      if (token === lastScanToken && Date.now() - lastScanAt < 5000) return;
      lastScanToken = token;
      lastScanAt = Date.now();
      try {
        const res = await fetch('/api/admin/checkin-scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
          body: JSON.stringify({ event_id: managedEventId, token, gps_lat: scanLat, gps_lng: scanLng })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          showScanResult(true, '✅ ' + data.ticket.nama + ' — ' + data.ticket.instansi + ' • Tercatat ' + data.ticket.timestamp);
          await refreshAttendancesAfterScan();
        } else {
          showScanResult(false, '⛔ ' + (data.error || 'Gagal mencatat kehadiran.'));
        }
      } catch (err) {
        showScanResult(false, '⛔ Gagal terhubung ke server. Periksa sinyal lalu pindai ulang.');
      }
    }

    async function refreshAttendancesAfterScan() {
      if (!managedEventId || !currentPin) return;
      const res = await fetch('/api/admin/attendances/' + managedEventId, {
        headers: { 'x-admin-token': currentPin }
      });
      if (res.ok) {
        currentAttendances = await res.json();
        const ev = allEvents.find(e => e.id === managedEventId);
        if (ev) ev.attendee_count = currentAttendances.length;
        loadEventIntoAdminUI(managedEventId, currentAttendances);
        renderHistoryList();
      }
    }

    function openTokensModal() {
      if (!managedEventId) return alert('Pilih acara dulu.');
      document.getElementById('tokens-modal').classList.remove('hidden');
      loadCheckinTokens();
    }

    function closeTokensModal() {
      document.getElementById('tokens-modal').classList.add('hidden');
    }

    async function generateCheckinTokens() {
      const res = await fetch('/api/admin/events/' + managedEventId + '/generate-tokens', {
        method: 'POST',
        headers: { 'x-admin-token': currentPin }
      });
      const data = await res.json();
      if (!res.ok) return alert(data.error || 'Gagal membuat kode QR.');
      alert(data.created + ' kode QR baru dibuat (' + data.total + ' undangan).');
      loadCheckinTokens();
    }

    async function loadCheckinTokens() {
      const box = document.getElementById('tokens-list');
      box.innerHTML = '<p class="text-slate-500 text-center py-4">Memuat kode QR...</p>';
      const res = await fetch('/api/admin/events/' + managedEventId + '/tokens', {
        headers: { 'x-admin-token': currentPin }
      });
      if (!res.ok) {
        box.innerHTML = '<p class="text-rose-600 text-center py-4">Gagal memuat. Pastikan migrasi 0001_checkin_tokens.sql sudah dijalankan di D1.</p>';
        return;
      }
      const rows = await res.json();
      if (!rows.length) {
        box.innerHTML = '<p class="text-slate-500 text-center py-4">Belum ada kode QR. Tekan "Buat / Perbarui Kode QR" — pastikan daftar undangan sudah diisi di Customizer.</p>';
        return;
      }
      box.innerHTML = rows.map((r, i) => {
        return '<div class="neu-card p-3 flex items-center gap-3">' +
          '<div id="token-qr-' + i + '" class="w-[72px] h-[72px] shrink-0 bg-white p-1 rounded-lg border border-slate-200 flex items-center justify-center"></div>' +
          '<div class="flex-1 min-w-0">' +
            '<div class="font-bold text-slate-800 truncate">' + r.nama + '</div>' +
            '<div class="text-slate-500 truncate">' + r.instansi + (r.jabatan && r.jabatan !== '-' ? ' • ' + r.jabatan : '') + '</div>' +
            '<div class="mt-1 font-semibold ' + (r.used_at ? 'text-emerald-700' : 'text-amber-700') + '">' + (r.used_at ? '✅ Sudah hadir' : '⏳ Belum hadir') + '</div>' +
          '</div>' +
          '<button onclick="copyCardLink(\\'' + r.token + '\\')" class="neu-btn px-3 py-2 font-bold text-emerald-700 shrink-0">🔗 Salin Tautan</button>' +
        '</div>';
      }).join('');
      rows.forEach((r, i) => {
        const el = document.getElementById('token-qr-' + i);
        if (el && typeof QRCode !== 'undefined') {
          new QRCode(el, { text: 'CHK:' + managedEventId + ':' + r.token, width: 64, height: 64, correctLevel: QRCode.CorrectLevel.M });
        }
      });
    }

    function copyCardLink(token) {
      const url = window.location.origin + '/kartu?e=' + managedEventId + '&t=' + token;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => alert('Tautan kartu disalin. Kirim lewat WA ke peserta.'));
      } else {
        prompt('Salin tautan kartu ini:', url);
      }
    }

    // currentPin sekarang menyimpan TOKEN SESI (bukan PIN), dikirim di header x-admin-token.
    try { currentPin = localStorage.getItem('adminToken') || ''; } catch (_) {}
    let setupMode = false;

    function saveToken(t) {
      currentPin = t || '';
      try { if (t) localStorage.setItem('adminToken', t); else localStorage.removeItem('adminToken'); } catch (_) {}
    }

    function showLoginBox() {
      document.getElementById('admin-panel').classList.add('hidden');
      document.getElementById('logout-btn').classList.add('hidden');
      document.getElementById('admin-login-box').classList.remove('hidden');
    }

    async function prepareLoginBox() {
      try {
        const r = await fetch('/api/admin/auth-status');
        const st = await r.json();
        setupMode = !st.has_admin;
      } catch (_) { setupMode = false; }
      document.getElementById('setup-fields').classList.toggle('hidden', !setupMode);
      document.getElementById('admin-password-input').setAttribute('autocomplete', setupMode ? 'new-password' : 'current-password');
      document.getElementById('login-title').textContent = setupMode ? 'Buat Akun Admin Pertama' : 'Masuk Panel Panitia';
      document.getElementById('login-submit').textContent = setupMode ? 'Buat Akun & Masuk' : 'Masuk Dashboard';
    }

    async function submitLogin() {
      const email = document.getElementById('admin-email-input').value.trim();
      const password = document.getElementById('admin-password-input').value;
      let url = '/api/admin/login';
      let body = { email: email, password: password };
      if (setupMode) {
        const pw2 = document.getElementById('admin-password2-input').value;
        if (password.length < 8) return alert('Password minimal 8 karakter.');
        if (password !== pw2) return alert('Ulangan password tidak sama.');
        url = '/api/admin/setup';
        body.pin = document.getElementById('admin-oldpin-input').value;
      }
      const btn = document.getElementById('login-submit');
      btn.disabled = true;
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        let data = null;
        try { data = await res.json(); } catch (_) {}
        if (!res.ok || !data || !data.token) {
          return alert((data && data.error) || ('Gagal masuk (kode ' + res.status + ').'));
        }
        saveToken(data.token);
        document.getElementById('admin-password-input').value = '';
        document.getElementById('admin-password2-input').value = '';
        document.getElementById('admin-oldpin-input').value = '';
        await loginAdmin();
      } finally {
        btn.disabled = false;
      }
    }

    async function logoutAdmin() {
      try {
        await fetch('/api/admin/logout', { method: 'POST', headers: { 'x-admin-token': currentPin } });
      } catch (_) {}
      saveToken('');
      if (liveRefreshTimer) { clearInterval(liveRefreshTimer); liveRefreshTimer = null; }
      await prepareLoginBox();
      showLoginBox();
    }

    async function changePassword() {
      const oldPw = prompt('Password lama:');
      if (oldPw === null) return;
      const newPw = prompt('Password baru (minimal 8 karakter):');
      if (newPw === null) return;
      if (newPw.length < 8) return alert('Password baru minimal 8 karakter.');
      if (prompt('Ulangi password baru:') !== newPw) return alert('Ulangan password tidak sama.');
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify({ old_password: oldPw, new_password: newPw })
      });
      const data = await res.json().catch(() => ({}));
      alert(res.ok ? 'Password berhasil diganti.' : (data.error || 'Gagal mengganti password.'));
    }

    async function addAdminUser() {
      const email = prompt('Email admin baru:');
      if (!email) return;
      const pw = prompt('Password untuk admin baru (minimal 8 karakter):');
      if (pw === null) return;
      if (pw.length < 8) return alert('Password minimal 8 karakter.');
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify({ email: email, password: pw })
      });
      const data = await res.json().catch(() => ({}));
      alert(res.ok ? 'Akun admin ' + email + ' berhasil ditambahkan.' : (data.error || 'Gagal menambah admin.'));
    }

    // Memuat (ulang) seluruh data dashboard memakai token sesi.
    async function loginAdmin() {
      if (!currentPin) { await prepareLoginBox(); return showLoginBox(); }
      const res = await fetch('/api/admin/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: '{}'
      });

      if (res.status === 401) {
        saveToken('');
        await prepareLoginBox();
        showLoginBox();
        return;
      }
      if (!res.ok) {
        let msg = 'Gagal memuat dashboard (kode ' + res.status + ').';
        try { const e = await res.json(); if (e && e.error) msg = e.error; } catch (_) {}
        return alert(msg);
      }
      const data = await res.json();
      allEvents = data.events;
      document.getElementById('admin-email-label').textContent = data.admin_email || '';
      document.getElementById('logout-btn').classList.remove('hidden');
      primarySlotId = data.active_event_id;
      secondarySlotId = data.second_active_event_id;
      if (!managedEventId) managedEventId = primarySlotId || allEvents[0]?.id || 1;
      currentAttendances = data.attendances;

      document.getElementById('admin-login-box').classList.add('hidden');
      document.getElementById('admin-panel').classList.remove('hidden');

      updateKioskButtonUI();
      renderEventSelector();
      renderHistoryList();
      await switchManagedEvent();
      toggleLiveRefresh();
    }

    function toggleLiveRefresh() {
      if (liveRefreshTimer) {
        clearInterval(liveRefreshTimer);
        liveRefreshTimer = null;
      }
      const enabled = document.getElementById('tog-live-refresh')?.checked;
      if (enabled && currentPin) {
        liveRefreshTimer = setInterval(async () => {
          if (!managedEventId || !currentPin) return;
          const res = await fetch('/api/admin/attendances/' + managedEventId, {
            headers: { 'x-admin-token': currentPin }
          });
          if (res.ok) {
            const freshRows = await res.json();
            if (freshRows.length !== currentAttendances.length) {
              currentAttendances = freshRows;
              const ev = allEvents.find(e => e.id === managedEventId);
              if (ev) ev.attendee_count = freshRows.length;
              loadEventIntoAdminUI(managedEventId, currentAttendances);
              renderHistoryList();
            }
          }
        }, 12000);
      }
    }

    function renderEventSelector() {
      const sel = document.getElementById('admin-event-selector');
      sel.innerHTML = allEvents.map(ev => {
        let tag = '';
        if (!ev.is_active) tag = \` [ARSIP • \${ev.event_date}]\`;
        else if (ev.id === primarySlotId) tag = ' [EVENT 1 AKTIF]';
        else if (ev.id === secondarySlotId) tag = ' [EVENT 2 AKTIF]';
        return \`<option value="\${ev.id}" \${ev.id === managedEventId ? 'selected' : ''}>\${ev.title}\${tag}</option>\`;
      }).join('');
    }

    // =========================================================================
    // RENDER DAFTAR HISTORY KEGIATAN LAMPAU
    // =========================================================================
    function renderHistoryList() {
      const container = document.getElementById('history-cards-container');
      if (!container) return;

      const monthFilter = document.getElementById('history-filter-month')?.value || '';
      const searchQ = (document.getElementById('history-search-input')?.value || '').toLowerCase();

      const filtered = allEvents.filter(ev => {
        const matchMonth = !monthFilter || (ev.event_date || '').startsWith(monthFilter);
        const matchText =
          (ev.title || '').toLowerCase().includes(searchQ) ||
          (ev.location_name || '').toLowerCase().includes(searchQ) ||
          (ev.organizer || '').toLowerCase().includes(searchQ);
        return matchMonth && matchText;
      });

      if (filtered.length === 0) {
        container.innerHTML = \`<div class="col-span-full text-center py-8 text-xs text-slate-500">Tidak ada riwayat kegiatan yang cocok dengan filter.</div>\`;
        return;
      }

      container.innerHTML = filtered.map(ev => {
        const isLive = !!ev.is_active;
        const count = ev.attendee_count ?? 0;
        return \`
          <div class="p-4 rounded-2xl bg-white/60 border border-slate-300/60 flex flex-col justify-between gap-3">
            <div>
              <div class="flex justify-between items-start gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold \${isLive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">
                  \${isLive ? '🟢 Aktif' : '📦 Arsip Lampau'}
                </span>
                <span class="text-xs font-bold accent-text">👥 \${count} Peserta</span>
              </div>
              <h4 class="font-bold text-sm text-slate-800 mt-2 leading-snug">\${ev.title}</h4>
              <p class="text-[11px] text-slate-600 mt-1">📅 \${ev.event_date || '-'} • 📍 \${ev.location_name || '-'}</p>
              <p class="text-[11px] text-slate-500 truncate">\${ev.organizer || '-'}</p>
            </div>

            <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-300/50 text-xs">
              <button onclick="openHistoryEvent(\${ev.id}, false)" class="neu-btn-accent flex-1 py-2 px-3 font-bold">
                📋 Buka & Lihat Data
              </button>
              <button onclick="openHistoryEvent(\${ev.id}, true)" class="neu-btn py-2 px-3 font-bold text-slate-800" title="Langsung Cetak SPJ">
                🖨️ Cetak
              </button>
            </div>
          </div>
        \`;
      }).join('');
    }

    function resetHistoryFilter() {
      document.getElementById('history-filter-month').value = '';
      document.getElementById('history-search-input').value = '';
      renderHistoryList();
    }

    async function openHistoryEvent(eventId, autoPrint) {
      managedEventId = eventId;
      document.getElementById('admin-event-selector').value = eventId;
      await switchManagedEvent();
      switchAdminSubTab('rekap');
      if (autoPrint) {
        setTimeout(() => window.print(), 350);
      }
    }

    async function downloadFullBackupJSON() {
      const res = await fetch('/api/admin/backup', {
        headers: { 'x-admin-token': currentPin }
      });
      if (!res.ok) return alert('Gagal membuat file backup.');
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const today = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = 'Backup_E_Presensi_' + today + '.json';
      a.click();
    }

    function restoreFromBackupJSON(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async function(e) {
        try {
          const parsed = JSON.parse(e.target.result);
          if (!Array.isArray(parsed.events) || !Array.isArray(parsed.attendances)) {
            return alert('Format file JSON bukan backup E-Presensi yang valid.');
          }
          if (!confirm(\`Ditemukan \${parsed.events.length} acara dan \${parsed.attendances.length} data peserta di file backup. Tambahkan ke arsip History sekarang?\`)) {
            return;
          }
          for (const ev of parsed.events) {
            const evAtts = parsed.attendances.filter(a => a.event_id === ev.id);
            await fetch('/api/admin/restore-event', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
              body: JSON.stringify({ event: ev, attendances: evAtts })
            });
          }
          alert('Seluruh arsip kegiatan dan tanda tangan dari file backup berhasil dipulihkan ke History!');
          await loginAdmin();
          switchAdminSubTab('history');
        } catch (err) {
          alert('Gagal membaca file JSON: ' + err.message);
        }
      };
      reader.readAsText(file);
    }

    async function switchManagedEvent() {
      managedEventId = Number(document.getElementById('admin-event-selector').value);
      const res = await fetch('/api/admin/attendances/' + managedEventId, {
        headers: { 'x-admin-token': currentPin }
      });
      currentAttendances = await res.json();
      const ev = allEvents.find(e => e.id === managedEventId);
      if (ev) ev.attendee_count = currentAttendances.length;
      loadEventIntoAdminUI(managedEventId, currentAttendances);
      renderHistoryList();
    }

    function parseInvitedClient(raw) {
      if (!raw || !raw.trim()) return [];
      return raw.split(/\\r?\\n/).map(l => l.trim()).filter(Boolean).map(line => {
        const sep = line.includes(';') ? ';' : line.includes('\\t') ? '\\t' : ',';
        const parts = line.split(sep).map(p => p.trim());
        return { nama: parts[0] || '', instansi: parts[1] || '', jabatan: parts[2] || '' };
      }).filter(x => x.nama.length > 0);
    }

    function loadEventIntoAdminUI(eventId, rows) {
      const ev = allEvents.find(e => e.id === eventId);
      if (!ev) return;

      document.body.setAttribute('data-theme', ev.theme_color || 'emerald');

      const statusArea = document.getElementById('active-status-area');
      const isSlot1 = ev.id === primarySlotId && ev.is_active;
      const isSlot2 = ev.id === secondarySlotId && ev.is_active;

      let slotHTML = '';
      if (!ev.is_active) {
        slotHTML += \`
          <div class="px-3 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-800">📦 Diarsipkan (History Lampau)</div>
          <button onclick="toggleEventActiveStatus(\${ev.id}, true)" class="neu-btn w-full py-1.5 text-xs font-bold accent-text mt-1.5">
            ✅ Aktifkan Kembali Event Ini
          </button>
        \`;
      } else {
        if (isSlot1) {
          slotHTML += \`<div class="flex items-center justify-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white">● Event 1 (Utama)</span>
            <button onclick="setEventSlot(1, null)" class="text-[11px] text-rose-600 font-bold underline">Lepas</button>
          </div>\`;
        } else {
          slotHTML += \`<button onclick="setEventSlot(1, \${ev.id})" class="neu-btn w-full py-1.5 text-xs font-bold accent-text">Pasang sebagai Event 1</button>\`;
        }

        if (isSlot2) {
          slotHTML += \`<div class="flex items-center justify-center gap-1.5 mt-1.5">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-teal-600 text-white">● Event 2</span>
            <button onclick="setEventSlot(2, null)" class="text-[11px] text-rose-600 font-bold underline">Lepas</button>
          </div>\`;
        } else if (!isSlot1) {
          slotHTML += \`<button onclick="setEventSlot(2, \${ev.id})" class="neu-btn w-full py-1.5 text-xs font-bold text-teal-800 mt-1.5">+ Pasang sebagai Event 2</button>\`;
        }

        slotHTML += \`<button onclick="toggleEventActiveStatus(\${ev.id}, false)" class="neu-btn w-full py-1.5 text-xs font-bold text-slate-700 mt-1.5">
          📦 Selesai & Arsipkan ke History
        </button>\`;
      }
      statusArea.innerHTML = slotHTML;

      const invitedList = parseInvitedClient(ev.invited_list || '');
      const invitedSummary = document.getElementById('stat-invited-summary');
      const unattendedPanel = document.getElementById('unattended-panel');

      if (invitedList.length > 0) {
        const attendedSet = new Set(rows.map(r => (r.nama || '').toLowerCase().trim()));
        currentUnattended = invitedList.filter(inv => !attendedSet.has(inv.nama.toLowerCase().trim()));

        invitedSummary.classList.remove('hidden');
        invitedSummary.innerText = \`Dari \${invitedList.length} undangan • Belum hadir: \${currentUnattended.length}\`;

        if (currentUnattended.length > 0) {
          unattendedPanel.classList.remove('hidden');
          document.getElementById('unattended-count').innerText = currentUnattended.length;
          document.getElementById('unattended-list-chips').innerHTML = currentUnattended
            .map(u => \`<span class="px-2.5 py-1 rounded-xl bg-rose-50 border border-rose-200 text-[11px] text-rose-900 font-medium">\${u.nama}\${u.instansi ? ' (' + u.instansi + ')' : ''}</span>\`)
            .join('');
        } else {
          unattendedPanel.classList.add('hidden');
        }
      } else {
        currentUnattended = [];
        invitedSummary.classList.add('hidden');
        unattendedPanel.classList.add('hidden');
      }

      document.getElementById('tog-event-active').checked = !!ev.is_active;
      document.getElementById('cust-title').value = ev.title;
      document.getElementById('cust-organizer').value = ev.organizer;
      document.getElementById('cust-kop-top').value = ev.kop_header_top || '';
      document.getElementById('cust-kop-address').value = ev.kop_address || '';
      document.getElementById('cust-nomor-surat').value = ev.nomor_surat || '';
      document.getElementById('cust-date').value = ev.event_date;
      document.getElementById('cust-start-time').value = ev.start_time || '';
      document.getElementById('cust-end-time').value = ev.end_time || '';
      document.getElementById('cust-location').value = ev.location_name;
      document.getElementById('cust-theme').value = ev.theme_color || 'emerald';

      document.getElementById('cust-invited-list').value = ev.invited_list || '';
      document.getElementById('tog-restrict-invited').checked = !!ev.restrict_to_invited;
      document.getElementById('tog-zigzag').checked = ev.print_zigzag !== 0;
      document.getElementById('tog-certificate').checked = !!ev.enable_certificate;

      document.getElementById('print-mode-badge').innerText =
        ev.print_zigzag !== 0 ? 'Format Cetak: SPJ Zig-Zag' : 'Format Cetak: Standar';

      editLogoBase64 = ev.logo_base64 || '';
      const prev = document.getElementById('cust-logo-preview');
      const place = document.getElementById('cust-logo-placeholder');
      if (editLogoBase64) {
        prev.src = editLogoBase64;
        prev.classList.remove('hidden');
        place.classList.add('hidden');
        setEventFavicon(editLogoBase64);
      } else {
        prev.classList.add('hidden');
        place.classList.remove('hidden');
      }

      document.getElementById('tog-duplicate').checked = ev.prevent_duplicate !== 0;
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

      document.getElementById('cust-sign-place-date').value = ev.sign_place_date || '';
      document.getElementById('cust-sign-title').value = ev.sign_title || '';
      document.getElementById('cust-sign-name').value = ev.sign_name || '';
      document.getElementById('cust-sign-nip').value = ev.sign_nip || '';

      document.getElementById('tog-gps').checked = !!ev.gps_enabled;
      document.getElementById('cust-lat').value = ev.gps_lat || '';
      document.getElementById('cust-lng').value = ev.gps_lng || '';
      document.getElementById('cust-radius').value = ev.gps_radius_meters || 100;

      document.getElementById('print-kop-top').innerText = ev.kop_header_top || '';
      document.getElementById('print-organizer').innerText = ev.organizer;
      document.getElementById('print-address').innerText = ev.kop_address || '';
      document.getElementById('print-title').innerText = 'DAFTAR HADIR ' + ev.title;

      const pNoSurat = document.getElementById('print-nomor-surat');
      if (ev.nomor_surat && ev.nomor_surat.trim() !== '') {
        pNoSurat.innerText = 'Nomor: ' + ev.nomor_surat;
        pNoSurat.classList.remove('hidden');
      } else {
        pNoSurat.classList.add('hidden');
      }

      document.getElementById('print-date').innerText = ev.event_date;
      document.getElementById('print-location').innerText = ev.location_name;
      const pLogo = document.getElementById('print-logo');
      if (ev.logo_base64) {
        pLogo.src = ev.logo_base64;
        pLogo.classList.remove('hidden');
      } else {
        pLogo.classList.add('hidden');
      }

      const signBlock = document.getElementById('print-signature-block');
      if (ev.sign_name && ev.sign_name.trim() !== '') {
        signBlock.classList.remove('hidden');
        document.getElementById('print-sign-place-date').innerText = ev.sign_place_date || '';
        document.getElementById('print-sign-title').innerText = ev.sign_title || '';
        document.getElementById('print-sign-name').innerText = ev.sign_name;
        const pNip = document.getElementById('print-sign-nip');
        if (ev.sign_nip && ev.sign_nip.trim() !== '') {
          pNip.innerText = 'NIP. ' + ev.sign_nip;
          pNip.classList.remove('hidden');
        } else {
          pNip.classList.add('hidden');
        }
      } else {
        signBlock.classList.add('hidden');
      }

      document.getElementById('stat-total').innerText = rows.length;
      renderFilteredTable();
    }

    function copyUnattendedNames() {
      if (!currentUnattended.length) return;
      const ev = allEvents.find(e => e.id === managedEventId);
      const text = \`*Daftar Peserta Belum Mengisi Presensi (\${ev?.title || ''}):*\\n\` +
        currentUnattended.map((u, i) => \`\${i + 1}. \${u.nama}\${u.instansi ? ' (' + u.instansi + ')' : ''}\`).join('\\n');
      navigator.clipboard.writeText(text);
      alert('Daftar nama peserta yang belum hadir berhasil disalin ke clipboard!');
    }

    function importInvitedCSV(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        document.getElementById('cust-invited-list').value = e.target.result;
        alert('Daftar undangan berhasil dimuat! Jangan lupa tekan "Simpan Semua Pengaturan Acara".');
      };
      reader.readAsText(file);
    }

    async function toggleEventActiveStatus(id, isActive) {
      const msg = isActive
        ? 'Aktifkan kembali event ini?'
        : 'Tutup & arsipkan event ini ke History? Data kehadiran dan tanda tangan tetap tersimpan aman.';
      if (!confirm(msg)) return;

      await fetch('/api/admin/events/' + id + '/toggle-active', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify({ is_active: isActive })
      });

      const ev = allEvents.find(e => e.id === id);
      if (ev) ev.is_active = isActive ? 1 : 0;
      if (!isActive) {
        if (primarySlotId === id) primarySlotId = null;
        if (secondarySlotId === id) secondarySlotId = null;
      }

      renderEventSelector();
      renderHistoryList();
      loadEventIntoAdminUI(managedEventId, currentAttendances);
    }

    async function setEventSlot(slot, eventId) {
      await fetch('/api/admin/active-slots', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify({ slot, event_id: eventId })
      });
      if (slot === 1) primarySlotId = eventId;
      if (slot === 2) secondarySlotId = eventId;
      if (eventId) {
        const ev = allEvents.find(e => e.id === eventId);
        if (ev) ev.is_active = 1;
      }
      renderEventSelector();
      renderHistoryList();
      loadEventIntoAdminUI(managedEventId, currentAttendances);
    }

    function renderFilteredTable() {
      const ev = allEvents.find(e => e.id === managedEventId);
      if (!ev) return;

      const keyword = (document.getElementById('search-attendee')?.value || '').toLowerCase();
      const filtered = currentAttendances.filter(r =>
        (r.nama || '').toLowerCase().includes(keyword) ||
        (r.instansi || '').toLowerCase().includes(keyword) ||
        (r.jabatan || '').toLowerCase().includes(keyword)
      );

      const useZigZag = ev.show_ttd && ev.print_zigzag !== 0;

      const headRow = document.getElementById('table-head-row');
      headRow.innerHTML = \`
        <th class="py-2.5 px-2 text-center w-10">No</th>
        <th class="py-2.5 px-2">Nama Lengkap</th>
        \${ev.instansi_mode !== 'hidden' ? \`<th class="py-2.5 px-2">\${ev.instansi_label}</th>\` : ''}
        \${ev.jabatan_mode !== 'hidden' ? \`<th class="py-2.5 px-2">\${ev.jabatan_label}</th>\` : ''}
        \${ev.show_selfie ? '<th class="py-2.5 px-2 text-center">Foto Wajah</th>' : ''}
        \${useZigZag ? '<th colspan="2" class="py-2.5 px-2 text-center">Tanda Tangan</th>' : (ev.show_ttd ? '<th class="py-2.5 px-2 text-center">Tanda Tangan</th>' : '')}
        <th class="py-2.5 px-2 text-center no-print">Aksi</th>
      \`;

      const tbody = document.getElementById('table-body');
      tbody.innerHTML = filtered.map((r, i) => {
        const num = i + 1;
        const isOdd = num % 2 === 1;

        let ttdCells = '';
        if (useZigZag) {
          ttdCells = isOdd
            ? \`<td class="py-1.5 px-2 text-left align-top w-36"><span class="text-[10px] text-slate-500 mr-1">\${num}.</span><img src="\${r.ttd_base64}" class="h-10 inline-block object-contain" /></td><td class="py-1.5 px-2 w-36"></td>\`
            : \`<td class="py-1.5 px-2 w-36"></td><td class="py-1.5 px-2 text-left align-top w-36"><span class="text-[10px] text-slate-500 mr-1">\${num}.</span><img src="\${r.ttd_base64}" class="h-10 inline-block object-contain" /></td>\`;
        } else if (ev.show_ttd) {
          ttdCells = \`<td class="py-2 px-2 text-center"><img src="\${r.ttd_base64}" class="h-10 mx-auto object-contain" /></td>\`;
        }

        return \`
          <tr>
            <td class="py-2 px-2 text-center">\${num}</td>
            <td class="py-2 px-2">
              <div class="font-bold text-slate-800">\${r.nama}</div>
              \${r.distance_meters !== null ? \`<div class="text-[11px] text-emerald-700 no-print">📍 Jarak: \${r.distance_meters}m</div>\` : ''}
            </td>
            \${ev.instansi_mode !== 'hidden' ? \`<td class="py-2 px-2">\${r.instansi}</td>\` : ''}
            \${ev.jabatan_mode !== 'hidden' ? \`<td class="py-2 px-2">\${r.jabatan}</td>\` : ''}
            \${ev.show_selfie ? \`<td class="py-2 px-2 text-center"><img src="\${r.selfie_base64}" class="w-12 h-12 rounded-lg object-cover mx-auto" /></td>\` : ''}
            \${ttdCells}
            <td class="py-2 px-2 text-center no-print space-x-2">
              <button onclick="openEditModal(\${r.id})" class="text-xs text-emerald-700 font-semibold hover:underline">Edit</button>
              <button onclick="deleteAttendance(\${r.id})" class="text-xs text-rose-600 font-semibold hover:underline">Hapus</button>
            </td>
          </tr>
        \`;
      }).join('');
    }

    function openEditModal(id) {
      const r = currentAttendances.find(item => item.id === id);
      if (!r) return;
      document.getElementById('edit-att-id').value = r.id;
      document.getElementById('edit-att-nama').value = r.nama || '';
      document.getElementById('edit-att-instansi').value = r.instansi || '';
      document.getElementById('edit-att-jabatan').value = r.jabatan || '';
      document.getElementById('edit-att-nip').value = r.nip === '-' ? '' : (r.nip || '');
      document.getElementById('edit-att-phone').value = r.phone === '-' ? '' : (r.phone || '');
      document.getElementById('edit-att-modal').classList.remove('hidden');
    }

    function closeEditModal() {
      document.getElementById('edit-att-modal').classList.add('hidden');
    }

    async function saveEditedAttendance() {
      const id = document.getElementById('edit-att-id').value;
      const payload = {
        nama: document.getElementById('edit-att-nama').value,
        instansi: document.getElementById('edit-att-instansi').value,
        jabatan: document.getElementById('edit-att-jabatan').value,
        nip: document.getElementById('edit-att-nip').value,
        phone: document.getElementById('edit-att-phone').value
      };
      if (!payload.nama.trim()) return alert('Nama peserta tidak boleh kosong.');

      const res = await fetch('/api/admin/attendance/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        closeEditModal();
        await switchManagedEvent();
      }
    }

    function switchAdminSubTab(tab) {
      const tabs = ['rekap', 'history', 'customizer'];
      tabs.forEach(t => {
        const box = document.getElementById('admin-sub-' + t);
        const btn = document.getElementById('subtab-' + t);
        if (t === tab) {
          box.classList.remove('hidden');
          btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold neu-btn-accent';
        } else {
          box.classList.add('hidden');
          btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold neu-btn text-slate-700';
        }
      });
      if (tab === 'history') renderHistoryList();
    }

    async function createNewEventPrompt() {
      const title = prompt('Masukkan Nama Acara Baru (Contoh: Rapat Wali Murid Kelas 7):');
      if (!title) return;
      const res = await fetch('/api/admin/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify({ title })
      });
      if (res.ok) {
        const created = await res.json();
        managedEventId = created.id;
        if (!secondarySlotId) {
          await setEventSlot(2, created.id);
        }
        await loginAdmin();
        switchAdminSubTab('customizer');
      }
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
          setEventFavicon(editLogoBase64);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    async function saveEventCustomization() {
      const payload = {
        is_active: document.getElementById('tog-event-active').checked,
        title: document.getElementById('cust-title').value,
        organizer: document.getElementById('cust-organizer').value,
        kop_header_top: document.getElementById('cust-kop-top').value,
        kop_address: document.getElementById('cust-kop-address').value,
        nomor_surat: document.getElementById('cust-nomor-surat').value,
        event_date: document.getElementById('cust-date').value,
        start_time: document.getElementById('cust-start-time').value,
        end_time: document.getElementById('cust-end-time').value,
        location_name: document.getElementById('cust-location').value,
        theme_color: document.getElementById('cust-theme').value,
        logo_base64: editLogoBase64,
        invited_list: document.getElementById('cust-invited-list').value,
        restrict_to_invited: document.getElementById('tog-restrict-invited').checked,
        print_zigzag: document.getElementById('tog-zigzag').checked,
        enable_certificate: document.getElementById('tog-certificate').checked,
        instansi_mode: document.getElementById('cust-instansi-mode').value,
        instansi_label: document.getElementById('cust-instansi-label').value,
        instansi_options: document.getElementById('cust-instansi-options').value,
        jabatan_mode: document.getElementById('cust-jabatan-mode').value,
        jabatan_label: document.getElementById('cust-jabatan-label').value,
        jabatan_options: document.getElementById('cust-jabatan-options').value,
        prevent_duplicate: document.getElementById('tog-duplicate').checked,
        show_nip: document.getElementById('tog-nip').checked,
        show_phone: document.getElementById('tog-phone').checked,
        show_ttd: document.getElementById('tog-ttd').checked,
        show_selfie: document.getElementById('tog-selfie').checked,
        sign_place_date: document.getElementById('cust-sign-place-date').value,
        sign_title: document.getElementById('cust-sign-title').value,
        sign_name: document.getElementById('cust-sign-name').value,
        sign_nip: document.getElementById('cust-sign-nip').value,
        gps_enabled: document.getElementById('tog-gps').checked,
        gps_lat: document.getElementById('cust-lat').value,
        gps_lng: document.getElementById('cust-lng').value,
        gps_radius_meters: document.getElementById('cust-radius').value
      };

      const res = await fetch('/api/admin/events/' + managedEventId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': currentPin },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert('Kustomisasi acara berhasil disimpan!');
        await loginAdmin();
      }
    }

    async function deleteCurrentEvent() {
      if (allEvents.length <= 1) return alert('Minimal harus tersisa 1 acara.');
      if (!confirm('Hapus permanen acara ini beserta seluruh data kehadirannya? (Gunakan tombol "Arsipkan ke History" jika hanya ingin menutup acara).')) return;
      await fetch('/api/admin/events/' + managedEventId, {
        method: 'DELETE',
        headers: { 'x-admin-token': currentPin }
      });
      managedEventId = null;
      await loginAdmin();
    }

    async function deleteAttendance(id) {
      if (!confirm('Hapus data peserta ini?')) return;
      await fetch('/api/admin/attendance/' + id, {
        method: 'DELETE',
        headers: { 'x-admin-token': currentPin }
      });
      switchManagedEvent();
    }

    function exportCSV() {
      const ev = allEvents.find(e => e.id === managedEventId);
      let csv = 'No,Nama Lengkap,Lembaga/Instansi,Jabatan,NIP,No HP,Jarak GPS (m),Waktu Hadir\\n';
      currentAttendances.forEach((r, i) => {
        csv += \`\${i+1},"\${r.nama}","\${r.instansi}","\${r.jabatan}","\${r.nip}","\${r.phone}","\${r.distance_meters ?? '-'}","\${r.created_at}"\\n\`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeTitle = (ev?.title || 'Kegiatan').replace(/[^a-zA-Z0-9]/g, '_');
      a.download = \`Daftar_Hadir_\${safeTitle}_\${ev?.event_date || ''}.csv\`;
      a.click();
    }

    loginAdmin();
  </script>
</body>
</html>`;
}

// 3. KARTU QR PRIBADI PESERTA (/kartu?e=<event_id>&t=<token>)
// Peserta membuka tautan ini dari WA dan menunjukkan QR-nya di pintu untuk
// dipindai panitia. Halaman ini tidak mencatat kehadiran apa pun.
export function renderCardHTML() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kartu QR Kehadiran — E-Presensi Digital</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  ${SHARED_STYLES}
</head>
<body class="p-4 md:p-8" data-theme="emerald">
  <div class="max-w-md mx-auto">
    <div class="neu-card p-6 md:p-8 text-center space-y-4">
      <span class="px-3 py-1 text-xs font-semibold accent-badge rounded-full">E-Presensi Digital</span>
      <div>
        <h1 id="card-event-title" class="text-xl font-bold text-slate-800">Memuat kartu...</h1>
        <p id="card-event-org" class="text-xs font-semibold accent-text mt-0.5">-</p>
        <p id="card-event-meta" class="text-xs text-slate-500 mt-1">-</p>
      </div>
      <div class="p-5 rounded-2xl bg-white border border-slate-200">
        <div id="card-qrcode" class="flex justify-center py-2"></div>
        <div id="card-name" class="font-bold text-slate-800 mt-2">-</div>
        <div id="card-instansi" class="text-xs text-slate-500">-</div>
      </div>
      <div id="card-status" class="p-3 rounded-2xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300">Tunjukkan QR ini di pintu masuk untuk dipindai panitia.</div>
      <p class="text-[11px] text-slate-500">Satu QR hanya berlaku untuk satu orang dan satu acara. Jangan bagikan ke orang lain.</p>
    </div>
  </div>

  <script>
    async function loadCard() {
      const params = new URLSearchParams(window.location.search);
      const e = params.get('e') || '';
      const t = params.get('t') || '';
      const res = await fetch('/api/card?e=' + encodeURIComponent(e) + '&t=' + encodeURIComponent(t));
      if (!res.ok) {
        document.getElementById('card-event-title').innerText = 'Kartu tidak ditemukan';
        document.getElementById('card-event-org').innerText = 'Periksa kembali tautan dari panitia.';
        return;
      }
      const d = await res.json();
      document.getElementById('card-event-title').innerText = d.event_title;
      document.getElementById('card-event-org').innerText = d.organizer;
      document.getElementById('card-event-meta').innerText = d.event_date + ' • ' + d.location_name;
      document.getElementById('card-name').innerText = d.nama;
      document.getElementById('card-instansi').innerText = d.instansi + (d.jabatan && d.jabatan !== '-' ? ' • ' + d.jabatan : '');
      if (typeof QRCode !== 'undefined') {
        new QRCode(document.getElementById('card-qrcode'), { text: 'CHK:' + d.event_id + ':' + d.token, width: 200, height: 200, correctLevel: QRCode.CorrectLevel.H });
      }
      if (d.checked_in) {
        const st = document.getElementById('card-status');
        st.className = 'p-3 rounded-2xl text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300';
        st.innerText = '✅ Sudah tercatat hadir.';
      }
    }
    loadCard();
  </script>
</body>
</html>`;
}
