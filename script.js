// Keep peer-review bookmarks working after moving About Me and Reflections.
const movedPage = document.body.dataset.movedTo;
const previousSections = {
  'about.html#education-title': 'career.html#education',
  'reflections.html#reflections-title': 'goals.html',
  'reflections.html#swot-title': 'goals.html#swot',
  'reflections.html#professional-development-title': 'goals.html#professional-development',
  'goals.html#work-portfolio': 'work-portfolio.html',
  'goals.html#work-portfolio-title': 'work-portfolio.html',
  'career.html#connect-title': 'contact.html'
};
function followMovedSection() {
  const previousSection = location.pathname.split('/').pop() + location.hash;
  if (previousSections[previousSection]) {
    location.replace(previousSections[previousSection]);
  } else if (movedPage) {
    location.replace(movedPage + location.hash);
  }
}
followMovedSection();
window.addEventListener('hashchange', followMovedSection);

const button = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');
if (button && nav) {
  const setMenu = open => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!button.contains(event.target) && !nav.contains(event.target)) setMenu(false);
  });
  matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
  document.querySelector('.site-header').classList.add('menu-ready');
}
