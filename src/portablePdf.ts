import {MAX_FILE,parseJson,verifyPacket,verifyResponse,type FormPacket,type ResponsePacket} from './model.ts';
export const MAX_PDF=12*1024*1024;
const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
const start='%QUEERION-PACKET/1 ',end='%QUEERION-END/1';
export function base64(bytes:Uint8Array){let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(binary);}
const hash=async(bytes:Uint8Array)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array(bytes).buffer))).map(b=>b.toString(16).padStart(2,'0')).join('');
// Comments immediately before startxref preserve every existing object and xref offset.
// This is a QUEERION exchange envelope, not an arbitrary PDF parser or signature.
export async function embedPacket(pdf:Uint8Array,packet:FormPacket|ResponsePacket){
 if(packet.format==='queerion-form/1')await verifyPacket(packet);else await verifyResponse(packet);
 const bytes=encoder.encode(JSON.stringify(packet));if(bytes.length>MAX_FILE)throw Error('Dados do briefing excedem 4 MiB.');
 if(pdf.length>MAX_PDF||new TextDecoder().decode(pdf.subarray(0,5))!=='%PDF-')throw Error('PDF inválido.');
 const tail=pdf.subarray(Math.max(0,pdf.length-256)),text=new TextDecoder('latin1').decode(tail);const match=/startxref\s+\d+\s+%%EOF\s*$/.exec(text);if(!match)throw Error('Final do PDF não reconhecido.');
 const offset=pdf.length-tail.length+match.index;if(offset<1||![10,13].includes(pdf[offset-1]))throw Error('Final do PDF incompatível.');
 const encoded=base64(bytes);const envelope=encoder.encode(start+await hash(bytes)+'\n'+(encoded.match(/.{1,180}/g)||[]).map(s=>'%'+s).join('\n')+'\n'+end+'\n');
 const out=new Uint8Array(pdf.length+envelope.length);if(out.length>MAX_PDF)throw Error('PDF excede 12 MiB.');out.set(pdf.subarray(0,offset));out.set(envelope,offset);out.set(pdf.subarray(offset),offset+envelope.length);return out;
}
export async function extractPacket(pdf:Uint8Array):Promise<FormPacket|ResponsePacket>{
 if(pdf.length>MAX_PDF||new TextDecoder().decode(pdf.subarray(0,5))!=='%PDF-')throw Error('PDF inválido ou maior que 12 MiB.');
 // No parsing or execution of PDF objects, attachments, scripts or remote URLs.
 const text=new TextDecoder('latin1').decode(pdf);const marker=text.lastIndexOf('\n'+start);if(marker<0)throw Error('Este PDF não contém um formulário ou respostas importáveis do QUEERION. Peça o arquivo JSON ou PDF original exportado a partir da versão 0.4.0.');
 const lines=text.slice(marker+1).split(/\r?\n/);const first=lines.shift()||'';const checksum=/^%QUEERION-PACKET\/1 ([0-9a-f]{64})$/.exec(first);const last=lines.indexOf(end);
 if(!checksum||last<1||!/^startxref\s+\d+\s+%%EOF\s*$/.test(lines.slice(last+1).join('\n'))||lines.slice(0,last).some(s=>!/^%[A-Za-z0-9+/=]{1,180}$/.test(s)))throw Error('Dados incorporados ao PDF incompletos ou inválidos.');
 const encoded=lines.slice(0,last).map(s=>s.slice(1)).join('');if(encoded.length>Math.ceil(MAX_FILE/3)*4)throw Error('Dados incorporados excedem 4 MiB.');
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));if(bytes.length>MAX_FILE||await hash(bytes)!==checksum[1])throw Error('Dados incorporados ao PDF divergentes.');
 const value=parseJson(decoder.decode(bytes));return (value as {format?:string})?.format==='queerion-form/1'?verifyPacket(value):verifyResponse(value);
}
