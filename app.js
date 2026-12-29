const URL_DB = "https://supabase.co";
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
    <button onclick="tab('profil')" style="padding:8px 12px;border:none;border-radius:8px;background:#0284c7;color:#fff;font-weight:bold;cursor:pointer;">1. Profil Desa</button>
    <button onclick="tab('info')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">2. Info Desa</button>
    <button onclick="tab('surat')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">3. Ajukan Surat</button>
    <button onclick="tab('status')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">4. Cek Status</button>
    <button onclick="tab('admin')" style="padding:8px 12px;border:none;border-radius:8px;background:#334155;color:#fff;cursor:pointer;">5. Perangkat Desa</button>
  </div>
  <div id="hal-profil"></div>
  <div id="hal-info" style="display:none;"></div>
  <div id="hal-surat" style="display:none;"></div>
  <div id="hal-status" style="display:none;"></div>
  <div id="hal-admin" style="display:none;"></div>
</div>`;

function tab(nama) {
  ["profil","info","surat","status","admin"].forEach(id => {
    document.getElementById("hal-" + id).style.display = (id === nama) ? "block" : "none";
  });
  if (nama === "info") muatInfo();
  if (nama === "admin") cekSesi();
}
document.getElementById("hal-profil").innerHTML = `
  <h3 style="color:#38bdf8;margin-top:0;">Profil Desa Sukorejo</h3>
  <p style="font-size:14px;line-height:1.6;color:#cbd5e1;">
    <b>Desa Sukorejo</b> merupakan salah satu desa strategis di Kecamatan Saradan, Kabupaten Madiun, Provinsi Jawa Timur (Kode Kemendagri: <b>35.19.12.2006</b>, Kode Pos: <b>63155</b>) dengan luas wilayah <b>3,79 km² (± 379 Ha)</b>.
  </p>
  <div style="background:#0f172a;padding:14px;border-radius:10px;border-left:4px solid #10b981;margin:12px 0;font-size:13px;line-height:1.6;">
    <b style="color:#34d399;">Visi, Misi & Potensi Unggulan:</b><br>
    • <b>Visi:</b> Mewujudkan Desa Sukorejo yang Maju, Mandiri, Sejahtera, dan Berdaya Saing melalui Pelayanan Publik Transparan.<br>
    • <b>Potensi Utama:</b> Sentra pertanian pangan dan palawija (padi, jagung, tebu), pengelolaan lelang Tanah Kas Desa (TKD) secara terbuka, serta pertumbuhan UMKM di jalur strategis Madiun–Nganjuk.
  </div>
  <h4 style="color:#38bdf8;margin:16px 0 8px;">Pembagian Wilayah (7 Dusun & 31 RT)</h4>
  <ul style="font-size:13px;line-height:1.7;color:#cbd5e1;padding-left:20px;">
    <li><b>Dusun Sukorejo 1:</b> RT 01 – RT 08</li>
    <li><b>Dusun Sukorejo 2:</b> RT 09 – RT 16</li>
    <li><b>Dusun Menggung:</b> RT 17 – RT 20</li>
    <li><b>Dusun Kedungpring:</b> RT 21 – RT 24</li>
    <li><b>Dusun Pandansari:</b> RT 25 – RT 26</li>
    <li><b>Dusun Bangasri:</b> RT 27 – RT 28</li>
    <li><b>Dusun Kaligunting:</b> RT 29 – RT 31</li>
  </ul>
  <h4 style="color:#38bdf8;margin:16px 0 8px;">Susunan Pemerintahan Desa Sukorejo</h4>
  <table style="width:100%;border-collapse:collapse;font-size:13px;">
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


