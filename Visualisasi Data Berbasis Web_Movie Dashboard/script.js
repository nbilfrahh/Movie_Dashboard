let genre = -1; // -1 = semua genre
const $ = id => document.getElementById(id);
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const inGenre = g => g < 0 ? FILMS : FILMS.filter(f => f[6].includes(g));
const YEARS = Array.from({ length: 37 }, (_, i) => 1980 + i);
Chart.defaults.font.family = 'Figtree, sans-serif';

// rating hanya dari film dengan >= 10 vote; nilai uang 0 dianggap data kosong
const metrics = {
  rating: f => avg(f.filter(x => x[3] >= 10).map(x => x[2])),
  revenue: f => avg(f.filter(x => x[5] > 0).map(x => x[5])),
  budget: f => avg(f.filter(x => x[4] > 0).map(x => x[4]))
};
const axes = (x, y) => ({
  x: { title: { display: true, text: x }, grid: { display: false } },
  y: { beginAtZero: true, title: { display: true, text: y } }
});
const base = { responsive: true, maintainAspectRatio: false };
const make = (id, type, data, options) => new Chart($(id), { type, data, options: { ...base, ...options } });

const bar = make('bar', 'bar', { labels: [], datasets: [{ data: [] }] }, {
  plugins: { legend: { display: false } },
  onClick: (e, hit) => { if (hit.length) setGenre(GENRES.indexOf(bar.data.labels[hit[0].index])); }
});
const line = make('line', 'line', { labels: YEARS, datasets: [{ label: 'Jumlah film', data: [], borderColor: '#a3214a', backgroundColor: '#a3214a22', fill: true, tension: 0.3, pointRadius: 2 }] },
  { interaction: { mode: 'index', intersect: false }, scales: axes('Tahun rilis', 'Jumlah film') });
const pie = make('pie', 'pie', { labels: ['Di bawah 5', '5 – 5,9', '6 – 6,9', '7 ke atas'], datasets: [{ data: [], backgroundColor: ['#8d8390', '#d9486e', '#12807a', '#ffc63d'] }] }, {
  plugins: {
    legend: { position: 'bottom' },
    tooltip: { callbacks: { label: c => ` ${c.raw} film (${(c.raw / c.dataset.data.reduce((a, b) => a + b) * 100).toFixed(1)}%)` } }
  }
});

function drawBar() {
  const m = $('metric').value;
  const items = GENRES.map((g, i) => ({ g, i, v: +metrics[m](inGenre(i)).toFixed(1) })).sort((a, b) => b.v - a.v);
  bar.data.labels = items.map(x => x.g);
  bar.data.datasets[0] = { data: items.map(x => x.v), borderRadius: 6, backgroundColor: items.map(x => genre < 0 || genre === x.i ? '#a3214a' : '#e3c3cd') };
  bar.options.scales = axes('Genre', $('metric').selectedOptions[0].text);
  bar.update();
}
function setGenre(g) {
  genre = g;
  const films = inGenre(g);
  [...$('chips').children].forEach((b, i) => b.setAttribute('aria-pressed', i - 1 === g));
  $('count').textContent = films.length.toLocaleString('id-ID');
  $('rating').textContent = metrics.rating(films).toFixed(2);
  $('revenue').textContent = (films.reduce((a, f) => a + f[5], 0) / 1000).toFixed(1) + ' M';
  line.data.datasets[0].data = YEARS.map(y => films.filter(f => f[1] === y).length);
  line.update();
  const rated = films.filter(f => f[3] >= 10).map(f => f[2]);
  pie.data.datasets[0].data = [[0, 5], [5, 6], [6, 7], [7, 11]].map(([a, b]) => rated.filter(r => r >= a && r < b).length);
  pie.update();
  $('top').replaceChildren(...[...films].sort((a, b) => b[5] - a[5]).slice(0, 5).map(f => {
    const li = document.createElement('li'), s = document.createElement('small');
    s.textContent = `${f[1]}, rating ${f[2]}, US$ ${Math.round(f[5]).toLocaleString('id-ID')} juta`;
    li.append(f[0], s);
    return li;
  }));
  drawBar();
}
['Semua', ...GENRES].forEach((name, i) => {
  const b = document.createElement('button');
  b.textContent = name;
  b.onclick = () => setGenre(i - 1);
  $('chips').append(b);
});
$('metric').onchange = drawBar;
setGenre(-1);
