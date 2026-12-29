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
