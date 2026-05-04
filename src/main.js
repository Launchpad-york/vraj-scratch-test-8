const spotlightTitles = [
  { title: 'Neon Harbour', meta: 'Thriller · 2024', badge: 'Original', hue: '204, 86%, 42%' },
  { title: 'The Long Arc', meta: 'Drama series · 3 seasons', badge: 'Trending', hue: '280, 45%, 38%' },
  { title: 'Nightshift', meta: 'Sci‑fi · Feature', badge: 'New', hue: '200, 70%, 35%' },
  { title: 'Rimfire Road', meta: 'Western · Limited', badge: '', hue: '25, 55%, 38%' },
  { title: 'Glass Orchestra', meta: 'Music doc', badge: '4K', hue: '320, 50%, 40%' },
  { title: 'Paper Tiger', meta: 'Crime · Season finale', badge: '', hue: '160, 35%, 32%' },
];

const bingeTitles = [
  { title: 'Cold Ledger', meta: 'Mystery · S2 streaming', badge: 'Binge', hue: '210, 55%, 36%' },
  { title: 'Little Victories', meta: 'Comedy · Feel‑good', badge: '', hue: '45, 70%, 45%' },
  { title: 'Parallel Lives', meta: 'Anthology · 8 episodes', badge: 'Original', hue: '265, 40%, 42%' },
  { title: 'Second Sun', meta: 'Adventure · Weekly', badge: '', hue: '15, 65%, 40%' },
  { title: 'Quiet Hours', meta: 'Slow TV · Unwind', badge: '', hue: '190, 30%, 34%' },
];

function cardMarkup(item) {
  const badge = item.badge
    ? `<span class="card__badge">${item.badge}</span>`
    : '';
  return `
    <article class="card">
      <div class="card__thumb" style="background-image: linear-gradient(145deg, hsl(${item.hue}), hsla(0,0%,6%,0.9)), radial-gradient(circle at 20% 0%, rgba(255,255,255,0.2), transparent 55%)">
        ${badge}
      </div>
      <div class="card__body">
        <h3 class="card__title">${item.title}</h3>
        <p class="card__meta">${item.meta}</p>
      </div>
    </article>
  `;
}

function fillRow(row, items) {
  const track = row.querySelector('[data-track]');
  if (!track) return;
  track.innerHTML = items.map(cardMarkup).join('');
}

function initRows() {
  const rows = document.querySelectorAll('[data-row]');
  if (rows.length >= 2) {
    fillRow(rows[0], spotlightTitles);
    fillRow(rows[1], bingeTitles);
  }

  document.querySelectorAll('[data-row]').forEach((row) => {
    const track = row.querySelector('[data-track]');
    const prev = row.querySelector('[data-prev]');
    const next = row.querySelector('[data-next]');
    if (!track || !prev || !next) return;

    const step = () => Math.min(track.clientWidth * 0.85, 480);

    prev.addEventListener('click', () => {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    next.addEventListener('click', () => {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });
  });
}

function initNav() {
  const inner = document.querySelector('.nav__inner');
  const menu = document.querySelector('[data-menu]');
  if (!inner || !menu) return;

  menu.addEventListener('click', () => {
    const open = inner.classList.toggle('nav__inner--open');
    menu.setAttribute('aria-expanded', String(open));
  });

  inner.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      inner.classList.remove('nav__inner--open');
      menu.setAttribute('aria-expanded', 'false');
    });
  });
}

function initYear() {
  const el = document.querySelector('[data-year]');
  if (el) el.textContent = String(new Date().getFullYear());
}

document.querySelector('[data-search]')?.addEventListener('click', () => {
  window.alert('Search is decorative on this demo page.');
});

initRows();
initNav();
initYear();
