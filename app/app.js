// Router and interactions for Japan in Numbers. Hash routes only, no network:
// the view is rendered from data.js, and every control re-renders from the
// same figures, so a control can never show a number the data does not hold.

import { GDP_CHARTS, POP_CHARTS, VIEWS } from './views.js';
import { barChart, lineChart } from './charts.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('[data-route]')];

let compareSort = { key: 'gdp', dir: -1 };

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const name = ['people', 'economy', 'compare', 'sources'].includes(hash) ? hash : 'overview';
  const render = name === 'compare' ? () => VIEWS.compare(compareSort.key, compareSort.dir) : VIEWS[name];
  view.innerHTML = render();
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '') || 'overview';
    a.classList.toggle('active', target === name);
    if (target === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

function setToggle(button) {
  const group = button.parentElement;
  group.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
  button.classList.add('active');
}

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'pop-chart') {
    setToggle(el);
    const cfg = POP_CHARTS[el.dataset.measure];
    document.getElementById('pop-chart').innerHTML = lineChart(cfg.points, { unit: cfg.unit });
  }
  if (action === 'gdp-chart') {
    setToggle(el);
    const cfg = GDP_CHARTS[el.dataset.measure];
    document.getElementById('gdp-chart').innerHTML = barChart(cfg.values, { unit: cfg.unit });
  }
  if (action === 'sort-compare') {
    const key = el.dataset.key;
    if (compareSort.key === key) compareSort.dir *= -1;
    else compareSort = { key, dir: key === 'country' ? 1 : -1 };
    route();
  }
});

window.addEventListener('hashchange', route);
route();
