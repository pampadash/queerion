import {emailRecipient,phoneRecipient,type ShareKind} from './recipients.ts';
export type {ShareKind} from './recipients.ts';
// Somente o destinatário informado e texto genérico integram a URL; não o conteúdo do briefing.
export function shareMessage(kind:ShareKind){return kind==='form'?'Olá! Segue o formulário de briefing QUEERION. Abra a aplicação, escolha Responder e abra o PDF original ou JSON anexado manualmente. Ao concluir, confira e envie as respostas de volta.':'Olá! Seguem as respostas do briefing QUEERION. Importe o PDF original ou JSON anexado manualmente na área Briefings.';}
export function shareUrl(kind:ShareKind,channel:'email'|'whatsapp',recipient=''){const message=encodeURIComponent(shareMessage(kind));return channel==='email'?'mailto:'+encodeURIComponent(emailRecipient(kind,recipient))+'?subject='+encodeURIComponent(kind==='form'?'Formulário de briefing':'Respostas do briefing')+'&body='+message:'https://wa.me/'+phoneRecipient(kind,recipient)+'?text='+message;}
