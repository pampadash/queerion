// Somente dados sintéticos; nenhum envio de dados.
import {mkdirSync,writeFileSync} from 'node:fs';
import {newForm,makePacket,makeResponse} from '../src/model.ts';
import {pdfDefinition} from '../src/pdf.ts';
import {embedPacket,extractPacket} from '../src/portablePdf.ts';
import assert from 'node:assert/strict';
import pdfMake from 'pdfmake/build/pdfmake.js';
import vfs from 'pdfmake/build/vfs_fonts.js';
pdfMake.addVirtualFileSystem(vfs);
const f=newForm('marca');f.project='Projeto Aurora — exemplo fictício';const packet=await makePacket(f);
const a=Object.fromEntries(f.questions.map(q=>[q.id,q.kind==='multiple'?q.options.slice(0,2):q.kind==='choice'?q.options[0]:'Identidade contemporânea, clara e acessível. Priorizamos a comunicação visual consistente e o reconhecimento da marca.']));
const response=await makeResponse(packet,'Cliente de demonstração',a);
const long=await makeResponse(packet,'Cliente de demonstração',Object.fromEntries(f.questions.map(q=>[q.id,q.kind==='multiple'?q.options:q.kind==='choice'?q.options[0]:'Este é um parágrafo de demonstração para testar a quebra de páginas. '.repeat(75)])));
mkdirSync('test-results/pdfs',{recursive:true});
for(const [name,x] of [['formulario',packet],['respostas',response],['multipagina',long]]){
 const b=Buffer.from(await embedPacket(new Uint8Array(await pdfMake.createPdf(pdfDefinition(x)).getBuffer()),x));
 assert.deepEqual(await extractPacket(b),x);
 if(b.subarray(0,5).toString()!=='%PDF-'||b.length<1000)throw Error('PDF inválido: '+name);
 writeFileSync('test-results/pdfs/'+name+'.pdf',b);console.log(name+': '+b.length+' bytes');
}
