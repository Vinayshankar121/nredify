"use client";

import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {BookOpen, Compass, Heart} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';

const pillars:{name:string;icon:LucideIcon;summary:string;detail:string}[]=[
  {name:'Character',icon:Heart,summary:'Values that guide how we treat one another.',detail:'Respect, integrity and compassion are part of the learning journey.'},
  {name:'Competence',icon:Compass,summary:'Skills that help ideas become action.',detail:'Communication, collaboration, critical thinking and confidence grow through practice.'},
  {name:'Content',icon:BookOpen,summary:'Knowledge explored with curiosity.',detail:'Inquiry-led, application-based learning connects concepts with everyday life.'},
];

export default function LearningCompass(){
  const [active,setActive]=useState(0);
  const tabs=useRef<(HTMLButtonElement|null)[]>([]);
  const panel=useRef<HTMLDivElement>(null);
  const item=pillars[active];
  const Icon=item.icon;

  useEffect(()=>{
    if(!panel.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const target=panel.current;
    let cancelled=false;
    void import('gsap').then(({gsap})=>{
      if(cancelled)return;
      gsap.fromTo(target,{y:12,autoAlpha:0},{y:0,autoAlpha:1,duration:.38,ease:'power2.out',clearProps:'opacity,transform,visibility'});
    });
    return()=>{cancelled=true;};
  },[active]);

  function moveTab(event:KeyboardEvent<HTMLButtonElement>,current:number){
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
    event.preventDefault();
    const next=event.key==='Home'?0:event.key==='End'?pillars.length-1:(current+(event.key==='ArrowRight'?1:pillars.length-1))%pillars.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
    <div>
      <p className="eyebrow mb-4">An Edify learning idea</p>
      <h2 className="heading font-display font-bold">One approach. Three ways to grow.</h2>
      <p className="mt-5 max-w-xl leading-8 text-slate-600">Explore the 3C philosophy at the heart of the Edify learning approach. Choose a focus to see what it means for a learner.</p>
      <div role="tablist" aria-label="The three Cs of learning" className="mt-8 grid gap-3 sm:grid-cols-3">
        {pillars.map((pillar,index)=>{
          const PillarIcon=pillar.icon;
          return <button key={pillar.name} ref={node=>{tabs.current[index]=node;}} role="tab" id={`learning-tab-${index}`} aria-selected={active===index} aria-controls="learning-panel" tabIndex={active===index?0:-1} onClick={()=>setActive(index)} onKeyDown={event=>moveTab(event,index)} className={`rounded-2xl border px-4 py-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2672c] ${active===index?'border-[#f2672c] bg-white shadow-lg':'border-slate-200 bg-white/60 hover:border-[#f2672c]/50'}`}><span className="flex items-center gap-3"><PillarIcon size={20} className={active===index?'text-[#f2672c]':'text-[#102d60]'}/><span className="font-bold text-[#102d60]">{pillar.name}</span></span><span className="mt-2 block text-xs text-slate-500">0{index+1} / 03</span></button>;
        })}
      </div>
      <div ref={panel} role="tabpanel" id="learning-panel" aria-labelledby={`learning-tab-${active}`} aria-live="polite" className="mt-6 min-h-28 rounded-2xl border-l-4 border-[#f2672c] bg-[#fff4e3] px-6 py-5">
        <p className="font-display text-xl font-bold text-[#102d60]">{item.summary}</p>
        <p className="mt-2 leading-7 text-slate-600">{item.detail}</p>
      </div>
    </div>
    <div className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center rounded-full bg-gradient-to-br from-[#fff4e3] to-[#eaf3ff]" aria-hidden="true">
      <div className="motion-orbit absolute inset-[7%] rounded-full border border-dashed border-[#f2672c]/35"/>
      <div className="motion-orbit-reverse absolute inset-[19%] rounded-full border border-[#102d60]/15"/>
      <span className="absolute left-[13%] top-[25%] h-3 w-3 rounded-full bg-[#f2672c] shadow-[0_0_0_8px_#f2672c18]"/>
      <span className="absolute bottom-[19%] right-[17%] h-2.5 w-2.5 rounded-full bg-[#102d60] shadow-[0_0_0_8px_#102d6012]"/>
      <div className="relative flex h-[48%] w-[48%] flex-col items-center justify-center rounded-full bg-white text-center shadow-[0_24px_80px_#102d6020]">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1dc] text-[#df5927]"><Icon size={30}/></span>
        <span className="mt-4 font-display text-2xl font-bold text-[#102d60]">3C</span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">Learn · Grow</span>
      </div>
    </div>
  </div>;
}
