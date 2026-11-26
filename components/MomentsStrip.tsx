'use client';

import Image from 'next/image';
import {useState} from 'react';
import {Pause, Play} from 'lucide-react';
import {momentList} from '@/components/moments';

/** Full-bleed "film reel" of school moments that drifts sideways. Pausable, and static for reduced motion. */
export default function MomentsStrip() {
  const [paused, setPaused] = useState(false);
  const reel = [...momentList, ...momentList];

  return <div className="film-strip" aria-label="Moments from school life">
    <div className="container-width mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow mb-3 !text-orange-300">Moments from our year</p>
        <h2 className="font-display text-3xl font-bold text-white md:text-5xl">On stage, at play, together.</h2>
      </div>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}
        aria-label={paused ? 'Play moving photo reel' : 'Pause moving photo reel'}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">
        {paused ? <Play size={16} aria-hidden="true"/> : <Pause size={16} aria-hidden="true"/>}{paused ? 'Play' : 'Pause'}
      </button>
    </div>
    <div className="film-strip-mask">
      <ul className={`film-strip-track${paused ? ' is-paused' : ''}`}>
        {reel.map((moment, index) => <li key={`${moment.src}-${index}`} className="film-frame" aria-hidden={index >= momentList.length}>
          <div className="film-frame-photo">
            <Image src={moment.src} alt={index >= momentList.length ? '' : moment.alt} fill className="img-cover" sizes="320px"/>
          </div>
          <p className="mt-3 text-sm font-semibold text-white"><span className="text-orange-300">{moment.tag} ·</span> {moment.title}</p>
        </li>)}
      </ul>
    </div>
  </div>;
}
