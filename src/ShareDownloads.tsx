import {useState,useRef} from 'react';
import type {FormPacket,ResponsePacket} from './model.ts';
import {downloadPdf,packetName} from './pdf.ts';
export function ShareDownloads({packet,disabled=false}:{packet:FormPacket|ResponsePacket;disabled?:boolean}){
 const [status,setStatus]=useState(''),[busy,setBusy]=useState(false);const lock=useRef(false);
 async function pdf(){if(lock.current)return;lock.current=true;setBusy(true);try{await downloadPdf(packet);setStatus('Download do PDF original solicitado. Anexe-o na conversa ou no e-mail.')}catch(e){setStatus(e instanceof Error?e.message:String(e))}finally{setBusy(false);lock.current=false}}
 function json(){try{const url=URL.createObjectURL(new Blob([JSON.stringify(packet)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=packetName(packet)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus('Download do JSON solicitado. Anexe-o na conversa ou no e-mail.')}catch(e){setStatus(e instanceof Error?e.message:String(e))}}
 return <div className="q-share-downloads"><p>Baixe o PDF original ou o JSON para anexar manualmente. Ambos são importáveis pelo QUEERION.</p><div className="q-actions"><button disabled={disabled||busy} onClick={()=>void pdf()}>{busy?'Gerando PDF…':'Baixar PDF'}</button><button disabled={disabled||busy} onClick={json}>Baixar JSON</button></div>{status&&<p role="status" className="cl-inline-feedback">{status}</p>}</div>
}
