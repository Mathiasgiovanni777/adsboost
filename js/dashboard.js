// ============================================
//  AdsBoost — Dashboard JS
// ============================================

// ── MOCK DATA ──
const mockAds = [
  { id: 1, title: 'Honda Civic 2022 - Impecável', category: 'Veículos', icon: '🚗', plano: 'Pro', views: 4820, clicks: 521, price: 89000, status: 'active', days: 12 },
  { id: 2, title: 'iPhone 14 Pro 128GB', category: 'Eletrônicos', icon: '📱', plano: 'Boost', views: 2340, clicks: 287, price: 4200, status: 'active', days: 8 },
  { id: 3, title: 'Casa 3 quartos - Tijuca', category: 'Imóveis', icon: '🏠', plano: 'Elite', views: 8910, clicks: 1203, price: 620000, status: 'active', days: 25 },
  { id: 4, title: 'Conserto de celulares', category: 'Serviços', icon: '🔧', plano: 'Starter', views: 980, clicks: 74, price: 0, status: 'active', days: 5 },
  { id: 5, title: 'Vestido de festa - GG', category: 'Moda', icon: '👗', plano: 'Boost', views: 1560, clicks: 198, price: 250, status: 'paused', days: 3 },
  { id: 6, title: 'Labrador Filhote', category: 'Pets', icon: '🐾', plano: 'Starter', views: 780, clicks: 56, price: 1800, status: 'active', days: 2 },
  { id: 7, title: 'Curso de Marketing Digital', category: 'Cursos', icon: '📚', plano: 'Pro', views: 3200, clicks: 412, price: 497, status: 'active', days: 18 },
];

const finHistory = [
  { date: '01/05/2026', desc: 'Plano Pro — Anúncio #3', value: 79, status: 'Pago' },
  { date: '08/05/2026', desc: 'Plano Boost — Anúncio #2', value: 29, status: 'Pago' },
  { date: '12/05/2026', desc: 'Plano Starter — Anúncio #6', value: 9, status: 'Pago' },
  { date: '15/05/2026', desc: 'Plano Elite — Anúncio #3 (renovação)', value: 199, status: 'Pago' },
  { date: '20/05/2026', desc: 'Plano Starter — Anúncio #4', value: 9, status: 'Pago' },
  { date: '23/05/2026', desc: 'Plano Pro — Anúncio #7', value: 79, status: 'Processando' },
];

// ── NAV ──
const navItems = document.querySelectorAll('.sn-item');
const pages = document.querySelectorAll('.dash-page');

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    navItems.forEach(n => n.classList.remove('active'));
    pages.forEach(p => p.classList.remove('active'));
    item.classList.add('active');
    const page = item.dataset.page;
    const target = document.getElementById('page-' + page);
    if (target) {
      target.classList.add('active');
      initPage(page);
    }
    // Update breadcrumb
    document.querySelector('.dash-breadcrumb').innerHTML = `Dashboard <span>/ ${item.textContent.trim()}</span>`;
    // Close sidebar on mobile
    if (window.innerWidth < 768) document.getElementById('sidebar').classList.remove('open');
  });
});

// ── SIDEBAR TOGGLE ──
document.getElementById('sidebarToggle')?.addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── KPI COUNTERS ──
function animateNum(el) {
  const target = parseInt(el.dataset.target);
  const prefix = el.dataset.prefix || '';
  const duration = 1200;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = prefix + Math.round(current).toLocaleString('pt-BR');
  }, 16);
}
document.querySelectorAll('.kpi-num').forEach(el => {
  const ob = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateNum(el); ob.disconnect(); }
  });
  ob.observe(el);
});

// ── CHART.JS GLOBAL DEFAULTS ──
const chartDefaults = {
  color: '#7a8ba0',
  borderColor: 'rgba(255,255,255,0.07)',
  plugins: {
    legend: { labels: { color: '#7a8ba0', font: { family: 'DM Sans' } } },
    tooltip: {
      backgroundColor: '#151e2e',
      borderColor: 'rgba(255,255,255,0.07)',
      borderWidth: 1,
      titleColor: '#e8edf5',
      bodyColor: '#7a8ba0',
      padding: 12,
    }
  }
};
Chart.defaults.color = '#7a8ba0';
Chart.defaults.borderColor = 'rgba(255,255,255,0.07)';

// ── MAIN CHART ──
let mainChartInstance;
function buildMainChart(days) {
  const labels = [];
  const viewsData = [];
  const clicksData = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    labels.push(d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }));
    viewsData.push(Math.round(5000 + Math.random() * 8000 + i * 80));
    clicksData.push(Math.round(400 + Math.random() * 900 + i * 10));
  }
  if (mainChartInstance) mainChartInstance.destroy();
  const ctx = document.getElementById('mainChart')?.getContext('2d');
  if (!ctx) return;
  mainChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Visualizações',
          data: viewsData,
          borderColor: '#00b8d9',
          backgroundColor: (ctx) => {
            const g = ctx.chart.ctx.createLinearGradient(0,0,0,220);
            g.addColorStop(0, 'rgba(0,184,217,0.2)');
            g.addColorStop(1, 'rgba(0,184,217,0)');
            return g;
          },
          fill: true, tension: 0.4, pointRadius: 3, borderWidth: 2,
        },
        {
          label: 'Cliques',
          data: clicksData,
          borderColor: '#00f5a0',
          backgroundColor: 'transparent',
          tension: 0.4, pointRadius: 3, borderWidth: 2,
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { intersect: false, mode: 'index' },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7a8ba0', font: { size: 11 }, maxTicksLimit: days > 30 ? 10 : days } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7a8ba0', font: { size: 11 } } }
      },
      plugins: { ...chartDefaults.plugins }
    }
  });
}

// ── CHART TABS ──
document.querySelectorAll('.ctab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ctab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildMainChart(parseInt(btn.dataset.range));
  });
});

// ── DONUT CHART ──
function buildDonutChart() {
  const ctx = document.getElementById('donutChart')?.getContext('2d');
  if (!ctx) return;
  const cats = ['Veículos', 'Eletrônicos', 'Imóveis', 'Serviços', 'Moda', 'Outros'];
  const data = [28, 22, 18, 14, 10, 8];
  const colors = ['#00f5a0', '#00b8d9', '#f5c842', '#ff4d6d', '#a855f7', '#64748b'];
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: cats,
      datasets: [{ data, backgroundColor: colors, borderWidth: 0, hoverOffset: 8 }]
    },
    options: {
      cutout: '65%',
      plugins: { legend: { display: false }, tooltip: { ...chartDefaults.plugins.tooltip } }
    }
  });
  const legend = document.getElementById('donutLegend');
  if (legend) {
    legend.innerHTML = cats.map((c, i) => `
      <div class="legend-item">
        <div class="legend-dot" style="background:${colors[i]}"></div>
        ${c}
      </div>
    `).join('');
  }
}

// ── ADS TABLE ──
function buildAdsTable() {
  const tbody = document.getElementById('adsTableBody');
  if (!tbody) return;
  const ctr = (c, v) => ((c / v) * 100).toFixed(1);
  const chipClass = { Starter: 'chip-starter', Boost: 'chip-boost', Pro: 'chip-pro', Elite: 'chip-elite' };
  tbody.innerHTML = mockAds.map(ad => `
    <tr>
      <td><span style="margin-right:8px">${ad.icon}</span>${ad.title}</td>
      <td><span class="plan-chip ${chipClass[ad.plano]}">${ad.plano}</span></td>
      <td>${ad.views.toLocaleString('pt-BR')}</td>
      <td>${ad.clicks.toLocaleString('pt-BR')}</td>
      <td style="color:var(--accent);font-weight:600">${ctr(ad.clicks, ad.views)}%</td>
      <td><span class="status-dot ${ad.status}">${ad.status === 'active' ? 'Ativo' : 'Pausado'}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn">✏️ Editar</button>
          <button class="action-btn">📊 Stats</button>
          <button class="action-btn">🚀 Boost</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── ADS CARDS ──
function buildAdsCards() {
  const grid = document.getElementById('adsCardsGrid');
  if (!grid) return;
  const ctr = (c, v) => ((c / v) * 100).toFixed(1);
  grid.innerHTML = mockAds.map(ad => `
    <div class="ad-card">
      <div class="ad-card-img">${ad.icon}</div>
      <div class="ad-card-body">
        <h4>${ad.title}</h4>
        <p>${ad.category} • ${ad.days} dias restantes • ${ad.plano}</p>
        <div class="ad-card-stats">
          <span>👁️ <strong>${ad.views.toLocaleString('pt-BR')}</strong></span>
          <span>🖱️ <strong>${ad.clicks}</strong></span>
          <span>📈 <strong>${ctr(ad.clicks, ad.views)}%</strong></span>
        </div>
        <div class="ad-card-footer">
          <button onclick="">✏️ Editar</button>
          <button class="boost">🚀 Impulsionar</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── FINANCEIRO TABLE ──
function buildFinTable() {
  const tbody = document.getElementById('finTable');
  if (!tbody) return;
  tbody.innerHTML = finHistory.map(f => `
    <tr>
      <td>${f.date}</td>
      <td>${f.desc}</td>
      <td style="color:var(--accent);font-weight:600">R$ ${f.value},00</td>
      <td><span class="plan-chip ${f.status === 'Pago' ? 'chip-pro' : 'chip-boost'}">${f.status}</span></td>
    </tr>
  `).join('');
}

// ── ANALYTICS CHARTS ──
function buildAnalyticsCharts() {
  // Hour chart
  const hourCtx = document.getElementById('hourChart')?.getContext('2d');
  if (hourCtx) {
    const hours = Array.from({ length: 24 }, (_, i) => `${i}h`);
    const vals = [120, 90, 60, 40, 30, 50, 180, 450, 820, 1100, 1400, 1600, 1550, 1450, 1300, 1100, 980, 850, 700, 500, 380, 280, 200, 150];
    new Chart(hourCtx, {
      type: 'bar',
      data: {
        labels: hours,
        datasets: [{ label: 'Views', data: vals, backgroundColor: 'rgba(0,184,217,0.5)', borderRadius: 4, borderSkipped: false }]
      },
      options: { responsive: true, plugins: { ...chartDefaults.plugins }, scales: { x: { grid: { display: false }, ticks: { color: '#7a8ba0', font: { size: 10 } } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7a8ba0' } } } }
    });
  }
  // Device chart
  const devCtx = document.getElementById('deviceChart')?.getContext('2d');
  if (devCtx) {
    new Chart(devCtx, {
      type: 'doughnut',
      data: {
        labels: ['Mobile', 'Desktop', 'Tablet'],
        datasets: [{ data: [68, 25, 7], backgroundColor: ['#00f5a0', '#00b8d9', '#f5c842'], borderWidth: 0 }]
      },
      options: { cutout: '60%', plugins: { legend: { position: 'bottom', labels: { color: '#7a8ba0', padding: 16 } }, tooltip: { ...chartDefaults.plugins.tooltip } } }
    });
  }
  // Funnel
  const funnel = document.getElementById('funnel');
  if (funnel) {
    const steps = [
      { label: 'Impressões', value: 48200, color: '#00b8d9', pct: 100 },
      { label: 'Visualizações', value: 28400, color: '#00f5a0', pct: 59 },
      { label: 'Cliques', value: 4200, color: '#f5c842', pct: 9 },
      { label: 'Contatos', value: 840, color: '#ff4d6d', pct: 1.7 },
    ];
    const maxW = 560;
    funnel.innerHTML = steps.map(s => `
      <div class="funnel-step">
        <span class="funnel-label">${s.label}</span>
        <div class="funnel-bar" style="width:${(s.pct / 100) * maxW}px; background:${s.color}20; color:${s.color}; min-width:120px">
          <span>${s.value.toLocaleString('pt-BR')}</span>
          <span>${s.pct}%</span>
        </div>
        <span class="funnel-pct"></span>
      </div>
    `).join('');
  }
}

// ── AUDIENCE ──
function buildAudience() {
  const ages = [
    { range: '18-24', pct: 22 }, { range: '25-34', pct: 38 },
    { range: '35-44', pct: 24 }, { range: '45-54', pct: 11 }, { range: '55+', pct: 5 },
  ];
  const ageEl = document.getElementById('ageChart');
  if (ageEl) {
    ageEl.innerHTML = ages.map(a => `
      <div class="bar-row">
        <span class="bar-label">${a.range}</span>
        <div class="bar-fill" style="width:${a.pct * 3}px">${a.pct}%</div>
      </div>
    `).join('');
  }
  const genEl = document.getElementById('genderChart');
  if (genEl) {
    genEl.innerHTML = `
      <div class="gen-item"><div class="gen-circle m">58%</div><span>Masculino</span></div>
      <div class="gen-item"><div class="gen-circle f">42%</div><span>Feminino</span></div>
    `;
  }
  const states = [
    { name: 'SP', pct: 35 }, { name: 'RJ', pct: 22 }, { name: 'MG', pct: 14 },
    { name: 'RS', pct: 8 }, { name: 'BA', pct: 6 }, { name: 'PR', pct: 5 },
  ];
  const statesEl = document.getElementById('statesList');
  if (statesEl) {
    statesEl.innerHTML = states.map(s => `
      <div class="state-row">
        <span class="state-name">${s.name}</span>
        <div class="state-bar-wrap"><div class="state-bar" style="width:${s.pct}%"></div></div>
        <span class="state-val">${s.pct}%</span>
      </div>
    `).join('');
  }
}

// ── PAGE INIT ──
function initPage(page) {
  if (page === 'analytics') buildAnalyticsCharts();
  if (page === 'ads') buildAdsCards();
  if (page === 'financeiro') buildFinTable();
  if (page === 'audience') buildAudience();
}

// ── INIT HOME ──
window.addEventListener('DOMContentLoaded', () => {
  buildMainChart(7);
  buildDonutChart();
  buildAdsTable();
});
