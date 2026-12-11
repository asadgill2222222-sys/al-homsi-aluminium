const dialog = document.querySelector('#menu');
const opener = document.querySelector('.toggle');
const links = Array.from(dialog.querySelectorAll('nav a'));
const closeMenu = dialog.querySelector('button');
const currentDocument = location.pathname.replace(/\/$/, '/index.html');

links.forEach((link, index) => {
  link.style.setProperty('--i', index);
  if (link.pathname === currentDocument) link.setAttribute('aria-current', 'page');
});

opener.addEventListener('click', () => {
  dialog.showModal();
  document.body.classList.add('locked');
  opener.setAttribute('aria-expanded', 'true');
  closeMenu.focus();
});

closeMenu.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  document.body.classList.remove('locked');
  opener.setAttribute('aria-expanded', 'false');
  opener.focus({preventScroll:true});
});

dialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const lastLink = links.at(-1);
  if (event.shiftKey && document.activeElement === closeMenu) {
    event.preventDefault();
    lastLink.focus();
  } else if (!event.shiftKey && document.activeElement === lastLink) {
    event.preventDefault();
    closeMenu.focus();
  }
});

const hero = document.querySelector('.hero');
const enquiry = document.querySelector('.closing .primary');
const floating = document.querySelector('.float');
const header = document.querySelector('header');

function updateContactLink() {
  const beyondHero = hero.getBoundingClientRect().bottom <= 0;
  const button = enquiry.getBoundingClientRect();
  const primaryVisible = button.top < innerHeight && button.bottom > 0;
  header.classList.toggle('past-hero', beyondHero);
  floating.hidden = floating.inert = !beyondHero || primaryVisible;
}
const observer = new IntersectionObserver(updateContactLink);
observer.observe(hero);
observer.observe(enquiry);
updateContactLink();

const cover = hero.querySelector('[data-wide-alt]');
if (cover) {
  const desktop = matchMedia('(min-width:800px)');
  function describeCover() {
    cover.alt = desktop.matches ? cover.dataset.wideAlt : cover.dataset.mobileAlt;
  }
  desktop.addEventListener('change', describeCover);
  describeCover();
}
