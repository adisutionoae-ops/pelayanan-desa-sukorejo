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

