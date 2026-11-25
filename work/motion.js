const suite = document.querySelector('.suite');
const rail = suite.querySelector('.rail');
const chapter = suite.querySelector('.chapter');
const desktop = matchMedia('(min-width:961px) and (min-height:700px) and (prefers-reduced-motion:no-preference)');
let distance = 0;
let frame = 0;

function updateRail() {
  frame = 0;
  if (!suite.classList.contains('enhanced')) return;
  rail.scrollLeft = Math.min(distance, Math.max(0, -suite.getBoundingClientRect().top));
}
function requestUpdate() {
  if (!frame) frame = requestAnimationFrame(updateRail);
}
function measure() {
  suite.classList.toggle('enhanced', desktop.matches);
  if (!desktop.matches || chapter.offsetHeight > innerHeight + 2) {
    suite.classList.remove('enhanced');
    suite.style.removeProperty('--travel-height');
    return;
  }
  distance = Math.max(0, rail.scrollWidth - rail.clientWidth);
  suite.style.setProperty('--travel-height', (innerHeight + distance) + 'px');
  updateRail();
}
for (const link of suite.querySelectorAll('.index a')) {
  link.addEventListener('click', event => {
    if (!suite.classList.contains('enhanced')) return;
    event.preventDefault();
    const offer = document.getElementById(link.hash.slice(1));
    const offset = offer.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft - 4;
    window.scrollTo({top: scrollY + suite.getBoundingClientRect().top + Math.min(distance, Math.max(0, offset)), behavior:'instant'});
    updateRail();
    offer.focus({preventScroll:true});
  });
}
addEventListener('scroll', requestUpdate, {passive:true});
addEventListener('resize', measure);
desktop.addEventListener('change', measure);
measure();
