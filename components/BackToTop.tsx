'use client';

import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';

const RADIUS = 23;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Floating "back to top" button whose orange ring fills as the page is scrolled. */
export default function BackToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setVisible(window.scrollY > 600);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return <button type="button" aria-label="Back to top" tabIndex={visible ? 0 : -1} aria-hidden={!visible}
    className={`back-to-top${visible ? ' is-visible' : ''}`}
    onClick={() => window.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})}>
    <svg className="ring" viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r={RADIUS} fill="none" stroke="#e5ebf3" strokeWidth="3"/>
      <circle cx="26" cy="26" r={RADIUS} fill="none" stroke="#f2672c" strokeWidth="3" strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE * (1 - progress)}/>
    </svg>
    <ArrowUp size={20} aria-hidden="true"/>
  </button>;
}
