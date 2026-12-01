import {descriptions} from './ModuleView.jsx';
import React, {useState} from 'react';
import {art, demo, products, environments, track} from './data.js';
import {Link} from './Shared.jsx';

const scenes = [
  {time:'08:30', name:'Forecast', value:'360', unit:'expected covers', note:'The first lunch count arrives.'},
  {time:'10:40', name:'Revision', value:'300', unit:'revised covers', note:'180 portions are already committed.'},
  {time:'11:00', name:'Oven slot', value:'4', unit:'pans proposed', note:'120 more portions await the chef’s review.'}
];
function Overline({children}){return <div className="cb-kicker"><span aria-hidden="true"/>{children}</div>}
function Action({to, children, light=false}){return <Link to={to} kind={'cb-action'+(light?' cb-action-light':'')}>{children}<span aria-hidden="true">↗</span></Link>}
function jump(id){document.getElementById(id)?.scrollIntoView({behavior:'instant'})}

function ServiceFilm(){
  const [scene,setScene]=useState(0);
  const current=scenes[scene];
  React.useEffect(()=>{
    const sync=e=>setScene(e.detail);
    window.addEventListener('cb:film-frame',sync);
    return ()=>window.removeEventListener('cb:film-frame',sync);
  },[]);
  function choose(i){
    const film=document.querySelector('.cb-film');
    if(film.classList.contains('cb-film-running')){
      const offset=film.getBoundingClientRect().top+scrollY-document.querySelector('.header').offsetHeight;
      window.scrollTo({top:offset+(film.offsetHeight-film.firstElementChild.offsetHeight)*[0,.48,.91][i],behavior:'instant'});
    }
    setScene(i);
  }
  return <section className="cb-film" data-scene={scene} aria-label="Finch Court lunch service">
    <div className="cb-stage">
      <div className="cb-scene-art"><img src={art('hero-service-night.webp')} alt="A cutaway of the campus kitchen, with a chef at the open oven and pans ready on the prep counter." fetchPriority="high"/></div>
      <div className="cb-hero-intro">
        <Overline>AI-assisted planning for catering kitchens</Overline>
        <h1><span><b>Prepare the</b></span> <span><b>right batch for</b></span> <span><b><i>the next meal</i></b></span> <span><b><i>service.</i></b></span></h1>
        <p>Kitchens start cooking before they know how many people will eat. CaterBatch is designed to forecast turnout with AI and suggest how many pans to cook next. The chef approves the plan.</p>
        <div className="cb-actions"><Action to="demo" light>Try the lunch example</Action><Link to="pilot" kind="cb-textlink">Request a pilot ↗</Link></div>
      </div>
      {scene>0&&<div className="cb-scene-copy" key={'chapter-'+scene}>
        <Overline>{scene===1?'10:40 / Attendance revised':'11:00 / Second batch'}</Overline>
        <h2>{scene===1?'Sixty fewer':'Two fewer'}<br/><i>{scene===1?'lunch covers.':'pans to cook.'}</i></h2>
        <div className="cb-scene-numbers"><del>{scene===1?'360':'6'}</del><span aria-hidden="true">→</span><b>{scene===1?'300':'4'}</b><small>{scene===1?'covers':'pans'}</small></div>
        <p>{scene===1?'The first 180 portions are already committed. The chef can still resize the second batch.':'Four pans yield 120 portions. The oven and cook are available. The kitchen manager reviews the change.'}</p><Link to="walkthrough" kind="cb-textlink">Inspect the lunch case ↗</Link>
      </div>}
      <div className="cb-callout" key={scene}><span className="cb-cross">+</span><div><small>Finch Court · {current.time}</small><strong>{current.value} <em>{current.unit}</em></strong><p>{current.note}</p></div></div>
      <div className="cb-film-foot"><div className="cb-location"><b>Finch Court Campus</b><small>{demo}</small></div><nav aria-label="Lunch service timeline">{scenes.map((s,i)=><button key={s.time} aria-pressed={scene===i} onClick={()=>choose(i)}><small>{s.time}</small>{s.name}</button>)}</nav><button className="cb-scroll" onClick={()=>jump('cb-problem')}>Explore the service <span>↓</span></button></div>
    </div>
  </section>
}

function Problem(){return <section id="cb-problem" className="cb-problem cb-chapter"><div className="cb-problem-copy">
  <Overline>The buyer’s problem</Overline><h2 className="cb-reveal">Fewer diners.<br/><i>The same six pans.</i></h2>
  <p>At Finch Court, the chef has started 180 lunches when the organizer cuts attendance from 360 to 300. The spreadsheet still calls for another 180. Following it would leave 60 extra portions. Cutting too far could leave diners waiting.</p>
  <Link to="why-change" kind="cb-textlink">Compare the current workflow ↗</Link>
</div><figure className="cb-blueprint cb-reveal"><div className="cb-plate-label"><b>Finch Court</b><span>Lunch service map</span></div><img src={art('floorplan.webp')} alt="Kitchen floor plan with prep, oven and service stations." loading="lazy"/><figcaption><div><small>08:30 forecast</small><strong>360</strong></div><span aria-hidden="true">→</span><div><small>10:40 revision</small><strong>300</strong></div></figcaption></figure></section>}

function ForecastStory(){return <section className="cb-ai cb-chapter"><Overline>How AI helps</Overline><h2>From expected diners<br/><i>to a chef’s prep sheet.</i></h2><ol>
<li><small>Cover Forecast · Estimate</small><h3>How many will eat?</h3><figure className="ai-diagram ai-count"><figcaption>Lunch attendance · covers</figcaption>{[['08:30 estimate',360],['10:40 organizer update',300]].map(([label,count])=><div key={label}><span>{label}</span><b>{count}</b><i style={{width:count/360*100+'%'}}/></div>)}</figure><p>The proposed AI model uses attendance at past meals, the menu and the event schedule to estimate turnout for each service. A planner can update that estimate when a better count arrives.</p></li>
<li><small>Batch Planner · Calculate</small><h3>What is left to cook?</h3><figure className="ai-diagram ai-load"><figcaption>Second batch · 11:00</figcaption><div><img src={art('four-pans.png')} alt="Four cooking pans"/><strong>4 pans</strong></div><span>300 expected − 180 in prep = 120 portions</span><b>120 ÷ 30 portions per pan = 4 pans</b></figure><p>The planner subtracts what is already in prep, converts the remaining portions into pans using the recipe yield, and checks the available oven slots and staff.</p></li>
<li><small>Kitchen manager · Decide</small><h3>Can we release it?</h3><figure className="ai-diagram ai-release"><figcaption>Prep sheet · manager review</figcaption><div><span>✓ &nbsp; Oven capacity</span><b>4 of 6 slots</b></div><div><span>✓ &nbsp; Staffing</span><b>Cook assigned</b></div><Link kind="under" to="demo">Review the case →</Link></figure><p>The chef sees the revised count, quantities and source records together. They can approve the prep sheet or hold it if an oven slot still needs confirmation.</p></li>
</ol><p className="cb-ai-note">In the fictional lunch below, the organizer supplies the revised count of 300. The preview uses fixed example records to show how the recommendation would work.</p></section>}
function Solution(){const [plan,setPlan]=useState(1);return <section className="cb-solution cb-chapter"><div className="cb-solution-heading"><Overline>The solution / Batch Planner</Overline><h2 className="cb-reveal">Cook four more pans<br/><i>instead of six.</i></h2><p>300 diners minus 180 portions already in prep leaves 120 to cook. At 30 portions per pan, four pans cover the gap. Batch Planner checks the oven and cook’s availability before proposing the 11:00 batch.</p>
  <div className="cb-plan-switch" aria-label="Select a prep sheet" role="group">{['Original plan','Revised plan'].map((p,i)=><button key={p} aria-pressed={plan===i} onClick={()=>{setPlan(i);track('reviewer_interaction','homepage_plan')}}>{p}</button>)}</div></div>
  <figure className="cb-ticket cb-reveal" aria-live="polite"><div className="cb-ticket-head"><span>Kitchen prep sheet</span><b>11:00 / Oven 1</b></div>
  <div className="cb-ticket-main" key={plan}><div><small>Second batch</small><strong>{plan?4:6}<i> pans</i></strong></div><img src={art(plan?'four-pans.png':'six-pans.png')} alt={plan?'Four illustrated pans in two rows':'Six illustrated pans in two rows'}/></div>
  <dl>{[['First batch committed','180 portions'],['Second batch at 30 portions per pan',plan?'120 portions':'180 portions'],['Total planned',plan?'300 portions':'360 portions']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><figcaption><span className="cb-status-dot"/>{plan?'Proposed for kitchen manager review':'Original scheduled quantity'}</figcaption></figure></section>}

const notes=['From attendance and events to a service-window estimate.','Turn covers, recipe yields and equipment limits into a timed prep sheet.','Reconcile shortages, weighed leftovers and production labor.','Compare menus by cost, demand and shortage risk.'];
function ProductShelf(){return <section className="cb-shelf cb-chapter"><div className="cb-shelf-head"><div><Overline>The product suite</Overline><h2>Four tools for <i>one service.</i></h2></div><Link to="products" kind="cb-textlink">Explore the suite ↗</Link></div>
  <div className="cb-rail"><div className="cb-rail-track">{products.map((p,i)=><Link kind={'cb-module cb-module-'+i} key={p.slug} to={'products/'+p.slug}><div className="cb-module-top"><span>{p.caption}</span><span>{i===1?'Pilot module':p.scope}</span></div><figure><img src={art(p.slug+'.webp')} alt={descriptions[p.slug]} loading="lazy"/></figure><div className="cb-module-bottom"><h3>{p.name}</h3><p>{notes[i]}</p></div><span className="cb-module-arrow" aria-hidden="true">↗</span></Link>)}</div></div>
  <div className="cb-rail-foot"><div><span/></div><small>Forecast　→　Plan　→　Review　→　Compare</small></div></section>}

const cases=[
  {id:'BP-017',date:'17.11.2026',title:'The count drops by sixty.',status:'Ready for review',body:'The organizer revises lunch to 300 covers. Six oven slots and one cook are available. Four more pans would meet the new count.',source:'COV-17 v2 · KIT-17 v3 · YLD-04 v2',next:'Mira Vale, kitchen manager',action:'Review the revised prep sheet',image:'rack-four.webp'},
  {id:'BP-018',date:'18.11.2026',title:'The oven slot is uncertain.',status:'Blocked',body:'The equipment log has no confirmed rack assignment. The proposed batch stays open until the site verifies capacity.',source:'KIT-18 v1 · rack assignment pending',next:'Site foodservice manager',action:'Inspect the open case',image:'rack-six.webp'}
];
function Evidence(){const [idx,setIdx]=useState(0),c=cases[idx];return <section className="cb-evidence cb-chapter"><div className="cb-case-lead"><Overline>Test cases / fictional walkthrough</Overline><h2 className="cb-reveal">A suggestion needs <i>evidence.</i></h2><p>The manager can trace the AI-supported finding to its source, approve the prep sheet or leave the case open. Handling and food safety stay with the kitchen manager.</p>
  <div className="cb-case-tabs" role="group" aria-label="Fictional test cases">{cases.map((v,i)=><button key={v.id} aria-pressed={idx===i} onClick={()=>setIdx(i)}><span>{v.id}</span>{i?'Unconfirmed oven':'Revised attendance'}<b aria-hidden="true">↗</b></button>)}</div></div>
  <article className="cb-case" aria-live="polite"><div className="cb-case-bar"><span>{c.id} · {c.date}</span><span>{c.status}</span></div><div className="cb-case-body"><div><small>{demo}</small><h3>{c.title}</h3><p>{c.body}</p></div><img src={art(c.image)} alt={idx?'Six-slot rack awaiting confirmation':'Rack with four proposed pans'}/></div><dl><div><dt>Source record</dt><dd>{c.source}</dd></div><div><dt>Assigned reviewer</dt><dd>{c.next}</dd></div></dl><Link to={idx?'walkthrough/BP-018':'walkthrough'} kind="cb-textlink">{c.action} ↗</Link></article></section>}

function Environments(){return <section className="cb-venues cb-chapter"><Overline>Where it fits</Overline><div className="cb-venues-grid"><h2>One kitchen.<br/><i>Different services.</i></h2><div>{environments.map((e,i)=><Link key={e.slug} to={'solutions/'+e.slug} kind="cb-venue"><span>{e.name}</span><p>{['Recurring campus lunches and late attendance changes.','Fixture-day demand across concourse counters.','Shared oven windows across staggered lunch sittings.'][i]}</p><b aria-hidden="true">↗</b></Link>)}</div></div></section>}

function Commercial(){return <section className="cb-pricing cb-chapter"><div className="cb-price-heading"><div><Overline>Poland · Polish złoty (PLN)</Overline><h2 className="cb-reveal">Start with <i>one service.</i></h2></div><p>Agree on the baseline and success threshold with the budget owner before comparing the kitchen’s current process with Batch Planner.</p></div>
  <div className="cb-price-grid"><article className="cb-price cb-price-pilot"><small>Batch Planner evaluation</small><h3>Four-week pilot</h3><strong>Quoted by scope</strong><ul><li>One repeat service with a named reviewer</li><li>Permission for covers, weighed leftovers and labor</li><li>Alternating comparable services with a signed scorecard</li></ul><Action to="pilot" light>Scope a paid pilot</Action></article>
  <article className="cb-price cb-price-license"><small>Annual license hypothesis</small><h3>Caterer license</h3><strong>36 000 PLN <em>/ year</em></strong><ul><li>Annual caterer license per location bundle</li><li>Modules and implementation scoped in discovery</li><li>Renewal and wider rollout reviewed with the buyer</li></ul><Link to="pricing" kind="cb-textlink">See licensing assumptions ↗</Link></article></div>
  <div className="cb-score"><b>Evaluation scorecard</b><span>Edible surplus</span><span>Shortages</span><span>Prep minutes</span><Link to="results" kind="cb-textlink">See scoring ↗</Link></div></section>}

function Closing(){return <section className="cb-closing"><div><Overline>For catering operations directors</Overline><h2>Bring your next<br/><i>lunch service.</i></h2><p>Choose a recurring service and the people who own the count, the kitchen decision and the budget.</p><Action to="pilot" light>Request a pilot</Action></div></section>}
export function Home(){return <div className="cb-home"><ServiceFilm/><Problem/><ForecastStory/><Solution/><ProductShelf/><Evidence/><Environments/><Commercial/><Closing/></div>}
