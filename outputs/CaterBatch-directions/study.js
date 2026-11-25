const directions = {
  pass: { name: 'The Service Pass', art: 'service-pass', motif: 'documentary kitchen photography', alt: 'A chef consults a slip at the kitchen pass beneath warm side lighting.', title: 'The count changes at the pass.', copy: 'The chef has already committed the first 180 portions. The revised ticket changes what can still go into the oven at 11:00.', end: 'A calendar clipped to a green scope card opens the pilot discussion. End with the kitchen ready for service and a quiet, ruled footer.', color: '#163f34', entry: {x: 32}, revision: {y: -32} },
  map: { name: 'The Service Map', art: 'service-map', motif: 'architectural kitchen cutaway', alt: 'A fictional campus kitchen cutaway locates the prep bench, oven and serving counter.', title: 'The decision happens at the oven.', copy: 'Follow the prep-to-service route to the oven. Six slots are available. The changed count leaves two of them free in the revised second batch.', end: 'The boundary around one fictional service location becomes a four-week pilot scope. Follow the route line into a grouped footer.', color: '#164542', entry: {y: 28}, revision: {x: 44} },
  edition: { name: 'The Prep Edition', art: 'prep-edition', motif: 'printed production records', alt: 'Two cream prep tickets on a steel clip show the initial and revised cover estimates.', title: 'One change. Two prep sheets.', copy: 'Keep the original estimate visible beneath its dated revision. A reviewer can trace each changed quantity to the source that justifies it.', end: 'Two linked slips distinguish the paid evaluation from the annual bundle hypothesis. A plum colophon holds the four module names, contact, privacy and sources.', color: '#45283b', entry: {x: -32}, revision: {y: 36} }
};
const button = document.querySelector('#motion');
const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
let allowMotion = !prefersStill.matches;
let selected = 'pass';
let context, lenis, tick;
function resetMotion() {
  context?.revert();
  if (tick) gsap.ticker.remove(tick);
  tick = null;
  lenis?.destroy();
  lenis = null;
}
function animate() {
  if (!window.gsap || !window.ScrollTrigger || !window.Lenis) {
    button.disabled = true;
    button.textContent = 'Still view';
    return;
  }
  resetMotion();
  button.setAttribute('aria-pressed', String(allowMotion));
  button.textContent = allowMotion ? 'Motion on' : 'Motion off';
  if (!allowMotion) return;
  gsap.registerPlugin(ScrollTrigger);
  lenis = new Lenis({smoothWheel: true, autoRaf: false, anchors: true});
  lenis.on('scroll', ScrollTrigger.update);
  tick = time => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  const mode = directions[selected];
  context = gsap.context(() => {
    gsap.from('#board', {...mode.entry, opacity: 0.75, duration: .7, ease:'power2.out'});
    const scene = gsap.timeline({scrollTrigger:{trigger:'.scene',start:'top 92%',end:'center 57%',scrub:.32}});
    scene.from('.copy', {x:-24, duration:.5}, 0)
      .from('.original', {x:-45, opacity:.25, duration:.42},0)
      .from('.revision', {...mode.revision, opacity:.15, duration:.55},.18)
      .from('.pan', {y:10, scaleX:.7, transformOrigin:'left center', stagger:.045, duration:.3},.42)
      .from('.evidence', {y:18, duration:.35},.62);
  });
  ScrollTrigger.refresh();
}
function selectDirection(key) {
  selected = key;
  const value = directions[key];
  const board = document.querySelector('#board');
  const file = 'assets/' + value.art + '.jpg';
  board.src = file;
  board.alt = value.alt;
  document.querySelector('#full').href = file;
  document.querySelector('#window').className = 'window ' + key;
  document.querySelector('#caption').textContent = value.name + ' · ' + value.motif;
  document.querySelector('#scene-title').textContent = value.title;
  document.querySelector('#scene-copy').textContent = value.copy;
  document.querySelector('#close-desc').textContent = value.end;
  document.querySelector('.scene').style.setProperty('--theme',value.color);
  for (const choice of document.querySelectorAll('[data-mode]')) choice.setAttribute('aria-pressed',String(choice.dataset.mode === key));
  animate();
}
for (const choice of document.querySelectorAll('[data-mode]')) choice.addEventListener('click', () => selectDirection(choice.dataset.mode));
button.addEventListener('click', () => { allowMotion = !allowMotion; animate(); });
prefersStill.addEventListener('change', event => {allowMotion = !event.matches; animate();});
selectDirection('pass');
