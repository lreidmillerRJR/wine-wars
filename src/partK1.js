{
const MAP=/*MAP*/null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- the wines ---------- */
const CRITIC={JS:'James Suckling',WS:'Wine Spectator',WA:'Wine Advocate',RP:'Robert Parker',WE:'Wine Enthusiast',D:'Decanter',V:'Vinous',JD:'Jeb Dunnuck','W&S':'Wine & Spirits',TP:'Tasting Panel',G:'Gambero Rosso',BH:'Burghound',WW:'Wine & Spirits'};
const W={
1:{short:'Laurent-Perrier 2018',name:'Laurent-Perrier Brut Millésimé 2018',where:'Champagne, France',c:'fr',pin:'lp',food:'Buttered, salted popcorn',
 opts:["Merry Christmas to ME. Fill the bathtub.", "Pour me another. I feel rich.", "It's fine. I'm mostly here for the popcorn.", "Tastes like a very fancy headache."],
 taste:['Citrus','Pear','Stone fruit','Biscuit','Brioche'],rt:null},
2:{short:'Delamotte 2018',name:'Delamotte Blanc de Blancs 2018',where:'Côte des Blancs, Champagne, France',c:'fr',pin:'dm',food:'Brie with fig jam',
 opts:["I would trade a sibling for this.", "Crisp and fancy. Pinky up, glass out.", "Not bad, but I miss wine #1.", "Tastes like licking a chalkboard."],
 taste:['Lemon','Grapefruit','Green apple','Sea salt','Hazelnut'],rt:null},
3:{short:'Nino Franco Rustico',name:'Nino Franco Rustico Valdobbiadene Prosecco Superiore',where:'Valdobbiadene, Veneto, Italy',c:'it',pin:'nf',food:'Prosciutto-wrapped melon',
 opts:["Brunch me forever.", "Happy and bubbly. Like me. Refill, please.", "Drinkable. Basically grown-up grape soda.", "Save it for the mimosas. Lots of OJ."],
 taste:['Pear','Green apple','Peach','Flowers'],rt:null},
4:{short:"Berlucchi '61",name:"Berlucchi '61 Extra Brut Franciacorta",where:'Franciacorta, Lombardy, Italy',c:'it',pin:'gb',food:'Butter cracker with olive tapenade',
 opts:["TAKE THAT, FRANCE!", "Really good. The count can play piano at my house.", "Okay, but France does it better.", "Sorry, Count. Back to the piano."],
 taste:['Lemon','Apple','Almond','Toast'],rt:null},
5:{short:'Barone Pizzini Satèn',name:'Barone Pizzini Franciacorta Satèn 2019',where:'Franciacorta, Lombardy, Italy',c:'it',pin:'bp',food:'Pear with a drizzle of honey',
 opts:["Silky. I want pajamas made of this.", "Soft bubbles, soft heart. More, please.", "Where did the bubbles go?", "Flat. Like my New Year's resolutions."],
 taste:['White flowers','Citrus','Ripe apple','Pastry','Silky'],rt:null},
6:{short:'Montenidoli Fiore',name:'Montenidoli Fiore Vernaccia di San Gimignano 2024',where:'San Gimignano, Tuscany, Italy',c:'it',pin:'mn',food:'Parmesan pita chip with basil pesto',
 opts:["Dante was right. I'd do Purgatory for this.", "Good stuff. Build this wine a tower.", "Fine. The pope can keep it.", "Tastes like a medieval tax bill."],
 taste:['Lemon','Green apple','Flowers','Bitter almond'],rt:null},
7:{short:'Santa Margherita',name:'Santa Margherita Pinot Grigio 2025',where:'Northeastern Italy',c:'it',pin:'aa',food:'Mini caprese skewer',
 opts:["Basic and proud. Hand me the bottle.", "Pool party in a glass. Yes, please.", "It's... wet. That's all I got.", "Tastes like a dentist office holiday party."],
 taste:['Green apple','Pear','Lemon','Almond'],rt:null},
8:{short:'Rocca di Montegrossi',name:'Rocca di Montegrossi Chianti Classico 2023',where:'Gaiole in Chianti, Tuscany, Italy',c:'it',pin:'rm',food:'Bite-size pepperoni pizza',
 opts:["Checkered tablecloth. Leave me alone with this.", "Good. The rooster earned his breakfast.", "Fine. Very... red.", "A cheap straw bottle in disguise."],
 taste:['Sour cherry','Red berries','Herbs','Leather'],rt:null},
9:{short:'Altesino Brunello',name:'Altesino Brunello di Montalcino 2021',where:'Montalcino, Tuscany, Italy',c:'it',pin:'al',food:'Venison from Chase\'s deer',
 opts:["Worth the five-year wait. I'd wait ten.", "Really good. I'm sitting up straighter.", "Expensive Chianti. Don't tell anyone.", "Five years for THIS?"],
 taste:['Dark cherry','Dried flowers','Leather','Tobacco'],rt:null},
10:{short:'Elio Altare Barolo',name:'Elio Altare Barolo 2022',where:'La Morra, Piedmont, Italy',c:'it',pin:'ea',food:'Rosemary cracker with truffle artichoke mousse',
 opts:["Hand me a chainsaw. I'm converted.", "Tar and roses? Weird, but I like it.", "My gums have filed a complaint.", "Disinherit this one."],
 taste:['Rose petals','Cherry','Licorice','Tar'],rt:null},
11:{short:'Guidalberto 2024',name:'Tenuta San Guido Guidalberto 2024',where:'Bolgheri, Tuscany, Italy',c:'it',pin:'sg',food:'Roast beef with horseradish cream',
 opts:["\"Table wine\" my foot. This is royalty.", "Smooth operator. Another splash.", "A French wine that got lost.", "Sorry, Marquis. Pour it on the poinsettia."],
 taste:['Blackcurrant','Plum','Cedar','Herbs'],rt:null}
};
const RT={
1:{critics:[['V',91]],viv:[4.3,''],note:'Few critics have scored the 2018 yet. Vivino score is for the 2018.'},
2:{critics:[['WS',95],['JD',94],['V',91]],viv:[4.2,'161']},
3:{critics:[['TP',95],['WE',93],['V',91],['JS',90]],viv:[3.9,'10,900+']},
4:{critics:[['JS',92],['V',92],['D',91]],viv:[4.0,'2,450']},
5:{critics:[['WE',92]],viv:[3.9,'681']},
6:{critics:[['WS',91]],viv:[4.0,'about 60']},
7:{critics:[],viv:[3.9,'800+'],note:'Critics barely bother scoring it. Millions of people buy it anyway. Make of that what you will.'},
8:{critics:[['V',93],['JS',91],['D',91]],viv:[3.8,'33']},
9:{critics:[['JS',95],['WS',94],['JD',94],['D',93]],viv:[4.2,'163']},
10:{critics:[['JD',94],['WA',93],['D',91]],viv:[4.3,'7,100+'],note:'Vivino score covers all vintages of this wine; the 2022 is too new.'},
11:{critics:[['JS',95],['D',93],['WA',92],['WS',91]],viv:[4.2,'about 100']}
};for(const k in RT)W[k].rt=RT[k];
const GROUPS={sparkling:{t:'Bubbles',w:[1,2,3,4,5]},white:{t:'Whites',w:[6,7]},red:{t:'Reds',w:[8,9,10,11]}};
const ORDER=[1,2,3,4,5,6,7,8,9,10,11];

/* ---------- small pictures ---------- */
const glassIco=(fill,c)=>`<svg viewBox="0 0 22 34" aria-hidden="true"><path d="M3 2h16c0 9-2 14-8 15C5 16 3 11 3 2z" fill="${fill}" stroke="${c}" stroke-width="1.5"/><path d="M11 17v12M5 31h12" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`;
const tl=items=>`<ul class="tl">${items.map(([y,b,s])=>`<li><span class="yr">${y}</span><span class="tx"><b>${b}</b><br><span>${s||''}</span></span></li>`).join('')}</ul>`;
const rows=(data,max)=>`<div class="rows">${data.map(([l,v,c,lab])=>`<div class="row"><span>${l}</span><span class="bar"><i style="width:${Math.max(0,v/max*100).toFixed(1)}%;background:${c||'var(--gold)'}"></i></span><span class="v">${lab}</span></div>`).join('')}</div>`;
function ratings(n){const r=W[n].rt;
 if(!r||(!r.critics?.length&&!r.viv))return `<div class="card"><b>Ratings</b><p class="note2">No published scores found for this bottle. You're the critics tonight.</p></div>`;
 const b=(r.critics||[]).map(([c,p])=>`<div class="badge"><b>${p}</b><span>${esc(CRITIC[c]||c)}</span></div>`).join('');
 const v=r.viv?`<div class="badge viv"><b>${r.viv[0].toFixed(1)}</b><span class="stars">${'★'.repeat(Math.round(r.viv[0]))}${'☆'.repeat(5-Math.round(r.viv[0]))}</span><span>Vivino${r.viv[1]?', '+esc(r.viv[1])+' ratings':''}</span></div>`:'';
 return `<div><h3 style="margin-top:0">What the pros (and the internet) say</h3><div class="rate">${b}${v}</div>${r.note?`<p class="rnote">${esc(r.note)}</p>`:''}</div>`}
const MINI={
 tank:`<div class="duo"><div><svg viewBox="0 0 120 150" style="height:110px" aria-hidden="true"><path d="M20 30Q20 8 60 8Q100 8 100 30V140H20Z" fill="#b9c2c6"/><rect x="30" y="44" width="60" height="88" rx="4" fill="#e7e0a8"/>${Array.from({length:12},(_,i)=>`<circle cx="${36+(i*23)%48}" cy="${52+(i*37)%72}" r="${2+i%3}" fill="#fff9"/>`).join('')}</svg><b style="display:block">Prosecco</b><span class="note2">One giant tank. Weeks. Fresh fruit.</span></div><div><svg viewBox="0 0 120 150" style="height:110px" aria-hidden="true">${Array.from({length:8},(_,i)=>`<g transform="translate(${10+(i%4)*26} ${i<4?10:78})"><path d="M8 0h6v18q6 6 6 14v30H2V32q0-8 6-14z" fill="#1f3a28"/><circle cx="11" cy="44" r="2" fill="#fff9"/></g>`).join('')}</svg><b style="display:block">Champagne</b><span class="note2">Every single bottle. Years. Toast and brioche.</span></div></div>`,
 pinot:`<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;text-align:center">${[['#c8794e','Days on the skins','Ramato (copper)'],['#e7b28e','A few hours','Salmon'],['#efe6b4','Pressed at once','Santa Margherita']].map(([c,a,b])=>`<div style="width:130px"><svg viewBox="0 0 40 60" style="width:44px" aria-hidden="true"><path d="M6 4h28c0 18-5 26-14 27C11 30 6 22 6 4z" fill="${c}" stroke="#f7ede0" stroke-width="1.5"/><path d="M20 31v20M11 55h18" stroke="#f7ede0" stroke-width="1.5"/></svg><b style="display:block;font-size:15px">${a}</b><span class="note2">${b}</span></div>`).join('')}</div>`,
 aging:rows([['Chianti Classico',12,'#46c487','~1 yr'],['Barolo',38,'#46c487','38 mo'],['Brunello',52,'#ecc96f','~4.3 yrs']],60)+`<p class="note2">Minimum wait before it can be sold. Our 2021 Brunello became legal in January 2026.</p>`,
 barrel:(()=>{const br=(w,lab,sub)=>`<div><svg viewBox="-60 -60 120 120" style="width:${w}px" aria-hidden="true"><ellipse rx="46" ry="54" fill="#8a5a34"/>${[-30,-10,10,30].map(x=>`<path d="M${x} -52Q${x*1.15} 0 ${x} 52" stroke="#5a3a20" stroke-width="2" fill="none"/>`).join('')}<path d="M-46 -24Q0 -30 46 -24M-46 24Q0 30 46 24" stroke="#2b2b2b" stroke-width="5" fill="none"/></svg><b style="display:block">${lab}</b><span class="note2">${sub}</span></div>`;return `<div class="duo" style="align-items:end">${br(140,"Dad's botte",'~2,500 L')}${br(63,"Elio's barrique",'225 L')}</div><p class="note2" style="text-align:center">Drawn to true relative size</p>`})(),
 ladder:`<div class="pyr">${[['DOCG','The VIP list'],['DOC','Protected, with rules'],['IGT','Created 1992. Guidalberto lives here'],['Vino da Tavola','"Table wine". Sassicaia started here']].map(([n,s],i)=>`<div class="${i>1?'hi':''}" style="width:${46+i*18}%"><b>${n}</b>${s}</div>`).join('')}</div>`
};

/*SCENES*/
/* ---------- map ---------- */
/*MAPCODE*/
