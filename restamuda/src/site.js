const burger = document.querySelector('.burger'), nav = document.getElementById('nav');
const setMenu = (open) => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); } });

const form = document.getElementById('quote');
if (form) {
  const el = (id) => document.getElementById(id), service = el('service'), send = el('send'), mail = el('mail');
  const services = JSON.parse(form.dataset.services);
  const kind = () => Number(form.querySelector('[name=kind]:checked').value);
  const fill = () => { service.length = 1; for (const s of services[kind()]) service.add(new Option(s, s)); };
  const update = () => {
    const lines = [form.dataset.hello, ''];
    for (const id of ['service', 'date', 'people', 'place', 'person', 'note']) {
      const v = el(id).value.trim(); if (v) lines.push(`${el(id).dataset.label}: ${v}`);
    }
    const text = encodeURIComponent(lines.join('\n'));
    send.href = `https://wa.me/${form.dataset.wa}?text=${text}`;
    mail.href = `mailto:${form.dataset.mail}?subject=RESTAMUDA&body=${text}`;
  };
  // El enlace se mantiene al día: no hace falta abrir ventanas por código.
  const check = (e) => { update(); if (!form.reportValidity()) e.preventDefault(); };
  if (location.hash === '#event') form.querySelector('[name=kind][value="1"]').checked = true;
  form.querySelectorAll('[name=kind]').forEach((r) => r.addEventListener('change', fill));
  form.addEventListener('input', update); form.addEventListener('change', update);
  form.addEventListener('submit', (e) => { e.preventDefault(); send.click(); });
  send.addEventListener('click', check); mail.addEventListener('click', check);
  fill(); update();
}
