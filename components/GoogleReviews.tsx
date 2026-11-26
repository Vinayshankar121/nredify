'use client';

import {useState} from 'react';
import {ArrowUpRight,Pause,Play,Quote} from 'lucide-react';

export const googleReviews=[
  {name:'Chaitanya Kumar',quote:'I would like to express my heartfelt gratitude and sincere appreciation to the Principal Madam, Mrs. N. Suneetha.'},
  {name:'suman k',quote:'My son and daughter are studying in this school. The school provides good education, discipline and a caring environment.'},
  {name:'Suneetha Nandimandalam',quote:'No comparison with other schools. Edify Education is unique with 3C Curriculum.'},
  {name:'Runjala Sarala',quote:'We are feeling very happy and proud to be a part of Edify Kids, Nellore.'},
  {name:'Sruthibyna Reddy',quote:'We are well satisfied with Edify Kids, Nellore. Yesterday annual day celebration was awesome.'},
  {name:'Kalyani Perepu',quote:'The way they treat the kids, caring, teaching, nurturing...what not everything is excellent.'},
  {name:'Yokshit J',quote:'The way teachers treat students is very friendly, with good communication skills.'},
  {name:'Immanuel Anupalli',quote:'The curriculum of Edify school is excellent. The infrastructure and campus maintenance is good.'},
  {name:'Anusha Bissa',quote:'As a parent I am very glad to see my kid’s day-to-day progress in all the aspects.'},
  {name:'sai keerthi',quote:'Kids love going to school because of the care and love teachers show.'},
  {name:'Madhavi Rachagulla',quote:'We are very much satisfied with well experienced staff, caring management, polite receiving, hygienic campus.'},
  {name:'Suppu K',quote:'My daughter studying in that school she learnt so many things and they celebrate every occasions.'},
  {name:'Silpa Varanasi',quote:'My daughter is studying in IK-3. Curriculum and caring is excellent.'},
  {name:'Hasin Banu',quote:'Best teachers and different type of curriculum. Nice infrastructure.'},
  {name:'naseema banu',quote:'It’s curriculum and branch level implementation is awesome. Activity based fun learning, celebrations, events.'},
  {name:'Priyanka Priya',quote:'I am delighted to share my review here as a parent of Yukthika Sara (IK1).'},
  {name:'Satish Babu',quote:'We can join our kids with full confidence as there is stress free learning and fantastic teaching staff.'},
  {name:'Dr K',quote:'A good preschool in the formative years of a child plays an integral role in overall growth.'},
  {name:'MOHAMMAD HUSSAIN',quote:'Excellent school and very good curriculum. The caring of teachers here are so good.'},
  {name:'g.suresh g.suresh',quote:'Edify school think differently than other schools and teach children to study as well as play.'},
  {name:'Guru Karthik',quote:'I am convinced that I took a good decision by joining my kid to Edify Kids.'},
  {name:'edify school',quote:'Proud to be a Franchise Partner of MDN Edify Education. It is unique with its 3C Curriculum.'},
  {name:'pakala venky',quote:'Edify is good selection for primary education because there is activity based learning and stress free education.'},
  {name:'Maheshnath Amara',quote:'Very good school for the kids, my kid loves to go daily because of the care taken by teachers.'},
  {name:'Pallavi Pamula',quote:'I am very much satisfied with the school, good education and good atmosphere, friendly teachers.'},
  {name:'K VNLS',quote:'Very good teaching and caring children. Activities, academics and administration all are very good.'},
  {name:'sowji pesala',quote:'Teaching and caring of children is excellent. Every festival has activities that was really good.'},
  {name:'G.Janaki Raman',quote:'All the teachers are marvelous with excellent teaching skills and nice communication.'},
  {name:'ANGRY Boy',quote:'Moral education, life skills, sloka chanting, patriotic songs in assembly... impressed us a lot.'},
  {name:'Jaithra J',quote:'This school is very good for kids and so many activities are conducted for kids.'},
  {name:'Susmitha Bayya',quote:'Excellent school and very good curriculum. The caring of teachers here are so good.'},
  {name:'Andena Manjula',quote:'3C curriculum is an excellent method going on in Edify school.'},
  {name:'praveen kumar',quote:'Fantastic school for kids. Very good faculty and curriculum.'},
  {name:'Pratap Pratap',quote:'Excellent School in Balaji Nagar, Nellore. Receiving, Teaching, Caring... super good in all aspects.'},
  {name:'G. VIZZTAAH',quote:'Excellent teaching with high class experience. One of the best school I have seen till now.'},
  {name:'Rakesh Pachigolla',quote:'Good to see children involved in puja, very enthusiastic and energetic.'},
  {name:'567_ CHUKKA SUDHAKAR',quote:'Edify Kids is best Pre School, the way they take care of children is the best I have ever seen.'},
  {name:'Saicharan vajjala',quote:'The school looks good and the environment with good staff are perfectly alright.'},
  {name:'ajay chowdary Kantipudi',quote:'A good and safety place to all our kids. Their care taking was amazing.'},
  {name:'snehith reddy',quote:'A best place for kids to enhance and kick start their future.'},
];
export const googleReviewLink='https://share.google/ctHexMEV7vy6cXgQ3';

function ReviewCard({review}:{review:typeof googleReviews[number]}){
  return <article className="google-review-card" aria-label={`Google review excerpt by ${review.name}`}>
    <Quote size={18} className="text-[#df5927]" aria-hidden="true"/>
    <blockquote className="mt-3 min-h-14 text-base font-medium leading-7 text-[#102d60]">“{review.quote}”</blockquote>
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm"><span className="font-bold text-slate-700">{review.name}</span><span className="text-slate-500">Google excerpt</span></div>
  </article>;
}

export function ReviewTicker(){
  const [paused,setPaused]=useState(false);
  const tickerReviews=googleReviews.slice(0,8);
  const duplicated=[...tickerReviews,...tickerReviews];
  return <div>
    <div className="mb-5 flex items-center justify-between gap-4">
      <p className="text-sm text-slate-600">A few words shared by families on Google.</p>
      <button type="button" onClick={()=>setPaused(value=>!value)} aria-pressed={paused} aria-label={paused?'Play moving Google review cards':'Pause moving Google review cards'} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-[#102d60] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2672c]">
        {paused?<Play size={16} aria-hidden="true"/>:<Pause size={16} aria-hidden="true"/>}{paused?'Play':'Pause'}
      </button>
    </div>
    <div className="review-marquee-mask" aria-label="Google review excerpts">
      <div className={`review-marquee-track${paused?' is-paused':''}`}>
        {duplicated.map((review,index)=><div className="review-marquee-item" key={`${review.name}-${index}`} aria-hidden={index>=tickerReviews.length}><ReviewCard review={review}/></div>)}
      </div>
    </div>
    <a className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-[#102d60] underline decoration-orange-300 underline-offset-4 hover:text-[#df5927]" href={googleReviewLink} target="_blank" rel="noopener noreferrer">Read all reviews on Google <ArrowUpRight size={17}/></a>
  </div>;
}

export function ReviewCards(){return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{googleReviews.map(review=><ReviewCard key={review.name} review={review}/>)}</div>;}
