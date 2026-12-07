import {base64} from './portablePdf.ts';
import type {FormPacket,ResponsePacket} from './model.ts';
import {emailRecipient,validRecipient,type ShareKind} from './recipients.ts';
export {validRecipient} from './recipients.ts';
export const GMAIL_SCOPE='https://www.googleapis.com/auth/gmail.send';
const enc=new TextEncoder();

export function gmailSubject(packet:FormPacket|ResponsePacket){return packet.format==='queerion-form/1'?'Formulário de briefing — QUEERION':'Respostas do briefing — QUEERION';}
// Mensagem completa fica na memória; o modo manual nunca coloca dados do projeto na URL.
export function gmailBody(packet:FormPacket|ResponsePacket){
 const form=packet.form;
 const details=['Briefing: '+form.title,...(form.project.trim()?['Projeto / referência: '+form.project]:[]),'Perguntas: '+form.questions.length];
 const intro=packet.format==='queerion-form/1'?'Olá! Segue o formulário de briefing para preenchimento.':'Olá! Seguem as respostas do briefing para conferência.';
 const steps=packet.format==='queerion-form/1'?'Abra o QUEERION, escolha Responder e selecione o PDF original ou JSON recebido. Responda às perguntas, confira e envie os arquivos de volta.':'Na área Briefings do QUEERION, importe as respostas pelo PDF original ou JSON. O formulário correspondente precisa estar registrado.';
 return [intro,details.join('\n'),steps,'Anexos: PDF original e arquivo JSON. Preserve os arquivos sem regravar.','Atenciosamente,\nEnviado com QUEERION — BRIEFINGS'].join('\n\n');
}
export function gmailManualUrl(kind:ShareKind,recipient=''){
 const subject=kind==='form'?'Formulário de briefing — QUEERION':'Respostas do briefing — QUEERION';
 const body=kind==='form'?'Olá! Segue o formulário de briefing.\n\nAbra o QUEERION, escolha Responder e selecione o PDF original ou JSON. Responda, confira e envie as respostas de volta.\n\nAtenciosamente,\nQUEERION — BRIEFINGS':'Olá! Seguem as respostas do briefing.\n\nAbra a área Briefings do QUEERION e importe o PDF original ou JSON das respostas. O formulário correspondente precisa estar registrado.\n\nAtenciosamente,\nQUEERION — BRIEFINGS';
 const url=new URL('https://mail.google.com/mail/');url.search=new URLSearchParams({view:'cm',fs:'1',to:emailRecipient(kind,recipient),su:subject,body}).toString();return url.href;
}
const wrap=(b:Uint8Array)=>(base64(b).match(/.{1,76}/g)||[]).join('\r\n');
export function makeMime(to:string,subject:string,message:string,files:{name:string;type:'application/pdf'|'application/json';data:Uint8Array}[],boundary='queerion-'+crypto.randomUUID()){
 if(!validRecipient(to))throw Error('Informe um único endereço de e-mail válido.');
 if(/[\r\n]/.test(subject)||subject.length>200||!message.trim()||message.length>4000||!/^[-a-zA-Z0-9]{1,80}$/.test(boundary)||files.length<1||files.length>2||files.some(f=>!/^QUEERION-[a-zA-Z0-9-]+\.(pdf|json)$/.test(f.name)||!['application/pdf','application/json'].includes(f.type))||files.reduce((n,f)=>n+f.data.length,0)>16*1024*1024)throw Error('Mensagem ou anexos inválidos.');
 const lines=['To: '+to,'Subject: =?UTF-8?B?'+base64(enc.encode(subject))+'?=','MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="'+boundary+'"','','--'+boundary,'Content-Type: text/plain; charset=UTF-8','Content-Disposition: inline','Content-Transfer-Encoding: base64','',wrap(enc.encode(message.replace(/\r\n|\r|\n/g,'\r\n')))];
 for(const f of files)lines.push('--'+boundary,'Content-Type: '+f.type+'; name="'+f.name+'"','Content-Disposition: attachment; filename="'+f.name+'"','Content-Transfer-Encoding: base64','',wrap(f.data));
 lines.push('--'+boundary+'--','');return base64(enc.encode(lines.join('\r\n'))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
type TokenResponse={access_token?:string;scope?:string;error?:string};
type TokenClient={requestAccessToken:(options?:{prompt:string})=>void};
type GIS={accounts:{oauth2:{initTokenClient:(config:{client_id:string;scope:string;include_granted_scopes:boolean;callback:(r:TokenResponse)=>void;error_callback:()=>void})=>TokenClient;revoke:(token:string,callback:()=>void)=>void}}};
const gis=()=> (window as Window & {google?:GIS}).google;
let loading:Promise<void>|undefined;
// Third party script is loaded only after explicit activation of the Gmail integration.
export function loadGmail(){if(gis())return Promise.resolve();if(loading)return loading;loading=new Promise<void>((resolve,reject)=>{const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;const timer=window.setTimeout(()=>fail(),20000);function fail(){window.clearTimeout(timer);script.remove();loading=undefined;reject(Error('Não foi possível carregar a autorização do Google. Use o download manual.'));}script.onload=()=>{window.clearTimeout(timer);if(gis())resolve();else fail();};script.onerror=fail;document.head.append(script);});return loading;}
export function requestGmailToken(clientId:string){if(!/^[0-9]+-[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(clientId)||!gis())return Promise.reject(Error('Integração Gmail ainda não configurada.'));
 return new Promise<string>((resolve,reject)=>{let done=false;const finish=(error?:string,token?:string)=>{if(done)return;done=true;window.clearTimeout(timer);if(error||!token)reject(Error(error||'Autorização não concedida.'));else resolve(token);};const timer=window.setTimeout(()=>finish('Autorização não concluída. Tente novamente.'),120000);try{gis()!.accounts.oauth2.initTokenClient({client_id:clientId,scope:GMAIL_SCOPE,include_granted_scopes:false,callback:r=>{if(r.error||!r.access_token||!r.scope?.split(/\s+/).includes(GMAIL_SCOPE))finish('Permissão de envio não concedida.');else finish(undefined,r.access_token);},error_callback:()=>finish('Janela de autorização fechada ou bloqueada.')}).requestAccessToken({prompt:'select_account'});}catch{finish('Não foi possível iniciar a autorização.');}});
}
export function revokeGmail(token:string){try{gis()?.accounts.oauth2.revoke(token,()=>{});}catch{/* não persistir o token mesmo se a revogação falhar */}}
export async function sendGmail(token:string,raw:string,transport:typeof fetch=fetch){const res=await transport('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({raw}),credentials:'omit',redirect:'error',signal:AbortSignal.timeout(45000)});if(!res.ok)throw Error(`Gmail recusou a solicitação (HTTP ${res.status}). Confira a conta e as permissões.`);const data=await res.json() as {id?:unknown};if(typeof data.id!=='string'||!data.id)throw Error('Envio sem confirmação do Gmail. Confira a pasta Enviados antes de tentar novamente.');return data.id;}
