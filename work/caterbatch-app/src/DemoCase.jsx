import React,{useRef,useState} from 'react';
import {Workbench} from './Workbench.jsx';
import {art,demo} from './data.js';
import record from './example.json';

export function DemoCase(){
  const [guess,setGuess]=useState(null);
  const desk=useRef(null);
  const inputs=record.inputs;
  const outstanding=inputs.revised_covers-inputs.committed_portions;
  const needed=outstanding/inputs.portions_per_pan;
  function openDesk(){desk.current.focus({preventScroll:true});desk.current.scrollIntoView({block:'start'})}
  return <div className="demo-story">
    <section className="demo-story-head"><div>
      <span className="eyebrow">{demo} · {record.case_id}</span>
      <h1>The count drops.<br/><i>Lunch is still on.</i></h1>
      <p>Step into the kitchen with {record.assigned_reviewer.name}, the kitchen manager at {record.site}. At 10:40, the organizer calls. Only 300 people are coming to lunch. The first 180 portions are already committed. What should go into the oven at 11:00?</p>
      <button className="btn" onClick={openDesk}>Go to the case workbench ↓</button>
    </div><figure><img src={art('batch-planner.webp')} alt="A cook loading pans into a commercial oven"/><figcaption>Finch Court Campus · Lunch service · 17 November 2026</figcaption></figure></section>
    <section className="demo-decision"><div><span className="eyebrow">Your role · Kitchen manager</span><h2>Size the second batch.</h2><p>The morning prep sheet called for six more pans. Each holds 30 portions. Choose a load to see how it compares with the revised count.</p><div className="demo-facts"><span>300 expected</span><span>180 committed</span><span>6 oven slots</span></div></div>
    <div className="demo-choice"><span className="eyebrow">11:00 oven window</span><div className="demo-pans" role="group" aria-label="Choose a second batch">{record.alternatives.map(a=><button key={a.plan} aria-pressed={guess===a.second_batch_pans} onClick={()=>setGuess(a.second_batch_pans)}><img alt="" src={art(a.second_batch_pans===6?'six-pans.png':'four-pans.png')}/>{a.second_batch_pans} pans</button>)}</div><p aria-live="polite">{guess===null?'Try either plan. This rehearsal leaves the case decision open.':guess===needed?'Four pans add 120 portions. Together with the first batch, that matches all 300 expected covers.':'Six pans add 180 portions. That would put 360 on the prep sheet, 60 above the revised count.'}</p></div></section>
    <div className="demo-desk-intro" ref={desk} tabIndex="-1"><span className="eyebrow">Your next action · Review the evidence</span><h2>Would you release the prep sheet?</h2><p>The proposed AI helps estimate attendance from earlier services. Here the organizer has supplied a newer count, so Batch Planner uses 300 to calculate the remaining portions. Check the dated count, recipe yield, cook assignment and oven slots below. As Mira, approve the revised plan or leave it open, then export the decision for the production planner. Try BP-018 to see what happens when the oven slot is unconfirmed.</p></div>
    <Workbench embedded/>
  </div>
}
