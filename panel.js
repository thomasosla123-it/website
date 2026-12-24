// Panneau de brassage : relie la situation choisie au service qui y répond.
const panel = document.querySelector('.panel');
const cable = panel.querySelector('.cable');
const buttons = [...panel.querySelectorAll('button')];
document.documentElement.classList.add('js');
let active = buttons[0];

function centre(el) {
  const p = panel.getBoundingClientRect(), r = el.getBoundingClientRect();
  return [r.left - p.left + r.width / 2, r.top - p.top + r.height / 2];
}

function route() {
  const service = panel.querySelector(`[data-service="${active.dataset.to}"] .jack`);
  const wide = service.offsetParent !== null;
  const [x1, y1] = centre(active.querySelector('.jack'));
  const [x2, y2] = centre(wide ? service : panel.querySelector('.answers .jack'));
  const sag = wide ? 60 : 0;
  cable.querySelector('path').setAttribute('d', `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`);
  [[x1, y1], [x2, y2]].forEach(([x, y], i) => {
    const plug = cable.querySelectorAll('rect')[i];
    plug.setAttribute('x', x - 9);
    plug.setAttribute('y', y - 6);
  });
}

function select(button) {
  active = button;
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  panel.querySelectorAll('[data-service]').forEach(s => s.classList.toggle('on', s.dataset.service === button.dataset.to));
  panel.querySelectorAll('[data-answer]').forEach(a => { a.hidden = a.dataset.answer !== button.dataset.to; });
  route();
  cable.classList.remove('draw');
  void cable.getBoundingClientRect(); // relance l'animation
  cable.classList.add('draw');
}

buttons.forEach(b => b.addEventListener('click', () => select(b)));
new ResizeObserver(route).observe(panel);
document.fonts.ready.then(route);
select(active);
