export type ShareKind='form'|'response';
// Contatos institucionais públicos do responsável, confirmados no CLAUSARIS v1.0.0.
export const OWNER=Object.freeze({name:'Amarath Pampadash',email:'yanveloso1611@gmail.com',whatsapp:'5591980742854',phoneLabel:'+55 (91) 9 8074-2854'});
export function validRecipient(value:string){return value.length<=254&&/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/.test(value)&&!value.includes('..');}
export function emailRecipient(kind:ShareKind,input=''){const value=kind==='response'?OWNER.email:input.trim();if(!validRecipient(value))throw Error('Informe um único e-mail válido do cliente.');return value;}
export function normalizePhone(input:string){
 const value=input.trim();if(value.length>40||!/^\+?[0-9 ()-]+$/.test(value))throw Error('Informe o WhatsApp com DDD e, para outros países, o DDI com +.');
 let digits=value.replace(/\D/g,'');
 // Sem +, um telefone brasileiro de 10/11 dígitos recebe DDI 55.
 if(!value.startsWith('+')){if(digits.length===10||digits.length===11)digits='55'+digits;else if(!/^55\d{10,11}$/.test(digits))throw Error('Informe o DDI com + para um número internacional.');}
 if(!/^[1-9]\d{7,14}$/.test(digits)||(/^55/.test(digits)&&!/^55[1-9]\d\d{8,9}$/.test(digits)))throw Error('Confira o DDI, DDD e número do WhatsApp.');
 return digits;
}
export function phoneRecipient(kind:ShareKind,input=''){return kind==='response'?OWNER.whatsapp:normalizePhone(input);}
