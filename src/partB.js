/* ---------- steps ---------- */
const HOST=/*HOST*/{};
const S=[];const add=o=>S.push(o);
const RG={lp:['Champagne'],dm:['Champagne'],nf:['Veneto'],gb:['Lombardia'],bp:['Lombardia'],mn:['Toscana'],aa:['Trentino-Alto Adige'],rm:['Toscana'],al:['Toscana'],ea:['Piemonte'],sg:['Toscana']};

/* real photos: your own img/<key>.jpg wins; otherwise Wikimedia Commons; if both fail, an illustration shows */
const PH={tuscany:["Le_verdi_colline_della_Val_d'Orcia.jpg",'PROPOLI87','tuscany'],champagne:['Champagne_Vineyards.jpg','Rob & Lisa Meehan','champagne'],cotedesblancs:['Vigne_Champagne-001.jpg','','champagne'],prosecco:['Prosecco_vineyards.jpg','John W. Schulze','prosecco'],iseo:['Monte_Isola_at_Lake_Iseo.jpg','','iseo'],franciacorta:['Vigneti_di_Adro.jpg','','iseo'],sangimignano:['Panorama_San_Gimignano.jpg','WikiRomaWiki','sangim'],adige:['Tramin_vom_Weinberg.jpg','','adige'],chianti:['Vineyard_in_Chianti_Tuscany.jpg','Jason Parrish','chianti'],montalcino:['MontalcinoPanorama.JPG','LigaDue','montalcino'],langhe:['Barolo_-_view_from_La_Morra_in_Piemonte,_Italy.jpg','','langhe'],bolgheri:['Cipressibolgheri.jpg','','bolgheri']};
const commons=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=1400';
function pol(k,cap,style){const p=PH[k];const c=commons(p[0]);
 return `<figure class="pol" style="${style||''}"><div class="pimg">${SC[p[2]]()}<img class="ph" alt="" src="img/${k}.jpg" data-c="${c}" onload="this.classList.add('on');if(this.src.indexOf('img/')<0)this.parentNode.querySelector('.cred').textContent='${esc(p[1]?p[1]+' / ':'')}Wikimedia Commons'" onerror="if(this.dataset.c){this.src=this.dataset.c;this.dataset.c=''}else this.remove()"><span class="cred"></span></div><figcaption>${cap}</figcaption></figure>`}
const MAPSLOT=tag=>`<div class="mapcard" data-map>${tag?`<span class="tag">${tag}</span>`:''}<svg class="loc" viewBox="${LOCBOX.join(' ')}" aria-hidden="true"></svg></div>`;
const LOCBOX=[150,90,720,860];

/* the eleven wines, written for a TV across the room: short, punchy, one idea per card */
const T={
1:{head:"It's Christmas. We start in France.",where:'Laurent-Perrier · Champagne',photo:['champagne','Hautvillers, Champagne'],box:[['lp','reims','paris'],160],
 pts:['Every year we open with French Champagne. It\'s Christmas.','Early Champagne <b>exploded</b> in the cellar. Thicker glass fixed it.','This is the benchmark. Everything Italian tonight is chasing it.'],
 facts:[['2018','One great year. Every grape.'],['7 yrs','Napping in the cellar before release'],['50%','Pinot Noir. Yes, a red grape.']],
 note:['Fun fact','Early Champagne bottles exploded. Monks called it the devil\'s wine.'],
 ico:'🥔',foodWhy:'Salt + bubbles. Extremely on brand.'},
2:{head:'Same year. Totally different.',where:'Delamotte · Côte des Blancs, Champagne',photo:['cotedesblancs','The Côte des Blancs'],box:[['dm','lp'],110],
 pts:['<b>Delamotte</b>, founded 1760. One of Champagne\'s oldest houses.','Same year and method as wine 1, but <b>all Chardonnay</b>. No Pinot Noir.','Remember it. Italy answers with its own all-Chardonnay bubbly in wine 5.'],
 facts:[['100%','Chardonnay. "White from whites."'],['1760','Older than the United States'],['Chalk','Crisp, lemony, mineral']],
 note:['Family gossip','Wines 1 and 2 are cousins. Same owners, Laurent-Perrier.'],
 ico:'🧀',foodWhy:'Nutty cheese loves toasty bubbles.'},
3:{head:'Finally, Italy. Ciao, Prosecco.',where:'Nino Franco · Valdobbiadene, Veneto',photo:['prosecco','Valdobbiadene'],box:[['nf','venice'],160],mini:'tank',
 pts:['Champagne gets its bubbles in every bottle. Prosecco uses <b>big steel tanks</b>.','Faster, fresher, fruitier. On purpose.','An Italian invented the tank method. A Frenchman sold it and put his name on it.'],
 facts:[['Tank','Bubbles made in a big tank, not each bottle'],['1895','An Italian invented it. A Frenchman got the credit.'],['DOCG','From the steep original hills']],
 note:['Fun fact','In 2009 Italy renamed the grape Glera so nobody else could say "Prosecco".'],
 ico:'🫒',foodWhy:'A little aperitivo in Venice.'},
4:{head:'The count at the piano',where:'Berlucchi · Franciacorta, Lombardy',photo:['iseo','Lake Iseo, next door'],box:[['gb','milan','iseo'],150],
 pts:['1950s: a young winemaker is called in to fix a count\'s wobbly white wine.','He finds <b>Count Berlucchi at the piano</b> and pitches: make it the French way, here.','The count says yes. <b>1961</b>: 3,000 bottles that worked. Franciacorta is born.'],
 facts:[['1950s','A count, a piano, and a wobbly white wine'],['The pitch','"Let\'s make it the French way. Here."'],['1961','3,000 bottles. A region is born.']],
 note:['Quiz','Is this bottle from 1961? Nope. Otherwise it\'d be 65 years old.'],
 ico:'🥓',foodWhy:'Salty ham, very dry wine.'},
5:{head:'Italy stops copying',where:'Barone Pizzini · Franciacorta, Lombardy',photo:['franciacorta','Franciacorta vineyards'],box:[['bp','gb','iseo'],95],
 pts:['Berlucchi proved Italy could copy Champagne. The next generation wanted <b>its own thing</b>.','<b>Satèn</b>, from "satin": gentler bubbles, softer and creamier.','The rematch: wine 2 was all Chardonnay too. French crisp vs. Italian silk.'],
 facts:[['Satèn','Means satin. Softer, creamier bubbles.'],['1978','The year the style was born'],['Organic','An early pioneer in Franciacorta']],
 note:['Rematch','Wine 2 was also 100% Chardonnay. France vs. Italy, round two.'],
 ico:'🍞',foodWhy:'Creamy cheese, creamy bubbles.'},
6:{head:'The wine of the towers',where:'Montenidoli · San Gimignano, Tuscany',photo:['sangimignano','San Gimignano'],box:[['mn','florence','siena'],125],
 pts:['The medieval <b>town of towers</b>. Its white wine was traded in the 1200s.','<b>Dante</b> put a pope in Purgatory for eels drowned in Vernaccia.','It faded for centuries, then became <b>Italy\'s very first DOC</b> in 1966.'],
 facts:[['1200s','Already being traded'],['1400s','The town hired official wine tasters'],['1966','Italy\'s first DOC. Not Barolo. This.']],
 note:['Dante','put a pope in Purgatory for eels drowned in Vernaccia.'],
 ico:'🧀',foodWhy:'Same hills, same table.'},
7:{head:'Same grape. One big idea.',where:'Santa Margherita · northeastern Italy',photo:['adige','Alto Adige'],box:[['aa','venice'],170],mini:'pinot',
 pts:['Grigio means grey. The grape\'s skins are <b>pinkish grey</b>.','Left on the skins, the juice turns copper. Santa Margherita <b>pulled it off fast</b>.','Pale and crisp. Released in 1961, and America fell in love.'],
 facts:[['Grigio','Means grey. The skins are pinkish grey.'],['Ramato','Juice left on the skins turns copper'],['1961','Pressed fast: pale, crisp, everywhere']],
 note:['Spooky','1961 again. Same year as Berlucchi\'s first bottles.'],
 ico:'🍤',foodWhy:'Like a squeeze of lemon on seafood.'},
8:{head:'The Medici, the rooster and Sangiovese',where:'Rocca di Montegrossi · Chianti Classico',photo:['chianti','The Chianti hills'],box:[['rm','florence','siena'],125],
 pts:['<b>1716</b>: the Medici draw Chianti\'s borders. One of the world\'s first wine laws.','Legend: Florence <b>starved its black rooster</b> so it crowed early and won the land.','That rooster is on every bottle of Chianti Classico. Including ours.'],
 facts:[['1716','The Medici draw Chianti\'s borders'],['92%','Sangiovese, "blood of Jupiter"'],['🐓','Find the black rooster on the bottle']],
 note:['Legend','Florence starved its rooster so it crowed early and won the border race.'],
 ico:'🍄',foodWhy:'Earthy meets earthy.'},
9:{head:'Same grape. Way more patience.',where:'Altesino · Montalcino, Tuscany',photo:['montalcino','Montalcino'],box:[['al','siena'],125],mini:'aging',
 pts:['Same grape as wine 8, but here it must be <b>100% Sangiovese</b>.','In 1888 the Biondi-Santi family bet it could age for decades. It did.','At least 2 years in oak, and <b>no sales for 5 years</b>. Ours waited until 2026.'],
 facts:[['100%','Sangiovese. Nothing else allowed.'],['1888','The first modern Brunello'],['5 yrs','Before it can be sold']],
 note:['Did you know','Brunello isn\'t a different grape. It\'s the local nickname.'],
 ico:'🧀',foodWhy:'Salty cheese softens the tannins.'},
10:{head:'The chainsaw',where:'Elio Altare · La Morra, Piedmont',photo:['langhe','Barolo, seen from La Morra'],box:[['ea','turin'],150],mini:'barrel',
 pts:['Barolo, the King of Wines: giant old casks and <b>decades of patience</b>.','Elio Altare came home from Burgundy with new ideas. Dad hated all of them.','<b>1983</b>: he took a chainsaw to his father\'s casks. He was <b>disinherited</b>.'],
 facts:[['Nebbiolo','Pale to look at. Ferocious to drink.'],['✂️','Cut off grapes. Dad was horrified.'],['1983','The chainsaw. The estate went to his sisters.']],
 note:['This bottle','Made by the chainsaw guy himself.'],
 ico:'🍄',foodWhy:'Truffle country. They grew up together.'},
11:{head:'The "table wine" that beat the world',where:'Tenuta San Guido · Bolgheri',photo:['bolgheri','The road to Bolgheri'],box:[['sg','florence'],120],mini:'ladder',
 pts:['1944: a marquis who loved Bordeaux planted <b>French grapes in Tuscany</b>.','Wrong grapes, wrong place. Sassicaia had to be sold as <b>"table wine"</b>.','<b>1978</b>: it beat the world\'s best in a blind tasting. Italy rewrote its rules.'],
 facts:[['1944','French grapes planted in Tuscany'],['1968','Sold as plain "table wine"'],['1978','Beat the world in a blind tasting']],
 note:['Our bottle','Guidalberto: Sassicaia\'s friendlier little sibling.'],
 ico:'🥩',foodWhy:'Beef + rosemary, like Bolgheri.'}
};
[1,2,3,4,5].forEach(n=>W[n].act=1);[6,7].forEach(n=>W[n].act=2);[8,9,10,11].forEach(n=>W[n].act=3);
const mapFor=(n)=>({box:boxFor(...T[n].box),cur:n,done:n-1,hi:RG[W[n].pin]});

function ratingsRow(n){const r=W[n].rt;
 if(!r||(!r.critics?.length&&!r.viv))return `<p class="rnote">No published scores yet. You're the critics tonight.</p>`;
 const b=(r.critics||[]).map(([c,p])=>`<div class="badge"><b>${p}</b><span>${esc(CRITIC[c]||c)}</span></div>`).join('');
 const v=r.viv?`<div class="badge viv"><b>${r.viv[0].toFixed(1)}</b><span class="stars">${'★'.repeat(Math.round(r.viv[0]))}${'☆'.repeat(5-Math.round(r.viv[0]))}</span><span>Vivino${r.viv[1]?' · '+esc(r.viv[1]):''}</span></div>`:'';
 return `<div><div class="sub3">What the pros (and the internet) say</div><div class="rate">${b}${v}</div>${r.note?`<p class="rnote" style="margin-top:8px">${esc(r.note)}</p>`:''}</div>`}

/* slide templates */
const meet=n=>({id:'w'+n+'-story',act:W[n].act,wine:n,map:mapFor(n),host:HOST['w'+n+'-story'],html:()=>{const t=T[n];return `
<div class="grid meet"><div class="l">
 <div><div class="kick">Wine ${n} of 11</div><h1 class="h1 fit" style="max-height:210px">${t.head}</h1><p class="where">${t.where}</p></div>
 <ul class="pts fit">${t.pts.map(p=>`<li>${p}</li>`).join('')}</ul>
</div><div class="r">${pol(t.photo[0],t.photo[1])}${MAPSLOT(W[n].c==='fr'?'France':'Italy')}</div></div>`}});
const story=n=>({id:'w'+n+'-facts',act:W[n].act,wine:n,host:`(Keep telling the story from the last slide.)`,html:()=>{const t=T[n];return `
<div class="grid story"><div><div class="kick">Wine ${n} · The story</div><h2 class="h2">${W[n].short}</h2></div>
 <div class="stats">${t.facts.map(([b,s],i)=>`<div class="stat" style="--r:${[-1.5,1,-.5][i]}deg;--fs:${b.length>7?72:b.length>5?92:112}px"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
 <div class="lower"><div class="note fit"><b>${t.note[0]}</b>${t.note[1]}</div>${t.mini?`<div class="mini fit"><div class="mz">${MINI[t.mini]}</div></div>`:pol(t.photo[0],t.photo[1],'--r:2deg;height:100%')}</div></div>`}});
const glassIcoBig=n=>{const c=n>=8?'#8a1c2a':n>=6?'#efe0a0':'#ecc96f';return `<svg class="gbig" viewBox="0 0 22 34" aria-hidden="true"><path d="M3 2h16c0 9-2 14-8 15C5 16 3 11 3 2z" fill="${c}" stroke="#f7ede0" stroke-width=".8"/><path d="M11 17v12M5 31h12" stroke="#f7ede0" stroke-width=".8" fill="none" stroke-linecap="round"/></svg>`};
const taste=n=>({id:'w'+n+'-glass',act:W[n].act,wine:n,host:`Everybody taste.`,html:()=>{const t=T[n];return `
<div class="grid taste"><div class="bot"><img alt="${esc(W[n].short)} bottle" src="img/bottle${n}.png" onerror="this.replaceWith(document.createRange().createContextualFragment(window.__gl(${n})))"></div>
<div class="tr fit"><div><div class="kick">Wine ${n} · In your glass</div><h2 class="h2">${W[n].name}</h2></div>
 <div><div class="sub3">Look for</div><div class="chips">${W[n].taste.map(x=>`<span class="chip">${x}</span>`).join('')}</div></div>
 ${ratingsRow(n)}
 <div class="food"><span class="ico">${t.ico}</span><div><b>Eat with: ${W[n].food}</b><span>${t.foodWhy}</span></div></div>
</div></div>`}});
window.__gl=glassIcoBig;
const votePage=n=>({id:'w'+n+'-vote',act:W[n].act,wine:n,poll:'like:'+n,host:`Phones out. Everybody taste first, then I'll hit Start. Thirty seconds, or until everyone's locked in.`});
const wine=n=>{add(meet(n));add(story(n));add(taste(n));add(votePage(n))};
const actSlide=(id,act,k,title,lead,ws,photo,box,done,hi)=>add({id,act,map:{box,cur:0,done,hi},host:HOST[id],html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;gap:30px;min-height:0"><div><div class="kick">${k}</div><h1 class="big">${title}</h1></div><p class="lead">${lead}</p>
 <div class="wl fit">${ws.map(n=>`<div><span class="n">${n}</span><span><b>${W[n].short}</b><span>${W[n].where}</span></span></div>`).join('')}</div></div>
 <div style="display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:34px;min-height:0">${pol(photo[0],photo[1],'--r:2deg;margin:0 10px')}${MAPSLOT('')}</div></div>`});

/* ---------- the running order ---------- */
add({id:'welcome',act:0,poll:'test',welcome:true,host:HOST.welcome});

add({id:'cover',act:0,host:HOST.cover,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;justify-content:center;gap:40px">
 <div><div class="kick">Christmas Eve 2026</div><h1 class="big">The Italian<br>Wine Wars</h1></div>
 <p class="lead">France vs. Italy. Eleven wines. One family. Zero chill.</p>
 <div class="acts"><div><b>5</b>Bubbles</div><div><b>2</b>Whites</div><div><b>4</b>Reds</div></div></div>
 <div class="stack">${pol('champagne','Champagne','left:0;top:2%;--r:-5deg')}${pol('sangimignano','San Gimignano','right:0;top:24%;--r:4deg')}${pol('langhe','Barolo','left:8%;top:46%;--r:-2deg')}</div></div>`});

add({id:'opening',act:0,map:{box:boxFor(['lp','sg','ea','nf','paris','rome'],200),cur:0,done:0,hi:['Toscana','Lombardia']},host:HOST.opening,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;gap:34px;min-height:0">
 <div><div class="kick">How we got here</div><h1 class="h1">Our summer in Italy</h1></div>
 <p class="lead">Matt and I. Tuscany and Lombardy. A few extra pounds and a slightly unhinged obsession.</p>
 <ul class="pts fit"><li>Every year we build a tasting around somewhere we traveled.</li><li>Italy has <b>rules for everything</b>: where, which grape, how long, what to call it.</li><li>Some of its greatest wines exist because somebody looked at the rules and said: <b>nah</b>.</li><li>Tonight you drink the wines from those stories.</li></ul></div>
 <div style="display:grid;grid-template-rows:minmax(0,1.1fr) minmax(0,1fr);gap:34px;min-height:0">${pol('tuscany','Tuscany, this summer','--r:2deg;margin:0 10px')}${MAPSLOT('Tuscany + Lombardy')}</div></div>`});

actSlide('act1',1,'Act I','Bubbles','France shows off. Italy tries to keep up. You decide who wins.',[1,2,3,4,5],['champagne','Champagne'],boxFor(['lp','nf','gb','paris'],200),0,['Champagne','Veneto','Lombardia']);
[1,2,3,4,5].forEach(wine);
add({id:'r1-rank',act:1,rank:'sparkling',host:HOST['r1-rank']});
add({id:'r1-best',act:1,poll:'cat:sparkling',host:HOST['r1-best']});

actSlide('act2',2,'Act II','Whites','One wine so old Dante wrote about it. One so popular your local restaurant pours it by the gallon.',[6,7],['sangimignano','San Gimignano'],boxFor(['mn','aa','venice','florence'],160),5,['Toscana','Trentino-Alto Adige']);
[6,7].forEach(wine);
add({id:'r2-rank',act:2,rank:'white',host:HOST['r2-rank']});
add({id:'r2-best',act:2,poll:'cat:white',host:HOST['r2-best']});

actSlide('act3',3,'Act III','Reds','The Medici, a chainsaw, and a "table wine" that beat the world.',[8,9,10,11],['chianti','Chianti'],boxFor(['ea','rm','al','sg','florence'],170),7,['Toscana','Piemonte']);
[8,9,10,11].forEach(wine);
add({id:'r3-rank',act:3,rank:'red',host:HOST['r3-rank']});
add({id:'r3-best',act:3,poll:'cat:red',host:HOST['r3-best']});

add({id:'final-rank',act:4,rank:'all',host:HOST['final-rank']});
add({id:'final-best',act:4,poll:'overall',host:HOST['final-best']});
add({id:'toast',act:4,map:{box:boxFor(['lp','sg','ea','nf','paris'],230),cur:0,done:11,hi:['Champagne','Veneto','Lombardia','Toscana','Trentino-Alto Adige','Piemonte']},host:HOST.toast,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;justify-content:center;gap:40px">
 <div><div class="kick">The final toast</div><h1 class="h1">To the rule-followers, the rule-breakers, and the guy with the chainsaw</h1></div>
 <p class="lead">Some great wines protect what works. Some borrow a good idea. Some come from someone who decided they could do better.</p>
 <p class="big" style="color:var(--gold);font-size:120px">Salute! Merry Christmas!</p></div>
 <div style="display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:34px;min-height:0">${pol('bolgheri','Bolgheri','--r:-2deg;margin:0 10px')}${MAPSLOT('Our route tonight')}</div></div>`});
