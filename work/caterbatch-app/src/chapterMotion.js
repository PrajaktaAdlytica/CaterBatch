// Re-entry uses the opposite offset so the transition follows the reader in both directions.
export function animateChapters(gsap, ScrollTrigger) {
  const selectors = [
    '.cb-reveal', '.reveal', '.cb-ai li', '.cb-case', '.cb-venue', '.cb-price',
    '.cb-closing > div', '.page-head > div', '.module-photo', '.module-data',
    '.detail-split > div', '.rows > div', '.price-grid > article', '.info-grid > *',
    '.table-wrap', '.form-panel', '.scope-card', '.work-title', '.record-head',
    '.scenario', '.plan-pair > div', '.source-list', '.decision',
    '.demo-story-head > *', '.demo-decision > *', '.demo-desk-intro',
    '.access-form', '.access-art', '.footer-main > div'
  ];
  const offsets = [[-30,0],[30,0],[0,26],[0,-22]];
  document.querySelectorAll(selectors.join(',')).forEach((element,index) => {
    const [x,y] = offsets[index % offsets.length];
    const reveal = direction => gsap.fromTo(element,
      {x:()=>x*direction*Math.min(1,window.innerWidth/720),y:y*direction,opacity:0.55},
      {x:0,y:0,opacity:1,duration:0.56,ease:'power3.out',paused:true,immediateRender:false,clearProps:'transform,opacity'});
    const forward = reveal(1);
    const backward = reveal(-1);
    ScrollTrigger.create({
      trigger:element,start:'top 96%',end:'bottom 4%',
      onEnter:()=>{backward.pause();forward.restart()},
      onEnterBack:()=>{forward.pause();backward.restart()}
    });
  });
}
