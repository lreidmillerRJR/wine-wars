/* ---------- presenter ---------- */
const $=id=>document.getElementById(id);
let cur=0;
const ACTS=['Opening','Act I: Bubbles','Act II: Whites','Act III: Reds','Finale'];

/* the stage is always 1920x1080, scaled to the window, so nothing can ever scroll */
let SCALE=1;
function fitStage(){SCALE=Math.min(innerWidth/1920,innerHeight/1080);document.documentElement.style.setProperty('--s',SCALE);fitAll()}
addEventListener('resize',fitStage);

/* safety net: if any block would overflow its box, shrink that block until it fits */
function fit(el){el.style.transform='';el.style.width='';el.style.height='';el.style.flex='';
 const ch=el.clientHeight,cw=el.clientWidth;if(!ch||el.scrollHeight<=ch+1)return;
 let sc=ch/el.scrollHeight;
 for(let i=0;i<8;i++){el.style.width=(cw/sc)+'px';el.style.height=(ch/sc)+'px';el.style.flex='none';
  if(el.scrollHeight<=ch/sc+1||sc<.5)break;sc*=.94}
 el.style.transformOrigin='top left';el.style.transform=`scale(${sc})`;el.style.marginBottom=(ch-ch/sc)+'px';el.style.marginRight=(cw-cw/sc)+'px'}
function fitAll(){document.querySelectorAll('#stage .fit').forEach(el=>{el.style.marginBottom='';el.style.marginRight='';fit(el)})}
if(document.fonts)document.fonts.ready.then(fitAll);

$('glasses').innerHTML=ORDER.map(n=>`<button class="gl" data-w="${n}" aria-label="Wine ${n}: ${W[n].short}" title="${n}. ${W[n].short}"></button>`).join('');
function drawGlasses(){const s=S[cur],at=s.wine||0;let done=0;for(let i=0;i<=cur;i++){const x=S[i];if(x.poll&&x.poll.startsWith('like:'))done=Math.max(done,+x.poll.slice(5));if(x.map&&x.map.done)done=Math.max(done,x.map.done)}
 document.querySelectorAll('.gl').forEach(b=>{const n=+b.dataset.w,c=W[n].c==='fr'?'#7fa6ff':'#46c487';b.classList.toggle('cur',n===at);b.innerHTML=glassIco(n<=done?(n>=8?'#8a1c2a':n>=6?'#efe0a0':'#ecc96f'):'none',n===at?'#ecc96f':c)})}
function md(t){return String(t||'').trim().split(/\n\s*\n/).map(p=>'<p>'+esc(p).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')+'</p>').join('')}

/* the map lives in a small card; move it into whichever slide needs it */
function placeMap(s){const slot=document.querySelector('#slide [data-map]');
 if(slot&&s.map){slot.prepend(MS);setMap(s.map);drawLoc(slot.querySelector('.loc'),s.map.box)}else $('maphold').appendChild(MS)}
function drawLoc(svg,box){if(!svg)return;
 svg.innerHTML=['France','Italy','Switzerland','Austria','Germany','Spain','Slovenia','Croatia'].filter(n=>MAP.c[n]).map(n=>`<path class="cty ${n==='France'?'fr':n==='Italy'?'it':''}" d="${MAP.c[n]}"/>`).join('')+`<rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" rx="6"/>`}

function render(){
 const s=S[cur];const full=!!(s.poll||s.rank||s.people);
 document.body.classList.toggle('pollmode',full);
 if(full){$('maphold').appendChild(MS);renderPoll()}
 else{$('slide').innerHTML=s.html();placeMap(s)}
 $('actlbl').textContent=ACTS[s.act];
 $('prog').style.width=(cur/(S.length-1)*100)+'%';
 $('stepn').textContent=`${cur+1} of ${S.length} · ${VER}`;$('slnum').textContent=cur+1;
 $('prev').disabled=cur===0;$('next').disabled=cur===S.length-1;
 
 $('sheetb').innerHTML=md(s.host||'');
 drawGlasses();pushLive();pushCur();
 requestAnimationFrame(fitAll);
 if(location.hash.slice(1)!==s.id)history.replaceState(null,'','#'+s.id);
}
const _renderPoll=renderPoll;renderPoll=function(){_renderPoll();requestAnimationFrame(fitAll)};
let bigOpen=false;
function openMap(){const s=S[cur];if(!s||!s.map||!s.map.box)return;bigOpen=true;$('mapbig').classList.add('on');$('mbx').appendChild(MS);
 const [x,y,w,h]=s.map.box,cx=x+w/2,cy=y+h/2,r=$('mbx').clientWidth/Math.max(1,$('mbx').clientHeight);let W2=w*2.2,H2=h*2.2;if(W2/H2<r)W2=H2*r;else H2=W2/r;
 setMap({...s.map,box:[cx-W2/2,cy-H2/2,W2,H2]})}
function closeMap(){if(!bigOpen)return;bigOpen=false;$('mapbig').classList.remove('on');placeMap(S[cur])}
let scOpen=false;
function openScores(n){scOpen=true;$('sbx').innerHTML=window.__scores(n);$('scbig').classList.add('on')}
function openLabels(n){scOpen=true;$('sbx').innerHTML=window.__labels(n);$('scbig').classList.add('on')}
function closeScores(){scOpen=false;$('scbig').classList.remove('on')}
function go(i){if(bigOpen){bigOpen=false;$('mapbig').classList.remove('on')}if(scOpen)closeScores();const s=S[cur];if(s&&s.people){if(i===cur+1&&pIdx<peopleSteps()-1){pIdx++;render();return}if(i===cur-1&&pIdx>0){pIdx--;render();return}}const n=Math.max(0,Math.min(S.length-1,i));if(n!==cur)pIdx=0;cur=n;render()}
$('prev').onclick=()=>go(cur-1);$('next').onclick=()=>go(cur+1);$('home').onclick=()=>openJoin(true);$('actlbl').onclick=()=>toggleSheet(!sheet.classList.contains('on'));
$('glasses').onclick=e=>{const b=e.target.closest('[data-w]');if(b)go(S.findIndex(s=>s.wine===+b.dataset.w))};
const sheet=$('sheet');const toggleSheet=v=>{sheet.classList.toggle('on',v);$('hostb').setAttribute('aria-expanded',v)};
$('hostb').onclick=()=>toggleSheet(!sheet.classList.contains('on'));$('sheetx').onclick=()=>toggleSheet(false);
const modal=$('modal');const openJoin=v=>modal.classList.toggle('on',v);
$('joinb').onclick=()=>openJoin(true);$('modalx').onclick=()=>openJoin(false);modal.onclick=e=>{if(e.target===modal)openJoin(false)};
$('resetp').onclick=e=>{if(!confirm('Remove everyone who has signed in, and all their votes? Phones will ask for a name again.'))return;clearPeople();e.target.textContent='Everyone removed';setTimeout(()=>e.target.textContent='Remove everyone',3000)};
$('resetv').onclick=e=>{if(!confirm('Erase every vote, including the test quiz? Everyone stays signed in.'))return;clearAll();e.target.textContent='All votes cleared';setTimeout(()=>e.target.textContent='Clear all votes',3000)};

/* host controls fade away when the mouse is still, so the TV stays clean */
let idleT=0;const wake=()=>{document.body.classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(()=>document.body.classList.add('idle'),2500)};
addEventListener('mousemove',wake);addEventListener('touchstart',wake);wake();

document.addEventListener('keydown',e=>{
 if(isPres()&&e.target.tagName!=='INPUT'){
  if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();gErr='';sendNav('next')}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();gErr='';sendNav('prev')}
  else if(e.key==='v'||e.key==='V'){const b=document.querySelector('#guest .pbtn.gold');if(b)b.click()}
  return}
 if(isGuest()||e.target.tagName==='INPUT')return;
 if(e.key==='p'||e.key==='P'){openPres();return}
 if(e.key==='Escape'&&bigOpen){closeMap();return}
 if(e.key==='Escape'&&scOpen){closeScores();return}
 if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' ')go(cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')go(cur-1);else if(e.key==='h')toggleSheet(!sheet.classList.contains('on'));else if(e.key==='q')openJoin(!modal.classList.contains('on'));else if(e.key==='Escape'){toggleSheet(false);openJoin(false)}});
document.body.addEventListener('click',e=>{
 if(bigOpen&&e.target.closest('#mapbig')){closeMap();return}
 if(scOpen&&e.target.closest('#scbig')){closeScores();return}
 {const b=e.target.closest('#slide [data-pr]');if(b&&!isGuest()){b.closest('.bot').classList.toggle('showp');return}}
 {const b=e.target.closest('#slide [data-lb]');if(b&&!isGuest()){openLabels(+b.dataset.lb);return}}
 {const b=e.target.closest('#slide [data-sc]');if(b&&!isGuest()){openScores(+b.dataset.sc);return}}
 if(!isGuest()&&e.target.closest('#slide .mapcard')){openMap();return}
 if(e.target.closest('[data-go]')){go(cur+1);return}
 if(e.target.closest('[data-join]')){openJoin(true);return}
 const st=e.target.closest('[data-start]');if(st){startPoll(st.dataset.start,now());return}
 if(e.target.closest('[data-retest]')){clearPoll('test',true);return}
 if(e.target.closest('[data-reqr]')){clearPoll('test',false);return}
 const nw=e.target.closest('[data-now]');if(nw){startPoll(nw.dataset.now,-(local.started[nw.dataset.now]||now()));return}
 const t=e.target.closest('[data-t]');if(t){const [p,k,d]=t.dataset.t.split('|');const o=local.tally[p]=local.tally[p]||{};o[k]=Math.max(0,(o[k]||0)+ +d);saveLocal();renderPoll();return}
 const rc=e.target.closest('[data-rc]');if(rc&&isGuest()){gErr='';if(pstate('final').s!=='running')return;const n=+rc.dataset.rc;let a=dec(myDoc.v.final);a=a.includes(n)?a.filter(x=>x!==n):a.length<3?[...a,n]:a;if(a.length)vote('final',enc(a));else{delete myDoc.v.final;vote(null)}return}
 {const b=e.target.closest('[data-pc]');if(b&&isPres()){gErr='';sendNav(b.dataset.pc,b.dataset.pp);return}}
 const v=e.target.closest('[data-v]');if(v&&isGuest()){const [p,k]=v.dataset.v.split('|');gErr='';if(pstate(p).s!=='running')return;vote(p,+k||k)}
});
document.addEventListener('change',e=>{if(e.target.id==='gname'){local.name=e.target.value.trim().slice(0,30);local.ep=epoch;saveLocal();if(fb&&me&&local.name)vote(null);renderGuest()}});
function openPres(){const w=window.open(location.pathname+'#notes','ww-pres','popup,width=1280,height=800');if(!w)alert('Your browser blocked the notes window. Allow pop-ups for this site (look for the icon at the right end of the address bar), then press P again.')}
function fromHash(){const h=location.hash.slice(1);if(h==='notes'){document.body.classList.add('guest','pres');if(bc)bc.postMessage({hello:1});renderPres();return true}if(h==='vote'){document.body.classList.add('guest');renderGuest();return true}
 document.body.classList.remove('guest','pres');const i=S.findIndex(s=>s.id===h);if(i>=0&&i!==cur){cur=i;render()}return false}
addEventListener('hashchange',fromHash);
fitStage();
if(!fromHash())render();
initLive();
}
</script>
</body>
</html>
