import Link from 'next/link';
import {ArrowUpRight, GraduationCap, Trophy, Sprout, ShieldCheck, Wind, Music, MessagesSquare, Handshake, Puzzle, type LucideIcon} from 'lucide-react';
import {whyChoose, highlightStats} from '@/components/schoolContent';

const icons: LucideIcon[] = [GraduationCap, Trophy, Sprout, ShieldCheck, Wind, Music, MessagesSquare, Handshake, Puzzle];
const tints = ['#fff0dc', '#e8f2ff', '#e9f8ef', '#fde8ef', '#eaf6ff', '#f3ecff', '#fff4d6', '#e8f2ff', '#fff0dc'];

/** Nine reasons families choose the school — cards pop in one by one ([data-stagger]). */
export function WhyChoose() {
  return <div>
    <div className="mb-11 max-w-2xl">
      <p className="eyebrow mb-4">Why choose our school</p>
      <h2 className="heading font-display font-bold">Nine reasons families <span className="squiggle">trust us</span>.</h2>
      <p className="mt-5 leading-8 text-slate-600">Strong academics, caring teachers and a campus where every child is safe, seen and encouraged to shine.</p>
    </div>
    <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {whyChoose.map((item, index) => {
        const Icon = icons[index];
        return <li key={item.title} className="why-card group">
          <span className="why-icon" style={{background: tints[index]}}><Icon size={24} aria-hidden="true"/></span>
          <div>
            <h3 className="font-bold text-[#102d60]">{item.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
          </div>
          <span className="why-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        </li>;
      })}
    </ul>
  </div>;
}

/** Dark band of headline achievements; numbers count up when scrolled into view ([data-count]). */
export function HighlightsBand() {
  return <div className="highlights-band">
    <div className="container-width">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow mb-3 !text-orange-300">Proud moments</p>
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">Small hands, big achievements.</h2>
        </div>
        <Link href="/about/#achievements" className="btn border border-white/25 text-white hover:bg-white/10">All achievements <ArrowUpRight size={17}/></Link>
      </div>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlightStats.map(stat => <div key={stat.label} data-reveal className="highlight-stat">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="m-0">
            <span className="block font-display text-5xl font-bold text-white md:text-6xl">
              <span data-count={stat.count} data-count-from={stat.count > 1000 ? stat.count - 23 : 0}>{stat.count}</span><span className="text-orange-300">{stat.suffix}</span>
            </span>
            <span className="mt-3 block text-sm leading-6 text-white/75" aria-hidden="true">{stat.label}</span>
          </dd>
        </div>)}
      </dl>
    </div>
  </div>;
}
