/* ---------- map ---------- */
const svgNS='http://www.w3.org/2000/svg',MS=document.getElementById('mapsvg');
const NUDGE={gb:[-4,2],bp:[4,-2],lp:[3,-2],dm:[-3,3]};
const pt=k=>{const p=MAP.pins[k];const n=NUDGE[k]||[0,0];return [p[0]+n[0],p[1]+n[1]]};
const LABELS=[['Paris','paris','city','r',3],['Reims','reims','city','u',.9],['Milan','milan','city','l',.9],['Venice','venice','city','r',.9],['Florence','florence','city','r',.6],['Rome','rome','city','r',3],['Turin','turin','city','l',.9],['Siena','siena','city','l',.25],
 ['Champagne','lp','place','r',3],['Prosecco hills','nf','place','u',3],['Franciacorta','gb','place','l',3],['San Gimignano','mn','place','l',.5],['Adige valley','aa','place','r',3],['Chianti Classico','rm','place','r',.5],['Montalcino','al','place','r',.5],['Barolo','ea','place','l',3],['Bolgheri','sg','place','l',.5],
 ['France','fr','big','m',3],['Italia','it','big','m',3],['Switzerland','ch','city','m',1.2],['Austria','at','city','m',1.2],['Adriatic Sea','adr','sea','m',3],['Tyrrhenian Sea','tyr','sea','m',3],['Ligurian Sea','lig','sea','m',3],['Lake Iseo','iseo','sea','r',.2]];
let mapEls=null,vb=null,anim=0;
function buildMap(){
 const parts=[`<rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--sea)"/>`];
 for(const [n,d] of Object.entries(MAP.c))parts.push(`<path class="cty ${n==='France'?'fr':n==='Italy'?'it':''}" d="${d}"/>`);
 for(const [n,d] of Object.entries(MAP.r))parts.push(`<path class="rg" data-r="${n}" d="${d}"/>`);
 const lake=(k,rx,ry,rot)=>{const p=MAP.pins[k];return `<ellipse class="lake" cx="${p[0]}" cy="${p[1]}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${p[0]} ${p[1]})"/>`};
 parts.push(lake('iseo',1.3,6,8));
 const rc=MAP.pins.reims;parts.push(`<ellipse id="champ" cx="${rc[0]}" cy="${rc[1]+12}" rx="16" ry="24" fill="#ecc96f22" stroke="#ecc96f" stroke-width=".8" stroke-dasharray="2 2"/>`);
 parts.push(`<g id="routes"></g><g id="pins"></g><g id="labels"></g><g id="cur"></g>`);
 MS.innerHTML=parts.join('');
 mapEls={routes:MS.querySelector('#routes'),pins:MS.querySelector('#pins'),labels:MS.querySelector('#labels'),cur:MS.querySelector('#cur'),champ:MS.querySelector('#champ')};
}
let mapState={box:[0,0,1000,1000],cur:0,hi:[],act:0};
function boxFor(keys,min){let xs=keys.map(k=>MAP.pins[k][0]),ys=keys.map(k=>MAP.pins[k][1]);let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const cx=(x0+x1)/2,cy=(y0+y1)/2,w=Math.max(x1-x0+min*.5,min),h=Math.max(y1-y0+min*.5,min);return [cx-w/2,cy-h/2,w,h]}
const LZ=1.9;/* labels bigger for the TV */
function kNow(){const r=MS.getBoundingClientRect();if(!r.width)return 1;const sc=(typeof SCALE==='number'&&SCALE)||1;return Math.max(vb[2]/r.width,vb[3]/r.height)*sc*LZ}
function drawOverlay(){
 if(!mapEls||!vb)return;const k=kNow(),{cur,done}=mapState;
 const pts=ORDER.map(n=>pt(W[n].pin));
 let rd='',rt='';pts.forEach((p,i)=>{if(i){(i<done?(rd+=`M${pts[i-1]}L${p}`):(rt+=`M${pts[i-1]}L${p}`))}});
 mapEls.routes.innerHTML=`<path class="route" d="${rt}" stroke-width="${1.6*k}" style="stroke-dasharray:${3*k} ${3*k}"/><path class="route done" d="${rd}" stroke-width="${2*k}"/>`;
 mapEls.pins.innerHTML=ORDER.filter(n=>n!==cur).map((n,i)=>{const p=pt(W[n].pin);return `<circle class="pin ${n<=done?'done':''}" cx="${p[0]}" cy="${p[1]}" r="${4.5*k}" stroke-width="${1.5*k}"/>`}).join('');
 mapEls.labels.innerHTML=LABELS.filter(l=>k/LZ<=l[4]*1.6&&!(cur&&W[cur].pin===l[1]&&l[2]==='place')).map(([t,p,c,s])=>{const q=MAP.pins[p];const fs=(c==='big'?30:c==='sea'?12:13)*k,o=9*k;
  const [x,y,a]=s==='r'?[q[0]+o,q[1]+fs*.35,'start']:s==='l'?[q[0]-o,q[1]+fs*.35,'end']:s==='u'?[q[0],q[1]-o,'middle']:[q[0],q[1],'middle'];
  return `<text class="lb-${c}" x="${x}" y="${y}" font-size="${fs}" text-anchor="${a}" stroke-width="${3*k}">${t}</text>`}).join('');
 if(cur){const p=pt(W[cur].pin),r=13*k;const lab=LABELS.find(l=>l[1]===W[cur].pin&&l[2]==='place');
  mapEls.cur.innerHTML=`<circle class="pulse" cx="${p[0]}" cy="${p[1]}" r="${r}" stroke-width="${2*k}"/><circle class="curpin" cx="${p[0]}" cy="${p[1]}" r="${r}" stroke-width="${2*k}"/><text class="curnum" x="${p[0]}" y="${p[1]+5*k}" font-size="${14*k}" text-anchor="middle">${cur}</text><text class="lb-place" x="${p[0]+r+6*k}" y="${p[1]+5*k}" font-size="${16*k}" stroke-width="${4*k}">${lab?lab[0]:''}</text>`;
 } else mapEls.cur.innerHTML='';
}
function setMap(o){
 if(!mapEls)buildMap();
 mapState={...mapState,...o};
 MS.querySelectorAll('.rg').forEach(r=>r.classList.toggle('hi',(o.hi||[]).includes(r.dataset.r)));
 mapEls.champ.style.display=(o.hi||[]).includes('Champagne')?'':'none';
 const target=o.box,start=vb||target,t0=performance.now(),dur=matchMedia('(prefers-reduced-motion: reduce)').matches||!vb?0:1000;
 cancelAnimationFrame(anim);
 const stepF=t=>{const e=dur?Math.min(1,(t-t0)/dur):1,q=e<.5?2*e*e:1-((-2*e+2)**2)/2;
  vb=start.map((v,i)=>v+(target[i]-v)*q);MS.setAttribute('viewBox',vb.join(' '));
  if(e===1||!(Math.round(e*60)%6))drawOverlay();
  if(e<1)anim=requestAnimationFrame(stepF)};
 anim=requestAnimationFrame(stepF);
}
const roMap=new ResizeObserver(()=>drawOverlay());roMap.observe(MS);

