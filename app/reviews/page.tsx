import type {Metadata} from 'next';
import {PageHero,SectionTitle,CTA} from '@/components/UI';
import {ArrowUpRight,ExternalLink,MapPin} from 'lucide-react';
import {googleReviewLink,ReviewCards} from '@/components/GoogleReviews';

export const metadata:Metadata={title:'Parent Reviews | NR Edify Nellore',description:'Read selected excerpts from parent reviews shared for NR Edify Nellore and visit Google for the original reviews and current ratings.',keywords:['NR Edify reviews','Edify Kids Nellore reviews','school reviews Nellore','parent reviews Balaji Nagar'],alternates:{canonical:'/reviews/'},openGraph:{title:'Parent Reviews | NR Edify Nellore',description:'Selected parent feedback and a direct link to the current Google reviews for NR Edify Nellore.'}};

export default function Reviews(){return <main id="main-content">
  <PageHero eyebrow="Parent voices" title="Hear from our school community." copy="Browse selected parent review excerpts shared for NR Edify Nellore. Visit Google Maps for each original review and the latest listing details."/>
  <section className="section-space"><div className="container-width"><SectionTitle eyebrow="Selected Google review excerpts" title="A few words from parents." copy="More than 30 short excerpts are shown below. Some have been shortened or lightly edited for readability; star ratings are not displayed because they were not included in the supplied text. Open Google Maps for the original reviews and current ratings."/><ReviewCards/><p className="mt-8 flex items-start gap-3 text-sm leading-6 text-slate-500"><MapPin size={18} className="mt-1 shrink-0 text-[#f2672c]"/>Edify Kids Nellore · Balaji Nagar, Nellore, Andhra Pradesh</p><a className="btn btn-primary mt-6" href={googleReviewLink} target="_blank" rel="noopener noreferrer">Read original reviews on Google <ExternalLink size={17}/></a></div></section>
  <section className="section-space bg-[#fff3e1]"><div className="container-width max-w-3xl text-center"><SectionTitle eyebrow="Visit the source" title="Explore the school listing." copy="Reviews and ratings may change. Google Maps has the complete, current feedback and school listing details."/><a className="btn btn-outline" href={googleReviewLink} target="_blank" rel="noopener noreferrer">View NR Edify on Google Maps <ArrowUpRight size={18}/></a></div></section>
  <CTA/>
</main>}
