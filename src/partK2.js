S.forEach((s,i)=>s.i=i);

/* ---------- local state ---------- */
const LS='iww26b';let local={aromas:{},tally:{},name:'',started:{}};
try{local=Object.assign(local,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
const BUILD='/*BUILD*/';
const VER='version '+new Date(+BUILD||0).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
if(local.build!==BUILD){local.started={};local.tally={};local.build=BUILD;try{localStorage.setItem(LS,JSON.stringify(local))}catch(e){}}
const saveLocal=()=>{try{localStorage.setItem(LS,JSON.stringify(local))}catch(e){}};

/* ---------- votes ---------- */
let epoch=0,fb=null,skew=0,me=null,isHost=true,allVotes=[],myDoc={name:'',v:{}},live={poll:null,at:0},online=false;
const now=()=>Date.now()+skew;
const isGuest=()=>document.body.classList.contains('guest');
const TAGS=['Love it','Like it','Meh','Hate it'];
const TEST=['Born ready. Pour it already.','Ready-ish. Somebody explain the phone thing again.',"Wine? I've got a beer hidden in my coat. Don't tell anyone."];
const tagH=x=>x.tag?`<em class="tg tg${x.k}">${x.tag}</em>`:'';
function optsFor(p){
 if(p.startsWith('like:')){const n=+p.slice(5);return W[n].opts.map((t,i)=>({k:3-i,t,tag:TAGS[i]}))}
 if(p==='test')return TEST.map((t,i)=>({k:3-i,t}));
 if(p.startsWith('cat:'))return GROUPS[p.slice(4)].w.map(n=>({k:n,t:W[n].short}));
 if(p==='overall'||p==='final')return ORDER.map(n=>({k:n,t:W[n].short}));
 return [];
}
function pollTitle(p){if(p==='test')return 'Pop quiz: are you ready for Wine Tasting 2026?';if(p.startsWith('like:')){const n=+p.slice(5);return W[n].name}
 if(p.startsWith('cat:'))return 'Best of the '+GROUPS[p.slice(4)].t.toLowerCase();if(p==='overall')return 'Wine of the night';if(p==='final')return 'Wine of the night: rank your top 3';return p}
function counts(p){
 const o=optsFor(p),c=new Map(o.map(x=>[String(x.k),{...x,n:0,who:[]}]));
 if(online){for(const d of allVotes){const v=d.v&&d.v[p];if(v!==undefined&&c.has(String(v))){const e=c.get(String(v));e.n++;e.who.push(d.name||'Someone')}}}
 else{const t=local.tally[p]||{};for(const [k,n] of Object.entries(t))if(c.has(k))c.get(k).n=n}
 return [...c.values()];
}
const joined=()=>allVotes.filter(d=>d.name);
const voted=(d,p)=>!!d.v&&(p==='final'?dec(d.v[p]).length>=3:d.v[p]!==undefined);
function pstate(p){
 if(!online)return {s:'open'};
 const at=live.poll===p?live.at:(local.started[p]||0);
 if(live.poll!==p&&!at)return {s:'ready'};
 if(live.poll!==p)return {s:'open'};
 if(!at)return {s:'ready'};
 const j=joined(),done=j.filter(d=>voted(d,p));
 if(at<0)return {s:'open',j,done};
 return {s:'running',j,done};
}
function scoreOf(n){const c=counts('like:'+n),t=c.reduce((a,b)=>a+b.n,0);return t?{t,s:c.reduce((a,b)=>a+b.k*b.n,0)/t/3*100}:{t:0,s:null}}
const VERDICT=s=>s>=85?'Instant family classic.':s>=65?'The family approves.':s>=45?'Mixed reviews. Somebody is lying.':s>=25?'Tough crowd tonight.':'Feeding the poinsettia.';

/* ---------- full-screen poll + ranking screens ---------- */
function pollScreen(st){
 const p=st.poll,n=p.startsWith('like:')?+p.slice(5):0,o=optsFor(p),P=pstate(p);
 const T=p==='test';
 const head=`<div class="kick">${n?`Wine ${n} of 11 · Vote`:T?'Practice round':'Vote'}</div><h1>${esc(pollTitle(p))}</h1><p class="sub">${p==='final'?'On your phone, tap your favorite, then your 2nd, then your 3rd.':n?'Taste it. Judge it. Be honest, be brutal.':T?'Just making sure every phone works. There are no wrong answers. Mostly.':'Pick one. No take-backs.'}</p>`;
 if(P.s==='ready')return `<div class="pv fit">${head}<div class="opts${o.length>6?' three':''}">${o.map((x,i)=>`<div class="ob"><span class="k">${i+1}</span><span>${tagH(x)}${esc(x.t)}</span></div>`).join('')}</div>
  <div class="state"><button class="cta sm" data-start="${p}">Start the vote</button></div></div>`;
 if(P.s==='running'){const wait=P.j.filter(d=>!voted(d,p)).map(d=>esc(d.name));
  return `<div class="pv fit">${head}<div class="state"><div><b style="font-size:44px;color:var(--gold)">${P.done.length} of ${P.j.length} locked in</b>${wait.length?`<div class="names big" style="margin-top:14px">${wait.map(w=>`<span class="nm">${w}</span>`).join('')}</div>`:''}</div><button class="cta sm" data-now="${p}">Reveal votes</button></div>
  <div class="opts${o.length>6?' three':''}">${o.map((x,i)=>`<div class="ob"><span class="k">${i+1}</span><span>${tagH(x)}${esc(x.t)}</span></div>`).join('')}</div></div>`}
 if(p==='final'&&online)return finalScreen(head);
 const c=counts(p),tot=c.reduce((a,b)=>a+b.n,0),max=Math.max(1,...c.map(x=>x.n)),top=Math.max(...c.map(x=>x.n));
 const list=n||T?c:[...c].sort((a,b)=>b.n-a.n);
 const sc=n?scoreOf(n):null;
 return `<div class="pv fit">${online?head.replace(/<p class="sub">[\s\S]*?<\/p>/,''):head}${n&&sc.t?`<div class="score"><span class="big">${Math.round(sc.s)}%</span><span style="font-size:44px">${VERDICT(sc.s)}</span></div>`:''}
 <div class="res${list.length>6?' two':''}">${list.filter(x=>n||T||x.n||!tot).map(x=>`<div class="rr${x.n&&x.n===top?' win':''}"><span>${tagH(x)}${esc(x.t)}</span><span class="n">${online?x.n:`<span class="tally"><button data-t="${p}|${x.k}|-1" aria-label="Minus">−</button>${x.n}<button data-t="${p}|${x.k}|1" aria-label="Plus">+</button></span>`}</span><span class="bar"><i style="width:${x.n/max*100}%"></i></span>${online&&x.who.length?`<span class="who">${x.who.map(w=>`<span class="nm">${esc(w)}</span>`).join('')}</span>`:''}</div>`).join('')}</div>
 ${!online?'<p class="note" style="margin-top:16px">Phone voting isn\'t connected, so count hands with + and −.</p>':!T?`<p class="hostonly" style="margin-top:16px"><button class="chipb" data-start="${p}">Re-open the vote</button></p>`:''}${T?`<div class="state"><button class="cta sm" data-retest>Clear it &amp; run the test again</button><button class="cta sm ghost" data-reqr>Clear it &amp; show the QR code</button><button class="cta sm ghost" data-go>Everyone's in. Start the tasting!</button></div>`:''}</div>`;
}
/* ---------- ranked choice ---------- */
const dec=v=>{v=+v||0;return [Math.floor(v/10000),Math.floor(v/100)%100,v%100].filter(n=>n>=1&&n<=11)};
const enc=a=>(a[0]||0)*10000+(a[1]||0)*100+(a[2]||0);
function ballots(){return online?allVotes.filter(d=>d.v&&d.v.final).map(d=>({name:d.name||'Someone',r:dec(d.v.final)})).filter(b=>b.r.length):[]}
function irv(){const B=ballots();if(!B.length)return {B,win:null,top:[]};
 const m=new Map();B.forEach(b=>b.r.slice(0,3).forEach((n,i)=>{if(!m.has(n))m.set(n,{n,pts:0,c:[0,0,0]});const e=m.get(n);e.pts+=3-i;e.c[i]++}));
 const top=[...m.values()].sort((a,b)=>b.pts-a.pts||a.n-b.n);top.forEach(x=>{x.place=1+top.filter(y=>y.pts>x.pts).length;x.tied=top.filter(y=>y.pts===x.pts).length>1});
 const wins=top.filter(x=>x.place===1).map(x=>x.n);
 return {B,win:wins[0]||null,wins,top}}
function points(){const B=ballots(),p=new Map(ORDER.map(n=>[n,{n,pts:0,who:[]}]));B.forEach(b=>b.r.forEach((n,i)=>{const e=p.get(n);e.pts+=3-i;e.who.push(b.name+' #'+(i+1))}));return [...p.values()].filter(x=>x.pts).sort((a,b)=>b.pts-a.pts)}
function finalScreen(head){const R=irv();
 if(!R.B.length||!R.win)return `<div class="pv fit">${head}<p class="hostonly"><button class="chipb" data-start="final">Re-open the vote</button></p></div>`;
 const ord=['1st','2nd','3rd'],pt=x=>x.pts+' '+(x.pts===1?'point':'points'),T=R.top.filter(x=>x.place<=3),show=T.slice(0,3),extra=T.slice(3);
 const lab=x=>(x.tied?'Tied for ':'')+ord[x.place-1];
 const card=x=>`<div class="pod p${x.place}"><span class="md">${lab(x)}</span><img alt="" src="img/bottle${x.n}.png" onerror="this.remove()"><b>${esc(W[x.n].short)}</b><em>${pt(x)}</em></div>`;
 const tie1=R.wins.length>1,cards=tie1?show:[show[1],show[0],show[2]].filter(Boolean);
 return `<div class="pv fit"><div class="kick">The final vote</div><h1>${tie1?"Wine of the night: it's a tie!":'Wine of the night'}</h1>
 <div class="podium${tie1?' even':''}">${cards.map(card).join('')}</div>
 ${extra.length?`<p class="podnote" style="color:var(--gold)">Also ${lab(extra[0]).toLowerCase()}: ${extra.map(x=>esc(W[x.n].short)).join(', ')}</p>`:''}
 <p class="podnote">1st choice = 3 points · 2nd = 2 · 3rd = 1</p>
 <p class="hostonly"><button class="chipb" data-start="final">Re-open the vote</button></p></div>`}

/* ---------- person by person ---------- */
let pIdx=0;
const rated=(d,n)=>{const v=d.v&&d.v['like:'+n];return v===undefined?undefined:+v};
const said=(d,n)=>{const k=rated(d,n);return k===undefined?null:{k,tag:TAGS[3-k],q:W[n].opts[3-k]}};
function people(){return online?allVotes.filter(d=>d.name&&Object.keys(d.v||{}).some(x=>x.startsWith('like:')||x==='final')).sort((a,b)=>a.name.localeCompare(b.name)):[]}
function flipScore(d){const t=dec(d.v.final);return t.reduce((s,n,i)=>{const k=rated(d,n);return s+(k===undefined?0:(3-k)*(3-i))},0)}
function lines(d,win,L){const t=dec(d.v.final),sh=n=>W[n].short,rs=ORDER.map(n=>rated(d,n)).filter(x=>x!==undefined),
 loves=ORDER.filter(n=>rated(d,n)===3),hates=ORDER.filter(n=>rated(d,n)===0),t0=t[0],r1=t0?rated(d,t0):undefined,o=[];
 const q=n=>{const k=rated(d,n);return k===undefined?'':W[n].opts[3-k].replace(/[.!]$/,'')},tg=n=>TAGS[3-rated(d,n)];
 const fam=n=>{const c=counts('like:'+n).map(x=>({...x,n:x.n-(rated(d,n)===x.k?1:0)})),tt=c.reduce((a,b)=>a+b.n,0);return tt?c.reduce((a,b)=>a+b.k*b.n,0)/tt/3*100:null};
 const add=(id,arr)=>arr.forEach((txt,v)=>o.push([id+'.'+v,txt]));
 const A=t0&&sh(t0),B=t[1]&&sh(t[1]),C=t[2]&&sh(t[2]);
 if(!t.length)add('nofinal',['Skipped the final vote. A person of mystery.','Did not rank a single wine. Refuses to be pinned down.','No final vote. Was probably getting another glass.']);
 if(r1===0)add('r1hate',[`Said "Hate it" to ${A} earlier. Then ranked it #1. Flip-flop of the year.`,`Told ${A} "${q(t0)}." Then ranked it #1. Which is it?`,`Hated ${A} at first sip. Ranked it #1 by the end. An enemies-to-lovers story.`,`Went from "Hate it" to #1 on ${A}. Somebody check what was in their glass.`,`Publicly hated ${A}. Privately ranked it first. We see you.`]);
 if(r1===1)add('r1meh',[`Called ${A} "Meh" an hour ago. Then ranked it first. Bold.`,`${A}: "Meh" during the tasting, #1 at the end. Somebody's been sipping.`,`Gave ${A} a shrug at first. Gave it the gold medal later. Growth.`,`Rated ${A} "Meh," then made it their #1. The wine didn't change. They did.`,`Said "${q(t0)}" about ${A}. Then ranked it #1. Explain yourself.`]);
 if(t0&&L.filter(x=>x!==d).every(x=>!dec(x.v.final).includes(t0)))add('lone',[`The only one who ranked ${A} at all. A lone wolf with taste.`,`Nobody else ranked ${A}. They put it #1. Iconic.`,`Founded the ${A} fan club tonight. Membership: one.`,`Ranked ${A} first while the rest of the family looked away.`]);
 const fh=t.find(n=>rated(d,n)===0&&fam(n)!==null&&fam(n)>=70);if(fh)add('contra',[`Hated ${sh(fh)}, which everyone else loved. Brave, or wrong.`,`Said "${q(fh)}" about ${sh(fh)}. The rest of the family disagrees. Loudly.`,`The only "Hate it" on ${sh(fh)}. The family is holding a meeting about it.`,`Everyone else loved ${sh(fh)}. They did not. Christmas is now awkward.`]);
 const fl=t.find(n=>rated(d,n)===3&&fam(n)!==null&&fam(n)<=40);if(fl)add('fan',[`Loved ${sh(fl)} and put it in their top 3. The rest of the family did not agree.`,`Ranked ${sh(fl)} when nobody else liked it much. ${sh(fl)} will remember this.`,`Put ${sh(fl)} in their top 3. The family is concerned.`,`Defended ${sh(fl)} all alone. Give them the rest of the bottle.`]);
 if(loves.length>=7)add('gen',[`Loved ${loves.length} out of 11. Merry Christmas to them.`,`Hit "Love it" ${loves.length} times. Has never met a wine they didn't like.`,`${loves.length} "Love it" votes. Easiest crowd in the room.`,`Loved ${loves.length} wines tonight. Someone take their keys.`]);
 if(hates.length>=3)add('hater',[`Hated ${hates.length} wines. Santa is taking notes.`,`${hates.length} "Hate it" votes. Tough room, and they are the room.`,`Hated ${hates.length} wines and still asked for a refill. Interesting.`,`Said "Hate it" ${hates.length} times. The Grinch has entered the chat.`]);
 if(r1===2)add('r1like',[`Only "Liked" ${A} at the time. It grew on them. Or the wine kicked in.`,`"Like it" became #1 for ${A}. Love takes time.`,`Didn't love ${A} at first. Ranked it first anyway. Slow burn.`,`${A} went from a polite "Like it" to #1. A promotion nobody saw coming.`]);

 const mx=Math.max(...ORDER.map(n=>PRICE[n])),mn=Math.min(...ORDER.map(n=>PRICE[n]));
 const ln=loves.find(n=>!t.includes(n));if(t.length&&ln&&loves.length<=3)add('lovenr',[`Loved ${sh(ln)} at the time. Didn't even put it in the top 3.`,`Said "${q(ln)}" about ${sh(ln)}. Then left it off the podium. Cold.`,`Gave ${sh(ln)} a "Love it." Then ghosted it in the final vote.`,`${sh(ln)} thought it had a shot. ${sh(ln)} was wrong.`,`Loved ${sh(ln)} for about an hour. A true holiday romance.`]);
 if(t0&&PRICE[t0]===mx)add('rich',[`Ranked the most expensive bottle #1. Expensive taste, as suspected.`,`Picked ${A} first, the priciest bottle of the night. Of course they did.`,`Their #1 was the most expensive wine. Not allowed to pick the restaurant anymore.`,`The palate of a billionaire. ${A} at #1.`]);
 if(t0&&PRICE[t0]===mn)add('cheap',[`Their #1 was the cheapest bottle of the night. A palate and a budget. We love it.`,`Ranked the cheapest bottle first. Cheap date, great taste.`,`Picked ${A} #1, the bargain of the night. Financially responsible AND festive.`,`Chose the cheapest wine as #1. Saving up for presents, apparently.`]);
 if(t0&&W[t0].c==='fr')add('french',[`Put a French wine first on Italian night. Bold.`,`Ranked ${A} #1 at an Italian wine party. Napoleon would be proud.`,`Came for Italian wine, voted for France. A traitor, but a classy one.`,`${A} first on Italian night. Someone alert the Medici.`,`Sat through the whole Italian story and still picked France. Iconic.`]);
 if(t.length===3&&t.every(n=>GROUPS.red.w.includes(n)))add('reds',['All reds in the top 3. Bubbles are for amateurs, apparently.',`${A}, ${B}, ${C}. All red. Their teeth are purple now.`,'Went all-in on the reds. Has not blinked since wine 8.','Three reds on the podium. Dracula would approve.']);
 if(t.length===3&&t.every(n=>GROUPS.sparkling.w.includes(n)))add('bubs',['All bubbles in the top 3. The life of the party.','Top 3: bubbles, bubbles, bubbles. Basically a human New Year\'s Eve.','Three sparkling wines on the podium. Still bubbly. Literally.','Peaked at the bubbles and never looked back.']);
 const wh=t.find(n=>GROUPS.white.w.includes(n));if(wh)add('white',[...(L.filter(x=>x!==d).every(x=>!dec(x.v.final).some(n=>GROUPS.white.w.includes(n)))?[`Put ${sh(wh)} in the top 3. The only person who remembers the whites.`]:[]),`Ranked a white wine. In a room full of red drinkers. Brave.`,`${sh(wh)} made their top 3. The whites have a fan.`]);
 if(t.length===3&&t.every(n=>rated(d,n)===3))add('loyal',['Loved all three of their picks from the very first sip. Loyal to the end.',`Said "Love it" to ${A}, ${B} and ${C}, then ranked exactly those. No surprises here.`,'Their top 3 were all "Love it" from the start. Predictable, in the best way.',`Never wavered on ${A}. Loved it then, loves it now. Marry it.`]);
 if(rs.length>=8&&rs.every(k=>k>=2))add('polite',['Never said a bad word about any wine. Too polite for this family.','Not a single "Meh" or "Hate it" all night. Who raised you? Oh. We did.','Liked everything. Either very kind or not paying attention.','Zero bad ratings. Would give a five-star review to tap water.']);
 if(rs.length>=6&&new Set(rs).size===1)add('same',['Gave every wine the same rating. Diplomatic. Suspicious.','Pressed the same button every single time. Efficient.','Rated every wine exactly the same. Switzerland wants its neutrality back.','Same vote, every wine. Either a robot or very, very relaxed.']);
 if(rs.length&&rs.length<=7)add('few',[`Voted on just ${rs.length} of 11 wines. Busy refilling, we assume.`,`Missed ${11-rs.length} votes. Was in the kitchen "checking on something."`,`Only voted ${rs.length} times. The rest of the night is unaccounted for.`]);
 if(t0&&(irv().wins||[]).includes(t0))add('called',['Picked the family winner. Knows how to read a room.','Their #1 was the family winner. Either great taste or great at copying.',`Called ${A} as the winner. Will be insufferable about it.`,'Agreed with the whole family. First time for everything.']);

 const lo=rs.length?Math.min(...rs):3,wo=lo<=1?ORDER.find(n=>rated(d,n)===lo&&!t.includes(n)):null;

 if(C)add('third',[`Put ${C} in third. ${C} will remember this.`,`${C} in third place. Close, but no Christmas cookie.`,`Bronze for ${C}. Rough night for ${C}.`,`Couldn't decide between ${B} and ${C}. ${B} won. Barely.`]);
 if(B)add('second',[`${B} at #2. Always the bridesmaid.`,`Gave ${B} the silver. ${B} is the middle child of this list.`,`${B} came second. They'll tell you it was close.`]);
 if(t0)add('first',[...(r1===3?[`Said "${q(t0)}" about ${A}. Then made it #1. Meant every word.`]:[]),`Their #1 is ${A}. Expect a bottle of it under their tree.`,`Crowned ${A} the best of the night. Their search history is about to be all ${A}.`,`${A} at #1. Will call it "elegant" at every dinner for a year.`,`Picked ${A} first. Has already looked up where to buy it.`]);
 return o}
const FILL=["Swirled every glass like they were on a cooking show. Judges are impressed.", "Said \"notes of cherry\" at least four times. Was right once.", "Has been holding the same glass since wine 3. We are concerned.", "Ranked like a sommelier. Drinks like an uncle.", "Played it cool all night. Secretly emotionally attached to the bubbles.", "Quietly had the best palate in the room. Will now never stop mentioning it.", "Voted fast, every time. Either very decisive or very thirsty.", "Would like to remind everyone they \"don't even really like wine.\" Sure.", "Took one sip of the Barolo and started speaking with an accent.", "Treated the spit bucket like a decorative item. Respect.", "Asked \"is this the red one?\" during the whites. Still a valued member of this family.", "Has opinions. Many opinions. Loud ones. Thank you for your service.", "Was promised cheese. Is still waiting for the cheese.", "Took this more seriously than their job. We love the commitment.", "Said \"I'm not a wine person\" and then rated eleven wines with total confidence.", "Christmas spirit: high. Wine spirit: higher.", "Picked their top 3 like they were choosing a favorite grandchild. Painful, but decisive.", "Smelled every glass for so long we thought they fell asleep.", "Seems to have a palate. Also seems to have a refill problem.", "Ranked with the confidence of someone who read the slides. Did not read the slides.", "Would like it on record that they were right all along.", "Is now officially the family's \"wine person.\" Please stop asking them questions.", "Voted like they had money on it. Somebody check the betting pool.", "Most likely to say \"this one is very... wine-y.\"", "Tasted with their eyes closed. Voted with their heart. Spilled a little.", "Will be taking the leftover bottles home. Nobody agreed to this.", "Somehow both the most relaxed and most competitive person here.", "Wanted a twelfth wine. Will be told no. Will ask again.", "Kept calling the Franciacorta \"the fancy Prosecco.\" We let it go.", "Rated like a judge, celebrated like a winner. Every single time.", "Started the night saying \"just a little.\" Eleven wines later, here we are.", "Gave the Champagne a standing ovation. It was seated at the time.", "Clinked glasses with everyone, twice. Holiday spirit award.", "A natural. Possibly a little too natural.", "Their top 3 has been entered into the family record. No appeals."];
function verdicts(L,win){const used=new Set(),out=new Map(),C=L.map(d=>({d,c:lines(d,win,L)}));
 const cat=new Set(),seen=new Set(),ord=[...C].sort((a,b)=>new Set(a.c.map(x=>x[0].split('.')[0])).size-new Set(b.c.map(x=>x[0].split('.')[0])).size);
 const take=(d,pick)=>{used.add(pick[0]);cat.add(pick[0].split('.')[0]);seen.add(pick[1]);out.set(d,pick[1])};
 ord.forEach(({d,c})=>{const pick=c.find(([id,tx])=>!cat.has(id.split('.')[0])&&!seen.has(tx));if(pick)take(d,pick)});
 const nC=k=>[...out.values()].length&&[...used].filter(u=>u.split('.')[0]===k).length;
 ord.forEach(({d,c})=>{if(out.has(d))return;const pick=c.find(([id,tx])=>!used.has(id)&&!seen.has(tx)&&nC(id.split('.')[0])<2);if(pick)take(d,pick)});
 let f=0;L.forEach((d,i)=>{if(out.has(d))return;const t0=dec(d.v.final)[0];out.set(d,f<FILL.length?FILL[f++]:`Member #${i+1} of the ${t0?W[t0].short:'mystery wine'} fan club. Membership is growing.`)});return out}
function peopleSteps(){return people().length+2}
function peopleScreen(){const L=people(),win=irv().win;
 if(!L.length)return `<div class="pv fit"><div class="kick">Finale</div><h1>Did you stick to your guns?</h1><p class="note">No votes yet. This fills in as people vote.</p></div>`;
 pIdx=Math.min(pIdx,L.length+1);
 if(pIdx===0)return `<div class="pv fit"><div class="kick">Finale · the moment of truth</div><h1>Did you stick to your guns?</h1><p class="sub" style="font-size:30px">Person by person: what you said about each wine during the night, versus how you ranked them at the end.</p><div class="names big">${L.map(d=>`<span class="nm">${esc(d.name)}</span>`).join('')}</div></div>`;
 if(pIdx===L.length+1){const by=(f,dir)=>{let b=null,bv=null;L.forEach(d=>{const v=f(d);if(v===null)return;if(bv===null||(dir>0?v>bv:v<bv)){b=d;bv=v}});return b};
  const avg=d=>{const k=ORDER.map(n=>rated(d,n)).filter(x=>x!==undefined);return k.length>=3?k.reduce((a,b)=>a+b,0)/k.length:null};
  const ff=by(d=>{const f=flipScore(d);return f>0?f:null},1),gen=by(avg,1),tough=by(avg,-1);
  const uniq=by(d=>{const df=[];ORDER.forEach(n=>{const k=rated(d,n);if(k===undefined)return;const o=L.filter(x=>x!==d).map(x=>rated(x,n)).filter(x=>x!==undefined);if(o.length)df.push(Math.abs(k-o.reduce((a,b)=>a+b,0)/o.length))});return df.length>=5&&L.length>2?df.reduce((a,b)=>a+b,0)/df.length:null},1);
  const fans=ws=>{const c=L.map(d=>[d,ws.filter(n=>rated(d,n)===3).length]),m=Math.max(0,...c.map(x=>x[1]));return m?c.filter(x=>x[1]===m).map(x=>x[0]):[]};
  const nm=a=>a.length===1?a[0].name:a.length===2?a[0].name+' and '+a[1].name:a.length===3?a[0].name+', '+a[1].name+' and '+a[2].name:a[0].name+', '+a[1].name+' and '+(a.length-2)+' others';
  const bub=fans(GROUPS.sparkling.w),red=fans(GROUPS.red.w),one=d=>d?{name:d.name}:null,grp=a=>a.length?{name:nm(a),many:a.length>1}:null;
  const A=[['🤸','Biggest flip-flopper',one(ff),'Changed their mind the most between the tasting and the final vote.'],['🎅','Most generous',one(gen),'Highest average rating all night.'],['🧐','Toughest critic',one(tough),'Lowest average rating all night.'],['🥁','Unique palate',one(uniq),'Their ratings were the most different from everyone else\'s.'],['🍾','Bubbles lover',grp(bub),'Most "Love it" votes for the bubbles.'],['🍷','Red lover',grp(red),'Most "Love it" votes for the reds.']].filter(a=>a[2]);
  return `<div class="pv fit"><div class="kick">Finale</div><h1>The awards</h1><div class="awards">${A.map(([i,t,d,s])=>`<div class="aw"><span class="ai">${i}</span><small>${t}${d.many?' (tie)':''}</small><b${d.name.length>22?' class="long"':''}>${esc(d.name)}</b><span>${s}</span></div>`).join('')}</div></div>`}
 const d=L[pIdx-1],t=dec(d.v.final);
 return `<div class="pv fit pp"><div class="kick">Person ${pIdx} of ${L.length}</div><h1>${esc(d.name)}</h1>
 <div class="sub3">During the tasting</div><div class="strip">${ORDER.map(n=>{const s=said(d,n);return `<div class="st ${s?'k'+s.k:'none'}"><b>${n}</b><span>${s?s.tag:'no vote'}</span></div>`}).join('')}</div>
 <div class="sub3">Final top 3</div><div class="top3">${[0,1,2].map(i=>{const n=t[i];if(!n)return `<div class="t3 empty"><span class="md">${['🥇','🥈','🥉'][i]}</span><b>No pick</b></div>`;const s=said(d,n);
  return `<div class="t3"><span class="wn">${n}</span><span class="md">${['🥇','🥈','🥉'][i]}</span><b>${esc(W[n].short)}</b>${s?`<span class="was">During the tasting: ${tagH(s)}</span><q>${esc(s.q)}</q>`:`<span class="was">Didn't vote on it during the tasting.</span>`}</div>`}).join('')}</div>
 <p class="verdict">${esc(verdicts(L,win).get(d))}</p></div>`}

function rankScreen(g){
 if(g!=='all')return roundScreen(g);
 const list=g==='all'?ORDER:GROUPS[g].w;
 const r=list.map(n=>({n,...scoreOf(n)})).sort((a,b)=>(b.s??-1)-(a.s??-1));
 const any=r.some(x=>x.t);
 const fr=ORDER.filter(n=>W[n].c==='fr').map(scoreOf).filter(x=>x.t),it=(g==='all'?ORDER:GROUPS.sparkling.w).filter(n=>W[n].c==='it').map(scoreOf).filter(x=>x.t),avg=a=>a.length?a.reduce((s,x)=>s+x.s,0)/a.length:0;
 const showVs=(g==='all'||g==='sparkling')&&fr.length&&it.length;
 const title=g==='all'?'How you rated them along the way':`${GROUPS[g].t}: the ranking`;const fw=g==='all'?irv().win:null;
 return `<div class="pv fit"><div class="kick">${g==='all'?'Finale':'Round results'}</div><h1>${title}</h1>${fw&&any&&r[0].t?`${(()=>{const tt=r.filter(x=>x.t&&Math.round(x.s)===Math.round(r[0].s)),nm=tt.map(x=>esc(W[x.n].short)),lst=nm.length<3?nm.join(' and '):nm.slice(0,-1).join(', ')+' and '+nm[nm.length-1],hit=tt.some(x=>irv().wins.includes(x.n));return `<p class="sub" style="color:var(--gold);font-size:36px">${tt.length>1?'Tied along the way: '+lst:'Along the way: '+lst}. In the final vote: ${(()=>{const w=irv().wins,n=w.map(x=>esc(W[x].short));return n.length>1?(n.length<3?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n[n.length-1])+' (tied)':n[0]})()}.${hit?' Consistent!':' Interesting...'}</p>`})()}`:''}
 ${any?rows(r.map((x,i)=>[`${x.t?['1st','2nd','3rd'][i]||(i+1)+'th':'-'} ${W[x.n].short}`,x.s||0,W[x.n].c==='fr'?'var(--fr)':'var(--it)',x.t?Math.round(x.s)+'%':'no votes']),100):'<p class="note">No votes yet. Rankings appear as people vote on each wine.</p>'}
</div>`;
}
function roundScreen(g){
 const G=GROUPS[g],fc=counts('cat:'+g),fav=n=>(fc.find(x=>+x.k===n)||{n:0}).n,ft=fc.reduce((a,b)=>a+b.n,0);
 const r=G.w.map(n=>({n,...scoreOf(n),f:fav(n)})).sort((a,b)=>(b.s??-1)-(a.s??-1));
 const topS=r.find(x=>x.t),topF=[...r].sort((a,b)=>b.f-a.f)[0],fMax=Math.max(1,...r.map(x=>x.f));
 const tied=topF&&topF.f?r.filter(x=>x.f===topF.f):[],tie=tied.length>1,tiedS=topS?r.filter(x=>x.t&&Math.round(x.s)===Math.round(topS.s)):[],tieS=tiedS.length>1,same=!tie&&!tieS&&topS&&topF&&topF.f&&topS.n===topF.n;
 const andL=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
 const fr=G.w.filter(n=>W[n].c==='fr').map(scoreOf).filter(x=>x.t),it=G.w.filter(n=>W[n].c==='it').map(scoreOf).filter(x=>x.t),avg=a=>a.length?a.reduce((s,x)=>s+x.s,0)/a.length:0,showVs=fr.length&&it.length;
 return `<div class="pv fit"><div class="kick">Round results</div><h1>${G.t}: tasting vs. favorite</h1>
 ${topS&&topF&&topF.f?`<p class="sub" style="color:var(--gold);font-size:36px">${same?`Same winner both ways: ${esc(W[topS.n].short)}.`:`${tieS?`Tie for highest rated: ${andL(tiedS.map(x=>esc(W[x.n].short)))}.`:`Highest rated: ${esc(W[topS.n].short)}.`} ${tie?`Tie for favorite: ${andL(tied.map(x=>esc(W[x.n].short)))}.`:`Favorite: ${esc(W[topF.n].short)}.`}${!tie&&!tieS?' Hmm.':''}`}</p>`:''}
 <div class="cmp"><div class="ch"><span>Wine</span><span>Rated as we tasted</span><span>Favorite votes</span></div>
 ${r.map(x=>`<div class="cr${topF&&x.f&&x.f===topF.f?' fav':''}"><b>${esc(W[x.n].short)}</b><span class="cb"><span class="bar"><i style="width:${(x.s||0).toFixed(1)}%;background:${W[x.n].c==='fr'?'var(--fr)':'var(--it)'}"></i></span><em>${x.t?Math.round(x.s)+'%':'-'}</em></span><span class="cb"><span class="bar"><i style="width:${(x.f/fMax*100).toFixed(1)}%;background:var(--gold)"></i></span><em>${x.f}</em></span></div>`).join('')}</div>
</div>`}
function welcomeScreen(){
 const j=joined(),qr=document.querySelector('#modal .qr').innerHTML,url=document.querySelector('#modal .url').textContent;
 return `<div class="pv fit"><div class="wgrid"><div><div class="kick">Christmas Eve</div><h1 style="font-size:88px;line-height:1.05">Reidmiller Family &amp; Friends Wine Tasting 2026</h1>
 <p class="sub" style="font-size:48px;line-height:1.3;color:var(--ink);margin:24px 0">Grab your phone. Point the camera at the code, tap the link, type your name. No app, no password.</p>
 <div class="joinedbox"><b>${j.length} signed in</b><div class="names">${j.length?j.map(d=>`<span class="nm">${esc(d.name)}</span>`).join(''):'<span class="note">Waiting for the first brave soul...</span>'}</div></div>
 <div class="state">${online?`<button class="cta sm" data-start="test">Start test quiz</button>`:`<span class="note">Phone voting isn't connected right now.</span>`}<button class="cta sm ghost" data-go>Skip to the tasting</button></div></div>
 <div><div class="qr">${qr}</div><p class="url">${esc(url)}</p></div></div></div>`}
function clearPoll(p,again){
 allVotes.forEach(d=>{if(d.v&&d.v[p]!==undefined){delete d.v[p];if(fb)fb.ref('votes/'+d.id+'/v/'+p).remove().catch(e=>console.error(e))}});
 delete local.tally[p];startPoll(p,again?now():0)}
function clearAll(){
 local.tally={};local.started={};saveLocal();
 if(fb)fb.ref('votes').once('value').then(s=>{const o=s.val()||{};Object.keys(o).forEach(id=>fb.ref('votes/'+id+'/v').remove().catch(e=>console.error(e)))}).catch(e=>console.error(e));
 allVotes.forEach(d=>d.v={});live={poll:S[cur].poll||null,at:0};if(fb)fb.ref('live/state').set(live).catch(()=>{});refresh()}
function clearPeople(){
 local.tally={};local.started={};saveLocal();allVotes=[];live={poll:S[cur].poll||null,at:0};
 if(fb){fb.ref('live/epoch').set(now()).then(()=>fb.ref('votes').once('value')).then(x=>Promise.all(Object.keys(x.val()||{}).map(id=>fb.ref('votes/'+id).remove()))).catch(e=>console.error(e));fb.ref('live/state').set(live).catch(()=>{})}
 refresh()}
function renderPoll(){const s=S[cur];if(!s||!(s.poll||s.rank||s.people))return;$('pollv').innerHTML=s.people?peopleScreen():s.welcome&&(!online||pstate(s.poll).s==='ready')?welcomeScreen():s.poll?pollScreen(s):rankScreen(s.rank)}

/* ---------- firebase ---------- */
const FBCONF=/*FIREBASE*/null;
function initLive(){
 try{
  if(!FBCONF||!window.firebase)return;
  firebase.initializeApp(FBCONF);fb=firebase.database();
  try{me=localStorage.getItem('iww26id')}catch(e){}
  if(!me){me='p'+Math.random().toString(36).slice(2,12);try{localStorage.setItem('iww26id',me)}catch(e){}}
  isHost=!isGuest();
  fb.ref('.info/serverTimeOffset').on('value',s=>{skew=+s.val()||0});
  fb.ref('votes').on('value',s=>{const o=s.val()||{};allVotes=Object.entries(o).map(([id,x])=>({id,name:typeof x.name==='string'?x.name.slice(0,30):'',v:x.v||{}}));online=true;
   const mine=allVotes.find(d=>d.id===me);if(!pendingWrite){if(mine)myDoc={name:mine.name,v:{...mine.v}};else{myDoc.v={};if(isGuest()&&local.name)vote(null)}}refresh()});
  fb.ref('live/epoch').on('value',s=>{const ep=+s.val()||0;epoch=ep;if(isGuest()&&ep&&local.name&&local.ep!==ep){local.name='';local.ep=ep;local.home=false;saveLocal();myDoc={name:'',v:{}};if(me)fb.ref('votes/'+me).remove().catch(()=>{});refresh()}});
  fb.ref('live/state').on('value',s=>{const d=s.val();if(d&&!isHost){live={poll:typeof d.poll==='string'?d.poll:null,at:+d.at||0};refresh()}});
  fb.ref('live/cur').on('value',s=>{const d=s.val();if(d&&!isHost){liveCur={i:+d.i||0,p:+d.p||0};if(isPres())renderPres()}});
  if(isHost){let first=true;fb.ref('live/nav').on('value',s=>{const d=s.val()||{};const t=+d.t||0;if(first){first=false;navT=Math.max(navT,t);return}if(t<=navT)return;navT=t;hostNav(d)})}
  online=true;refresh();if(isHost){pushLive(true);pushCur()}
  if(isHost)fb.ref('live/build').once('value').then(s=>{if(s.val()!==BUILD){clearAll();fb.ref('live/build').set(BUILD)}}).catch(e=>console.error(e));
 }catch(e){console.error(e)}
}
function pushLive(force){
 if(!fb||!isHost||isGuest())return;
 const s=S[cur],poll=s.poll||null,at=poll?(local.started[poll]||0):0;
 if(!force&&live.poll===poll&&live.at===at)return;
 live={poll,at};fb.ref('live/state').set({poll,at}).catch(()=>{});
}
function startPoll(p,at){local.started[p]=at;saveLocal();live={poll:p,at};if(fb)fb.ref('live/state').set({poll:p,at}).catch(()=>{});refresh()}
let pendingWrite=false,writeQ=null,gErr='';
async function vote(p,k){
 if(!fb||!me)return;
 if(p)myDoc.v[p]=k;myDoc.name=(local.name||'').slice(0,30);renderGuest();
 writeQ={name:myDoc.name,v:{...myDoc.v},at:now()};
 if(pendingWrite)return;pendingWrite=true;
 while(writeQ){const w=writeQ;writeQ=null;try{await fb.ref('votes/'+me).set(w)}catch(e){gErr='Your vote did not save. Check your internet and try again.'}}
 pendingWrite=false;renderGuest();
}
function refresh(){if(isGuest())renderGuest();else renderPoll()}
let lastSig='';
setInterval(()=>{if(!online||!live.poll)return;const P=pstate(live.poll);const sig=live.poll+P.s+(P.done?P.done.length:'');if(sig===lastSig)return;lastSig=sig;
 if(isGuest()){if(!(document.activeElement&&document.activeElement.id==='gname'))renderGuest()}else renderPoll()},500);

/* ---------- guest phone ---------- */
/* ---------- presenter (speaker notes on a phone) ---------- */
let liveCur=null,navT=0;
const bc=('BroadcastChannel' in window)?new BroadcastChannel('ww-pres'):null;
if(bc)bc.onmessage=e=>{const d=e.data||{};
 if(d.cur&&isPres()){liveCur={i:+d.cur.i||0,p:+d.cur.p||0};renderPres()}
 else if(d.nav&&!isGuest()){const t=+d.nav.t||0;if(t<=navT)return;navT=t;hostNav(d.nav)}
 else if(d.hello&&!isGuest())pushCur()};
const isPres=()=>document.body.classList.contains('pres');
function pushCur(){if(isGuest())return;if(bc)bc.postMessage({cur:{i:cur,p:pIdx}});if(fb&&isHost)fb.ref('live/cur').set({i:cur,p:pIdx}).catch(()=>{})}
function hostNav(d){const s=S[cur];
 if(d.c==='next')go(cur+1);else if(d.c==='prev')go(cur-1);
 else if((d.c==='start'||d.c==='reveal')&&s&&s.poll&&s.poll===d.p){if(d.c==='start')startPoll(d.p,now());else startPoll(d.p,-(local.started[d.p]||now()))}}
function sendNav(c,p){const d={c,p:p||null,t:Date.now()};if(bc)bc.postMessage({nav:d});if(!fb)return;fb.ref('live/nav').set(d).catch(()=>{gErr='Could not reach the TV. Check your internet.';renderPres()})}
const _ttl={};
function slideTitle(i){const s=S[i];if(!s)return '';if(_ttl[i])return _ttl[i];let t='';
 if(s.html){try{const d=document.createElement('div');d.innerHTML=s.html();const h=d.querySelector('h1,h2');t=h?h.textContent.trim():''}catch(e){}}
 if(!t&&s.poll)t=pollTitle(s.poll);if(!t&&s.people)t='Person by person';if(!t&&s.rank)t='The rankings';
 return _ttl[i]=t||s.id}
function rankTalk(g){
 const list=g==='all'?ORDER:GROUPS[g].w,fc=g==='all'?null:counts('cat:'+g),pl=n=>n===1?'1 person':n+' people';
 const r=list.map(n=>{const c=counts('like:'+n),byK={};c.forEach(x=>byK[x.k]=x.n);return {n,...scoreOf(n),byK,f:fc?((fc.find(x=>+x.k===n)||{n:0}).n):0}}).sort((a,b)=>(b.s??-1)-(a.s??-1));
 if(!r.some(x=>x.t))return '';
 const lines=r.map(x=>{if(!x.t)return `<p><b>${esc(W[x.n].short)}:</b> no tasting votes.</p>`;
  const parts=[[3,'Love it'],[2,'Like it'],[1,'Meh'],[0,'Hate it']].filter(([k])=>x.byK[k]).map(([k,l])=>`${x.byK[k]} said ${l} (${k} ${k===1?'point':'points'}${x.byK[k]>1?' each':''})`);
  const pts=[3,2,1,0].reduce((a,k)=>a+k*(x.byK[k]||0),0),mx=3*x.t;
  return `<p><b>${esc(W[x.n].short)}: ${Math.round(x.s)}%.</b> ${parts.join(', ')}. That's ${pts} ${pts===1?'point':'points'} out of a possible ${mx}, so ${Math.round(x.s)}%.${fc?` ${x.f?pl(x.f)+' picked it as their favorite.':'Nobody picked it as their favorite.'}`:''}</p>`});
 let top='';if(g==='all'){const ws=irv().wins;if(ws.length)top=`<p><b>Wine of the night (the top-3 vote): ${ws.map(w=>esc(W[w].short)).join(' and ')}${ws.length>1?' (tied)':''}.</b> Below is how each wine did along the way, which was a separate vote.</p>`}
 return `<div class="ptalk"><div class="pmeta">Tonight's numbers (live)</div>${top}${lines.join('')}</div>`}
function finalTalk(){const R=irv();if(!R.B.length)return '';
 const pl=n=>n===1?'1 person':n+' people',lab=['1st','2nd','3rd'],pv=[3,2,1];
 const ls=R.top.map((x,i)=>{const parts=x.c.map((k,j)=>k?`${pl(k)} ranked it ${lab[j]} (${pv[j]} ${pv[j]===1?'point':'points'}${k>1?' each':''})`:'').filter(Boolean);
  return `<p><b>${x.place<=3?(x.tied?'Tied ':'')+lab[x.place-1]+': ':''}${esc(W[x.n].short)}, ${x.pts} ${x.pts===1?'point':'points'}.</b> ${parts.join(', ')}.</p>`});
 const grpT=[...new Set(R.top.filter(x=>x.tied&&x.place<=3).map(x=>x.place))].map(pl=>R.top.filter(x=>x.place===pl)),tie=grpT.map(g=>{const nm=g.map(x=>esc(W[x.n].short)),l=nm.length<3?nm.join(' and '):nm.slice(0,-1).join(', ')+' and '+nm[nm.length-1];return `<p>${l} tied with ${g[0].pts} points, so they share ${['1st','2nd','3rd'][g[0].place-1]} place.</p>`}).join('');
 return `<div class="ptalk"><div class="pmeta">Tonight's numbers (live): ${pl(R.B.length)} voted</div>${ls.join('')}${tie}</div>`}
function renderPres(){
 const g=$('guest');let h;
 if(!liveCur)h=`<div class="card"><b>Waiting for the slides.</b><p class="note">Open the slides in another window. Your notes will follow along.</p></div>`;
 else{const i=Math.min(liveCur.i,S.length-1),s=S[i];
  let ctl='';
  if(s.poll){const P=pstate(s.poll);
   ctl=P.s==='running'?`<button class="pbtn gold" data-pc="reveal" data-pp="${s.poll}">Reveal votes · ${P.done?P.done.length:0} of ${P.j?P.j.length:0} in</button>`
    :P.s==='ready'?`<button class="pbtn gold" data-pc="start" data-pp="${s.poll}">Start the vote</button>`
    :`<p class="note">Votes revealed.</p>`}
  h=`<div class="pmeta">${esc(ACTS[s.act]||'')} · Slide ${i+1} of ${S.length}</div>
  <h1 class="ptitle">${esc(slideTitle(i))}</h1>${ctl}
  <div class="pnotes">${s.rank?rankTalk(s.rank):s.poll==='final'?finalTalk():''}${md(s.host||'(No notes for this slide.)')}</div>
  ${S[i+1]?`<p class="pnext">Next: ${esc(slideTitle(i+1))}</p>`:''}
  <p class="pkeys">Keys: → or space = next · ← = back${s.poll?' · V = start / reveal vote':''}</p>`}
 const html=`${gErr?`<p style="color:var(--red)">${esc(gErr)}</p>`:''}${h}<div class="pbar"><button class="pbtn" data-pc="prev">‹ Back</button><button class="pbtn" data-pc="next">Next ›</button></div>`;
 if(html===g._html)return;g._html=html;g.innerHTML=html;window.scrollTo(0,0)}
const ACTN={1:'Act I · Bubbles',2:'Act II · Whites',3:'Act III · Reds'};
function takeHome(){
 const R=irv();if(!R.B.length||!R.win)return '';const w=R.win,$p=n=>PRICE[n]?'$'+Math.round(PRICE[n]):'';
 const img=(n,h)=>`<img alt="" src="img/bottle${n}.png" onerror="this.remove()" style="height:${h}px;width:${Math.round(h*.45)}px;object-fit:contain;flex:none">`;
 const mine=dec(myDoc.v.final);
 const said=n=>{const k=myDoc.v['like:'+n];if(k===undefined)return '';const i=3-k;return `<div class="ths">You said: <em class="tg tg${k}">${TAGS[i]}</em><i>"${esc(W[n].opts[i])}"</i></div>`};
 const row=n=>`<div class="thr">${img(n,64)}<div style="flex:1;min-width:0"><div class="thn"><span>${n}.</span> ${esc(W[n].name)}</div><div class="thw">${esc(W[n].where)}</div>${said(n)}</div><div class="thp">${$p(n)}</div></div>`;
 const acts=[1,2,3].map(a=>[a,ORDER.filter(n=>W[n].act===a).sort((x,y)=>x-y)]).filter(x=>x[1].length);
 return `<h2 style="font-size:26px;margin:6px 0 14px">Thanks for coming, ${esc(local.name)}!</h2>
 <div class="card" style="text-align:center;border:2px solid var(--gold)"><div class="kick">The family's favorite${R.wins.length>1?' (a tie!)':''}</div>${R.wins.map(w=>`${img(w,150).replace('flex:none','margin:8px auto;display:block')}<div style="font-size:22px;font-weight:700">${esc(W[w].name)}</div><div class="thw">${esc(W[w].where)}${PRICE[w]?' · about '+$p(w):''}</div>`).join('')}</div>
 ${mine.length?`<div class="card"><div class="kick">Your top 3</div>${mine.map((n,i)=>`<div class="thr" style="border:0;padding:8px 0">${img(n,64)}<div style="flex:1"><b style="color:var(--gold)">${['1st','2nd','3rd'][i]}</b> ${esc(W[n].short)}</div><b class="thp">${$p(n)}</b></div>`).join('')}</div>`:''}
 <div class="card"><div class="kick">All 11 wines</div><p class="note" style="margin:4px 0 0">Prices are about what one bottle costs. Screenshot this page to find them later.</p>
 ${acts.map(([a,ns])=>`<div class="tha">${ACTN[a]}</div>${ns.map(row).join('')}`).join('')}</div>`}
function renderGuest(){
 if(isPres())return renderPres();
 const g=$('guest'),p=live.poll,P=p?pstate(p):null;
 let body='';
 if(p==='final'&&P&&P.s==='open'&&live.at<0&&!local.home){local.home=true;saveLocal()}
 const showHome=local.home&&local.name&&!(p&&P&&P.s==='running');
 if(!fb)body=`<div class="card"><b>Connecting…</b><p class="note">Check your phone has internet and reload. You can always just shout your vote.</p></div>`;
 else if(!local.name)body=`<p class="note">Type your name to join.</p>`;
 else if(!p||(p==='test'&&P.s==='ready'))body=`<div class="card"><h2 style="font-size:26px">${p==='test'?"You're in! Look for your name on the big screen.":'Sip and listen'}</h2><p>The next vote will pop up here when it's time.</p></div>`;
 else if(P.s==='ready')body=`<div class="card"><div class="kick">Up next</div><h2 style="font-size:26px">${esc(pollTitle(p))}</h2><p>Voting opens when the host hits Start. Taste now, judge in a minute.</p></div>`;
 else if(p==='final'){const mine=dec(myDoc.v.final),run=P.s==='running';
  body=`<div class="kick">${run?'Vote now':'Voting closed'}</div><h2 style="font-size:26px;margin-bottom:8px">Rank your top 3</h2>
  ${run?`<p class="note">Tap your favorite first, then your 2nd, then your 3rd. Tap one again to take it back.</p>`:''}
  ${run?ORDER.map(n=>{const i=mine.indexOf(n);return `<button class="opt rc" data-rc="${n}" aria-pressed="${i>=0}">${i>=0?`<span class="rk">${['1st','2nd','3rd'][i]}</span>`:''}${n}. ${esc(W[n].short)}</button>`}).join(''):''}
  ${run?(mine.length===3?`<p style="color:var(--gold)">Locked in. You can change it until the host reveals.</p>`:`<p class="note">${3-mine.length} more to pick.</p>`):`<div class="card">Results are on the big screen.</div>`}`}
 else{const mine=myDoc.v[p],locked=mine!==undefined;
  body=`<div class="kick">${P.s==='running'?'Vote now':'Results'}</div><h2 style="font-size:26px;margin-bottom:8px">${esc(pollTitle(p))}</h2>
  ${P.s==='running'?optsFor(p).map(x=>`<button class="opt" data-v="${p}|${x.k}" aria-pressed="${String(mine)===String(x.k)}">${tagH(x)}${esc(x.t)}</button>`).join(''):''}
  ${P.s==='running'?(locked?`<p style="color:var(--gold)">Locked in. You can change it until the host reveals.</p>`:''):`<div class="card">${(()=>{const c=counts(p),max=Math.max(1,...c.map(x=>x.n));const top=Math.max(...c.map(x=>x.n));return c.map(x=>`<div class="rr${x.n&&x.n===top?' win':''}"><span>${tagH(x)}${esc(x.t)}</span><span class="n" style="font-size:22px">${x.n}</span><span class="bar"><i style="width:${x.n/max*100}%"></i></span>${x.who.length?`<span class="who">${x.who.map(w=>`<span class="nm">${esc(w)}</span>`).join('')}</span>`:''}</div>`).join('')})()}</div>`}`}
 if(showHome){const t=takeHome();if(t)body=t}
 const focus=document.activeElement&&document.activeElement.id==='gname';
 const html=`<div class="kick">Reidmiller Family &amp; Friends</div><h1>Wine Tasting 2026</h1>
 ${local.name?'':`<div class="card"><label for="gname"><b>Your name</b> (so everyone knows who to blame)</label><input id="gname" maxlength="30" autocomplete="nickname" value="" placeholder="Your name"></div>`}
 ${gErr?`<p style="color:var(--red)">${esc(gErr)}</p>`:''}${body}`;
 if(html===g._html)return;g._html=html;g.innerHTML=html;
 if(focus&&$('gname')){const i=$('gname');i.focus();i.setSelectionRange(i.value.length,i.value.length)}
}
