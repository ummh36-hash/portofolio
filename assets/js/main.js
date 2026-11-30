/* =========================================================
   Portofolio Umamah — main.js
   Foto profil, menu bawah HP, animasi scroll, dan daftar proyek.
   ========================================================= */
const GH_USER = 'ummh36-hash';
const PHOTO = 'assets/images/profil/foto.jpg'; // foto profil utama

/* ---------- Foto profil -> avatar GitHub -> inisial ---------- */
function setPhoto(src, fallback){
  const img = new Image();
  img.onload = () => document.querySelectorAll('[data-photo]').forEach(el => {
    el.innerHTML = ''; const i = img.cloneNode(); i.alt = 'Umamah'; el.appendChild(i);
  });
  img.onerror = fallback || (()=>{});
  img.src = src;
}
setPhoto(PHOTO, () => setPhoto(`https://github.com/${GH_USER}.png?size=400`));

/* ---------- Menu bawah HP: tandai bagian yang sedang dilihat ---------- */
const bnLinks = [...document.querySelectorAll('.bottom-nav a')];
const bnIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) bnLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
['home','about','work','projects','contact'].forEach(id => { const el = document.getElementById(id); if (el) bnIO.observe(el); });

/* ---------- Tahun di footer ---------- */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- Animasi saat scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){
    e.target.classList.add('show');
    e.target.querySelectorAll('[data-w]').forEach(f => f.style.width = f.dataset.w);
    e.target.querySelectorAll('[data-h]').forEach(f => f.style.height = f.dataset.h);
    io.unobserve(e.target);
  }
}), {threshold:.15});
const observe = () => document.querySelectorAll('.reveal:not(.show)').forEach(el => io.observe(el));
observe();

/* ---------- Proyek pilihan ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const THEMES = [
  {bg:'#6B1A1A', fg:'#FBF3E1'}, {bg:'#F4A6C0', fg:'#2A1A1A'}, {bg:'#B9D3EA', fg:'#6B1A1A'},
  {bg:'#F9A55B', fg:'#2A1A1A'}, {bg:'#1E1A1F', fg:'#FBF3E1'}, {bg:'#B9DE6A', fg:'#2A1A1A'}
];
const DECO = {Laravel:'<?', JavaScript:'{}', HTML:'</>', CSS:'#'};

/* EDIT: tambah / hapus / ubah proyek di sini (gambar ada di folder assets/images/projects) */
const PROJECTS = [
  { title:'Study Planner', repo:'study-planner', tech:'HTML · CSS · JS', cat:'Web App', img:'assets/images/projects/study-planner.png',
    desc:'Perencana belajar bertema stiker pastel: jadwal kuliah, tugas & tenggat, kalender, timer Pomodoro, pengingat, dan bisa dipasang sebagai PWA.' },
  { title:'Cuanis', repo:'cuanis', tech:'Laravel · Livewire', cat:'Web App', img:'assets/images/projects/cuanis.png',
    desc:'“Dompet manis untuk uang yang rapi” — aplikasi pencatat keuangan: catat pemasukan & pengeluaran, atur budget per kategori, dan pantau grafik bulanan.' },
  { title:'Booking Salon', repo:'bookingSalonUmam', tech:'Laravel', cat:'Web App', img:'assets/images/projects/booking-salon.png',
    desc:'Studio Flawless — aplikasi reservasi perawatan kecantikan online lengkap dengan katalog layanan, harga, dan dashboard admin.' },
  { title:'KIMI Finance', repo:'dashboard-finance', tech:'React · Express', cat:'Web App', img:'assets/images/projects/dashboard-finance.png',
    desc:'Dashboard keuangan pribadi full-stack dengan login JWT, grafik arus kas, kategori transaksi, dan ekspor CSV.' },
  { title:'Game Edukasi PAUD', repo:'Folder-Baru', tech:'HTML · JS', cat:'Game', img:'assets/images/projects/game-edukasi.png',
    demo:'https://game-edukasi-tawny.vercel.app', desc:'Dunia Ceria PAUD — 20 permainan edukasi anak: warna, bentuk, angka, huruf, hewan, dan banyak lagi.' },
  { title:'Kota Ilmu 3D', repo:'gameEdu', tech:'Three.js · JS', cat:'Game', img:'assets/images/projects/kota-ilmu.png',
    desc:'Game edukasi 3D open-world: jelajahi kota, temui NPC, dan selesaikan misi kuis, coding logika, serta sejarah untuk mengumpulkan XP & koin.' },
  { title:'Yayasan Jannatul Firdaus', repo:'yayasan-jannatul-firdaus', tech:'HTML · CSS', cat:'Website', img:'assets/images/projects/jannatul.png',
    demo:'https://yayasan-jannatul-firdaus.vercel.app', desc:'Website yayasan di Bekasi sebagai pusat dakwah, pendidikan Al-Qur’an, dan kegiatan sosial.' },
  { title:'Yayasan Salsabila', repo:'yayasan_salsabila', tech:'HTML · Tailwind', cat:'Website', img:'assets/images/projects/salsabila.png',
    desc:'Website profil yayasan di Cikarang — pusat pembelajaran Qur’an, program tahsin & tahfidz, serta donasi.' },
  { title:'GlowFit Landing', repo:'GlowFit-Landing', tech:'HTML · CSS', cat:'Website', img:'assets/images/projects/glowfit.png',
    demo:'https://glow-fit-landing.vercel.app', desc:'Landing page aplikasi kebugaran & nutrisi dengan tipografi tegas dan mockup aplikasi yang modern.' }
];

function renderGrid(filter='all'){
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);
  document.getElementById('grid').innerHTML = list.map((p) => {
    const t = THEMES[PROJECTS.indexOf(p) % THEMES.length];
    const link = p.demo || `https://github.com/${GH_USER}/${p.repo}`;
    return `<article class="post reveal">
      <div class="post-label">${esc(p.cat)}</div>
      <div class="post-card">
        <div class="post-top"><img src="https://github.com/${GH_USER}.png?size=60" alt="" onerror="this.style.display='none'">${GH_USER}<span class="dots">•••</span></div>
        <a class="shot" href="${esc(link)}" target="_blank" rel="noopener">
          <img src="${esc(p.img)}" alt="Tampilan ${esc(p.title)}" loading="lazy">
          <span class="lang">${esc(p.tech)}</span>
        </a>
        <div class="post-body" style="--accent:${t.bg}">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
        </div>
        <div class="post-foot">
          <a style="margin-left:0" href="https://github.com/${GH_USER}/${esc(p.repo)}" target="_blank" rel="noopener">Kode</a>
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Lihat Demo →</a>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');
  observe();
}

(function renderFilters(){
  const cats = [...new Set(PROJECTS.map(p => p.cat))];
  const box = document.getElementById('filters');
  box.innerHTML = `<button class="active" data-f="all">Semua</button>` + cats.map(c => `<button data-f="${esc(c)}">${esc(c)}</button>`).join('');
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    box.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
    renderGrid(b.dataset.f);
  };
})();
renderGrid();

document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open')));
