'use client';

import dynamic from 'next/dynamic';
import {useEffect,useState} from 'react';

const SplashCursor=dynamic(()=>import('./splash/SplashCursor'),{ssr:false});
const palette=['#8f5af2','#f477a8','#ffac68'];

export function CursorSplash(){
  const [enabled,setEnabled]=useState(false);
  useEffect(()=>{
    const media=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const pointer=(event:PointerEvent)=>{
      if(event.pointerType!=='mouse')return;
      window.removeEventListener('pointermove',pointer);
      if(media.matches)setEnabled(true);
    };
    const update=()=>{
      window.removeEventListener('pointermove',pointer);
      if(media.matches)window.addEventListener('pointermove',pointer,{passive:true});
      else setEnabled(false);
    };
    update();
    media.addEventListener('change',update);
    return()=>{media.removeEventListener('change',update);window.removeEventListener('pointermove',pointer);};
  },[]);
  return enabled?<SplashCursor colors={palette} quality="low" intensity={.6} force={.75} trail={.58} glow={.2} intro={false} clickSplash={false} zIndex={4} style={{opacity:.45}}/>:null;
}
