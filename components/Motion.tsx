"use client";

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export default function Motion(){
  const pathname=usePathname();

  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let context:{revert:()=>void}|undefined;
    let mounted=true;
    const cleanups:(()=>void)[]=[];

    void (async()=>{
      const {gsap}=await import('gsap');
      const {ScrollTrigger}=await import('gsap/ScrollTrigger');
      if(!mounted)return;
      gsap.registerPlugin(ScrollTrigger);

      context=gsap.context(()=>{
        const heroText=document.querySelector<HTMLElement>('.home-hero-content');
        const heroArt=document.querySelector<HTMLElement>('.home-hero-visual');
        if(heroText&&heroArt){
          gsap.timeline({defaults:{ease:'power3.out'}})
            .fromTo(heroText.children,{y:42,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,stagger:.13})
            .fromTo(heroArt,{y:34,scale:.9,autoAlpha:0},{y:0,scale:1,autoAlpha:1,duration:1.05},'<.18')
            .fromTo('.hero-polaroid',{y:70,rotation:-18,autoAlpha:0},{y:0,rotation:0,autoAlpha:1,duration:.9,stagger:.18,ease:'back.out(1.6)'},'-=.55');
        }

        // Photo tiles wipe upward into view while the photo settles from a gentle zoom.
        gsap.utils.toArray<HTMLElement>('[data-reveal-image]').forEach((tile,index)=>{
          const image=tile.querySelector('img');
          const timeline=gsap.timeline({scrollTrigger:{trigger:tile,start:'top 90%',once:true},delay:(index%4)*.08});
          timeline.fromTo(tile,{clipPath:'inset(100% 0% 0% 0% round 24px)'},{clipPath:'inset(0% 0% 0% 0% round 24px)',duration:1.1,ease:'expo.out',clearProps:'clipPath'});
          if(image)timeline.fromTo(image,{scale:1.25},{scale:1,duration:1.4,ease:'expo.out',clearProps:'transform'},0);
        });

        // Hand-drawn underline draws itself left to right.
        gsap.utils.toArray<HTMLElement>('.squiggle').forEach(element=>{
          gsap.fromTo(element,{'--draw':'100%'},{'--draw':'0%',duration:1,ease:'power2.inOut',delay:.35,scrollTrigger:{trigger:element,start:'top 88%',once:true}});
        });

        // Footer columns rise in as the footer arrives.
        const footerColumns=gsap.utils.toArray<HTMLElement>('[data-footer-reveal]');
        if(footerColumns.length){
          gsap.fromTo(footerColumns,{y:40,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,stagger:.14,ease:'power3.out',immediateRender:false,scrollTrigger:{trigger:'.site-footer',start:'top 92%',once:true}});
        }

        // Small chips / list items pop in one after another.
        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach(group=>{
          gsap.fromTo(group.children,{y:18,scale:.85,autoAlpha:0},{
            y:0,scale:1,autoAlpha:1,duration:.5,stagger:.07,ease:'back.out(1.8)',immediateRender:false,clearProps:'transform',
            scrollTrigger:{trigger:group,start:'top 92%',once:true},
          });
        });

        // Numbers count up to their final value (the static HTML already shows the final value).
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach(element=>{
          const target=Number(element.dataset.count);
          const from=Number(element.dataset.countFrom??0);
          if(!Number.isFinite(target))return;
          const counter={value:from};
          element.textContent=String(from);
          gsap.to(counter,{value:target,duration:1.8,ease:'power2.out',
            scrollTrigger:{trigger:element,start:'top 92%',once:true},
            onUpdate:()=>{element.textContent=String(Math.round(counter.value));},
          });
        });

        // Timeline line fills as the reader scrolls through it; dots pop as they're reached.
        gsap.utils.toArray<HTMLElement>('[data-timeline]').forEach(timeline=>{
          const fill=timeline.querySelector<HTMLElement>('.timeline-line-fill');
          if(fill)gsap.fromTo(fill,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:timeline,start:'top 70%',end:'bottom 60%',scrub:.6}});
          timeline.querySelectorAll<HTMLElement>('.timeline-dot').forEach(dot=>{
            gsap.fromTo(dot,{scale:0},{scale:1,duration:.6,ease:'back.out(2.5)',scrollTrigger:{trigger:dot,start:'top 72%',once:true}});
          });
        });

        const sections=gsap.utils.toArray<HTMLElement>('main > section');

        sections.forEach((section,index)=>{
          const headings=section.querySelectorAll<HTMLElement>('.eyebrow, h1, h2');
          const isHomeHero=Boolean(section.querySelector('.home-hero-content'));
          if(headings.length&&!isHomeHero){
            gsap.fromTo(headings,{y:42,autoAlpha:0},{
              y:0,autoAlpha:1,duration:.8,stagger:.12,ease:'power3.out',immediateRender:false,
              scrollTrigger:{trigger:section,start:index===0?'top 96%':'top 88%',once:true},
            });
          }

          const cards=section.querySelectorAll<HTMLElement>('.card, article.card');
          if(cards.length){
            gsap.fromTo(cards,{y:46,autoAlpha:0,scale:.94},{
              y:0,autoAlpha:1,scale:1,duration:.82,stagger:.16,ease:'power3.out',immediateRender:false,
              scrollTrigger:{trigger:cards[0].parentElement??section,start:'top 88%',once:true},
            });
          }

          const media=section.querySelectorAll<HTMLElement>('[data-motion-media]');
          if(media.length){
            gsap.fromTo(media,{scale:1.1},{
              scale:1,duration:1.1,ease:'power3.out',immediateRender:false,
              scrollTrigger:{trigger:section,start:'top 88%',once:true},
            });
          }
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element=>{
          gsap.fromTo(element,{y:44,autoAlpha:0},{
            y:0,autoAlpha:1,duration:.82,ease:'power3.out',immediateRender:false,
            scrollTrigger:{trigger:element,start:'top 93%',once:true},
          });
        });

        if(window.matchMedia('(min-width: 900px)').matches){
          gsap.utils.toArray<HTMLElement>('[data-motion-parallax]').forEach(element=>{
            gsap.to(element,{
              yPercent:-8,
              ease:'none',
              scrollTrigger:{trigger:element.closest('section')??element,start:'top bottom',end:'bottom top',scrub:.5},
            });
          });
        }
      });

      // Gentle 3D tilt that follows the pointer (mouse / trackpad only).
      if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){
        gsap.utils.toArray<HTMLElement>('[data-tilt]').forEach(element=>{
          const move=(event:PointerEvent)=>{
            const box=element.getBoundingClientRect();
            const x=(event.clientX-box.left)/box.width-.5;
            const y=(event.clientY-box.top)/box.height-.5;
            gsap.to(element,{rotationY:x*8,rotationX:-y*8,y:-6,transformPerspective:900,duration:.5,ease:'power2.out'});
          };
          const leave=()=>gsap.to(element,{rotationY:0,rotationX:0,y:0,duration:.7,ease:'elastic.out(1,.6)'});
          element.addEventListener('pointermove',move);
          element.addEventListener('pointerleave',leave);
          cleanups.push(()=>{element.removeEventListener('pointermove',move);element.removeEventListener('pointerleave',leave);});
        });
      }

      requestAnimationFrame(()=>ScrollTrigger.refresh());
    })();

    return()=>{mounted=false;cleanups.forEach(cleanup=>cleanup());context?.revert();};
  },[pathname]);

  return null;
}
