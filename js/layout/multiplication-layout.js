import { THEME_REGIONS } from './theme-regions.js';

export function multiplicationShape(a,b) {
  const aDigits=String(a).length, bDigits=String(b).length;
  const places=aDigits+bDigits;
  // One digit uses the result row directly; all other multipliers have
  // one shifted partial row per digit, including zeros.
  const partials=bDigits>1 ? Array.from({length:bDigits},(_,shift)=>({
    shift, leading:places-(aDigits+1)-shift, writable:aDigits+1
  })) : [];
  return {places,partials};
}

export function multiplicationPagePlan(groups, settings) {
  const shapes=groups.flatMap(g=>g.items.map(p=>multiplicationShape(p.a,p.b)));
  const places=Math.max(1,...shapes.map(s=>s.places));
  const partials=Math.max(0,...shapes.map(s=>s.partials.length));
  const theme=THEME_REGIONS[settings.theme];
  const screenFont={small:17,medium:19,large:22}[settings.size];
  const printFont={small:15,medium:17,large:20}[settings.size];
  const fit=(width,font)=>Math.max(1,Math.floor((width+4)/(font*(1+1.17*places)+8)));
  const columns=Math.min(settings.columns,fit(794*theme.sections.normal.w,screenFont),fit(733*theme.sections.normal.w,printFont));
  const height=(font)=>font*(.80+2*1.30+partials*1.30+1.50)+16;
  const rows=Math.max(1,Math.min(settings.size==='large'?3:4,
    Math.floor((1122*theme.content.h-48)/(height(screenFont)+5)),
    Math.floor((1062*theme.content.h-48)/(height(printFont)+5))));
  return {columns,rows,capacity:columns*rows};
}
