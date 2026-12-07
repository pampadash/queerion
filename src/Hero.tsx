import {useEffect,useRef,useState} from 'react';
import {storyProgress,heroFrame,approach,clamp} from './experience/motion.ts';
const chapters=[
 {kicker:'QUEERION / PERGUNTAS E DIREÇÃO',title:'Toda ideia começa com a pergunta certa!',text:'Organize as perguntas certas, compreenda necessidades e transforme respostas em direção.'},
 {kicker:'01 / O ENTENDIMENTO',title:'Comece pelo que importa.',text:'Selecione perguntas sobre o projeto, seu contexto, público e objetivos.'},
 {kicker:'02 / A COMPOSIÇÃO',title:'Cada resposta tem seu lugar.',text:'Envie um formulário, permita o preenchimento e receba as respostas em arquivo.'},
 {kicker:'03 / A CONTINUIDADE',title:'Pergunte. Entenda. Organize.',text:'Organize briefings e exporte as respostas no próprio dispositivo.'}
];
export function Hero({onStart,onGuide,onHistory}:{onStart:()=>void;onGuide:()=>void;onHistory:()=>void}){
 const ref=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),bridge=useRef<HTMLDivElement>(null);
 const [systemReduced,setSystemReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[manual,setManual]=useState(false);
 const reduced=systemReduced||manual;
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setSystemReduced(mq.matches);mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[]);
 useEffect(()=>{
  const el=ref.current,viewport=stage.current;if(!el||!viewport)return;
  const layers=Array.from(el.querySelectorAll<HTMLElement>('[data-cl-chapter]'));
  let pending=0,displayed=0,target=0,departure=0,lastTime=0,lastChapter=-1,visible=true,dirty=true;
  const previous=new Map<string,string>();
  const write=(key:string,value:number)=>{const next=value.toFixed(4);if(previous.get(key)!==next){el.style.setProperty('--cl-'+key,next);previous.set(key,next)}};
  const apply=(p:number)=>{
   const f=heroFrame(p,departure);
   const values:Record<string,number>={progress:f.p,'mark-side':f.side,'mark-down':f.down,'mark-scale':f.scale,'mark-rotation':f.rotation,'mark-tilt':f.tilt,'mark-depth':f.depth,'stage-exit':f.exit};
   f.opacity.forEach((a,i)=>{values['alpha-'+i]=a;values['y-'+i]=f.y[i];values['blur-'+i]=a>0&&a<1?4*(1-a):0});
   Object.entries(values).forEach(([k,v])=>write(k,v));
   if(lastChapter!==f.chapter){layers.forEach((layer,i)=>{layer.inert=i!==f.chapter;layer.setAttribute('aria-hidden',String(i!==f.chapter))});el.dataset.chapter=String(f.chapter+1);lastChapter=f.chapter;}
  };
  const tick=(now:number)=>{pending=0;if(!visible||reduced)return;
   if(dirty){const b=el.getBoundingClientRect(),h=viewport.offsetHeight;target=storyProgress(b.top,b.height,h);departure=clamp((h-b.bottom)/Math.max(1,h));dirty=false;}
   displayed=approach(displayed,target,Math.min(64,Math.max(16,now-lastTime)));lastTime=now;apply(displayed);
   if(displayed!==target)pending=requestAnimationFrame(tick);
  };
  const schedule=()=>{dirty=true;if(reduced||!visible||pending)return;lastTime=performance.now();pending=requestAnimationFrame(tick)};
  apply(0);if(reduced)return;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible&&pending){cancelAnimationFrame(pending);pending=0;}if(visible)schedule();});observer.observe(el);
  const resize=new ResizeObserver(schedule);resize.observe(viewport);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});schedule();
  return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);observer.disconnect();resize.disconnect();if(pending)cancelAnimationFrame(pending)};
 },[reduced]);
 const skip=()=>bridge.current?.scrollIntoView({behavior:'instant',block:'start'});
 const nextScene=()=>{const el=ref.current,h=stage.current?.getBoundingClientRect().height;if(!el||!h)return;if(reduced){skip();return}const b=el.getBoundingClientRect(),travel=Math.max(1,b.height-h),p=storyProgress(b.top,b.height,h);const next=[.31,.60,.91,1].find(x=>x>p+.025);if(next===undefined){skip();return}window.scrollTo({top:window.scrollY+b.top+travel*next,behavior:'smooth'})};
 return <div className="cl-home"><div className="cl-story" ref={ref} data-reduced={reduced} data-chapter="1" role="group" aria-label="Experiência de abertura QUEERION">
 <div className="cl-stage" ref={stage}>
 <div className="cl-environment" aria-hidden="true">
  <div className="cl-glow"/>
  <div className="cl-marginalia cl-marginalia-left"><svg viewBox="0 0 110 84" focusable="false"><path d="M55 6V16 M24 18L32 26 M86 18L78 26 M18 43H29 M92 43H81 M43 66H67 M46 72H64 M50 77H60"/><path d="M43 60C43 51 34 47 34 36a21 21 0 0 1 42 0c0 11-9 15-9 24Z"/><path d="M48 39L55 46L62 39 M55 46V60"/></svg></div>
  <div className="cl-marginalia cl-marginalia-right"><svg viewBox="0 0 132 84" focusable="false"><rect x="21" y="7" width="91" height="70" rx="5"/><path d="M31 18H81 M31 31H41V41H31Z M33 35L36 38L42 30 M49 36H99 M31 49H41V59H31Z M49 54H92 M31 67H83"/><path d="M8 19V3H23 M109 81H125V65"/></svg></div>
 </div>
 <div className="cl-visual" aria-hidden="true"><div className="cl-mark-position"><div className="cl-mark-arrival"><div className="cl-mark-turn"><img src={`${import.meta.env.BASE_URL}queerion.svg`} alt=""/></div></div></div>
  <div className="cl-rail cl-rail-understand q-idea-rail"><span className="cl-kicker">DA IDEIA À PERGUNTA</span><div className="q-layer-stack"><div className="q-layer-card q-idea-card"><div className="q-layer-top"><span>MAPA DE IDEIAS</span><span>01 / CONTEXTO</span></div><strong className="q-idea-root">O que queremos alcançar?</strong><div className="q-idea-branches"><span>Objetivo</span><span>Público</span><span>Referências</span></div><div className="q-layer-foot">Necessidades → perguntas do briefing</div></div></div><div className="q-layer-tags"><span>Descoberta</span><span>Estratégia</span><span>Direção</span></div></div>
  <div className="cl-rail cl-rail-compose q-form-rail"><span className="cl-kicker">FORMULÁRIO EM CONSTRUÇÃO</span><div className="q-layer-stack"><div className="q-layer-card q-form-card"><div className="q-layer-top"><span>BRIEFING / PROJETO</span><span>02 / FORMULÁRIO</span></div><div className="q-form-question"><span>01</span><div><strong>Qual é o objetivo? <i>*</i></strong><div className="q-faux-input">Descreva o resultado esperado…</div></div></div><div className="q-form-question"><span>02</span><div><strong>Qual direção visual?</strong><div className="q-faux-options"><span><i/>Minimalista</span><span><i/>Expressiva</span></div></div></div><div className="q-layer-foot">Perguntas editáveis · Campos obrigatórios</div></div></div></div>
  <div className="cl-rail cl-rail-action q-response-rail"><span className="cl-kicker">RESPOSTAS QUE VIRAM DIREÇÃO</span><div className="q-layer-stack"><div className="q-layer-card q-response-card"><div className="q-layer-top"><span>SÍNTESE DO BRIEFING</span><span>03 / RESPOSTAS</span></div><div className="q-response-row"><span className="q-layer-check">✓</span><div><strong>Objetivo</strong><small>Comunicar com clareza</small></div></div><div className="q-response-row"><span className="q-layer-check">✓</span><div><strong>Público e preferências</strong><small>Identidade simples e versátil</small></div></div><div className="q-layer-foot"><span>Respostas reunidas</span><span className="q-export-pill">JSON · PDF</span></div></div></div><div className="q-layer-tags"><span>Conferir</span><span>Organizar</span><span>Exportar</span></div></div>
 </div>
 <div className="cl-chapters">{chapters.map((c,i)=><div className={'cl-chapter cl-chapter-'+i} key={c.kicker} data-cl-chapter={i} inert={i!==0} aria-hidden={i!==0}><span className="cl-kicker">{c.kicker}</span>{i===0?<h1 tabIndex={-1}>{c.title}</h1>:<h2>{c.title}</h2>}<p>{c.text}</p>{i===0&&<div className="cl-hero-actions"><button className="primary cl-create-anchor" onClick={onStart}>Criar briefing ↗</button><button onClick={onHistory}>Meus briefings</button></div>}{i===3&&<div className="cl-hero-actions"><button className="primary" onClick={onGuide}>Explorar o guia ↗</button></div>}</div>)}</div>
 <div className="cl-stage-footer"><button onClick={nextScene}>Explorar a experiência ↓</button><button onClick={skip}>Ir ao espaço de trabalho</button></div>
 {!systemReduced&&<button className="cl-motion-choice" onClick={()=>setManual(v=>!v)} aria-pressed={manual}>{manual?'Ativar animações':'Reduzir movimento'}</button>}
 </div></div><div className="cl-bridge" data-reveal="" ref={bridge}><span className="cl-kicker">SEU ESPAÇO DE TRABALHO</span><h2>Da pergunta à direção.</h2><p>Seus formulários, respostas e referências em um só lugar.</p></div></div>;
}
