// Envelope temporal V11 do WHEEKFLOW; trajetória adaptada ao símbolo QUEERION.
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function storyProgress(top:number,height:number,viewport:number){return clamp(-top/Math.max(1,height-viewport))}
export const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export function smoothstep(p:number,a:number,b:number){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
export function heroFrame(progress:number,departure=0){
 const p=clamp(progress),s=(a:number,b:number)=>smoothstep(p,a,b);
 const layer=(a:number,b:number,c:number,d:number)=>1-s(a,b)-s(c,d);
 const exit=1-smoothstep(departure,.10,.85);
 const opacity=[1-s(.19,.35),s(.13,.29)*(1-s(.43,.56)),s(.42,.58)*(1-s(.69,.84)),s(.71,.85)*exit];
 return {p,chapter:p<.28?0:p<.55?1:p<.81?2:3,opacity,y:[-s(.13,.37),layer(.13,.34,.43,.56),layer(.42,.62,.69,.84),1-s(.71,.90)],exit,frame:(1-s(.04,.28))*exit,side:s(.06,.30)-2*s(.43,.62)+2*s(.69,.88),down:s(.09,.88),scale:mix(1,.52,s(.07,.34))+mix(0,.07,s(.78,1)),rotation:720*s(0,1),tilt:-16*s(.19,.76),depth:-108*s(.07,.34),draw:s(.44,.73)};
}
export function approach(current:number,target:number,elapsed:number){const next=current+(target-current)*(1-Math.pow(.72,Math.max(0,elapsed)/(1000/60)));return Math.abs(target-next)<=.0006?target:next}
