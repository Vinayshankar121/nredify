import type {Metadata} from 'next';
import Image from 'next/image';
import {PageHero,SectionTitle,CTA} from '@/components/UI';
import {Heart,Lightbulb,ShieldCheck,Users,GraduationCap,Atom,Award,Quote} from 'lucide-react';
import {moments} from '@/components/moments';
import {founder,principal,mdnEdify,achievements,taglines} from '@/components/schoolContent';

export const metadata:Metadata={
  title:'About NR Edify | Noble Responsibility School Nellore',
  description:'Learn about NR Edify (Noble Responsibility) in Balaji Nagar, Nellore: founded in 2023–24 by Mr. Karnati Naresh Reddy, part of the MDN Edify Education network, with Edify Kids and NR Prime Schooling.',
  alternates:{canonical:'/about/'},
  openGraph:{title:'About NR Edify | School in Nellore',description:'Our founder, principal, achievements and the MDN Edify Education network behind NR Edify Nellore.',images:[{url:'/images/campus-hero-colourful.webp',width:1363,height:768,alt:'NR Edify Kids campus entrance in Nellore'}]},
};

const values=[[Heart,'Compassion','Caring for each child'],[Lightbulb,'Curiosity','Learning through inquiry and discovery'],[Users,'Community','Working together with families'],[ShieldCheck,'Respect & integrity','Building positive values']] as const;

export default function About(){return <main id="main-content">
  <PageHero eyebrow="Our story" title={taglines.future} copy="NR Edify — Noble Responsibility — brings together Edify Kids, a franchise branch of MDN Edify Education, and NR Prime Schooling for Grades 1–5 in Balaji Nagar, Nellore."/>

  {/* History */}
  <section className="section-space"><div className="container-width grid items-center gap-12 lg:grid-cols-2">
    <div data-reveal>
      <SectionTitle eyebrow="School history" title="A meaningful beginning in Nellore."/>
      <p className="leading-8 text-slate-600">Edify Kids Nellore was started in the <b className="text-[#102d60]">2023–24 academic year</b> by {founder.name}, Franchise Partner of Edify Kids, Nellore. Play, IK-1 (Nursery), IK-2 and IK-3 run under the Edify Kids franchise, supervised by MDN Edify Education.</p>
      <p className="mt-4 leading-8 text-slate-600">In the <b className="text-[#102d60]">2024–25 academic year</b>, he established <b className="text-[#102d60]">NR Prime Schooling</b> alongside it for Grades 1–5, with its own schedules and Cambridge textbooks following the CBSE curriculum.</p>
      <p className="mt-6 font-display text-2xl font-bold text-[#f2672c]">{taglines.primary}</p>
    </div>
    <div className="relative h-[440px] overflow-hidden rounded-3xl"><Image src="/images/campus-hero-colourful.webp" alt="NR Edify Kids school building in Balaji Nagar, Nellore" fill data-motion-media data-motion-parallax className="img-cover" sizes="(max-width: 1024px) 100vw, 50vw"/></div>
  </div></section>

  {/* Founder */}
  <section id="founder" className="section-space scroll-mt-24 bg-[#fff4e4]"><div className="container-width grid items-center gap-12 lg:grid-cols-[380px_1fr]">
    <div className="founder-badge" aria-hidden="true">
      <div className="motion-orbit absolute inset-0 rounded-full border-2 border-dashed border-[#f2672c]/40"/>
      <div className="motion-orbit-reverse absolute inset-[9%] rounded-full border border-[#102d60]/15"/>
      <span className="founder-orbit-dot"/>
      <div className="founder-art"><div className="founder-photo"><Image src="/images/learning.webp" alt="" fill className="img-cover object-[46%_58%]" sizes="(max-width: 1024px) 80vw, 300px"/></div><span className="founder-art-label">Founder</span></div>
    </div>
    <div data-reveal>
      <p className="eyebrow mb-4">Our founder</p>
      <h2 className="heading font-display font-bold">{founder.name}</h2>
      <ul className="mt-5 space-y-1 font-semibold text-[#102d60]">{founder.roles.map(role=><li key={role}>{role}</li>)}</ul>
      <ul data-stagger className="mt-6 flex flex-wrap gap-3" aria-label="Qualifications">
        {founder.qualifications.map((q,i)=>{const Icon=[GraduationCap,Award,Atom][i];return <li key={q} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#102d60] shadow-sm"><Icon size={16} className="text-[#f2672c]" aria-hidden="true"/>{q}</li>;})}
      </ul>
      <p className="mt-6 max-w-2xl leading-8 text-slate-600">A Physics lecturer with M.Sc. and B.Ed. qualifications, he founded Edify Kids Nellore in 2023–24 and established NR Prime Schooling for Grades 1–5 in 2024–25 — bringing inquiry-led learning to families in Balaji Nagar.</p>
    </div>
  </div></section>

  {/* MDN Edify network */}
  <section className="section-space"><div className="container-width">
    <SectionTitle eyebrow="Part of the Edify family" title="Backed by MDN Edify Education." copy="Edify Kids Nellore is a franchise branch of MDN Edify Education, known for its proprietary inquiry- and research-based curriculum built around three core pillars: Character, Competence and Content."/>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{mdnEdify.map(item=><div key={item.label} data-tilt className="card lift p-7">
      <p className="font-display text-3xl font-bold text-[#f2672c]">{item.value==='2009'?<span data-count="2009" data-count-from="1990">2009</span>:item.value}</p>
      <h3 className="mt-4 font-bold text-[#102d60]">{item.label}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
    </div>)}</div>
  </div></section>

  {/* Values */}
  <section className="section-space bg-[#eaf3ff]"><div className="container-width">
    <SectionTitle eyebrow="Our values" title="Responsibility in every step."/>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{values.map(([Icon,t,d])=><div data-reveal key={t} className="card p-7"><Icon className="text-[#f2672c]" size={30}/><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p></div>)}</div>
  </div></section>

  {/* Principal */}
  <section id="principal" className="section-space scroll-mt-24"><div className="container-width grid items-start gap-12 lg:grid-cols-[350px_1fr]">
    <div className="lg:sticky lg:top-28">
      <div className="relative h-[460px] overflow-hidden rounded-3xl shadow-xl"><Image src={principal.photo} alt={`${principal.name}, principal of NR Edify Nellore`} fill data-motion-media className="img-cover object-[center_35%]" sizes="(max-width: 1024px) 100vw, 350px"/></div>
      <p className="mt-5 font-bold text-[#112d5e]">{principal.name}</p>
      <p className="text-sm text-slate-500">{principal.role}</p>
    </div>
    <div data-reveal>
      <p className="eyebrow mb-4">From the principal&apos;s desk</p>
      <h2 className="heading font-display font-bold">A welcome from our principal.</h2>
      <blockquote className="principal-quote mt-8">
        <Quote className="text-[#f2672c]" size={34} aria-hidden="true"/>
        <p className="mt-4 font-display text-2xl font-bold leading-snug text-[#102d60]">{principal.greeting}</p>
        {principal.message.map(paragraph=><p key={paragraph.slice(0,24)} className="mt-5 leading-8 text-slate-600">{paragraph}</p>)}
        <footer className="mt-7 font-bold text-[#112d5e]">— {principal.name}, {principal.role}</footer>
      </blockquote>
    </div>
  </div></section>

  {/* Achievements timeline */}
  <section id="achievements" className="section-space scroll-mt-24 bg-[#fff4e4]"><div className="container-width">
    <SectionTitle eyebrow="School highlights & achievements" title="Milestones worth celebrating."/>
    <div className="mb-12 grid gap-5 md:grid-cols-[1.4fr_1fr]">{[moments.mythologyCloseup,moments.groupDance].map(m=><figure key={m.src} data-reveal-image className="stage-tile group h-64 md:h-80"><Image src={m.src} alt={m.alt} fill className="img-cover" sizes="(max-width: 768px) 100vw, 55vw"/><figcaption className="stage-tile-caption"><span className="text-[11px] font-bold uppercase tracking-[.18em] text-orange-200">{m.tag}</span><span className="mt-1 block font-display text-xl font-bold">{m.title}</span></figcaption></figure>)}</div>
    <ol data-timeline className="timeline">
      <span className="timeline-line" aria-hidden="true"><span className="timeline-line-fill"/></span>
      {achievements.map((item,index)=><li key={item.title} className={`timeline-item ${index%2?'timeline-item-right':''}`}>
        <span className="timeline-dot" aria-hidden="true"/>
        <div className="timeline-card card">
          <p className="font-display text-2xl font-bold text-[#f2672c]">{item.when}</p>
          <h3 className="mt-2 text-lg font-bold text-[#102d60]">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
        </div>
      </li>)}
    </ol>
  </div></section>
  <CTA/>
</main>}
