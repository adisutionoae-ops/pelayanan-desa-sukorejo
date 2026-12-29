


// Tambahan Gaya Visual & Background Khas Desa Sukorejo (Hijau & Kuning Emas)
const gayaVisual = document.createElement("style");
gayaVisual.innerHTML = `
  body {
    margin: 0;
    padding: 15px;
    min-height: 100vh;
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    color: #f8fafc;
    /* Latar hijau hutan gelap elegan dengan pendaran cahaya hijau segar & kuning keemasan */
    background-color: #051811;
    background-image: 
      radial-gradient(circle at 12% 12%, rgba(16, 185, 129, 0.30) 0%, transparent 48%),
      radial-gradient(circle at 88% 85%, rgba(250, 204, 21, 0.24) 0%, transparent 48%),
      linear-gradient(135deg, #06281e 0%, #03110c 100%);
    background-attachment: fixed;
  }

  /* Efek kaca transparan dengan bingkai aksen kuning keemasan lembut */
  #app > div {
    background: rgba(15, 38, 30, 0.80) !important;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(250, 204, 21, 0.35) !important;
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
  }
`;
document.head.appendChild(gayaVisual);
const ID_PROYEK = "ibzspieotmfsazuxidhw";
const URL_DB = "https://" + ID_PROYEK + ".supabase.co";
const KUNCI_DB = "sb_publishable_qetnHINdM_ygJ_s0KJWrZw_EgJX_ZBU";
const BOS_DESA = ["adminpelayanan@desa.sukorejo.id", "kades@desa.sukorejo.id"];
let sesi = localStorage.getItem("sesi_desa") || "";
let akun = localStorage.getItem("akun_desa") || "";
let cacheSurat = [];
document.getElementById("app").innerHTML = `
<div style="max-width:750px;margin:auto;background:#1e293b;padding:20px;border-radius:14px;border:1px solid #334155;">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:center;border-bottom:1px solid #334155;padding-bottom:15px;">
    <img src="logo-madiun.png" style="width:65px;height:65px;object-fit:contain;">
    <div><h2 style="margin:0;color:#38bdf8;font-size:18px;">PEMERINTAH DESA SUKOREJO</h2><p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Kec. Saradan, Kab. Madiun, Jawa Timur (63155)</p></div>
    <img src="logo-sukorejo.png" style="width:65px;height:65px;object-fit:contain;">
  </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:15px 0;">
    <button id="btn-tab-profil" onclick="tab('profil')" style="padding:8px 12px;border:none;border-radius:8px;background:#0284c7;color:#fff;font-weight:bold;cursor:pointer;">1. Profil Desa</button>
    <button id="btn-tab-info" onclick="tab('info')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">2. Info Desa</button>
    <button id="btn-tab-surat" onclick="tab('surat')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">3. Ajukan Surat</button>
    <button id="btn-tab-status" onclick="tab('status')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">4. Cek Status</button>
    <button id="btn-tab-admin" onclick="tab('admin')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">5. Perangkat Desa</button>
  </div>
  <div id="hal-profil"></div>
  <div id="hal-info" style="display:none;"></div>
  <div id="hal-surat" style="display:none;"></div>
  <div id="hal-status" style="display:none;"></div>
  <div id="hal-admin" style="display:none;"></div>
</div>`;

function tab(nama) {
  ["profil","info","surat","status","admin"].forEach(id => {
    const aktif = (id === nama);
    document.getElementById("hal-" + id).style.display = aktif ? "block" : "none";
    const btn = document.getElementById("btn-tab-" + id);
    if (btn) {
      btn.style.background = aktif ? "#0284c7" : "#334155";
      btn.style.fontWeight = aktif ? "bold" : "normal";
    }
  });
  if (nama === "info") muatInfo();
  if (nama === "admin") cekSesi();
}
document.getElementById("hal-profil").innerHTML = `
  <h3 style="color:#38bdf8;margin-top:0;border-bottom:1px solid #334155;padding-bottom:8px;">Profil Resmi Desa Sukorejo</h3>
  <p style="font-size:14px;line-height:1.6;color:#cbd5e1;">
    <b>Desa Sukorejo</b> merupakan salah satu desa strategis di Kecamatan Saradan, Kabupaten Madiun, Provinsi Jawa Timur. Terletak di jalur penghubung utama Madiun–Nganjuk di bagian timur Kabupaten Madiun, Desa Sukorejo terus bertransformasi menghadirkan pelayanan publik berbasis digital yang cepat, transparan, dan mudah diakses seluruh lapisan masyarakat.
  </p>

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin:14px 0;">
    <div style="background:#0f172a;padding:12px;border-radius:10px;text-align:center;border:1px solid #334155;">
      <div style="font-size:11px;color:#94a3b8;">LUAS WILAYAH</div>
      <div style="font-size:18px;font-weight:bold;color:#38bdf8;margin-top:4px;">3,79 km²</div>
      <div style="font-size:11px;color:#64748b;">(± 379 Hektare)</div>
    </div>
    <div style="background:#0f172a;padding:12px;border-radius:10px;text-align:center;border:1px solid #334155;">
      <div style="font-size:11px;color:#94a3b8;">WILAYAH DUSUN</div>
      <div style="font-size:18px;font-weight:bold;color:#34d399;margin-top:4px;">7 Dusun</div>
      <div style="font-size:11px;color:#64748b;">Terbagi 31 RT</div>
    </div>
    <div style="background:#0f172a;padding:12px;border-radius:10px;text-align:center;border:1px solid #334155;">
      <div style="font-size:11px;color:#94a3b8;">KODE KEMENDAGRI</div>
      <div style="font-size:15px;font-weight:bold;color:#fbbf24;margin-top:6px;">35.19.12.2006</div>
      <div style="font-size:11px;color:#64748b;">Kode Pos: 63155</div>
    </div>
  </div>

  <div style="background:#0f172a;padding:14px;border-radius:10px;border-left:4px solid #10b981;margin:14px 0;font-size:13px;line-height:1.7;">
    <b style="color:#34d399;font-size:14px;">Visi & Misi Pemerintahan Desa</b><br>
    <b>Visi:</b> <i>"Mewujudkan Desa Sukorejo yang Maju, Mandiri, Sejahtera, Guyub Rukun, dan Berdaya Saing melalui Tata Kelola Pemerintahan yang Bersih dan Transparan."</i><br>
    <b>Misi Utama:</b><br>
    1. Meningkatkan kualitas pelayanan administrasi kependudukan berbasis digital yang cepat dan bebas pungli.<br>
    2. Mengoptimalkan pengelolaan aset desa (Tanah Kas Desa) dan potensi pertanian secara transparan untuk kesejahteraan warga.<br>
    3. Mendorong pertumbuhan UMKM lokal, infrastruktur jalan antar-dusun, serta pemberdayaan pemuda dan karang taruna.<br>
    4. Melestarikan nilai gotong royong, seni budaya lokal, dan kerukunan antarperguruan pencak silat di Bumi Kampung Pesilat.
  </div>

  <div style="background:#0f172a;padding:14px;border-radius:10px;border-left:4px solid #f59e0b;margin:14px 0;font-size:13px;line-height:1.6;">
    <b style="color:#fbbf24;font-size:14px;">Potensi Unggulan & Karakteristik Desa</b><br>
    • <b>Sektor Pertanian & Perkebunan:</b> Didukung lahan sawah irigasi dan tadah hujan yang produktif dengan komoditas utama padi, jagung, palawija, dan tebu.<br>
    • <b>Ekonomi & UMKM Jalur Strategis:</b> Posisi desa yang dilintasi jalur utama Saradan membuka peluang usaha kuliner, perdagangan hasil bumi, dan jasa kerajinan warga.<br>
    • <b>Sosial Budaya:</b> Kehidupan masyarakat yang religius, guyub dalam tradisi bersih desa, serta menjunjung tinggi persaudaraan di wilayah Kabupaten Madiun Kampung Pesilat.
  </div>

  <h4 style="color:#38bdf8;margin:18px 0 8px;">Pembagian Wilayah Administratif (7 Dusun & 31 RT)</h4>
  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:14px;">
    <tr style="background:#0f172a;color:#38bdf8;"><th style="padding:8px;text-align:left;">Nama Dusun</th><th style="padding:8px;text-align:left;">Cakupan RT</th><th style="padding:8px;text-align:left;">Kamituwo / Kasun</th></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Dusun Sukorejo 1</td><td style="padding:7px;border-bottom:1px solid #334155;">RT 01 – RT 08</td><td style="padding:7px;border-bottom:1px solid #334155;">Ghatut Cahyo Baruno</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Dusun Sukorejo 2</td><td style="padding:7px;border-bottom:1px solid #334155;">RT 09 – RT 16</td><td style="padding:7px;border-bottom:1px solid #334155;">Ghatut Cahyo Baruno</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Dusun Menggung</td><td style="padding:7px;border-bottom:1px solid #334155;">RT 17 – RT 20</td><td style="padding:7px;border-bottom:1px solid #334155;">Catur Prasaktiono</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Dusun Kedungpring</td><td style="padding:7px;border-bottom:1px solid #334155;">RT 21 – RT 24</td><td style="padding:7px;border-bottom:1px solid #334155;">Kuswanto</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Dusun Pandansari</td><td style="padding:7px;border-bottom:1px solid #334155;">RT 25 – RT 26</td><td style="padding:7px;border-bottom:1px solid #334155;">Dhadin Piftra Juana</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Dusun Bangasri</td><td style="padding:7px;border-bottom:1px solid #334155;">RT 27 – RT 28</td><td style="padding:7px;border-bottom:1px solid #334155;">Dhadin Piftra Juana (Plt.)</td></tr>
    <tr><td style="padding:7px;">Dusun Kaligunting</td><td style="padding:7px;">RT 29 – RT 31</td><td style="padding:7px;">Adi Sutiono</td></tr>
  </table>

  <h4 style="color:#38bdf8;margin:18px 0 8px;">Susunan Pemerintahan Desa Sukorejo</h4>
  <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:14px;">
    <tr style="background:#0f172a;color:#38bdf8;"><th style="padding:8px;text-align:left;">Jabatan</th><th style="padding:8px;text-align:left;">Nama Pejabat</th></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kepala Desa</td><td style="padding:7px;border-bottom:1px solid #334155;"><b>KUSHADIANTO</b></td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Sekretaris Desa (Sekdes)</td><td style="padding:7px;border-bottom:1px solid #334155;">PRASTYO EKO CAHYONO</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kaur Keuangan</td><td style="padding:7px;border-bottom:1px solid #334155;">HENDRO WIBOWO</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kaur Perencanaan</td><td style="padding:7px;border-bottom:1px solid #334155;">YENI MARGIANTI</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kaur TU & Umum (Plt.)</td><td style="padding:7px;border-bottom:1px solid #334155;">BUDI ASWIN</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kasi Pemerintahan</td><td style="padding:7px;border-bottom:1px solid #334155;">SUHADI</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kasi Kesejahteraan & Pelayanan</td><td style="padding:7px;border-bottom:1px solid #334155;">BUDI ASWIN</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kamituwo Sukorejo</td><td style="padding:7px;border-bottom:1px solid #334155;">GHATUT CAHYO BARUNO</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kamituwo Menggung</td><td style="padding:7px;border-bottom:1px solid #334155;">CATUR PRASAKTIONO</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kamituwo Kedungpring</td><td style="padding:7px;border-bottom:1px solid #334155;">KUSWANTO</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kamituwo Pandansari</td><td style="padding:7px;border-bottom:1px solid #334155;">DHADIN PIFTRA JUANA</td></tr>
    <tr><td style="padding:7px;border-bottom:1px solid #334155;">Kamituwo Bangasri (Plt.)</td><td style="padding:7px;border-bottom:1px solid #334155;">DHADIN PIFTRA JUANA</td></tr>
    <tr><td style="padding:7px;">Kamituwo Kaligunting</td><td style="padding:7px;">ADI SUTIONO</td></tr>
  </table>

  <div style="background:#0f172a;padding:12px 14px;border-radius:10px;font-size:12px;color:#94a3b8;line-height:1.6;">
    <b style="color:#f8fafc;">Jam Pelayanan Kantor Desa Sukorejo:</b><br>
    • Senin – Kamis: 08.00 – 15.00 WIB<br>
    • Jumat: 08.00 – 11.30 WIB<br>
    • Pengajuan Surat Online & Cek Tiket: <b>Buka 24 Jam Nonstop</b>
  </div>
`;

document.getElementById("hal-info").innerHTML = `
  <h3 style="color:#38bdf8;margin-top:0;">Papan Informasi & Pengumuman Desa</h3>
  <div id="list-info-warga" style="font-size:14px;color:#cbd5e1;">Memuat pengumuman...</div>
`;

async function muatInfo() {
  const box = document.getElementById("list-info-warga");
  try {
    const res = await fetch(URL_DB + "/rest/v1/info_desa?select=*&order=id.desc", { headers: { apikey: KUNCI_DB } });
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) { box.innerHTML = "<p>Belum ada pengumuman terbaru.</p>"; return; }
    box.innerHTML = data.map(d => `
      <div style="background:#0f172a;padding:14px;border-radius:10px;border-left:4px solid #0284c7;margin-bottom:10px;">
        <span style="background:#0284c7;color:#fff;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:bold;">${d.kategori || "Info Desa"}</span>
        <h4 style="margin:8px 0 4px;color:#fff;">${d.judul}</h4>
        <p style="margin:0;color:#cbd5e1;white-space:pre-line;">${d.isi}</p>
      </div>
    `).join("");
  } catch (e) { box.innerHTML = "<p>Gagal memuat info desa.</p>"; }
}
const gayaInput = "width:100%;padding:10px;margin:6px 0 12px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;box-sizing:border-box;";

document.getElementById("hal-surat").innerHTML = `
  <h3 style="color:#38bdf8;margin-top:0;">Formulir Pengajuan Surat Online</h3>
  <p style="font-size:13px;color:#94a3b8;">Isi data sesuai KTP/KK Anda. Simpan Kode Tiket setelah mengirim permohonan.</p>
  <label style="font-size:13px;">Nama Lengkap Pemohon *</label>
  <input id="w-nama" style="${gayaInput}" placeholder="Sesuai KTP">
  <label style="font-size:13px;">NIK (16 Digit) *</label>
  <input id="w-nik" style="${gayaInput}" placeholder="3519xxxxxxxxxxxx">
  <label style="font-size:13px;">Wilayah Dusun *</label>
  <select id="w-dusun" style="${gayaInput}">
    <option value="Dusun Sukorejo 1">Dusun Sukorejo 1 (RT 01 - RT 08)</option>
    <option value="Dusun Sukorejo 2">Dusun Sukorejo 2 (RT 09 - RT 16)</option>
    <option value="Dusun Menggung">Dusun Menggung (RT 17 - RT 20)</option>
    <option value="Dusun Kedungpring">Dusun Kedungpring (RT 21 - RT 24)</option>
    <option value="Dusun Pandansari">Dusun Pandansari (RT 25 - RT 26)</option>
    <option value="Dusun Bangasri">Dusun Bangasri (RT 27 - RT 28)</option>
    <option value="Dusun Kaligunting">Dusun Kaligunting (RT 29 - RT 31)</option>
  </select>
  <label style="font-size:13px;">Nomor RT / RW *</label>
  <input id="w-rtrw" style="${gayaInput}" placeholder="Contoh: RT 02 / RW 01">
  <label style="font-size:13px;">Nomor WhatsApp Aktif *</label>
  <input id="w-wa" style="${gayaInput}" placeholder="Contoh: 081234567890">
  <label style="font-size:13px;">Jenis Surat yang Diajukan *</label>
  <select id="w-jenis" style="${gayaInput}">
    <option>Surat Keterangan Domisili</option>
    <option>Surat Keterangan Usaha (SKU)</option>
    <option>Surat Keterangan Tidak Mampu (SKTM)</option>
    <option>Surat Pengantar KTP / KK</option>
    <option>Surat Pengantar SKCK</option>
    <option>Surat Keterangan Belum Menikah</option>
    <option>Surat Keterangan Kehilangan</option>
  </select>
  <label style="font-size:13px;">Keperluan / Keterangan Tambahan *</label>
  <textarea id="w-perlu" rows="3" style="${gayaInput}" placeholder="Contoh: Persyaratan pengajuan KUR Bank / pendaftaran sekolah"></textarea>
  <button id="btn-kirim" onclick="kirimSurat()" style="width:100%;padding:12px;background:#10b981;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">Kirim Pengajuan Surat</button>
  <div id="box-tiket" style="display:none;margin-top:15px;padding:15px;background:#064e3b;border:1px solid #10b981;border-radius:10px;text-align:center;">
    Pengajuan Berhasil! Simpan Kode Tiket Anda:<br>
    <b id="kode-tiket-baru" style="font-size:22px;color:#34d399;letter-spacing:2px;"></b>
  </div>
`;

async function kirimSurat() {
  const nama = document.getElementById("w-nama").value.trim();
  const nik = document.getElementById("w-nik").value.trim();
  const dusun = document.getElementById("w-dusun").value;
  const rtrw = document.getElementById("w-rtrw").value.trim();
  const wa = document.getElementById("w-wa").value.trim();
  const jenis = document.getElementById("w-jenis").value;
  const perlu = document.getElementById("w-perlu").value.trim();

  if (!nama || !nik || !rtrw || !wa || !perlu) { alert("Mohon lengkapi semua kolom wajib (*)!"); return; }

  const tiket = "SKR-" + Math.floor(1000 + Math.random() * 9000);
  const btn = document.getElementById("btn-kirim");
  btn.innerText = "Mengirim..."; btn.disabled = true;

  try {
    const res = await fetch(URL_DB + "/rest/v1/permohonan_surat", {
      method: "POST",
      headers: { apikey: KUNCI_DB, "Content-Type": "application/json" },
      body: JSON.stringify({
        kode_tiket: tiket,
        nama_warga: nama,
        nik: nik,
        dusun_rt: dusun + " " + rtrw,
        no_wa: wa,
        jenis_surat: jenis,
        keperluan: perlu,
        status: "Menunggu Verifikasi"
      })
    });
    if (!res.ok) throw new Error("Gagal mengirim permohonan");
    document.getElementById("box-tiket").style.display = "block";
    document.getElementById("kode-tiket-baru").innerText = tiket;
    document.getElementById("w-nama").value = "";
    document.getElementById("w-nik").value = "";
    document.getElementById("w-rtrw").value = "";
    document.getElementById("w-wa").value = "";
    document.getElementById("w-perlu").value = "";
  } catch (e) { alert("Error: " + e.message); }
  finally { btn.innerText = "Kirim Pengajuan Surat"; btn.disabled = false; }
}

document.getElementById("hal-status").innerHTML = `
  <h3 style="color:#38bdf8;margin-top:0;">Cek Status Pengajuan Surat</h3>
  <p style="font-size:13px;color:#94a3b8;">Masukkan Kode Tiket (contoh: SKR-1234) yang Anda terima saat mendaftar.</p>
  <div style="display:flex;gap:8px;">
    <input id="cari-tiket" style="${gayaInput}margin:0;" placeholder="Ketik Kode Tiket...">
    <button onclick="cekTiket()" style="padding:0 20px;background:#0284c7;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">Cek</button>
  </div>
  <div id="hasil-tiket" style="display:none;margin-top:15px;padding:15px;background:#0f172a;border-radius:10px;border-left:4px solid #38bdf8;font-size:14px;line-height:1.6;"></div>
`;

async function cekTiket() {
  const kode = document.getElementById("cari-tiket").value.trim().toUpperCase();
  const box = document.getElementById("hasil-tiket");
  if (!kode) { alert("Masukkan Kode Tiket!"); return; }
  box.style.display = "block"; box.innerHTML = "Mencari data...";
  try {
    const res = await fetch(URL_DB + "/rest/v1/permohonan_surat?kode_tiket=eq." + kode + "&select=*", { headers: { apikey: KUNCI_DB } });
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      box.innerHTML = "<span style='color:#fca5a5;'>Kode Tiket <b>" + kode + "</b> tidak ditemukan.</span>";
    } else {
      const s = data[0];
      box.innerHTML = "<b>Nama Pemohon:</b> " + s.nama_warga + "<br><b>Jenis Surat:</b> " + s.jenis_surat + "<br><b>Status Terkini:</b> <span style='color:#34d399;font-weight:bold;'>" + s.status + "</span>";
    }
  } catch (e) { box.innerHTML = "Gagal mengecek status."; }
}
document.getElementById("hal-admin").innerHTML = `
  <div id="box-login">
    <h3 style="color:#38bdf8;margin-top:0;">Login Perangkat Desa & Kades</h3>
    <label style="font-size:13px;">Email Akun Desa</label>
    <input id="adm-email" type="email" style="${gayaInput}" placeholder="adminpelayanan@desa.sukorejo.id">
    <label style="font-size:13px;">Password</label>
    <input id="adm-pass" type="password" style="${gayaInput}" placeholder="••••••••">
    <button id="btn-login" onclick="masukDesa()" style="width:100%;padding:12px;background:#0284c7;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">Masuk ke Dasbor</button>
    <p id="err-login" style="color:#fca5a5;font-size:13px;margin-top:10px;"></p>
  </div>

  <div id="box-dasbor" style="display:none;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span style="font-size:12px;color:#34d399;font-weight:bold;">● LOGIN: <span id="label-akun"></span></span>
      <button onclick="keluarDesa()" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:6px;cursor:pointer;font-size:12px;">Keluar</button>
    </div>

    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:15px;border-bottom:1px solid #334155;padding-bottom:10px;">
      <button onclick="subTab('surat')" style="padding:7px 10px;border:none;border-radius:6px;background:#0284c7;color:#fff;font-size:12px;cursor:pointer;">Pelayanan Surat</button>
      <button onclick="subTab('input-kinerja')" style="padding:7px 10px;border:none;border-radius:6px;background:#334155;color:#fff;font-size:12px;cursor:pointer;">Input Kinerja Harian</button>
      <button id="btn-rekap-bos" onclick="subTab('rekap-kinerja')" style="display:none;padding:7px 10px;border:none;border-radius:6px;background:#d97706;color:#fff;font-size:12px;cursor:pointer;">Rekap Kinerja (Kades/Admin)</button>
      <button id="btn-info-bos" onclick="subTab('posting-info')" style="display:none;padding:7px 10px;border:none;border-radius:6px;background:#059669;color:#fff;font-size:12px;cursor:pointer;">Posting Info Desa</button>
            <button id="btn-daftar-bos" onclick="subTab('daftar-akun')" style="display:none;padding:7px 10px;border:none;border-radius:6px;background:#7c3aed;color:#fff;font-size:12px;cursor:pointer;">+ Buat Akun Perangkat</button>
    </div>

        <div id="sub-surat">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <button onclick="unduhExcelSurat()" style="padding:8px 12px;background:#10b981;color:#fff;border:none;border-radius:6px;font-size:12px;font-weight:bold;cursor:pointer;">Download Register Surat (.CSV)</button>
        <span id="status-realtime" style="font-size:11px;color:#38bdf8;">● Pemantauan Surat Aktif (Auto-Refresh 15 dtk)</span>
      </div>

      <!-- Banner Notifikasi Surat Baru -->
      <div id="notif-surat-baru" style="display:none;background:#b45309;color:#fff;padding:12px;border-radius:8px;margin-bottom:14px;font-size:13px;font-weight:bold;border:1px solid #f59e0b;justify-content:space-between;align-items:center;">
        <span>🔔 ADA PERMOHONAN SURAT BARU MASUK!</span>
        <button onclick="this.parentElement.style.display='none'" style="background:#fff;color:#b45309;border:none;padding:4px 8px;border-radius:4px;font-weight:bold;cursor:pointer;font-size:11px;">Tutup</button>
      </div>

      <!-- 4 Wadah Status Terpisah -->
      <div id="wadah-menunggu" style="margin-bottom:18px;"></div>
      <div id="wadah-proses" style="margin-bottom:18px;"></div>
      <div id="wadah-siap" style="margin-bottom:18px;"></div>
      <div id="wadah-diambil" style="margin-bottom:10px;"></div>
    </div>

    <div id="sub-input-kinerja" style="display:none;">
      <h4 style="color:#38bdf8;margin-top:0;">Input Laporan Kinerja Harian Perangkat</h4>
      <label style="font-size:13px;">Nama & Jabatan Perangkat *</label>
      <select id="k-perangkat" style="${gayaInput}">
        <option>PRASTYO EKO CAHYONO - Sekretaris Desa</option>
        <option>HENDRO WIBOWO - Kaur Keuangan</option>
        <option>YENI MARGIANTI - Kaur Perencanaan</option>
        <option>BUDI ASWIN - Kasi Kesra & Pelayanan / Plt. Kaur TU</option>
        <option>SUHADI - Kasi Pemerintahan</option>
        <option>GHATUT CAHYO BARUNO - Kamituwo Sukorejo</option>
        <option>CATUR PRASAKTIONO - Kamituwo Menggung</option>
        <option>KUSWANTO - Kamituwo Kedungpring</option>
        <option>DHADIN PIFTRA JUANA - Kamituwo Pandansari / Plt. Bangasri</option>
        <option>ADI SUTIONO - Kamituwo Kaligunting</option>
      </select>
      <label style="font-size:13px;">Tanggal Kegiatan *</label>
      <input id="k-tgl" type="date" style="${gayaInput}">
      <label style="font-size:13px;">Uraian Kegiatan Kerja *</label>
      <textarea id="k-uraian" rows="3" style="${gayaInput}" placeholder="Tuliskan kegiatan pelayanan atau tugas lapangan hari ini..."></textarea>
      <button onclick="kirimLaporanKinerja()" style="width:100%;padding:11px;background:#10b981;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">Kirim Laporan Kinerja</button>
    </div>

    <div id="sub-rekap-kinerja" style="display:none;">
      <h4 style="color:#fbbf24;margin-top:0;">Rekap Kinerja Perangkat (Khusus Kades & Admin)</h4>
      <button onclick="unduhExcelKinerja()" style="margin-bottom:10px;padding:8px 12px;background:#d97706;color:#fff;border:none;border-radius:6px;font-size:12px;font-weight:bold;cursor:pointer;">Download Rekap Kinerja (.CSV)</button>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead><tr style="background:#0f172a;color:#fbbf24;"><th style="padding:8px;">Tanggal</th><th style="padding:8px;">Perangkat</th><th style="padding:8px;">Uraian Kegiatan</th></tr></thead>
          <tbody id="tbody-kinerja"></tbody>
        </table>
      </div>
    </div>

    <div id="sub-posting-info" style="display:none;">
      <h4 style="color:#34d399;margin-top:0;">Terbitkan Informasi / Pengumuman Desa</h4>
      <select id="i-kat" style="${gayaInput}">
        <option>Pengumuman Resmi</option>
        <option>Kegiatan Desa</option>
        <option>Bantuan Sosial</option>
        <option>Lelang Tanah Kas Desa</option>
      </select>
      <input id="i-judul" style="${gayaInput}" placeholder="Judul Pengumuman...">
      <textarea id="i-isi" rows="3" style="${gayaInput}" placeholder="Isi lengkap informasi untuk warga..."></textarea>
      <button onclick="postingPengumuman()" style="width:100%;padding:11px;background:#059669;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">Terbitkan ke Papan Info</button>
    </div>
        <div id="sub-daftar-akun" style="display:none;">
      <h4 style="color:#c4b5fd;margin-top:0;">Daftarkan Akun Perangkat Desa Baru</h4>
      <p style="font-size:12px;color:#94a3b8;margin-top:-6px;">Gunakan format email resmi desa (contoh: <i>sekdes@desa.sukorejo.id</i>) dan password minimal 6 karakter.</p>
      
      <label style="font-size:13px;">Pilih Nama & Jabatan Perangkat *</label>
      <select id="reg-nama" style="${gayaInput}">
        <option>PRASTYO EKO CAHYONO - Sekretaris Desa</option>
        <option>HENDRO WIBOWO - Kaur Keuangan</option>
        <option>YENI MARGIANTI - Kaur Perencanaan</option>
        <option>BUDI ASWIN - Kasi Kesra & Pelayanan</option>
        <option>SUHADI - Kasi Pemerintahan</option>
        <option>GHATUT CAHYO BARUNO - Kamituwo Sukorejo</option>
        <option>CATUR PRASAKTIONO - Kamituwo Menggung</option>
        <option>KUSWANTO - Kamituwo Kedungpring</option>
        <option>DHADIN PIFTRA JUANA - Kamituwo Pandansari</option>
        <option>ADI SUTIONO - Kamituwo Kaligunting</option>
      </select>

      <label style="font-size:13px;">Email Login Perangkat *</label>
      <input id="reg-email" type="email" style="${gayaInput}" placeholder="contoh: kamituwo.kaligunting@desa.sukorejo.id">

      <label style="font-size:13px;">Password Baru (Minimal 6 Karakter) *</label>
      <input id="reg-pass" type="password" style="${gayaInput}" placeholder="Buat password...">

      <button id="btn-simpan-akun" onclick="daftarAkunBaru()" style="width:100%;padding:11px;background:#7c3aed;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;">Daftarkan Akun Perangkat</button>
      <p id="msg-daftar" style="font-size:13px;margin-top:10px;"></p>
    </div>
  </div>
`;

let cacheKinerja = [];

function cekSesi() {
  if (sesi !== "") {
    document.getElementById("box-login").style.display = "none";
    document.getElementById("box-dasbor").style.display = "block";
    document.getElementById("label-akun").innerText = akun;
    const isBos = BOS_DESA.includes(akun.toLowerCase());
    document.getElementById("btn-rekap-bos").style.display = isBos ? "inline-block" : "none";
    document.getElementById("btn-info-bos").style.display = isBos ? "inline-block" : "none";
    document.getElementById("btn-daftar-bos").style.display = isBos ? "inline-block" : "none";
    muatSuratAdmin();
  } else {
    document.getElementById("box-login").style.display = "block";
    document.getElementById("box-dasbor").style.display = "none";
  }
}

function subTab(nama) {
  ["surat","input-kinerja","rekap-kinerja","posting-info","daftar-akun"].forEach(id => {
    const el = document.getElementById("sub-" + id);
    if (el) el.style.display = (id === nama) ? "block" : "none";
  });
  if (nama === "surat") muatSuratAdmin();
  if (nama === "rekap-kinerja") muatRekapKinerja();
}

async function daftarAkunBaru() {
  const perangkat = document.getElementById("reg-nama").value;
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-pass").value;
  const msgEl = document.getElementById("msg-daftar");
  const btn = document.getElementById("btn-simpan-akun");

  if (!email || password.length < 6) {
    msgEl.style.color = "#fca5a5";
    msgEl.innerText = "Isi email dengan benar dan pastikan password minimal 6 karakter!";
    return;
  }

  btn.innerText = "Mendaftarkan...";
  btn.disabled = true;
  msgEl.innerText = "";

  try {
    const res = await fetch(URL_DB + "/auth/v1/signup", {
      method: "POST",
      headers: { apikey: KUNCI_DB, "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email,
        password: password,
        data: { nama_jabatan: perangkat }
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.msg || data.error_description || "Gagal mendaftarkan akun.");

    msgEl.style.color = "#34d399";
    msgEl.innerHTML = "✅ Akun untuk <b>" + perangkat + "</b> (" + email + ") berhasil dibuat! Perangkat tersebut sekarang sudah bisa login.";
    document.getElementById("reg-email").value = "";
    document.getElementById("reg-pass").value = "";
  } catch (e) {
    msgEl.style.color = "#fca5a5";
    msgEl.innerText = "❌ Gagal: " + e.message;
  } finally {
    btn.innerText = "Daftarkan Akun Perangkat";
    btn.disabled = false;
  }
}

async function masukDesa() {
  const email = document.getElementById("adm-email").value.trim().toLowerCase();
  const password = document.getElementById("adm-pass").value;
  const errEl = document.getElementById("err-login");
  errEl.innerText = "";
  try {
    const res = await fetch(URL_DB + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: KUNCI_DB, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error_description || data.msg || "Email atau password salah!");
    sesi = data.access_token; akun = email;
    localStorage.setItem("sesi_desa", sesi); localStorage.setItem("akun_desa", akun);
    cekSesi();
  } catch (e) { errEl.innerText = "Gagal Login: " + e.message; }
}

function keluarDesa() {
  sesi = ""; akun = "";
  localStorage.removeItem("sesi_desa"); localStorage.removeItem("akun_desa");
  cekSesi();
}
let jumlahSuratSebelumnya = null;
let intervalCekSurat = null;

// Fungsi bunyi notifikasi ringan tanpa file audio tambahan
function bunyiNotif() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
}

function formatTanggalIndo(isoString) {
  if (!isoString) return "Tanggal Tidak Tercatat";
  const d = new Date(isoString);
  return d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

async function muatSuratAdmin(isAutoCheck = false) {
  try {
    const res = await fetch(URL_DB + "/rest/v1/permohonan_surat?select=*&order=id.desc", {
      headers: { apikey: KUNCI_DB, Authorization: "Bearer " + sesi }
    });
    if (res.status === 401) { keluarDesa(); return; }
    const data = await res.json();
    if (!Array.isArray(data)) return;

    // Cek jika ada permohonan baru masuk
    if (jumlahSuratSebelumnya !== null && data.length > jumlahSuratSebelumnya) {
      document.getElementById("notif-surat-baru").style.display = "flex";
      bunyiNotif();
    }
    jumlahSuratSebelumnya = data.length;
    cacheSurat = data;

    // Pisahkan ke 4 wadah status
    const listMenunggu = data.filter(s => s.status === "Menunggu Verifikasi");
    const listProses = data.filter(s => s.status === "Sedang Diproses");
    const listSiap = data.filter(s => s.status === "Selesai & Siap Diambil");
    const listDiambil = data.filter(s => s.status === "Sudah Diambil");

    renderWadahStatus("wadah-menunggu", "⏳ 1. Menunggu Verifikasi", "#f59e0b", listMenunggu);
    renderWadahStatus("wadah-proses", "⚙️ 2. Sedang Diproses", "#38bdf8", listProses);
    renderWadahStatus("wadah-siap", "✅ 3. Selesai & Siap Diambil", "#10b981", listSiap);
    renderWadahStatus("wadah-diambil", "📁 4. Sudah Diambil Warga", "#94a3b8", listDiambil, true);

    // Jalankan pemantauan otomatis tiap 15 detik jika belum berjalan
    if (!intervalCekSurat) {
      intervalCekSurat = setInterval(() => {
        if (sesi !== "" && document.getElementById("hal-admin").style.display === "block") {
          muatSuratAdmin(true);
        }
      }, 15000);
    }
  } catch (e) {}
}

function renderWadahStatus(idElemen, judulWadah, warnaHeader, daftarSurat, tampilTglAmbil = false) {
  const wadah = document.getElementById(idElemen);
  if (!wadah) return;

  // Kelompokkan surat berdasarkan tanggal masuk (per hari)
  const grupTanggal = {};
  daftarSurat.forEach(s => {
    const tglKunci = formatTanggalIndo(s.created_at);
    if (!grupTanggal[tglKunci]) grupTanggal[tglKunci] = [];
    grupTanggal[tglKunci].push(s);
  });

  let isiHTML = `
    <div style="background:#0f172a;border:1px solid #334155;border-radius:10px;overflow:hidden;">
      <div style="background:#1e293b;padding:10px 14px;border-bottom:2px solid ${warnaHeader};display:flex;justify-content:space-between;align-items:center;">
        <b style="color:${warnaHeader};font-size:13px;">${judulWadah}</b>
        <span style="background:${warnaHeader};color:#0f172a;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:bold;">${daftarSurat.length} Surat</span>
      </div>
      <div style="padding:10px;">
  `;

  if (daftarSurat.length === 0) {
    isiHTML += `<p style="margin:6px 0;font-size:12px;color:#64748b;text-align:center;">Tidak ada data pada kategori ini.</p>`;
  } else {
    for (const [tanggal, items] of Object.entries(grupTanggal)) {
      isiHTML += `
        <div style="background:#1e293b;color:#cbd5e1;padding:5px 10px;border-radius:6px;font-size:11px;font-weight:bold;margin:8px 0 6px;">
          📅 Masuk: ${tanggal} (${items.length} permohonan)
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:8px;">
            <thead>
              <tr style="background:#0f172a;color:#94a3b8;text-align:left;">
                <th style="padding:6px;">Tiket</th>
                <th style="padding:6px;">Pemohon</th>
                <th style="padding:6px;">Surat & Keperluan</th>
                ${tampilTglAmbil ? '<th style="padding:6px;">Tgl Diambil</th>' : ''}
                <th style="padding:6px;">Status & Aksi</th>
              </tr>
            </thead>
            <tbody>
      `;

      items.forEach(s => {
        const wa = (s.no_wa || "").replace(/^0/, "62").replace(/[^0-9]/g, "");
        const teks = encodeURIComponent("Halo " + s.nama_warga + ", status permohonan " + s.jenis_surat + " (Tiket: " + s.kode_tiket + ") saat ini: " + s.status + ". - Pemdes Sukorejo");
        isiHTML += `
          <tr>
            <td style="padding:6px;border-bottom:1px solid #334155;"><b>${s.kode_tiket}</b><br><small style="color:#94a3b8;">${s.dusun_rt}</small></td>
            <td style="padding:6px;border-bottom:1px solid #334155;">${s.nama_warga}<br><small style="color:#94a3b8;">${s.nik}</small></td>
            <td style="padding:6px;border-bottom:1px solid #334155;"><b>${s.jenis_surat}</b><br><small style="color:#cbd5e1;">${s.keperluan}</small></td>
            ${tampilTglAmbil ? `<td style="padding:6px;border-bottom:1px solid #334155;color:#34d399;font-weight:bold;">${s.tanggal_ambil || "-"}</td>` : ''}
            <td style="padding:6px;border-bottom:1px solid #334155;">
              <select onchange="gantiStatus(${s.id}, this.value)" style="padding:4px;font-size:11px;border-radius:4px;margin-bottom:4px;width:100%;">
                <option ${s.status==="Menunggu Verifikasi"?"selected":""}>Menunggu Verifikasi</option>
                <option ${s.status==="Sedang Diproses"?"selected":""}>Sedang Diproses</option>
                <option ${s.status==="Selesai & Siap Diambil"?"selected":""}>Selesai & Siap Diambil</option>
                <option ${s.status==="Sudah Diambil"?"selected":""}>Sudah Diambil</option>
              </select><br>
              <a href="https://wa.me/${wa}?text=${teks}" target="_blank" style="background:#10b981;color:#fff;padding:3px 7px;border-radius:4px;text-decoration:none;font-size:11px;display:inline-block;">WA</a>
              <button onclick="cetakSuratResmi(${s.id})" style="background:#0284c7;color:#fff;border:none;padding:3px 7px;border-radius:4px;cursor:pointer;font-size:11px;">Cetak</button>
            </td>
          </tr>
        `;
      });

      isiHTML += `</tbody></table></div>`;
    }
  }

  isiHTML += `</div></div>`;
  wadah.innerHTML = isiHTML;
}

async function gantiStatus(id, status) {
  const payload = { status };
  // Jika diubah menjadi Sudah Diambil, otomatis isi tanggal hari ini
  if (status === "Sudah Diambil") {
    payload.tanggal_ambil = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  } else {
    payload.tanggal_ambil = null;
  }

  await fetch(URL_DB + "/rest/v1/permohonan_surat?id=eq." + id, {
    method: "PATCH",
    headers: { apikey: KUNCI_DB, Authorization: "Bearer " + sesi, "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  muatSuratAdmin();
}

function cetakSuratResmi(id) {
  const s = cacheSurat.find(x => x.id === id);
  if (!s) return;
  const w = window.open("", "_blank");
  const d = w.document;
  d.body.style.fontFamily = "Times New Roman, serif";
  d.body.style.padding = "40px";
  d.body.style.lineHeight = "1.6";

  const kop = d.createElement("div");
  kop.style.textAlign = "center";
  kop.style.borderBottom = "3px double black";
  kop.style.paddingBottom = "10px";
  kop.style.fontWeight = "bold";
  kop.innerText = "PEMERINTAH KABUPATEN MADIUN\nKECAMATAN SARADAN\nDESA SUKOREJO\nAlamat: Jl. Raya Desa Sukorejo, Kec. Saradan, Kab. Madiun (63155)";
  d.body.appendChild(kop);

  const judul = d.createElement("h3");
  judul.style.textAlign = "center";
  judul.style.textDecoration = "underline";
  judul.style.marginTop = "25px";
  judul.innerText = s.jenis_surat.toUpperCase();
  d.body.appendChild(judul);

  const isi = d.createElement("p");
  isi.innerText = "Nomor Register: " + s.kode_tiket + "\n\nYang bertanda tangan di bawah ini Kepala Desa Sukorejo, Kecamatan Saradan, Kabupaten Madiun, menerangkan dengan sebenarnya bahwa:\n\nNama Lengkap : " + s.nama_warga + "\nNIK : " + s.nik + "\nAlamat / Dusun : " + s.dusun_rt + ", Desa Sukorejo\nKeperluan : " + s.keperluan + "\n\nDemikian surat keterangan ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.";
  d.body.appendChild(isi);

  const ttd = d.createElement("div");
  ttd.style.float = "right";
  ttd.style.textAlign = "center";
  ttd.style.marginTop = "40px";
  ttd.style.fontWeight = "bold";
  ttd.innerText = "Sukorejo, " + new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) + "\nKepala Desa Sukorejo,\n\n\n\nKUSHADIANTO";
  d.body.appendChild(ttd);

  w.print();
}

async function kirimLaporanKinerja() {
  const p = document.getElementById("k-perangkat").value.split(" - ");
  const tgl = document.getElementById("k-tgl").value;
  const uraian = document.getElementById("k-uraian").value.trim();
  if (!tgl || !uraian) { alert("Isi tanggal dan uraian kegiatan!"); return; }
  const res = await fetch(URL_DB + "/rest/v1/laporan_kinerja", {
    method: "POST",
    headers: { apikey: KUNCI_DB, Authorization: "Bearer " + sesi, "Content-Type": "application/json" },
    body: JSON.stringify({ email_perangkat: akun, nama_perangkat: p[0], jabatan: p[1] || "-", tanggal_kegiatan: tgl, uraian_kegiatan: uraian })
  });
  if (res.ok) { alert("Laporan kinerja berhasil dikirim!"); document.getElementById("k-uraian").value = ""; }
  else { alert("Gagal mengirim laporan kinerja."); }
}

async function muatRekapKinerja() {
  const tbody = document.getElementById("tbody-kinerja");
  tbody.innerHTML = "";
  const res = await fetch(URL_DB + "/rest/v1/laporan_kinerja?select=*&order=id.desc", {
    headers: { apikey: KUNCI_DB, Authorization: "Bearer " + sesi }
  });
  const data = await res.json();
  if (!Array.isArray(data)) return;
  cacheKinerja = data;
  data.forEach(k => {
    const tr = tbody.insertRow();
    tr.insertCell(0).innerText = k.tanggal_kegiatan;
    tr.insertCell(1).innerText = k.nama_perangkat + " (" + k.jabatan + ")";
    tr.insertCell(2).innerText = k.uraian_kegiatan;
  });
}

async function postingPengumuman() {
  const kategori = document.getElementById("i-kat").value;
  const judul = document.getElementById("i-judul").value.trim();
  const isi = document.getElementById("i-isi").value.trim();
  if (!judul || !isi) { alert("Isi judul dan pengumuman!"); return; }
  const res = await fetch(URL_DB + "/rest/v1/info_desa", {
    method: "POST",
    headers: { apikey: KUNCI_DB, Authorization: "Bearer " + sesi, "Content-Type": "application/json" },
    body: JSON.stringify({ kategori, judul, isi })
  });
  if (res.ok) { alert("Pengumuman berhasil diterbitkan!"); document.getElementById("i-judul").value = ""; document.getElementById("i-isi").value = ""; }
  else { alert("Gagal menerbitkan info."); }
}

function unduhExcelSurat() {
  if (!cacheSurat.length) return;
  let csv = "No;Tiket;Tgl Masuk;Nama;NIK;Dusun/RT;WA;Jenis Surat;Keperluan;Status;Tgl Diambil\n";
  cacheSurat.forEach((s, i) => {
    const tglMasuk = formatTanggalIndo(s.created_at);
    csv += (i + 1) + ";" + s.kode_tiket + ';"' + tglMasuk + '";"' + s.nama_warga + '";\'' + s.nik + ';"' + s.dusun_rt + '";\'' + s.no_wa + ';"' + s.jenis_surat + '";"' + s.keperluan + '";' + s.status + ';"' + (s.tanggal_ambil || "-") + '"\n';
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "Register_Surat_Sukorejo.csv";
  a.click();
}

function unduhExcelKinerja() {
  if (!cacheKinerja.length) return;
  let csv = "No;Tanggal;Nama Perangkat;Jabatan;Uraian Kegiatan\n";
  cacheKinerja.forEach((k, i) => {
    csv += (i + 1) + ";" + k.tanggal_kegiatan + ';"' + k.nama_perangkat + '";"' + k.jabatan + '";"' + k.uraian_kegiatan + '"\n';
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "Rekap_Kinerja_Sukorejo.csv";
  a.click();
}





