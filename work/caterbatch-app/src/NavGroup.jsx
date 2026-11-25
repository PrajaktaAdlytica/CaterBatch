import React,{useRef,useEffect} from 'react';
import {products,environments,art} from './data.js';
export function NavGroup({name,active,setActive}){
 const box=useRef(null),trigger=useRef(null),open=active===name;
 useEffect(()=>{if(!open)return;const dismiss=e=>{if(!box.current?.contains(e.target))setActive(null)};document.addEventListener('pointerdown',dismiss);return()=>document.removeEventListener('pointerdown',dismiss)},[open,setActive]);
 const isProduct=name==='Products';
 const items=isProduct?products.map(p=>[p.name,'products/'+p.slug,p.scope,p.slug]):environments.map(e=>[e.name,'solutions/'+e.slug,e.product]);
 return <div className="nav-group" ref={box} onBlur={e=>{if(open&&!e.currentTarget.contains(e.relatedTarget))setActive(null)}} onKeyDown={e=>{if(open&&e.key==='Escape'){e.stopPropagation();setActive(null);trigger.current.focus()}}}><button ref={trigger} aria-controls={'nav-'+name} aria-expanded={open} onClick={()=>setActive(open?null:name)}>{name}<i/></button><div className="nav-panel" hidden={!open} id={'nav-'+name} onClick={()=>setActive(null)}>{items.map(([label,path,detail,photo])=><a href={'#/'+path} key={path}>{photo&&<img src={art(photo+'.webp')} alt=""/>}<span>{label}<small>{detail}</small></span></a>)}<a className="nav-overview" href={'#/'+name.toLowerCase()}>Explore all {name.toLowerCase()} ↗</a></div></div>
}
