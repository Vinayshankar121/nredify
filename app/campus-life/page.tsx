"use client";

import {useEffect, useMemo, useRef, useState} from 'react';
import Image from 'next/image';
import {PageHero,SectionTitle,CTA} from '@/components/UI';
import {X,Maximize2,ChevronLeft,ChevronRight,ExternalLink} from 'lucide-react';
import {googleReviewLink} from '@/components/GoogleReviews';
import MomentsStrip from '@/components/MomentsStrip';
import {moments} from '@/components/moments';

type GalleryItem={src:string;category:string;title:string;alt:string};

const fromMoment=(moment:(typeof moments)[keyof typeof moments],category:string):GalleryItem=>({src:moment.src,category,title:moment.title,alt:moment.alt});

const gallery:GalleryItem[]=[
  fromMoment(moments.mythologyStage,'Celebrations'),
  {src:'/images/nellore-campus-exterior.webp',category:'Facilities',title:'Our Balaji Nagar campus',alt:'Exterior view of NR Edify Kids school in Balaji Nagar, Nellore'},
  fromMoment(moments.playArea,'Play & discovery'),
  fromMoment(moments.umbrellaDance,'Celebrations'),
  {src:'/images/colorful-classroom.jpeg',category:'Facilities',title:'A colourful classroom',alt:'Bright classroom with painted nature murals, hanging decorations and small colourful chairs'},
  fromMoment(moments.patrioticDance,'Celebrations'),
  {src:'/images/playroom.webp',category:'Play & discovery',title:'A bright indoor playroom',alt:'Colourful indoor play and learning room prepared for young learners'},
  fromMoment(moments.groupDance,'Celebrations'),
  {src:'/images/classroom-activity-space.webp',category:'Facilities',title:'A room made for little learners',alt:'Preschool classroom with child-sized colourful tables and chairs'},
  fromMoment(moments.mythologyCloseup,'Celebrations'),
  {src:'/images/learning.webp',category:'Classroom details',title:'Learning in focus',alt:'Close-up of a teacher writing in a school notebook'},
  fromMoment(moments.patrioticScene,'Celebrations'),
  fromMoment(moments.littleStars,'Celebrations'),
  fromMoment(moments.villageDrama,'Celebrations'),
];
const features=[
  {src:'/images/nellore-campus-exterior.webp',alt:'Exterior view of NR Edify Kids school in Balaji Nagar, Nellore',title:'The Nellore campus',copy:'A welcoming school entrance in Balaji Nagar.'},
  {src:moments.playArea.src,alt:moments.playArea.alt,title:'Play area',copy:'Ride-ons, a ball pool and plenty of room for active play.'},
  {src:'/images/colorful-classroom.jpeg',alt:'Bright classroom with painted nature murals, hanging decorations and small colourful chairs',title:'A colourful classroom',copy:'A cheerful classroom with murals, decorations and seating for little learners.'},
  {src:'/images/playroom.webp',alt:'Colourful indoor play and learning room prepared for young learners',title:'Indoor playroom',copy:'A colourful indoor environment for play and discovery.'},
  {src:moments.umbrellaDance.src,alt:moments.umbrellaDance.alt,title:'Stage & performance',copy:'Annual day dances and dramas that build confidence and teamwork.'},
  {src:'/images/learning.webp',alt:'Close-up of a teacher writing in a school notebook',title:'Learning in action',copy:'A closer look at classroom learning materials.'},
];
const filters=['All','Celebrations','Play & discovery','Facilities','Classroom details'];

export default function CampusLife(){
  const [filter,setFilter]=useState('All');
  const [view,setView]=useState<GalleryItem|null>(null);
  const closeButton=useRef<HTMLButtonElement>(null);
  const lastTrigger=useRef<HTMLButtonElement|null>(null);
  const visible=useMemo(()=>gallery.filter(item=>filter==='All'||item.category===filter),[filter]);
  const currentView=useRef(view);
  const currentList=useRef(visible);
  currentView.current=view;
  currentList.current=visible;

  // Step through the photographs that are currently shown by the filter.
  const step=(direction:1|-1)=>{
    const list=currentList.current;
    const active=currentView.current;
    if(!active||!list.length)return;
    const index=list.findIndex(item=>item.src===active.src);
    setView(list[(index+direction+list.length)%list.length]);
  };

  const isOpen=Boolean(view);
  useEffect(()=>{
    if(!isOpen)return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    closeButton.current?.focus();
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){setView(null);return;}
      if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();step(event.key==='ArrowRight'?1:-1);}
    };
    window.addEventListener('keydown',onKeyDown);
    return()=>{document.body.style.overflow=previousOverflow;window.removeEventListener('keydown',onKeyDown);lastTrigger.current?.focus();};
  },[isOpen]);

  const position=view?visible.findIndex(item=>item.src===view.src)+1:0;

  return <main id="main-content">
    <PageHero eyebrow="Explore our world" title="A campus full of life." copy="Get to know NR Edify through its Nellore campus, bright learning spaces and the celebrations that fill our school year — from playful preschool rooms to annual day on stage."/>
    <section className="section-space"><div className="container-width"><SectionTitle eyebrow="Learning spaces" title="Places to learn, play and explore."/><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{features.map(item=><article className="card lift group" key={item.src}><div className="relative h-64 overflow-hidden"><Image src={item.src} fill data-motion-media className="img-cover transition-transform duration-700 group-hover:scale-105" alt={item.alt} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"/></div><div className="p-6"><h3 className="font-bold text-xl text-[#112d5e]">{item.title}</h3><p className="text-slate-600 mt-3 leading-7">{item.copy}</p></div></article>)}</div></div></section>
    <section id="moments" className="scroll-mt-24"><MomentsStrip/></section>
    <section className="section-space bg-[#edf3fb]"><div className="container-width"><SectionTitle eyebrow="Photo stories" title="A closer look at our school." copy="Browse celebrations, play and learning spaces. Select a photograph to open it; use the arrow keys to move between images."/><div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter photographs">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f} className={'rounded-full px-6 py-2 font-semibold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2672c] '+(filter===f?'bg-[#112d5e] text-white':'bg-white text-[#112d5e] hover:bg-orange-50')}>{f}</button>)}</div><p className="mb-7 text-sm leading-6 text-slate-600">The public Google Maps listing has additional school photos. <a className="inline-flex items-center gap-1 font-bold text-[#112d5e] underline decoration-orange-400 underline-offset-4" href={googleReviewLink} target="_blank" rel="noopener noreferrer">Browse the Google photo gallery <ExternalLink size={14}/></a></p><p className="sr-only" aria-live="polite">Showing {visible.length} photographs</p><div key={filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{visible.map((item,index)=><button ref={node=>{if(view?.src===item.src)lastTrigger.current=node;}} key={item.src} style={{animationDelay:`${index*60}ms`}} onClick={event=>{lastTrigger.current=event.currentTarget;setView(item);}} className="card lift gallery-pop group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2672c]" aria-label={`Open photograph: ${item.title}`}><div className="relative h-64 overflow-hidden"><Image src={item.src} fill alt={item.alt} className="img-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"/><span className="absolute right-4 top-4 rounded-full bg-white p-2 text-[#112d5e] shadow transition-transform group-hover:scale-110" aria-hidden="true"><Maximize2 size={17}/></span></div><div className="p-5"><p className="text-xs text-[#c94e1f] uppercase tracking-widest">{item.category}</p><h3 className="font-bold mt-1 text-[#112d5e]">{item.title}</h3></div></button>)}</div></div></section>
    {view&&<div role="dialog" aria-modal="true" aria-labelledby="lightbox-title" className="lightbox-in fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/95 p-4 sm:p-8" onMouseDown={event=>{if(event.target===event.currentTarget)setView(null);}}><button ref={closeButton} className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={()=>setView(null)} aria-label="Close photograph"><X/></button><div className="flex w-full max-w-6xl items-center justify-between gap-2"><button className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={()=>step(-1)} aria-label="Previous photograph"><ChevronLeft/></button><div key={view.src} className="lightbox-photo relative h-[min(72vh,760px)] w-full"><Image src={view.src} fill className="object-contain" alt={view.alt} sizes="95vw"/></div><button className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={()=>step(1)} aria-label="Next photograph"><ChevronRight/></button></div><p id="lightbox-title" className="mt-4 text-center text-white">{view.title} <span className="text-white/50">· {position} / {visible.length}</span></p></div>}
    <CTA/>
  </main>;
}
