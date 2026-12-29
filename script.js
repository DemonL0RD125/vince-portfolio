const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
const links = menu.querySelectorAll('a');

document.querySelector('#year').textContent = new Date().getFullYear();

function setMenu(open) {
  menu.classList.toggle('hidden', !open);
  menu.classList.toggle('flex', open);
  toggle.setAttribute('aria-expanded', open);
}
toggle.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
document.querySelector('header').addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
    setMenu(false);
    toggle.focus();
  }
});

function highlight() {
  if (!document.querySelector('#home')) return;
  const atBottom = innerHeight + scrollY >= document.body.scrollHeight - 2;
  let current = '';
  document.querySelectorAll('main > section').forEach((section) => {
    if (section.getBoundingClientRect().top <= innerHeight / 2) current = section.id;
  });
  if (atBottom) current = 'contact';
  links.forEach((a) => {
    if (a.hash === '#' + current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlight, { passive: true });
highlight();
const topButton = document.querySelector('#top');
if (topButton) {
  const showTop = () => topButton.classList.toggle('invisible', scrollY < 300);
  addEventListener('scroll', showTop, { passive: true });
  showTop();
}

const chart = document.querySelector('#heatmap img');
if (chart) {
  const hideChart = () => (chart.parentElement.hidden = true);
  chart.addEventListener('error', hideChart);
  if (chart.complete && !chart.naturalWidth) hideChart();
  fetch('https://api.github.com/users/DemonL0RD125')
    .then((response) => (response.ok ? response.json() : Promise.reject()))
    .then((user) => {
      document.querySelector('#repos').textContent = user.public_repos;
      document.querySelector('#followers').textContent = user.followers;
      document.querySelector('#stats').hidden = false;
    })
    .catch(() => {});
}