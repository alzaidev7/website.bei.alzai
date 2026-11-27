document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  document.querySelectorAll('.nav-item').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // 2. Render Galeri 10 Foto + Lightbox Zoom
  const photos = [
    { title: '01 • 07.11 WIB: Berkumpul & pengarahan awal study tour', url: 'assets/images/foto-1.jpg' },
    { title: '02 • Persiapan Untuk Melakukan Perjalanan Rombongan Menuju Gedung BEI Jakarta', url: 'assets/images/foto-2.jpg' },
    { title: '03 • Suasana Perjalanan Menuju Wilayah SCBD/BEI Jakarta', url: 'assets/images/foto-3.jpg' },
    { title: '04 • Kedatangan di kawasan SCBD Bursa Efek Indonesia', url: 'assets/images/foto-4.jpg' },
    { title: '05 • Suasana di Lobby Gedung BEI Jakarta', url: 'assets/images/foto-5.jpg' },
    { title: '06 • Penjelasan saham & cara kerja perdagangan efek', url: 'assets/images/foto-6.jpg' },
    { title: '07 • Mengenal indeks dan sektor saham tercatat di BEI', url: 'assets/images/foto-7.jpg' },
    { title: '08 • Menelusuri Apa yang dipajang di Gedung BEI Jakarta', url: 'assets/images/foto-8.jpg' },
    { title: '09 • Menelusuri Gedung lebih dalam', url: 'assets/images/foto-9.jpg' },
    { title: '10 • Penutup kunjungan & foto bersama di Gedung BEI', url: 'assets/images/foto-10.jpg' }
  ];

  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  let currentIdx = 0;

  galleryGrid.innerHTML = photos.map((p, i) => `
    <article class="photo-card neu-card" data-index="${i}">
      <div class="photo-thumb">
        <img src="${p.url}" alt="${p.title}" onerror="this.src='https://placehold.co/600x400/DBEAFE/1E3A8A?text=Foto+${String(i + 1).padStart(2, '0')}'" />
        <span class="photo-badge">#${String(i + 1).padStart(2, '0')}</span>
      </div>
      <h4>${p.title}</h4>
    </article>
  `).join('');

  function openLightbox(idx) {
    currentIdx = idx;
    const cardImg = galleryGrid.querySelectorAll('img')[idx];
    document.getElementById('lbImg').src = cardImg ? cardImg.src : photos[idx].url;
    document.getElementById('lbCaption').textContent = photos[idx].title;
    document.getElementById('lbCounter').textContent = `${idx + 1} / ${photos.length}`;
    lightbox.classList.add('open');
  }

  galleryGrid.querySelectorAll('.photo-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.index)));
  });

  document.getElementById('lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
  document.getElementById('lbPrev').addEventListener('click', () => openLightbox((currentIdx - 1 + photos.length) % photos.length));
  document.getElementById('lbNext').addEventListener('click', () => openLightbox((currentIdx + 1) % photos.length));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });
});
