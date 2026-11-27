import Image from 'next/image';
import Link from 'next/link';
import {MapPin,Clock,ArrowUpRight,Phone,Mail,MessageCircle} from 'lucide-react';

const nav=[['Home','/'],['About','/about/'],['Academics','/academics/'],['Campus Life','/campus-life/'],['Reviews','/reviews/'],['Admissions','/admissions-contact/']];

export default function Footer(){
  return <footer className="site-footer relative mt-10 bg-[#102955] pb-7 pt-24 text-white">
    {/* Two drifting wave layers form the top edge of the footer. */}
    <div className="footer-waves" aria-hidden="true">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="footer-wave footer-wave-back"><path d="M0 40 C 180 80 360 0 540 40 S 900 80 1080 40 S 1260 0 1440 40 V80 H0Z"/></svg>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="footer-wave footer-wave-front"><path d="M0 50 C 240 10 480 80 720 45 S 1200 10 1440 50 V80 H0Z"/></svg>
    </div>

    <div className="container-width grid gap-12 pb-16 md:grid-cols-[1.2fr_1fr_1.3fr]">
      <div data-footer-reveal>
        <Link href="/" aria-label="NR Edify home" className="footer-logo inline-block">
          <Image src="/images/brand-nr-edify-light.webp" alt="NR Edify logo" width={705} height={630} className="h-24 w-auto"/>
        </Link>
        <p className="mt-4 text-sm text-white/60">Noble Responsibility · <span className="text-orange-300">Learn today. Lead tomorrow.</span></p>
        <p className="mt-4 max-w-xs text-sm leading-7 text-white/75">Two learning journeys, one shared commitment to curiosity, character and confident futures.</p>
        <div className="mt-6 flex items-center gap-3">
          <Link href="/academics/#edify-kids" className="footer-brand" aria-label="Edify Kids"><Image src="/images/brand-edify-kids.webp" alt="Edify Kids logo" width={1424} height={749} className="h-10 w-auto"/></Link>
          <Link href="/academics/#nr-prime" className="footer-brand" aria-label="NR Prime Schooling"><Image src="/images/brand-nr-prime.webp" alt="NR Prime Schooling logo" width={1600} height={646} className="h-10 w-auto"/></Link>
        </div>
      </div>
      <div data-footer-reveal>
        <h3 className="mb-6 font-bold">Explore</h3>
        <ul className="grid grid-cols-2 gap-3">{nav.map(([label,href])=><li key={href}><Link className="footer-link text-sm text-white/70 hover:text-white" href={href}>{label}</Link></li>)}</ul>
      </div>
      <div data-footer-reveal>
        <h3 className="mb-6 font-bold">Visit Us</h3>
        <p className="flex gap-2 text-sm leading-6 text-white/75"><MapPin size={18} className="shrink-0"/> Door No. 27, 1-850, Beside Magna Super Market, Balaji Nagar, Nellore, Andhra Pradesh 524002</p>
        <p className="mt-4 flex gap-2 text-sm text-white/75"><Clock size={18}/> Mon–Sat · 8:30 AM–5:30 PM</p>
        <div className="mt-5 space-y-3 text-sm">
          <a className="footer-link flex items-center gap-2 text-white/80 hover:text-white" href="tel:+919515333482"><Phone size={16}/> +91 95153 33482 · Call</a>
          <a className="footer-link flex items-center gap-2 text-white/80 hover:text-white" href="tel:+919515333483"><Phone size={16}/> +91 95153 33483 · Calls only</a>
          <a className="footer-link flex items-center gap-2 text-white/80 hover:text-white" href="mailto:edifykids888@gmail.com"><Mail size={16}/> edifykids888@gmail.com</a>
          <a className="footer-link inline-flex items-center gap-2 font-bold text-emerald-300 hover:text-emerald-200" target="_blank" rel="noopener noreferrer" href="https://wa.me/919515333482"><MessageCircle size={16}/> WhatsApp us</a>
        </div>
        <a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-300" target="_blank" rel="noopener noreferrer" href="https://maps.app.goo.gl/jpNG3FbExyQRdMk97">Get Directions <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <div className="container-width flex flex-col justify-between gap-2 border-t border-white/20 pt-6 text-xs text-white/50 sm:flex-row"><span>© {new Date().getFullYear()} NR Edify, Nellore. All rights reserved.</span><span>Edify Kids · NR Prime Schooling</span></div>
  </footer>;
}
