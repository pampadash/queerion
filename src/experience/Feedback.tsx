import {useEffect,useRef,useState} from 'react';
export type Decision={title:string;message:string;label:string;danger?:boolean;acknowledge?:boolean};
type Pending=Decision & {id:number};
export function useDecision(){
 const [pending,setPending]=useState<Pending|null>(null);
 const active=useRef<{resolve:(value:boolean)=>void;id:number}|null>(null);
 const serial=useRef(0);
 function ask(decision:Decision):Promise<boolean>{
  if(active.current)return Promise.resolve(false);
  return new Promise(resolve=>{const id=++serial.current;active.current={resolve,id};setPending({...decision,id});});
 }
 function finish(value:boolean,id:number){const current=active.current;if(!current||current.id!==id)return;active.current=null;setPending(null);current.resolve(value);}
 useEffect(()=>()=>{active.current?.resolve(false);active.current=null;},[]);
 return {ask,decision:pending,finish};
}
export function DecisionDialog({decision,onFinish}:{decision:Pending;onFinish:(value:boolean,id:number)=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 const safe=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;el.showModal();safe.current?.focus();return()=>{if(el.open)el.close();};},[]);
 return <dialog ref={ref} className="cl-decision" aria-labelledby="cl-decision-title" aria-describedby="cl-decision-body" onCancel={e=>{e.preventDefault();onFinish(false,decision.id);}}>
  <div className="cl-dialog-top"><span className="cl-dialog-symbol" data-danger={!!decision.danger} aria-hidden="true">{decision.danger?'!':'§'}</span><span className="eyebrow">{decision.acknowledge?'COMUNICAÇÃO':decision.danger?'AÇÃO IRREVERSÍVEL':'CONFIRMAÇÃO'}</span><button className="cl-dialog-close" aria-label="Fechar aviso" onClick={()=>onFinish(false,decision.id)}>×</button></div>
  <h2 id="cl-decision-title">{decision.title}</h2><p id="cl-decision-body" className="cl-decision-copy">{decision.message}</p>
  <div className="cl-dialog-actions">{!decision.acknowledge&&<button ref={safe} onClick={()=>onFinish(false,decision.id)}>Cancelar</button>}<button ref={decision.acknowledge?safe:undefined} className={decision.danger?'cl-danger':'primary'} onClick={()=>onFinish(true,decision.id)}>{decision.label}</button></div>
 </dialog>;
}
export type Notice={id:number;message:string;tone:'success'|'error'|'info'};
export function NoticePopup({notice,onClose}:{notice:Notice;onClose:()=>void}){
 useEffect(()=>{if(notice.tone==='error')return;const t=window.setTimeout(onClose,6000);return()=>window.clearTimeout(t);},[notice.id]);
 return <aside className="cl-toast" data-tone={notice.tone} aria-label="Notificação"><span className="cl-toast-symbol" aria-hidden="true">{notice.tone==='success'?'✓':notice.tone==='error'?'!':'i'}</span><div className="cl-toast-copy"><strong>{notice.tone==='success'?'Operação concluída':notice.tone==='error'?'Atenção':'Informação'}</strong><p>{notice.message}</p></div><button className="cl-dialog-close" aria-label="Dispensar notificação" onClick={onClose}>×</button></aside>;
}
