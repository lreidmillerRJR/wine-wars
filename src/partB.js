/* ---------- steps ---------- */
const HOST=/*HOST*/{};
const S=[];const add=o=>S.push(o);
const RG={lp:['Champagne'],dm:['Champagne'],nf:['Veneto'],gb:['Lombardia'],bp:['Lombardia'],mn:['Toscana'],aa:['Trentino-Alto Adige'],rm:['Toscana'],al:['Toscana'],ea:['Piemonte'],sg:['Toscana']};

/* real photos: your own img/<key>.jpg wins; otherwise Wikimedia Commons; if both fail, an illustration shows */
const PH={pour:['','','champagne'],dante:['Portrait_de_Dante.jpg','Sandro Botticelli','sangim'],ustuscany:['','','tuscany'],us:['','','tuscany'],mesnil:['Clos_du_Mesnil_20111029.jpg','Tomas e','champagne'],siena:['Piazza_del_Campo_2014_01.jpg','Perituss','sangim'],orcia:["Per_le_trade_della_Val_d’Orcia.jpg",'Francesca Franchini','tuscany'],cellar:['Champagne_Ruinart_caves_6.jpg','G.Garitan','champagne'],caldaro:['Kalterer_See,_Lago_di_Caldaro_-_panoramio.jpg','qwesy qwesy','adige'],langheaut:['Near_Mount_Lupo._Langhe._Italy.jpg','Ida Astrid','langhe'],florence:['Florence_panorama_as_seen_from_The_Piazza_Michelangelo.jpg','Ray in Manila','tuscany'],sunset:["Val_d'Orcia_Sunset_(52607473379).jpg",'kuhnmi','tuscany'],tuscany:["Le_verdi_colline_della_Val_d'Orcia.jpg",'PROPOLI87','tuscany'],champagne:['Champagne_Vineyards.jpg','Rob & Lisa Meehan','champagne'],cotedesblancs:['Vigne_Champagne-001.jpg','','champagne'],prosecco:['Prosecco_vineyards.jpg','John W. Schulze','prosecco'],iseo:['Monte_Isola_at_Lake_Iseo.jpg','','iseo'],franciacorta:['Vigneti_di_Adro.jpg','','iseo'],sangimignano:['Panorama_San_Gimignano.jpg','WikiRomaWiki','sangim'],adige:['Tramin_vom_Weinberg.jpg','','adige'],chianti:['Vineyard_in_Chianti_Tuscany.jpg','Jason Parrish','chianti'],montalcino:['MontalcinoPanorama.JPG','LigaDue','montalcino'],langhe:['Barolo_-_view_from_La_Morra_in_Piemonte,_Italy.jpg','','langhe'],bolgheri:['Cipressibolgheri.jpg','','bolgheri']};
const commons=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=1400';
function pol(k,cap,style){const p=PH[k];const c=p[0]?commons(p[0]):'';
 return `<figure class="pol" style="${style||''}"><div class="pimg">${SC[p[2]]()}<img class="ph" alt="" src="img/${k}.jpg" data-c="${c}" onload="this.classList.add('on');${p[0]?`this.parentNode.querySelector('.cred').textContent='${esc(p[1]?p[1]+' / ':'')}Wikimedia Commons'`:''}" onerror="if(this.dataset.c){this.src=this.dataset.c;this.dataset.c=''}else this.remove()"><span class="cred"></span></div><figcaption>${cap}</figcaption></figure>`}
const MAPSLOT=tag=>`<div class="mapcard" data-map>${tag?`<span class="tag">${tag}</span>`:''}<svg class="loc" viewBox="${LOCBOX.join(' ')}" aria-hidden="true"></svg></div>`;
const LOCBOX=[150,90,720,860];

/* the eleven wines, written for a TV across the room: short, punchy, one idea per card */
const T={
1:{head:"It's Christmas. We start in France.",where:'Laurent-Perrier · Champagne',photo:['champagne','Hautvillers, Champagne'],box:[['lp','reims','paris'],160],
 grape:'Chardonnay + Pinot Noir',style:'Vintage Champagne',tale:'Every year we open with Champagne, and this is a serious one. A surprise: <b>Pinot Noir is a red grape</b>. The color lives in the skins, so press it gently and the juice runs clear. Tonight this glass is <b>the benchmark</b> Italy has to beat.',
 facts:[['2018','Every grape picked in one great year. Most Champagne mixes years.'],['7 yrs','In the cellar before release. The rule for vintage is only three.'],['1812','The year Laurent-Perrier was founded.']],
 note:['Fun fact','Early Champagne bottles exploded in the cellar. Monks called it the devil\'s wine.'],
 ico:'🥔',foodWhy:'Salt makes the wine taste fruitier and softer. The bubbles scrub the grease off your tongue, so every chip tastes like the first.'},
2:{head:'Same year. Totally different.',where:'Delamotte · Côte des Blancs, Champagne',photo:['cotedesblancs','The Côte des Blancs'],box:[['dm','lp'],110],
 grape:'Chardonnay only',style:'Blanc de Blancs Champagne',tale:'Same year as wine 1, same region, same method. One change: this is made <b>only from Chardonnay</b>, a white grape. Next to wine 1, you\'ll taste what the red grape added.',
 facts:[['1760','Delamotte was founded. One of the oldest Champagne houses.'],['Chalk','The soil under these vines. It soaks up water like a sponge for dry summers.'],['Blanc de Blancs','French for "white from whites." Only white grapes allowed.']],
 note:['Two wineries, one owner','Delamotte and Laurent-Perrier are separate wineries. Laurent-Perrier bought Delamotte in the late 1980s, but each still makes its own wine.'],
 ico:'🧀',foodWhy:'The cheese is salty and nutty. It softens the wine\'s sharp lemon edge and brings out its toasty, nutty side.'},
3:{head:'Ciao, Prosecco.',where:'Nino Franco · Valdobbiadene, Veneto',photo:['prosecco','Valdobbiadene'],box:[['nf','venice'],160],mini:'tank',
 grape:'Glera',style:'Prosecco Superiore DOCG',tale:'This is <b>Italy\'s most famous bubbly</b>: fresh, fruity and fun. But it was <b>never a real rival to Champagne</b>. It\'s lighter and simpler, and most Prosecco costs about $15. To truly take on France, Italy needed another plan.',
 facts:[['Glera','The grape in every Prosecco. It used to have a different name.'],['1979','The year Rustico switched to tanks. Before that, it got its bubbles in the bottle.'],['1919','Nino Franco was founded. One of the oldest Prosecco wineries.']],
 note:['Fun fact','The grape used to be called Prosecco. In 2009 Italy renamed it so only Italy could use the name.'],
 ico:'🫒',foodWhy:'Salty olives make the wine taste rounder and fruitier, and the bubbles rinse the oil away. It\'s happy hour in Venice.'},
4:{head:'The count at the piano',where:'Berlucchi · Franciacorta, Lombardy',photo:['us','Matt and me in Franciacorta, this summer'],box:[['gb','milan','iseo'],150],
 grape:'Chardonnay + Pinot Noir',style:'Franciacorta DOCG',tale:'This winery started <b>Italy\'s answer to Champagne</b>. In the 1950s a young winemaker named Franco Ziliani found <b>Count Guido Berlucchi</b> at his piano, and talked him into making bubbly the French way, bottle by bottle, right here in Lombardy.',
 facts:[['Same winery','We\'re drinking wine from the very winery in this story. Still making wine in the very same spot.'],['3,000','Bottles in the very first batch. Now it\'s a whole region.'],['Extra Brut','Very dry. Almost no sugar added.']],
 note:['Why the name \'61?','It\'s named for 1961, the year Berlucchi made its first successful bottles. This wine was made much more recently.'],
 ico:'🥓',foodWhy:'Salty, fatty ham makes a very dry wine taste softer and fruitier. The bubbles cut right through the fat.'},
5:{head:'Italy stops copying',where:'Barone Pizzini · Franciacorta, Lombardy',photo:['franciacorta','Franciacorta vineyards'],box:[['bp','gb','iseo'],95],
 grape:'Chardonnay only',style:'Franciacorta Satèn DOCG',tale:'Once Italy proved it could match Champagne, it invented something of its own: <b>Satèn, from the word for satin</b>. Gentler bubbles make it feel creamy instead of fizzy.',
 facts:[['2 yrs','Minimum time resting on the yeast before release.'],['1978','The first Satèn-style bubbly, made by Ca\' del Bosco. Italy\'s own invention.'],['1995','Franciacorta claimed the name Satèn. Nobody else in the world can use it.']],
 note:['Same grape','Wine 2 was also all Chardonnay. Same grape, two countries, two very different wines.'],
 ico:'🍞',foodWhy:'Creamy cheese meets creamy bubbles. The wine\'s acidity keeps the richness from feeling heavy.'},
6:{head:'The wine of the towers',where:'Montenidoli · San Gimignano, Tuscany',photo:['sangimignano','San Gimignano'],box:[['mn','florence','siena'],125],
 grape:'Vernaccia',style:'Dry white, DOCG',tale:'One of Italy\'s oldest famous whites, from the medieval town of towers. Around 1310, <b>Dante</b>, Italy\'s greatest poet, wrote about it in his masterpiece, the Divine Comedy. A pope loved eels soaked in Vernaccia so much that Dante put him in Purgatory for gluttony. Readers 700 years ago needed no explanation: <b>everyone knew this wine</b>.',
 facts:[['1200s','Already traded across Italy, a century before Dante.'],['1966','The first wine in Italy to get official protection.'],['14','Towers still standing. Rich families built them to show off.']],
 note:['Fun fact','In the 1400s the town hired official tasters to pick the best Vernaccia for important guests.'],
 ico:'🧀',foodWhy:'Sheep\'s milk cheese from the same hills. Its salt brings out the wine\'s fruit, and the wine\'s crispness cleans up the richness.'},
7:{head:'Same grape. One big idea.',where:'Santa Margherita · northeastern Italy',photo:['adige','Alto Adige'],box:[['aa','venice'],170],mini:'pinot',
 grape:'Pinot Grigio',style:'Crisp dry white, DOC',tale:'The wine that made <b>Italian white famous in America</b>. Santa Margherita pulled the juice off the grape skins right away, making a wine that was pale, crisp and light. The world loved it, and nearly every Pinot Grigio since copies the idea.',
 facts:[['Grigio','Italian for grey. The grapes have pinkish-grey skins.'],['No oak','Made in steel tanks. Clean and fresh, nothing heavy.'],['1961','Released the same year Berlucchi made wine 4.']],
 note:['The copper version','Leave the juice on the skins and Pinot Grigio turns copper. Italians call it ramato.'],
 ico:'🍤',foodWhy:'Like a squeeze of lemon. The wine\'s acidity makes sweet shrimp taste brighter, and nothing in it overpowers delicate seafood.'},
8:{head:'The Medici, the rooster and Sangiovese',where:'Rocca di Montegrossi · Chianti Classico',photo:['chianti','The Chianti hills'],box:[['rm','florence','siena'],125],
 grape:'Sangiovese',style:'Chianti Classico DOCG',tale:'Chianti is Tuscany\'s most famous red. In 1716 the <b>Medici</b>, the super-rich banking family that ruled Florence and Tuscany for 300 years, drew Chianti\'s borders. One of the first wine laws in the world.',
 facts:[['92%','Sangiovese, Tuscany\'s main red grape. The rest: two old local grapes.'],['Tannin','That drying grip on your gums. It comes from the grape skins.'],['1800s','Baron Ricasoli picked Chianti\'s grapes. This owner is his descendant.']],
 note:['Why a black rooster?','Florence and Siena both wanted these hills. Legend says each sent a rider at the rooster\'s first crow, and the border would be wherever they met. Florence starved its rooster so it crowed hours early, and won most of Chianti.'],
 ico:'🍄',foodWhy:'Earthy mushrooms bring out the earthy side of Sangiovese, and the wine\'s acidity cuts through the buttery toast.'},
9:{head:'Same grape. Way more patience.',where:'Altesino · Montalcino, Tuscany',photo:['montalcino','Montalcino'],box:[['al','siena'],125],
 grape:'Sangiovese',style:'Brunello di Montalcino DOCG',tale:'Same grape as wine 8, from a hilltop town further south, with a lot more patience. <b>Brunello isn\'t a different grape</b>: it\'s just the local name for Sangiovese here. Altesino is known for elegant Brunello, and 2021 was a beautifully balanced year.',
 facts:[['100%','Sangiovese. Nothing else allowed. Wine 8 was 92%.'],['2 yrs','Minimum in oak barrels. Deeper, softer flavor.'],['5 yrs','Before it can be sold. Ours waited until 2026.']],
 note:['Where it started','In 1888 the Biondi-Santi family made the vintage considered the birth of modern Brunello.'],
 ico:'🧀',foodWhy:'The salt and fat in aged cheese soften the wine\'s grip, so the fruit tastes bigger. A big wine needs a big cheese.'},
10:{head:'The chainsaw',where:'Elio Altare · La Morra, Piedmont',photo:['langhe','Barolo, seen from La Morra'],box:[['ea','turin'],150],
 grape:'Nebbiolo (new grape)',style:'Barolo DOCG, Piedmont',tale:'Now we <b>leave Tuscany</b> and head northwest to <b>Piedmont</b>, near the Alps. New region, <b>new grape</b>: no more Sangiovese. This is <b>Nebbiolo</b>, the grape of Barolo, the King of Wines. Elio Altare wanted to age it in small French barrels instead of his father\'s giant old ones. So he took a chainsaw to them, and was disinherited. <b>He made this bottle.</b>',
 facts:[['Pale','Nebbiolo looks light in the glass. Then it hits with huge grip.'],['1983','The year Elio took a chainsaw to his father\'s barrels.'],['3 yrs','Minimum aging before any Barolo can be sold.']],
 note:['The Barolo Boys','Elio and his rebel friends got a nickname. The traditionalists did not mean it kindly.'],
 ico:'🍄',foodWhy:'Truffles and Nebbiolo both smell earthy, like a forest floor. Together the wine tastes rounder and the grip feels softer.'},
11:{head:'The "table wine" that beat the world',where:'Tenuta San Guido · Bolgheri',photo:['bolgheri','The road to Bolgheri'],box:[['sg','florence'],120],mini:'ladder',
 grape:'Cabernet Sauvignon + Merlot',style:'Super Tuscan, Toscana IGT',tale:'Back to Tuscany, this time the coast. This wine comes from <b>Tenuta San Guido</b>, home of Sassicaia: the "table wine" that beat the world and started the <b>Super Tuscans</b>. Guidalberto is their second red, made from two French grapes.',
 facts:[['60/40','The split: mostly Cabernet Sauvignon, the rest Merlot.'],['2000','The first vintage of Guidalberto.'],['$350','What its famous big sibling, Sassicaia, costs. Ours is about a fifth.']],
 note:['The little sibling','Sassicaia is built to age for decades. Guidalberto is softer and ready to drink now.'],
 ico:'🥩',foodWhy:'Rosemary brings out the herbal side of Cabernet, and the beef softens the wine\'s grip so it tastes smoother.'}
};
[1,2,3,4,5].forEach(n=>W[n].act=1);[6,7].forEach(n=>W[n].act=2);[8,9,10,11].forEach(n=>W[n].act=3);
const mapFor=(n)=>({box:boxFor(...T[n].box),cur:n,done:n-1,hi:RG[W[n].pin]});

function ratingsRow(n){const r=W[n].rt;
 if(!r||(!r.critics?.length&&!r.viv))return `<p class="rnote">No published scores yet. You're the critics tonight.</p>`;
 const b=(r.critics||[]).map(([c,p])=>`<div class="badge"><b>${p}</b><span>${esc(CRITIC[c]||c)}</span></div>`).join('');
 const v=r.viv?`<div class="badge viv"><b>${r.viv[0].toFixed(1)}</b><span class="stars">${'★'.repeat(Math.round(r.viv[0]))}${'☆'.repeat(5-Math.round(r.viv[0]))}</span><span>Vivino${r.viv[1]?' · '+esc(r.viv[1]):''}</span></div>`:'';
 return `<div><div class="sub3">What the pros (and the internet) say <button class="scbtn" data-sc="${n}" type="button">How to read these</button></div><div class="rate">${b}${v}</div>${r.note?`<p class="rnote" style="margin-top:8px">${esc(r.note)}</p>`:''}</div>`}

/* slide templates */
const meet=n=>({id:'w'+n+'-story',act:W[n].act,wine:n,map:mapFor(n),host:HOST['w'+n+'-story'],html:()=>{const t=T[n];return `
<div class="grid meet"><div class="l">
 <div><div class="kick">Wine ${n} of 11${ruleTag(n)}</div><h1 class="h1 fit" style="max-height:210px">${t.head}</h1><p class="where">${t.where}</p></div>
 <div class="bx"><div><small>The grape</small><b>${t.grape}</b></div><div><small>The style</small><b>${t.style}</b></div></div>
 <p class="tale fit">${t.tale}</p>
</div><div class="r">${pol(t.photo[0],t.photo[1])}${MAPSLOT(W[n].c==='fr'?'France':'Italy')}</div></div>`}});
const story=n=>({id:'w'+n+'-facts',act:W[n].act,wine:n,host:HOST['w'+n+'-facts']||`(Keep telling the story from the last slide.)`,html:()=>{const t=T[n];return `
<div class="grid story"><div><div class="kick">Wine ${n} · The story</div><h2 class="h2">${W[n].short}</h2></div>
 <div class="stats">${t.facts.map(([b,s],i)=>`<div class="stat" style="--r:${[-1.5,1,-.5][i]}deg;--fs:${b.length>7?72:b.length>5?92:112}px"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
 <div class="lower${t.mini?'':' wide'}"><div class="note fit"><b>${t.note[0]}</b>${t.note[1]}</div>${t.mini?`<div class="mini fit"><div class="mz">${MINI[t.mini]}</div></div>`:''}</div></div>`}});
const glassIcoBig=n=>{const c=n>=8?'#8a1c2a':n>=6?'#efe0a0':'#ecc96f';return `<svg class="gbig" viewBox="0 0 22 34" aria-hidden="true"><path d="M3 2h16c0 9-2 14-8 15C5 16 3 11 3 2z" fill="${c}" stroke="#f7ede0" stroke-width=".8"/><path d="M11 17v12M5 31h12" stroke="#f7ede0" stroke-width=".8" fill="none" stroke-linecap="round"/></svg>`};
/* price per bottle, from the invoices (line total for 2 bottles, halved) */
const PRICE={1:107.59,2:130.17,3:23.97,4:31.99,5:52.75,6:30.99,7:29.99,8:28.99,9:54.93,10:79.94,11:76.03};
const taste=n=>({id:'w'+n+'-glass',act:W[n].act,wine:n,host:n===1?`Everybody taste.\n\n(Tap "How to read these" next to the scores.)\n\n${HOST.scores.replace("Quick lesson before we pour.","Quick lesson on these scores.")}`:`Everybody taste.`,html:()=>{const t=T[n];return `
<div class="grid taste"><div class="bot">${PRICE[n]?`<div class="ptag" aria-hidden="true"><b>$${Math.round(PRICE[n])}</b><span>a bottle</span></div><button class="prbtn" data-pr type="button">$ Price</button>`:''}<img alt="${esc(W[n].short)} bottle" src="img/bottle${n}.png" onerror="this.replaceWith(document.createRange().createContextualFragment(window.__gl(${n})))"></div>
<div class="tr fit"><div><div class="kick">Wine ${n} · In your glass</div><h2 class="h2">${W[n].name}</h2></div>
 <div><div class="sub3">Look for</div><div class="chips">${W[n].taste.map(x=>`<span class="chip">${x}</span>`).join('')}</div></div>
 ${ratingsRow(n)}
 ${labelRow(n)}
 <div class="food"><span class="ico">${t.ico}</span><div><b>Eat with: ${W[n].food}</b><span>${t.foodWhy}</span></div></div>
</div></div>`}});
window.__gl=glassIcoBig;
const votePage=n=>({id:'w'+n+'-vote',act:W[n].act,wine:n,poll:'like:'+n,host:`Phones out. Everybody taste first, then I'll hit Start. Take your time. You can change your vote until I hit Reveal.`});
const wine=n=>{add(meet(n));add(story(n));add(taste(n));add(votePage(n))};
const actSlide=(id,act,k,title,lead,ws,photo,box,done,hi)=>add({id,act,map:{box,cur:0,done,hi},host:HOST[id],html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;gap:30px;min-height:0"><div><div class="kick">${k}</div><h1 class="big">${title}</h1></div><p class="lead">${lead}</p>
 <div class="wl fit">${ws.map(n=>`<div><span class="n">${n}</span><span><b>${W[n].short}</b><span>${W[n].where}</span></span></div>`).join('')}</div></div>
 <div style="display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:34px;min-height:0">${pol(photo[0],photo[1],'--r:2deg;margin:0 10px')}${MAPSLOT('')}</div></div>`});

/* ---------- the running order ---------- */
add({id:'welcome',act:0,poll:'test',welcome:true,host:HOST.welcome});

add({id:'cover',act:0,host:HOST.cover,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;justify-content:center;gap:40px">
 <div><div class="kick">Christmas Eve 2026</div><h1 class="big">The Rule<br>Breakers</h1><div class="kick" style="margin-top:22px;font-size:58px;letter-spacing:.03em;line-height:1.1">A Night of Italian Wine</div></div>
 <p class="lead">Eleven wines and the people who broke the rules to make them. We start with Champagne, because we love it.</p>
 <div class="acts"><div><b>5</b>Bubbles</div><div><b>2</b>Whites</div><div><b>4</b>Reds</div></div></div>
 <div class="stack">${pol('mesnil','Le Mesnil, Champagne','left:0;top:2%;--r:-5deg')}${pol('siena','Siena','right:0;top:24%;--r:4deg')}${pol('orcia','Val d\'Orcia, Tuscany','left:8%;top:46%;--r:-2deg')}</div></div>`});

add({id:'opening',act:0,map:{box:boxFor(['lp','sg','ea','nf','paris','rome'],200),cur:0,done:0,hi:['Toscana','Lombardia']},host:HOST.opening,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;gap:34px;min-height:0">
 <div><div class="kick">How we got here</div><h1 class="h1">Our summer in Italy</h1></div>
 <ul class="pts fit"><li>Every year we build a tasting around somewhere we traveled.</li><li>Italy has <b>strict rules</b> for its wine.</li><li>Some of its greatest wines exist because somebody decided to <b>break those rules</b>.</li><li>Tonight you drink the wines from those stories.</li></ul></div>
 <div style="display:grid;grid-template-rows:minmax(0,1.1fr) minmax(0,1fr);gap:34px;min-height:0">${pol('ustuscany','Matt and me in Tuscany, this summer','--r:2deg;margin:0 10px')}${MAPSLOT('Tuscany + Lombardy')}</div></div>`});

const vBand=v=>v>=4.2?4:v>=3.8?3:v>=3.5?2:1, cBand=p=>p>=95?4:p>=90?3:p>=85?2:1;
function scoresHTML(n){const r=n?(W[n].rt||{}):{},cs=r.critics||[],vb=r.viv?vBand(r.viv[0]):0;
 const band=(k,lab,txt,mark)=>`<div class="band b${k}${mark?' hit':''}"><b>${lab}</b><span>${txt}</span>${mark?`<em class="pin">${mark}</em>`:''}</div>`;
 const cm=k=>{const p=cs.filter(([,x])=>cBand(x)===k).map(([,x])=>x);return p.length?p.join(' · '):''};
 const vm=k=>vb===k?r.viv[0].toFixed(1)+' ★':'';
 return `<div class="grid scores"><div><div class="kick">${n?`Wine ${n} · ${esc(W[n].short)}`:'Before we start'}</div><h1 class="h1">${n?'Where this bottle lands':'How to read the scores'}</h1></div>
 <div class="scl"><div class="sc"><h3>Vivino <small>regular people, 1 to 5 stars</small></h3>
  ${band(4,'4.2+','Excellent. Top few percent of all wines.',vm(4))}
  ${band(3,'3.8 - 4.1','Very good. Better than most.',vm(3))}
  ${band(2,'3.5 - 3.7','Average. Perfectly fine, nothing special.',vm(2))}
  ${band(1,'Under 3.5','Below average.',vm(1))}</div>
 <div class="sc"><h3>Critics <small>the pros, out of 100</small></h3>
  ${band(4,'95 - 100','A classic. Once in a lifetime.',cm(4))}
  ${band(3,'90 - 94','Outstanding.',cm(3))}
  ${band(2,'85 - 89','Very good.',cm(2))}
  ${band(1,'80 - 84','Good. Average.',cm(1))}</div></div>
 <p class="snote">${n&&!cs.length?'No critic scores for this one. Critics barely bother with it.':'Critics really only use 80 to 100. So a 90 is a great score, not just okay.'}</p></div>`}
window.__scores=scoresHTML;
actSlide('act1',1,'Act I','Bubbles','Two Champagnes we love, the style the world measures bubbles against. Then three Italian bubblies, each with its own answer.',[1,2,3,4,5],['pour','First, the Champagne'],boxFor(['lp','nf','gb','paris'],200),0,['Champagne','Veneto','Lombardia']);
[1,2].forEach(wine);
add({id:'italy',act:1,map:{box:boxFor(['nf','gb','milan','venice'],170),cur:0,done:2,hi:['Veneto','Lombardia']},host:HOST.italy,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;gap:34px;min-height:0">
 <div><div class="kick">Act I, part two</div><h1 class="h1">Now, Italy</h1></div>
 <ul class="pts fit"><li>Italy has made wine for <b>thousands of years</b>. The Romans, the monks, and the Medici, the banking family that ruled Florence.</li><li>But France made bubbles famous. Champagne became the drink of every celebration.</li><li>Italy answered two ways. First: <b>do it our own way</b>. Prosecco. (Wine 3)</li><li>Then: <b>beat France at its own game</b>. Franciacorta, made the French way. (Wines 4 and 5)</li></ul></div>
 <div style="display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:34px;min-height:0">${pol('florence','Florence, home of the Medici','--r:2deg;margin:0 10px')}${MAPSLOT('Veneto + Lombardy')}</div></div>`});
/* each Italian wine's part in the rules story */
const RULE={3:['mk','Rule maker'],5:['mk','Rule maker'],6:['mk','Rule maker'],8:['mk','Rule maker'],9:['bk','By the book'],4:['br','Rule breaker'],7:['br','Rule breaker'],10:['br','Rule breaker'],11:['br','Rule breaker']};
const ruleTag=n=>RULE[n]?`<span class="rtag ${RULE[n][0]}">${RULE[n][1]}</span>`:'';
/* which label each bottle carries: tier 0 DOCG, 1 DOC, 2 IGT, 3 Vino; null = French AOC */
const LBL={3:[0,'Prosecco Superiore DOCG'],4:[0,'Franciacorta DOCG'],5:[0,'Franciacorta DOCG'],6:[0,'Vernaccia di San Gimignano DOCG'],7:[1,'Valdadige DOC'],8:[0,'Chianti Classico DOCG'],9:[0,'Brunello di Montalcino DOCG'],10:[0,'Barolo DOCG'],11:[2,'Toscana IGT']};
const TIERS=[['DOCG','The strictest rulebook, plus an official tasting panel.',[3,4,5,6,8,9,10]],['DOC','A protected place with its own rulebook.',[7]],['IGT','Named region, flexible rules. Where the rebels live.',[11]],['Vino','Basic table wine. Almost no rules. A legend started here (wine 11).',[]]];
function labelsHTML(n){const L=n?LBL[n]:null,fr=L&&L[0]===null;
 const tiers=TIERS.map(([b,t,ws],k)=>{const hit=L&&(fr?k<2:L[0]===k);return `<div class="lv lv${k}${hit?' hit':''}" style="width:${[82,88,94,100][k]}%"><b>${b}</b><span>${t}</span>${n?(hit?`<em class="pin">${fr?'≈ AOC':esc(L[1].replace(/ (DOCG|DOC|IGT)$/,''))}</em>`:''):`<em>${ws.map(w=>`<i>${w}</i>`).join('')}</em>`}</div>`}).join('');
 const note=!n?'The labels measure rules, not quality. Some of Italy\'s best wines sit near the bottom.':fr?'Champagne is French, so it uses France\'s system: AOC. It works like Italy\'s DOC and DOCG: a protected place with strict rules.':L[0]===2?'Low on the ladder because it broke the grape rules, not because it\'s worse. Its big sibling Sassicaia started at the very bottom.':L[0]===1?'Protected place and rules, one step below the strictest tier.':'The top tier: strict rules, tested and approved by an official panel.';
 return `<div class="grid labels"><div><div class="kick">${n?`Wine ${n} · ${esc(W[n].short)}`:'Italian wine labels, decoded'}</div><h1 class="h1">${n?'Where this label sits':'What DOCG means'}</h1></div>
 <div class="pyr${n?' pick':''}">${tiers}</div>
 <p class="snote">${note}</p></div>`}
window.__labels=labelsHTML;
function labelRow(n){const L=LBL[n];if(!L)return '';return `<div><div class="sub3">On the label <button class="scbtn" data-lb="${n}" type="button">Where it sits</button></div><div class="rate"><div class="badge lbl"><b>${L[0]===null?'AOC':TIERS[L[0]][0]}</b><span>${esc(L[1])}</span></div></div></div>`}
add({id:'rules',act:1,host:HOST.rules,html:()=>`
<div class="grid cover" style="grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr)"><div style="display:flex;flex-direction:column;gap:30px;min-height:0">
 <div><div class="kick">Before the Italian wines</div><h1 class="h1">First, the rules</h1></div>
 <ul class="pts fit"><li>In <b>1963</b> Italy passed a national wine law, to protect its famous wines from cheap fakes.</li><li>Each famous wine got a rulebook: <b>where</b> the grapes grow, <b>which grapes</b>, <b>how long</b> it ages, even <b>how much</b> fruit each vineyard can grow.</li><li>Follow the rules and you earn the famous name on your label.</li><li>Break them, and by law your wine is plain <b>"table wine"</b>.</li></ul></div>
 <div class="rcard"><h3>Tonight, watch for</h3>
  <div class="rg"><span class="rtag mk">Rule makers</span><p>Wines 3, 5, 6 and 8. They wrote or won the rules.</p></div>
  <div class="rg"><span class="rtag bk">By the book</span><p>Wine 9. Some of the strictest rules in Italy.</p></div>
  <div class="rg"><span class="rtag br">Rule breakers</span><p>Wines 4, 7, 10 and 11. They broke the law or the family tradition.</p></div></div></div>`});
add({id:'labels',act:1,host:HOST.labels,html:()=>labelsHTML(0)});
[3,4,5].forEach(wine);
add({id:'r1-best',act:1,poll:'cat:sparkling',host:HOST['r1-best']});
add({id:'r1-rank',act:1,rank:'sparkling',host:HOST['r1-rank']});

actSlide('act2',2,'Act II','Whites','One wine so old Dante wrote about it. One so popular your local restaurant pours it by the gallon.',[6,7],['dante','Dante, who wrote about wine 6'],boxFor(['mn','aa','venice','florence'],160),5,['Toscana','Trentino-Alto Adige']);
[6,7].forEach(wine);
add({id:'r2-best',act:2,poll:'cat:white',host:HOST['r2-best']});
add({id:'r2-rank',act:2,rank:'white',host:HOST['r2-rank']});

actSlide('act3',3,'Act III','Reds','The Medici, a chainsaw, and a "table wine" that beat the world.',[8,9,10,11],['langheaut','The Langhe in autumn'],boxFor(['ea','rm','al','sg','florence'],170),7,['Toscana','Piemonte']);
[8,9,10].forEach(wine);
add(meet(11));
add({id:'supertuscan',act:3,wine:11,map:{box:boxFor(['sg','florence','rm','al'],140),cur:0,done:10,hi:['Toscana']},host:HOST.supertuscan,html:()=>`
<div class="grid cover" style="grid-template-columns:minmax(0,1.55fr) minmax(0,.6fr)"><div style="display:flex;flex-direction:column;gap:26px;min-height:0">
 <div><div class="kick">Wine 11 · the backstory</div><h1 class="h1">What's a Super Tuscan?</h1></div>
 <ul class="pts fit"><li>Tuscany's rules said a top red had to be mostly <b>Sangiovese</b>, the local grape.</li><li><b>1968</b>: a marquis (an Italian nobleman, one rank above a count) on the coast released <b>Sassicaia</b>, made from French Cabernet. Wrong grape, so it had to be labeled <b>"table wine"</b>.</li><li><b>1978</b>: in a blind tasting in London, it <b>beat the best Cabernets in the world</b>. Overnight, a "table wine" was one of the most wanted wines on earth.</li><li>Others copied the idea. The world called them <b>Super Tuscans</b>, and collectors pay hundreds of dollars a bottle.</li></ul>
 <div class="why" style="font-size:36px;padding:22px 32px"><b>Low label, not low quality <button class="scbtn dk" data-lb="11" type="button">See where IGT sits</button></b>Italy's labels measure whether you followed the rules, not how good the wine is. In 1992 Italy finally gave them their own label: IGT.</div></div>
 <div style="display:grid;grid-template-rows:minmax(0,1fr);min-height:0">${MAPSLOT('Bolgheri')}</div></div>`});
add({id:'stprices',act:3,wine:11,host:HOST.stprices,html:()=>`
<div class="grid prices"><div><div class="kick">Super Tuscans</div><h1 class="h1">The famous ones, and what they cost</h1></div>
 <div class="prl"><div class="pr"><div class="pn"><b>Masseto</b><span>100% Merlot · since 1986</span></div><div class="pb"><i style="width:100%"></i><em>$1,000+</em></div></div><div class="pr"><div class="pn"><b>Solaia</b><span>Antinori · since 1978</span></div><div class="pb"><i style="width:45%"></i><em>about $450</em></div></div><div class="pr"><div class="pn"><b>Sassicaia</b><span>The first · since 1968</span></div><div class="pb"><i style="width:35%"></i><em>about $350</em></div></div><div class="pr"><div class="pn"><b>Ornellaia</b><span>Bolgheri · since 1985</span></div><div class="pb"><i style="width:30%"></i><em>about $300</em></div></div><div class="pr"><div class="pn"><b>Tignanello</b><span>Antinori · since 1971</span></div><div class="pb"><i style="width:18%"></i><em>about $175</em></div></div><div class="pr us"><div class="pn"><b>Guidalberto</b><span>Wine 11, tonight · since 2000</span></div><div class="pb"><i style="width:7%"></i><em>about $70</em></div></div></div>
 <p class="snote">Rough price for one bottle of a recent vintage in the US. Tonight's is the friendly one.</p></div>`});
add(story(11));add(taste(11));add(votePage(11));
add({id:'r3-best',act:3,poll:'cat:red',host:HOST['r3-best']});
add({id:'r3-rank',act:3,rank:'red',host:HOST['r3-rank']});

add({id:'final-best',act:4,poll:'final',host:HOST['final-best']});
add({id:'final-rank',act:4,rank:'all',host:HOST['final-rank']});
add({id:'people',act:4,people:true,host:HOST.people});
add({id:'toast',act:4,map:{box:boxFor(['lp','sg','ea','nf','paris'],230),cur:0,done:11,hi:['Champagne','Veneto','Lombardia','Toscana','Trentino-Alto Adige','Piemonte']},host:HOST.toast,html:()=>`
<div class="grid cover"><div style="display:flex;flex-direction:column;justify-content:center;gap:40px">
 <div><div class="kick">The final toast</div><h1 class="h1">To the rule-followers, the rule-breakers, and the guy with the chainsaw</h1></div>
 <p class="lead">Some great wines protect what works. Some borrow a good idea. Some come from someone who decided they could do better.</p>
 <p class="big" style="color:var(--gold);font-size:120px">Salute! Merry Christmas!</p></div>
 <div style="display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:34px;min-height:0">${pol('sunset','Sunset over Tuscany','--r:-2deg;margin:0 10px')}${MAPSLOT('Our route tonight')}</div></div>`});
