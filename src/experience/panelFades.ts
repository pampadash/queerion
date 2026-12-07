import {useLayoutEffect} from 'react';
import {scrollEdges} from './scrollEdges.ts';
/** Observa rolagem, redimensionamento e conteúdo dinâmico de cada painel. */
export function usePanelFades(active:boolean){
 useLayoutEffect(()=>{
  if(!active)return;
  const panels=Array.from(document.querySelectorAll<HTMLElement>('.split-workspace > .scroll-panel'));
  const mq=matchMedia('(min-width: 921px)');
  const cleanups=panels.map(panel=>{
   let frame=0;
   const update=()=>{frame=0;const e=scrollEdges(panel.scrollTop,panel.clientHeight,panel.scrollHeight,mq.matches);panel.dataset.fadeTop=String(e.top);panel.dataset.fadeBottom=String(e.bottom)};
   const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
   const resize=new ResizeObserver(schedule);resize.observe(panel);const content=panel.firstElementChild;if(content)resize.observe(content);
   const mutation=new MutationObserver(schedule);mutation.observe(panel,{subtree:true,childList:true,characterData:true});
   panel.addEventListener('scroll',schedule,{passive:true});mq.addEventListener('change',schedule);window.addEventListener('resize',schedule);update();
   return()=>{if(frame)cancelAnimationFrame(frame);resize.disconnect();mutation.disconnect();panel.removeEventListener('scroll',schedule);mq.removeEventListener('change',schedule);window.removeEventListener('resize',schedule)};
  });
  return()=>cleanups.forEach(fn=>fn());
 },[active]);
}
