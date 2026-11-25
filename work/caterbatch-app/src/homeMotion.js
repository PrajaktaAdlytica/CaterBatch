// Scroll distance represents the interval between the count and the next oven slot.
export function animateHomepage(g, ST, media, lenis) {
  const film = document.querySelector('.cb-film');
  if (!film) return;
  const frame = i => window.dispatchEvent(new CustomEvent('cb:film-frame', {detail:i}));
  g.from('.cb-hero-intro h1 b', {yPercent:95, autoAlpha:0, stagger:.11, duration:.82, ease:'power3.out', clearProps:'all'});
  g.from('.cb-scene-art img', {scale:1.05, opacity:.45, duration:1.25, ease:'power2.out', clearProps:'all'});
  media.add('(min-width: 681px) and (min-height: 690px)', () => {
    film.classList.add('cb-film-running');
    let last = -1;
    const stage = film.querySelector('.cb-stage');
    const anim = g.timeline({scrollTrigger:{
      trigger:film, start:()=> 'top top+='+document.querySelector('.header').offsetHeight, end:()=>'+='+(film.offsetHeight-stage.offsetHeight), scrub:.32, invalidateOnRefresh:true,
      onUpdate:self=>{const i=self.progress<.3?0:self.progress<.72?1:2;if(i!==last){frame(i);last=i}}
    }});
    anim.to('.cb-scene-art',{scale:1.17,xPercent:-3,ease:'none'},0)
        .to('.cb-hero-intro',{y:-28,ease:'none'},0);
    return ()=>film.classList.remove('cb-film-running');
  });
  media.add('(max-width: 680px)', () => {
    let last=-1;
    ST.create({trigger:film,start:'top top',end:'bottom 34%',onUpdate:self=>{
      const i=self.progress<.32?0:self.progress<.72?1:2;
      if(i!==last){frame(i);last=i}
    }});
  });
  media.add('(min-width: 1050px) and (min-height: 700px)', () => {
    const shelf = document.querySelector('.cb-shelf');
    const rail = shelf.querySelector('.cb-rail');
    const track = rail.firstElementChild;
    const travel = () => Math.max(0,track.scrollWidth-rail.clientWidth);
    rail.classList.add('cb-rail-linked');
    const tl = g.timeline({scrollTrigger:{trigger:shelf,start:'center center',end:()=>'+='+travel(),pin:true,scrub:.28,invalidateOnRefresh:true}});
    tl.to(track,{x:()=>-travel(),ease:'none'},0).fromTo('.cb-rail-foot>div span',{scaleX:.14},{scaleX:1,ease:'none'},0);
    const keyboardFocus = e => {
      if(!e.target.matches(':focus-visible'))return;
      const offset = e.target.offsetLeft - track.firstElementChild.offsetLeft;
      rail.scrollLeft=0;
      lenis.scrollTo(tl.scrollTrigger.start+Math.min(travel(),Math.max(0,offset)),{immediate:true});
    };
    rail.addEventListener('focusin',keyboardFocus);
    return ()=>{rail.classList.remove('cb-rail-linked');rail.removeEventListener('focusin',keyboardFocus)};
  });
}
