import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight, Sparkles} from 'lucide-react';
import {moments, type Moment} from '@/components/moments';

const tiles: {moment: Moment; className: string; sizes: string}[] = [
  {moment: moments.mythologyStage, className: 'md:col-span-2 md:row-span-2 min-h-72', sizes: '(max-width: 768px) 100vw, 50vw'},
  {moment: moments.umbrellaDance, className: 'md:col-span-2 min-h-60', sizes: '(max-width: 768px) 100vw, 50vw'},
  {moment: moments.patrioticDance, className: 'min-h-60', sizes: '(max-width: 768px) 100vw, 25vw'},
  {moment: moments.groupDance, className: 'min-h-60', sizes: '(max-width: 768px) 100vw, 25vw'},
];

/** Home-page bento of stage performances. Each tile is wiped into view by Motion ([data-reveal-image]). */
export default function StageBento() {
  return <div>
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4 inline-flex items-center gap-2"><Sparkles size={14} aria-hidden="true"/> Stage &amp; story</p>
        <h2 className="heading font-display font-bold">Confidence, <span className="squiggle">celebrated</span>.</h2>
        <p className="mt-5 leading-8 text-slate-600">From mythology dramas to rainbow umbrella dances, every child gets a moment in the spotlight — learning teamwork, expression and courage along the way.</p>
      </div>
      <Link href="/campus-life/#moments" className="btn btn-outline">See more moments <ArrowUpRight size={17}/></Link>
    </div>
    <div className="grid gap-4 md:h-[600px] md:grid-cols-4 md:grid-rows-2">
      {tiles.map(({moment, className, sizes}) => <figure key={moment.src} data-reveal-image data-tilt className={`stage-tile group ${className}`}>
        <Image src={moment.src} alt={moment.alt} fill className="img-cover" sizes={sizes}/>
        <figcaption className="stage-tile-caption">
          <span className="text-[11px] font-bold uppercase tracking-[.18em] text-orange-200">{moment.tag}</span>
          <span className="mt-1 block font-display text-xl font-bold md:text-2xl">{moment.title}</span>
        </figcaption>
      </figure>)}
    </div>
  </div>;
}
