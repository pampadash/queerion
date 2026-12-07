import {useEffect,useRef} from 'react';
import {flushSync} from 'react-dom';
import type {Page} from './Navigation.tsx';
// Transições nativas quando disponíveis; a entrada CSS cobre navegadores antigos.
export function useRouteMotion(page:Page,commitPage:(p:Page)=>void){
 const active=useRef<ViewTransition|null>(null),epoch=useRef(0);
 useEffect(()=>()=>{epoch.current++;active.current?.skipTransition();delete document.documentElement.dataset.clRouteMotion},[]);
 return (next:Page)=>{
  const generation=++epoch.current;active.current?.skipTransition();active.current=null;delete document.documentElement.dataset.clRouteMotion;
  if(next===page){window.scrollTo({top:0,behavior:'instant'});return;}
  const commit=()=>{if(epoch.current!==generation)return;flushSync(()=>commitPage(next));window.scrollTo({top:0,behavior:'instant'})};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||typeof document.startViewTransition!=='function'){commit();return;}
  document.documentElement.dataset.clRouteMotion='native';
  try{const t=document.startViewTransition(commit);active.current=t;void t.finished.catch(()=>{}).finally(()=>{if(epoch.current===generation){active.current=null;delete document.documentElement.dataset.clRouteMotion}})}catch{delete document.documentElement.dataset.clRouteMotion;commit()}
 }
}
