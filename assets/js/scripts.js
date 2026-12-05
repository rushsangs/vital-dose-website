var body = document.querySelector('body');
var menuTrigger = document.querySelector('#toggle-main-menu-mobile');
var menuContainer = document.querySelector('#main-menu-mobile');

function setMenu(open) {
  menuContainer.classList.toggle('open', open);
  menuTrigger.classList.toggle('is-active', open);
  body.classList.toggle('lock-scroll', open);
}

menuTrigger.addEventListener('click', function () {
  setMenu(!menuContainer.classList.contains('open'));
});

// One-page site: close the mobile menu after jumping to a section.
menuContainer.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () { setMenu(false); });
});
