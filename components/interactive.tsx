'use client';
import {useEffect,useRef,useState} from 'react';
import {Moon, X, Menu} from 'lucide-react';
import Lenis from 'lenis';
import {Phone} from './phone';
export function Theme({label}:{label:string}){return <button className="iconButton" aria-label={label} onClick={()=>{const d=document.documentElement;const light=d.dataset.theme?d.dataset.theme==='light':matchMedia('(prefers-color-scheme: light)').matches;d.dataset.theme=light?'dark':'light';localStorage.setItem('theme',d.dataset.theme)}}><Moon size={17}/></button>}
export function Effects(){
 useEffect(()=>{
  const root=document.documentElement;
  const theme=localStorage.getItem('theme');if(theme)root.dataset.theme=theme;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(pointer: fine)');
  let lenis:Lenis|undefined, observer:IntersectionObserver|undefined, frame=0;
  const sections=[...document.querySelectorAll<HTMLElement>('main > .section')];
  function paint(){
   frame=0;
   const top=window.scrollY,max=root.scrollHeight-window.innerHeight;
   root.style.setProperty('--reading-progress',String(max>0?Math.min(1,Math.max(0,top/max)):0));
   if(!reduced.matches&&fine.matches)root.style.setProperty('--hero-travel',`${Math.min(top,600)*.13}px`);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
  function setup(){
   lenis?.destroy();observer?.disconnect();
   for(const section of sections)section.removeAttribute('data-reveal');
   if(!reduced.matches){
    if(fine.matches)lenis=new Lenis({autoRaf:true,anchors:{offset:-82},duration:.95,prevent:node=>node.matches('dialog,.gallery,[data-scroll-native]')});
    observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.setAttribute('data-reveal','visible');observer?.unobserve(entry.target);}},{rootMargin:'0px 0px -5% 0px'});
    for(const section of sections)if(section.getBoundingClientRect().top>innerHeight+24){section.dataset.reveal='pending';observer.observe(section);}
   }
   schedule();
  }
  setup();
  reduced.addEventListener('change',setup);fine.addEventListener('change',setup);
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  const resize=new ResizeObserver(schedule);resize.observe(document.body);
  return()=>{lenis?.destroy();observer?.disconnect();resize.disconnect();cancelAnimationFrame(frame);for(const section of sections)section.removeAttribute('data-reveal');window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduced.removeEventListener('change',setup);fine.removeEventListener('change',setup);};
 },[]);
 return <div className="readingProgress" aria-hidden="true"/>;
}
export function Download({label,href,direct,qr,scan,ios}:{label:string;href:string;direct?:string;qr:string;scan:string;ios:string}){const modal=useRef<HTMLDialogElement>(null);const [apple,S]=useState(false);return <><a className="primary" href={href} onClick={e=>{const ua=navigator.userAgent;if(/Android/i.test(ua)){if(!direct)return;e.preventDefault();const link=document.createElement('a');link.href=direct;link.click();document.getElementById('install')?.scrollIntoView();return}if(!modal.current?.showModal)return;e.preventDefault();S(/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));modal.current.showModal()}}>{label}<span aria-hidden="true">↓</span></a><dialog ref={modal} aria-label={label}><form method="dialog"><button className="iconButton close" aria-label="×"><X/></button></form>{apple?<p>{ios}</p>:<><p>{scan}</p>{qr&&<img src={qr} width="164" height="164" alt=""/>}<a href={href}>{label} ↗</a></>}</dialog></>}
export function Gallery({items,alt}:{items:string[];alt:string}){const ref=useRef<HTMLDialogElement>(null);const [i,S]=useState(0);return <><div className="gallery">{items.map((item,index)=><button key={item} className={'galleryItem variant'+index} onClick={()=>{S(index);ref.current?.showModal()}}><Phone label={item} alt={alt}/><strong>{item}</strong></button>)}</div><dialog ref={ref} aria-label={items[i]}><form method="dialog"><button className="iconButton close" aria-label="×"><X/></button></form><div className={"galleryPreview variant"+i}><Phone label={items[i]} alt={alt}/></div></dialog></>}
export function Day({moments,label}:{moments:string[][];label:string}){const steps=useRef<HTMLDivElement>(null);const [active,S]=useState(0);useEffect(()=>{if(!steps.current)return;const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)S(Number((entry.target as HTMLElement).dataset.step))},{rootMargin:'-34% 0px -44% 0px'});for(const child of steps.current.children)observer.observe(child);return()=>observer.disconnect()},[]);return <div className="story"><div ref={steps}>{moments.map(([time,title,text],i)=><article className="panel storyStep" data-step={i} key={time}><p className="eyebrow">{time}</p><h3>{title}</h3><p>{text}</p></article>)}</div><div className="storyPhone" aria-hidden="true">{moments.map(([,title],i)=><div key={title} className={'variant'+i} data-active={i===active}><Phone label={label} alt="" track={title}/></div>)}</div></div>}

export function MobileNav({label,links}:{label:string;links:{label:string;href:string}[]}){
 const [open,S]=useState(false);
 const ref=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{if(!open)return;function close(event:PointerEvent){if(!ref.current?.contains(event.target as Node))S(false);}function key(event:KeyboardEvent){if(event.key==='Escape'){S(false);ref.current?.querySelector('summary')?.focus();}}document.addEventListener('pointerdown',close);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',key);};},[open]);
 return <details ref={ref} open={open} className="mobileNav"><summary aria-label={label} onClick={event=>{event.preventDefault();S(!open);}}>{open?<X size={22}/>:<Menu size={22}/>}</summary><nav aria-label={label}>{links.map(link=><a key={link.href} href={link.href} onClick={()=>S(false)}>{link.label}</a>)}</nav></details>;
}
