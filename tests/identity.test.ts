import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {heroFrame} from '../src/experience/motion.ts';
const read=(path:string)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('identidade oficial permanece byte a byte e é utilizada na hero e marca',()=>{
 const logo=readFileSync(new URL('../public/queerion.svg',import.meta.url));
 assert.equal(createHash('sha256').update(logo).digest('hex'),'9f987f2eee9e04d8cb5ce8439b9ac85c1e85677ae98c5d78243c6099b52d9c3b');
 for(const file of ['src/Hero.tsx','src/experience/Brand.tsx'])assert.match(read(file),/import\.meta\.env\.BASE_URL\}queerion\.svg/);
 assert.match(read('public/favicon.svg'),/prefers-color-scheme:dark/);
 assert.match(read('index.html'),/rel="icon"[^>]+favicon\.svg/);
});
test('camadas temáticas permanecem decorativas e a trajetória V11 preserva quatro capítulos',()=>{
 const hero=read('src/Hero.tsx');
 for(const item of ['MAPA DE IDEIAS','FORMULÁRIO EM CONSTRUÇÃO','SÍNTESE DO BRIEFING','q-faux-options','q-layer-check'])assert.ok(hero.includes(item));
 assert.match(hero,/className="cl-visual" aria-hidden="true"/);
 assert.deepEqual([0,.31,.60,.91].map(p=>heroFrame(p).chapter),[0,1,2,3]);
 assert.ok(heroFrame(.31).side>0&&heroFrame(.62).side<0&&heroFrame(.91).side>0);
});
