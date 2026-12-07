export function scrollEdges(top:number,height:number,total:number,enabled=true){
 if(!enabled||height<=0||total-height<=2)return {top:false,bottom:false};
 const position=Math.max(0,Math.min(top,total-height));
 return {top:position>2,bottom:total-height-position>2};
}
