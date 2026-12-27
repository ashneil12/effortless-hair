(()=>{
'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],root=$('#store'),t=D.body.className,page=D.body.dataset.page,params=new URLSearchParams(location.search),mediaBase=new URL('media/',D.currentScript?.src||location.href).href;
const items=[
['Cleo','Blunt bob','Natural black','Straight',185,10,12,'A clean centre part, with the ends cut in one sharp line. Try 10″ for a closer frame or 12″ for more swing.','#201817'],
['Amara','Body wave','Espresso','Wavy',245,18,22,'Long waves fall away from a side part. Sweep them over one shoulder to show the curve of the neckline.','#342622'],
['Sol','Sculpted curls','Natural black','Curly',215,14,16,'A rounded cloud of close curls. The smaller ringlets sit high around the cheekbones.','#181617'],
['Imani','Silk press','Jet black','Straight',265,22,26,'Long, sleek and parted down the middle. The extra length gives the hair a liquid swing as you turn.','#111114'],
['Sienna','Butterfly layers','Honey bronde','Wavy',275,18,20,'A soft root melts into honey ribbons. Shorter layers curl away from the face above a full blowout.','#b67538'],
['Ruby','Angled bob','Black cherry','Straight',205,10,12,'A deep wine shade that catches red in direct light. The angled ends draw a fine line down to the chin.','#731f2b'],
['Jade','Finger wave pixie','Soft black','Wavy',175,4,6,'Sculpted waves follow the forehead and skim the temples. A close crop that leaves the ears and nape open.','#262324'],
['Zuri','Twist out','Natural black','Coily',235,16,18,'Dense coils form a soft, full outline around the face. Separate a few sections with your fingers for a wider shape.','#161517'],
['Eden','Water wave','Champagne blonde','Wavy',295,20,24,'A darker root gives way to cool blonde waves. The light ends stand out against a dark jacket.','#dcb680'],
['Naomi','Full fringe','Soft black','Straight',225,18,22,'A blunt fringe over the brows, with long straight lengths. Check the fringe position against your own hairline.','#211e22'],
['Rio','Spiral curls','Burnished copper','Curly',255,14,18,'Bright copper ringlets frame the cheekbones. Pick 14″ for a rounded outline or 18″ for a longer fall.','#b54d23'],
['Elle','Long bob','Chocolate','Straight',195,12,14,'A polished, warm brown cut. Tuck one side behind your ear to reveal the line of the bob.','#542820']
].map(([name,cut,shade,texture,price,a,b,desc,tone],id)=>({id,name,cut,shade,texture,price,a,b,desc,tone}));
const config={
noir:['Night edit','noir',[1,3,5,4,7,0,2,11,8,9,6,10],'The collection','Evening wardrobe'],
muse:['Moodboard','cover',[10,9,11,2,8,5,4,6,1,7,3,0],'The wig shop','My moodboard'],
club:['Compare','dance',[6,7,8,3,9,10,0,1,5,2,11,4],'All styles','Compare cuts'],
bloom:['Style quiz','sunroom',[7,11,1,4,2,0,8,6,9,10,3,5],'The boutique','Your consultation'],
chroma:['Style library','gold',[0,3,4,10,1,5,2,7,8,9,11,6],'Shop by style','The style library']
}[t];
const [edit,filmName,order,shopName,editTitle]=config;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const key='rose-retail-2-'+t;
let state={saved:[],bag:[],compare:[6,7],size:'',recent:[]};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)??'{}'))}catch{}
const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
const pic=(id,cl='')=>`<span class="portrait p${id} ${cl}" role="img" aria-label="${items[id].name}, ${items[id].shade} ${items[id].cut}" style="--src:url('${mediaBase}${['collection','bronze','daylight','petal'][Math.floor(id/3)]}.webp');--x:${[.4,50,99.6][id%3]}%;--tone:${items[id].tone}"></span>`;
const path=i=>`product.html?style=${items[i].name.toLowerCase()}`;
const link=(url,label,cl='primary')=>`<a class="${cl}" href="${url}">${label}<span aria-hidden="true">↗</span></a>`;
const line=l=>items[l.i].price+(l.long?30:0),qty=()=>state.bag.reduce((a,b)=>a+b.q,0),total=()=>state.bag.reduce((a,b)=>a+b.q*line(b),0);
const topic=n=>`<div class="kicker">${n}</div>`;
const heart=i=>`<button class="heart" data-heart="${i}" aria-label="Save ${items[i].name}" aria-pressed="${state.saved.includes(i)}"><svg viewBox="0 0 24 24"><path d="M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"/></svg></button>`;
const mark=`<svg class="flower" viewBox="0 0 100 100" aria-hidden="true">${Array.from({length:6},(_,i)=>`<ellipse cx="50" cy="50" rx="12" ry="48" transform="rotate(${i*30} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="9"/></svg>`;
const logoSrc=mediaBase+(t==='noir'?'effortless-logo-light.png':'effortless-logo-dark.png');
const logo=`<a class="brand brand--logo" href="index.html" aria-label="Effortless home"><img class="effortless-brand-img" src="${logoSrc}" alt="Effortless — Ready. Set. Go."></a>`;
const nav=`<a href="shop.html">Shop all</a><a href="edit.html">${edit}</a><a href="fit.html">Fit guide</a>`;
const head=`<header><button data-menu aria-label="Open navigation">☰</button><nav>${nav}</nav>${logo}<div class="tools"><a href="shop.html?search=1" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg></a><a href="shop.html?saved=1" aria-label="Saved styles" class="saves">♡ <span class="savecount"></span></a><a href="bag.html">Bag (<span class="count">${qty()}</span>)</a></div></header><dialog id="menu"><button data-close>Close ×</button>${nav}<a href="shop.html?saved=1">Saved styles</a><a href="bag.html">Your bag</a></dialog>`;
function movie(){return `<video data-film="${filmName}" muted playsinline loop poster="${mediaBase}${filmName}.jpg" aria-label="${t==='noir'?'Highlights travelling through dark hair':t==='bloom'?'Long curls in soft window light':'Studio motion study of curls'}"></video>`}
const pause=()=>`<button class="pause" data-play>Pause film</button>`;
const foot=`<footer><section>${logo}<p>Glueless wigs · United Kingdom · GBP</p></section><section><b>Discover</b>${nav}</section><section><b>Customer care</b><a href="fit.html#care">Wig care</a><a href="fit.html#delivery">Delivery & returns</a><a href="shop.html?saved=1">Saved styles</a><a href="bag.html">Bag & checkout</a></section><div class="legal">Effortless · Ready. Set. Go. · Store preview · No real orders <a href="../index.html">All 5 concepts ↗</a></div></footer>`;
function card(i){
 const p=items[i];
 return `<article class="tile">${heart(i)}<a href="${path(i)}">${pic(i)}<div class="title"><strong>${p.name}</strong><span>From £${p.price}</span></div><div class="muted">${p.cut} · ${p.a}″ / ${p.b}″</div><span class="shade"><i style="background:${p.tone}"></i>${p.shade}</span></a>${t==='club'?`<button class="addcompare" data-compare="${i}">${state.compare.includes(i)?'✓ Comparing':'+ Compare'}</button>`:''}</article>`
}
const grid=(ids,c='')=>`<div class="grid ${c}">${ids.map(card).join('')}</div>`;
const row=(title,sub,ids)=>`<section class="wrap"><div class="rowhead"><div>${topic(sub)}<h2>${title}</h2></div>${link('shop.html','All 12 styles','textlink')}</div>${grid(ids,'shelf')}</section>`;
const tags=(arr,attr,sel)=>arr.map((s,k)=>`<button data-${attr}="${k}" aria-pressed="${k===sel}">${s}</button>`).join('');
const occasion=[['Dinner for two',[1,5,11],'Soft light, a bare shoulder and a sweep of hair to one side.'],['On the dance floor',[10,2,6],'Choose a close crop for a clear neckline, or curls that move with you.'],['Black tie',[3,4,8],'Dress a long, clean line with a single statement earring.'],['Late brunch',[7,9,0],'A full fringe or a twist out brings the focus back to your face.']];
const colors=[['Cherry',5],['Copper',10],['Honey',4],['Champagne',8],['Chocolate',11],['Espresso',1],['Black',3]];
function swatches(){return colors.map(([s,i],k)=>`<button data-swatch="${k}" aria-label="${s}" style="--color:${items[i].tone}"><i></i><span>${k===6?'Black (6)':s}</span></button>`).join('')}
const styleFamilies=[
 {name:'Bobs & Crops',lead:0,ids:[0,5,11,6],range:'4–14″',finish:'Sharp & sculpted',accent:'#201817',note:'Clean jawlines, angled ends and close finger-wave crops that frame the cheekbones with zero daily heat.'},
 {name:'Silk & Straight',lead:3,ids:[3,9],range:'18–26″',finish:'Liquid sleek',accent:'#1b191c',note:'Glass-smooth lengths with fluid swing — wear a sharp centre part or a brow-skimming blunt fringe.'},
 {name:'Soft Waves',lead:4,ids:[4,1,8],range:'18–24″',finish:'Airy movement',accent:'#8b5628',note:'Feathered blowout layers, cascading body waves and rippling water waves with effortless root-to-tip bounce.'},
 {name:'Defined Curls',lead:10,ids:[10,2],range:'14–18″',finish:'Bouncy ringlets',accent:'#9e3c1b',note:'High-definition spiral and sculpted curls that hold a full, rounded editorial silhouette straight out of the box.'},
 {name:'Coils & Volume',lead:7,ids:[7,2,10],range:'14–18″',finish:'Full & airy',accent:'#3d241b',note:'Dense, touchable coils and soft crown volume you can separate with your fingertips for a wider frame.'}
];
function styleTabs(includeAll=false){
 return (includeAll?`<button data-family="-1" aria-pressed="${familyFilter===-1}"><b>All styles</b><span>12 cuts</span></button>`:'')+
 styleFamilies.map((f,k)=>`<button data-family="${k}" aria-pressed="${includeAll?familyFilter===k:k===0}"><b>${f.name}</b><span>${f.ids.length} ${f.ids.length===1?'cut':'cuts'} · ${f.range}</span></button>`).join('');
}
function guide(){return `<section class="service"><div>${topic('The fit guide')}<h2>How does it <em>stay on?</em></h2><p>A snug cap sits around your hairline without adhesive. Start with a soft tape and check your size before choosing a style.</p>${link('fit.html','Measure my cap')}</div>${pic(t==='noir'?6:t==='muse'?9:11)}</section>`}
function home(){
 if(t==='noir')return `<section class="night">${movie()}<img src="${mediaBase}beauty.webp" alt="Glossy waves in bronze light"><div>${topic('Glueless wigs &nbsp; / &nbsp; The night edit')}<h1>After <em>dark.</em></h1><p>Glossy lengths. A sharp bob. A crown of curls.<br>Choose your look for tonight.</p>${link('shop.html','Shop the collection')}</div><aside>${pause()}<span>Scroll to move</span><i></i><a href="${path(1)}"><em>Amara</em> &nbsp; From £245 ↗</a></aside></section>
 ${row('The evening edit','01 / Four after six',[1,3,5,4])}
 <section class="feature">${pic(5)}<div>${topic('In focus / Black cherry')}<h2>Meet <em>Ruby.</em></h2><p>Wine in the shadows, red under the lights. A precise, angled bob with a deep side part.</p>${link(path(5),'Shop Ruby · From £205')}</div>${pic(5,'detailcrop')}</section>
 <section class="wrap">${topic('02 / The wardrobe')}<h2>Where are you <em>going?</em></h2>${occasion.map(([s,[i]],k)=>`<a href="edit.html?night=${k}" class="nightline">${pic(i)}<span>${s}</span> ↗</a>`).join('')}</section>${guide()}`;
 if(t==='muse')return `<section class="mag"><h1 class="muse-masthead"><img src="${mediaBase}effortless-logo-dark.png" alt="Effortless — Ready. Set. Go."></h1><div class="cover"><div>${topic('Glueless wigs · 12 looks')}<h2>No glue. <br>All <em>glamour.</em></h2>${link('shop.html','Shop all 12 wigs')}</div><div class="print">${movie()}${pause()}</div><aside><a class="sticker" href="edit.html">${mark}<span>MOODBOARD ↗</span></a><a href="${path(10)}" class="snap">${pic(10)}<em>Rio · From £255 ↗</em></a></aside></div></section>
 <div class="moods">${[['Fringe',9],['Bobs',11],['Curls',10],['Waves',8],['Coils',7]].map(([s,i])=>`<a href="shop.html?q=${({Fringe:'fringe',Bobs:'bob',Curls:'curly',Waves:'wavy',Coils:'coily'})[s]}">${pic(i)}${s}</a>`).join('')}</div>
 <section class="spread">${pic(10,"close-copper")}<div>${mark}${topic('The colour issue')}<h2>Hot for <em>copper.</em></h2><p>Rio pairs burnished copper spirals with a soft centre part. Choose 14″ or 18″.</p>${link(path(10),'Discover Rio')}</div>${pic(10)}</section>
 ${row('Pick your <em>muse.</em>','Tap the hearts to save a look',[9,10,11,2])}
 <section class="boardcall">${mark}<h2>Can’t pick <em>just one?</em></h2><p>Pin your favourites together. See what goes with what.</p>${link('edit.html','Build my moodboard')}</section>`;
 if(t==='club')return `<section class="clubcourt"><div class="poster">${topic('Effortless &nbsp; / &nbsp; Glueless collection')}<h1>BIG <br>HAIR<span>.</span></h1>${link('shop.html','Shop all wigs')}<a class="clubarrow" href="edit.html">Compare two cuts ↗</a></div><div class="arena">${movie()}${pause()}<span>CURLS IN MOTION</span></div></section>
 <div class="sports">${['Straight','Wavy','Curly','Coily'].map(s=>link('shop.html?texture='+s,s,'')).join('')}</div>
 <section class="wrap"><div class="rowhead"><h2>Head to head.</h2>${link('edit.html','Compare styles')}</div><div class="duel">${[6,7].map((i,j)=>`<a href="${path(i)}">${pic(i)}<span>${items[i].name} / ${items[i].cut}&nbsp;↗</span></a>`).join('')}<b>VS</b></div></section>
 ${row('The line-up.','Shop by silhouette',[8,3,9,10])}
 <section class="clubend">${topic('S / M / L')}<h2>Size it up.</h2>${link('fit.html','Find your fit')}</section>`;
 if(t==='bloom')return `<section class="garden"><div class="herb">${movie()}${pause()}</div><div class="welcome">${mark}${topic('Glueless wigs by Effortless')}<h1>Find your<br><em>style.</em></h1><p>Tell us how you like to wear your hair.<br>We’ll narrow twelve styles down to three.</p>${link('edit.html','Take the style quiz')}${link('shop.html','Browse all wigs','textlink')}</div>${pic(7,'petal')}</section>
 <section class="bylength"><div>${topic('The length guide')}<h2>Where should it <em>fall?</em></h2></div>${[['Short cuts',6,'Short'],['Mid length',11,'Mid'],['Long hair',1,'Long']].map(([s,i,l])=>`<a href="shop.html?length=${l}">${pic(i)}${s} ↗</a>`).join('')}</section>
 <section class="consult"><div>${topic('Your first glueless wig')}<h2>A little help <em>getting started.</em></h2><details open><summary>What keeps it in place?</summary><p>A well-fitted cap grips gently around your hairline. Check the temples and nape before wearing it out.</p></details><details><summary>What size should I pick?</summary><p>Measure over your usual hair prep. Our guide suggests a cap size from your circumference.</p></details>${link('fit.html','Open the fit guide')}</div>${pic(11)}</section>${row('Soft <em>movement.</em>','The wavy collection',[4,1,8,6])}`;
 const heroCuts=[[0,'#201817'],[3,'#1b191c'],[4,'#8b5628'],[10,'#9e3c1b']];
 const lengthCards=[
  ['Short · 4–12″','Bobs & crops',0,'Clean jawlines and pixie crops that show off your collarbones and hold their shape all day.','Short'],
  ['Mid · 14–18″','Curls & movement',2,'Bouncy shoulder-skimming ringlets, coils and mid-length lobs with natural, lightweight lift.','Mid'],
  ['Long · 20–26″','Presses & waves',3,'Liquid-straight silk presses, feathered butterfly layers and cascading waves with full swing.','Long']
 ];
 return `<section class="palette"><div class="colourhead"><div>${topic('Effortless / Glueless hairstyles')}<h1>Every cut<span>.</span></h1></div>${link('shop.html','Shop all 12 styles')}</div><div class="colourwall">${heroCuts.map(([i,bar])=>`<a href="${path(i)}" style="--color:${bar}">${pic(i)}<span><span>${items[i].cut}<small>${items[i].a}–${items[i].b}″</small></span><b>↗</b></span></a>`).join('')}<div class="moving">${movie()}${pause()}<span>Movement study · Film</span></div></div></section>
 <section class="craftstrip" aria-label="Effortless highlights">
  <div><strong>30 sec</strong><span>Glueless wear — zero adhesive, zero melt</span></div>
  <div><strong>5 families</strong><span>Bobs, presses, waves, curls &amp; coils</span></div>
  <div><strong>4″ – 26″</strong><span>Close pixie crops to waist-length presses</span></div>
  <div><strong>S / M / L</strong><span>Breathable cap matched to your hairline</span></div>
 </section>
 <section class="wrap lab">${topic('01 / Interactive style library')}<h2>Pick a silhouette.</h2><div class="styletabs">${styleTabs(false)}</div><div id="stylespace"></div></section>
 <section class="wrap lengthband"><div class="rowhead"><div>${topic('02 / Shop by length')}<h2>Where should it fall?</h2></div>${link('fit.html','Cap & length guide','textlink')}</div><div class="lengthgrid">${lengthCards.map(([tag,title,id,copy,len])=>`<a class="lengthcard" href="shop.html?length=${len}">${pic(id)}<div class="lengthmeta">${topic(tag)}<h3>${title}</h3><p>${copy}</p><span class="textlink">Explore ${len.toLowerCase()} styles <span aria-hidden="true">↗</span></span></div></a>`).join('')}</div></section>
 <section class="craftspread"><div class="craftmedia">${pic(3)}${pic(3,'detailcrop')}</div><div class="craftcopy">${topic('03 / Glueless architecture')}<h2>Ready in thirty seconds.</h2><p>Every Effortless unit is shaped around a snug, breathable cap with a clean pre-plucked hairline — slip it on, adjust the inner band, and walk out without glue, gel or edge tension.</p><ul class="craftpoints"><li><b>Pre-styled silhouette</b><span>Cuts, layers and curl patterns hold their line straight out of the box.</span></li><li><b>Natural hairline finish</b><span>Subtle parting and contoured temples sit flat without heavy melting sprays.</span></li><li><b>Easy care &amp; storage</b><span>Remove in seconds at night so your natural hair breathes underneath.</span></li></ul>${link('fit.html','Find your cap size')}</div></section>
 ${row('Most requested cuts.','04 / Client favourites',[5,1,9,7])}
 <section class="indexlist"><div class="rowhead"><div>${topic('05 / Complete cut directory')}<h2>All twelve cuts.</h2></div>${link('edit.html','Open style library','textlink')}</div>${order.map(i=>{let p=items[i];return `<a href="${path(i)}">${pic(i,'minithumb')}<b>${p.name}<small class="cutname">${p.cut}</small></b><span>${p.cut}</span><span>${p.texture} · ${p.a}″ / ${p.b}″</span><span>From £${p.price} ↗</span></a>`}).join('')}</section>
 <section class="wrap chromafaq"><div>${topic('06 / Before you choose')}<h2>Fit, care &amp; wear.</h2><p>First time wearing glueless, or deciding between two lengths? Everything you need to pick your silhouette with confidence.</p>${link('fit.html','Open full fit guide')}</div><div class="faqlist"><details open><summary>How does a glueless wig stay secure all day?</summary><p>A contoured S, M or L cap grips gently around your hairline and nape using an adjustable inner elastic band — no adhesive, spray or gel required.</p></details><details><summary>How are wavy, curly and coily lengths measured?</summary><p>Textured silhouettes are measured stretched from root to tip, so expect curls and coils to sit 2–4″ higher once worn for natural bounce.</p></details><details><summary>Can I switch parts or restyle the cut?</summary><p>Each silhouette arrives pre-shaped for its signature parting. Confirm heat limits and restyling notes with the stylist before applying hot tools.</p></details><details><summary>UK delivery &amp; sizing checks</summary><p>Demo UK standard (£5) and express (£10) options are shown at checkout. Measure your circumference in cm on the Fit guide to lock in S, M or L.</p></details></div></section>`
}

const select=(name,a,val)=>`<label>${name}<select id="${name.toLowerCase()}">${a.map(v=>`<option ${v===val?'selected':''}>${v}</option>`).join('')}</select></label>`;
const top=(name,k='Effortless / Glueless wigs')=>`<div class="pagetop">${topic(k)}<h1>${name}</h1></div>`;
const empty=(message)=>`<section class="empty"><h2>${message}</h2>${link('shop.html','See all twelve')}</section>`;
let saved=params.has('saved'),query=params.get('q')??'';
const shop=()=>`<section class="wrap catalogue">${top(saved?'Saved styles':shopName)}
${t==='chroma'?'<div class="styletabs filtertabs">'+styleTabs(true)+'</div>':''}<div class="filters"><label>Search<input id="query" placeholder="Name, cut or colour" type="search" value="${esc(query)}"></label>
${select('Texture',['All','Straight','Wavy','Curly','Coily'],params.get('texture'))}
${select('Length',['All','Short','Mid','Long'],params.get('length'))}
${select('Sort',['Featured','Lowest price','Highest price','Name'])}
<button data-clear>Clear filters</button></div>
<div class="bar"><span id="results" role="status"></span>${t==='club'?'<a id="comparebar" href="edit.html"></a>':'<a href="edit.html">'+editTitle+' ↗</a>'}</div><div id="matches"></div></section>`;
let shadeFilter=-1,familyFilter=-1;
function renderShop(){
 let a=order.filter(i=>{
  let p=items[i];
  return (familyFilter<0||styleFamilies[familyFilter].ids.includes(i))&&(shadeFilter<0||(shadeFilter===6?[0,2,3,6,7,9].includes(i):i===colors[shadeFilter][1]))&&(!saved||state.saved.includes(i))&&[p.name,p.cut,p.texture,p.shade].join(' ').toLowerCase().includes($('#query').value.trim().toLowerCase())&&['All',p.texture].includes($('#texture').value)&&['All',p.a<=10?'Short':p.a<18?'Mid':'Long'].includes($('#length').value)
 });
 let k=$('#sort').selectedIndex;
 if(k)a.sort((x,y)=>k===3?items[x].name.localeCompare(items[y].name):(items[x].price-items[y].price)*(k===1?1:-1));
 $('#results').textContent=a.length+(a.length===1?' style':' styles')+' · Sample prices in GBP';
 $('#matches').innerHTML=a.length?grid(a):empty(saved?'No matching favourites.':'Try another cut or colour.');
}
const productID=Math.max(0,items.findIndex(p=>p.name.toLowerCase()===params.get('style'))),p=items[productID];
let idx=params.has('edit')?Number(params.get('edit')):-1;
if(!state.bag[idx]||state.bag[idx].i!==p.id)idx=-1;
let long=!!state.bag[idx]?.long,cap=state.bag[idx]?.cap??(state.size?state.size:'M');
const sizes=['S','M','L'];
const options=(arr,group,value)=>`<div class="options" role="group" aria-label="${group}">${tags(arr,group,value)}</div>`;
const measurement=`<svg class="tailor" viewBox="0 0 340 74" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M3 24Q88 -5 170 24T337 24V51Q253 80 170 51T3 51Z"/>${Array.from({length:41},(_,j)=>{const z=(j%20)/20;return '<path d="M'+(3+334*j/40)+' '+(24+(j<20?-1:1)*58*z*(1-z))+'v'+(j%5===0?19:9)+'"/>'}).join('')}</g></svg><label class="measure">Head circumference (cm)<input type="number" id="cm" min="52" max="60" step="0.1" inputmode="decimal" placeholder="e.g. 55.5"></label><p class="sizing" role="status">Sample chart · S 52–54.4 · M 54.5–57 · L 57.1–60 cm</p>`;
const measurementText='Start at your hairline. Pass a soft tape above both ears and around your nape. Keep your hair as flat as you plan to wear it under the wig.';
const choice=()=>`<div class="bar"><b>Length</b><span>${long?'Longer · +£30':'Standard'}</span></div><div class="rulercopy" aria-live="polite"><small>${long?p.b:p.a}″ · ${Math.round((long?p.b:p.a)*2.54)} cm${p.texture==='Straight'?'':' stretched'}</small></div><div class="lengthtape" style="--pin:${long?75:25}%"></div>${options([p.a+'″',p.b+'″'],'length',+long)}
 <div class="bar"><b>Cap size${state.size===cap?' · from fit guide':''}</b><button data-sizeguide>Find my size ↗</button></div>${options(sizes,'size',sizes.indexOf(cap))}
 <button class="primary add" data-add>${idx===-1?'Add to bag':'Update bag'} · £${(p.price+30*long)*(state.bag[idx]?.q??1)} <span>↗</span></button>`;
const care=(i)=>['Curly','Coily'].includes(items[i].texture)?'Work in small sections. Loosen the ends with your fingers before moving up towards the roots. Keep the curl pattern together as it dries.':'Support the cap with one hand. Gently detangle from the ends upwards. Store on a stand to preserve the shape.';
const product=()=>{
 const curated=t==='bloom'&&state.shortlist?.includes(p.id);
 const related=curated?state.shortlist.filter(i=>i!==p.id):order.filter(i=>i!==p.id).sort((a,b)=>+(items[b].texture===p.texture)-+(items[a].texture===p.texture)).slice(0,4);
 state.recent=[p.id,...state.recent.filter(i=>i!==p.id)].slice(0,6);persist();
 return `<div class="crumb"><a href="shop.html">Shop all</a> / <a href="shop.html?texture=${p.texture}">${p.texture}</a> / ${p.name}</div>
 <section class="pdp"><div class="gallery"><button class="zoom" aria-label="Enlarge portrait" data-zoom>${pic(p.id)}<span>＋</span></button>${heart(p.id)}<div class="thumbs">${tags(['Portrait','Hair detail'],'photo',0)}</div></div>
 <div class="buybox">${topic(p.cut+' · Glueless wig')}<div class="bar"><h1>${p.name}</h1><strong id="amount">£${p.price+30*long}</strong></div>
 <p class="colour"><i style="background:${p.tone}"></i>${p.shade}</p><p>${p.desc}</p>
 <div id="choice">${choice()}</div>
 <p class="fine">Sample price & sizing · Portrait is illustrative<br>UK delivery £5 or £10 express. Stock and returns to be confirmed. Demo checkout only.</p>
 <details id="sizedetail"><summary>Measure for a glueless fit</summary><p>${measurementText}</p>${measurement}</details>
 <details><summary>Lengths & care</summary><p>${['Coily','Curly','Wavy'].includes(p.texture)?'Length is measured stretched, so expect the finished style to sit higher. ':''}${care(p.id)} Confirm fibre and heat limits with the stylist.</p></details>
 <details><summary>UK delivery & returns</summary><p>Demo standard delivery £5, or express £10. The seller will confirm stock and return terms before launch.</p></details>
 ${t==='club'?`<button data-compare="${p.id}" class="textlink">${state.compare.includes(p.id)?'✓ Comparing':'+ Compare'}</button>`:''}
 </div></section>
 <dialog id="lightbox"><button data-close>Close ×</button>${pic(p.id)}</dialog>
 ${row(curated?'Your other two matches':t==='muse'?'More to <em>crush on.</em>':'You may also like',curated?'Your consultation':'More from Effortless',related)}`
};
function adjust(){
 $('#amount').textContent='£'+(p.price+30*long);$('#choice').innerHTML=choice()
}
function fit(){return `<section class="wrap fitpage">${top('Find your fit','Effortless / Cap sizing')}<div class="split"><div>${pic(t==='muse'?10:t==='noir'?3:6)}</div><div>
 ${topic('01 / Preparing your hair')}<h2>Measure <em>twice.</em></h2>
 <p>${measurementText}</p><p>Keep the tape level and snug, without pulling. Measure twice in centimetres, to one decimal place.</p>${measurement}
 <p>Your suggestion carries over to the product page, where you can change it.</p>${link('shop.html','Browse the shop')}</div></div>
 <div class="chapters" id="care"><article>${topic('02 / Putting it on')}<h2>First wear</h2><p>Start with the front edge at the hairline. Settle the cap over the nape, then check that the temples sit flat. A comfortable fit should feel secure without pulling.</p></article>
 <article>${topic('03 / Looking after it')}<h2>Daily care</h2><p>Gently detangle from the ends and allow the hair to dry before storing. Check the supplier’s guidance before applying heat, colour or styling products.</p></article>
 <article id="delivery">${topic('04 / UK orders')}<h2>Delivery & returns</h2><p>Demo delivery costs £5 for standard or £10 for express. Please confirm stock, dispatch dates and returns with the seller before any real purchase. This shop takes no payments.</p></article></div></section>`}
const lengthGallery=()=>'<div class="botanicals" aria-label="Choose length">'+[6,11,3].map((i,k)=>'<button data-wish="'+k+'" aria-pressed="false">'+pic(i)+'<b>'+['Short','Mid','Long'][k]+'</b><span>'+['4–12″','12–18″','18–26″'][k]+'</span></button>').join('')+'</div>';
let night=Math.min(3,Math.max(0,Number.isInteger(+params.get('night'))?+params.get('night'):0)),quiz=[-1,-1];
function editPage(){
 if(t==='noir')return `<section class="wrap lookbook">${top(editTitle,'Effortless / After dark')}<div class="pills">${tags(occasion.map(x=>x[0]),'night',night)}</div><div id="occasion"></div></section>`;
 if(t==='muse')return `<section class="wrap pins">${top('My <em>moodboard.</em>','Effortless / Your saved edit')}<p>Save the looks you love with a heart. Pin two to compare shades, lengths and prices. Tap again to unpin.</p><div id="pinned"></div><h2>Pin a new <em>look.</em></h2><div id="unpinned"></div></section>`;
 if(t==='club')return `<section class="wrap compare">${top('Head to head.','Compare two glueless wigs')}<div id="duel"></div></section>`;
 if(t==='bloom')return `<section class="wrap quiz">${top('Your consultation','Effortless / Style quiz')}<div class="split"><div><h2>How much <em>length?</em></h2>${lengthGallery()}</div><div><h2>Which <em>finish?</em></h2>${options(['Sleek','Waves','Curls & coils'],'finish',-1)}<button class="primary" data-match disabled>See my 3 matches ↓</button></div></div><div id="picks"></div></section>`;
 return `<section class="wrap lab">${top(editTitle,'Effortless / Silhouette studies')}<div class="styletabs">${styleTabs(false)}</div><div id="stylespace"></div></section>
 <section class="wrap styleguide"><div class="rowhead"><div>${topic('Silhouette cheat-sheet')}<h2>Compare the five families.</h2></div>${link('shop.html','Shop all 12 styles','textlink')}</div><div class="familymatrix">${styleFamilies.map((f,k)=>`<article><span class="num">0${k+1}</span><h3>${f.name}</h3><p>${f.note}</p><dl><div><dt>Lengths</dt><dd>${f.range}</dd></div><div><dt>Finish</dt><dd>${f.finish}</dd></div><div><dt>Cuts</dt><dd>${f.ids.map(i=>items[i].name).join(', ')}</dd></div></dl><a class="textlink" href="${path(f.lead)}">Start with ${items[f.lead].name} <span aria-hidden="true">↗</span></a></article>`).join('')}</div></section>`
}
function refreshEdit(){
 if($('#occasion')){
 let [label,ids,desc]=occasion[night];
 $('#occasion').innerHTML=`<div class="storypair">${pic(ids[0])}<div>${topic('Look 0'+(night+1))}<h2>${label}</h2><p>${desc}</p><p>${items[ids[0]].cut} · ${items[ids[0]].a}″ / ${items[ids[0]].b}″</p>${link(path(ids[0]),items[ids[0]].name+' · From £'+items[ids[0]].price)}</div></div>${grid(ids.slice(1),'pair')}`}
 if($('#pinned'))$('#pinned').innerHTML=state.saved.length?grid(state.saved,'boardgrid'):`<p class="paper">Your board is clear. Choose a look below to start.</p>`;
 if($('#unpinned'))$('#unpinned').innerHTML=grid(order.filter(i=>!state.saved.includes(i)));
 if($('#duel')){
 const ids=state.compare.slice();for(const i of order)if(ids.length<2&&!ids.includes(i))ids.push(i);
 $('#duel').innerHTML=ids.map((n,j)=>{let x=items[n];return `<div><label>Look 0${j+1}<select data-side="${j}">${items.map(a=>`<option value="${a.id}" ${a.id===ids[1-j]?'disabled':''} ${a.id===n?'selected':''}>${a.name}</option>`).join('')}</select></label>${pic(n)}<h2>${x.name}</h2>${[x.cut,x.shade,x.a+'″ or '+x.b+'″','From £'+x.price+' · sample'].map(v=>`<div class="spec">${v}</div>`).join('')}${link(path(n),'Shop '+x.name)}</div>`}).join('');
 $('#duel').querySelectorAll('select').forEach((s,j)=>s.onchange=()=>{ids[j]=+s.value;state.compare=ids;persist();refreshEdit()})}
}
function colorStudy(k){
 const [name,i]=colors[k],x=items[i];
 $$('[data-swatch]').forEach((b,j)=>b.setAttribute('aria-pressed',k===j));
 if(k===6){
  $('#swatchspace').innerHTML='<h2 class="inktitle">Six looks in black.</h2>'+[['Soft black',[6,9]],['Natural black',[0,2,7]],['Jet black',[3]]].map(([shade,ids])=>'<div class="tonerow"><strong>'+shade+' ('+ids.length+')</strong>'+ids.map(j=>'<a href="'+path(j)+'">'+pic(j)+'<span>'+items[j].name+' ↗<br>From £'+items[j].price+'</span></a>').join('')+'</div>').join('');
  return
 }
 $('#swatchspace').innerHTML=`<div class="swatchcard" style="background:${x.tone}">${pic(i)}<div>${topic('0'+(k+1)+' / '+name)}<h2>${x.shade}</h2><p>${x.name} · ${x.cut} · From £${x.price}</p>${link(path(i),'Shop '+x.name)}</div></div>`;
}
function styleStudy(k){
 const f=styleFamilies[k],lead=items[f.lead];
 $$('.lab [data-family]').forEach((b,j)=>b.setAttribute('aria-pressed',k===j));
 $('#stylespace').innerHTML=`<div class="swatchcard stylecard" style="background:${f.accent}">${pic(f.lead)}<div>${topic('0'+(k+1)+' / '+f.name)}<h2>${lead.cut}</h2><p class="leadmeta">${lead.name} · ${lead.texture} · ${lead.a}″ / ${lead.b}″ · From £${lead.price}</p><p>${f.note}</p><div class="specpills"><span>${f.range}</span><span>${f.finish}</span><span>Glueless S / M / L</span></div>${link(path(f.lead),'Shop '+lead.name+' · From £'+lead.price)}</div></div>
 <div class="familyrow"><strong>In ${f.name} (${f.ids.length})</strong>${f.ids.map(j=>`<a href="${path(j)}">${pic(j)}<span><b>${items[j].name}</b> · ${items[j].cut}<br><small>${items[j].a}″ / ${items[j].b}″ · From £${items[j].price} ↗</small></span></a>`).join('')}</div>`;
}
const address=`<fieldset><legend>01 &nbsp; UK delivery</legend><p>Use sample details. Your address stays on this page.</p><button type="button" data-sample class="textlink">Fill sample address ↘</button>
${[['Name','Alex Sample'],['Email','alex@example.com'],['Street','12 Example Street'],['Town','London'],['Postcode','SW1A 1AA']].map(([name,v])=>`<label>${name}<input required data-placeholder="${v}" name="${name}" autocomplete="off" type="${name==='Email'?'email':'text'}" pattern="${name==='Postcode'?'[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}':'.*'+String.fromCharCode(92)+'S.*'}"></label>`).join('')}</fieldset>`;
let delivery=5;
function sum(){return `<div class="bar"><span>Subtotal</span>£${total()}</div><div class="bar"><span>UK ${delivery===10?'express':'standard'}</span>£${delivery}</div><div class="bar amount"><b>${page==='bag'?'Estimated total':'Total'}</b><b>£${total()+delivery}</b></div>`}
function lines(check=false){return state.bag.map((l,k)=>{let x=items[l.i];return `<article class="bagline"><a href="${path(l.i)}">${pic(l.i)}</a><section><div class="bar"><b>${x.name}</b>£${line(l)*l.q}</div><p>${x.cut} · ${x.shade}</p><p>${l.long?x.b:x.a}″ · Cap ${l.cap} · ${l.q} × £${line(l)}</p>${check?'':`<div class="quantity"><button data-minus="${k}" aria-label="Decrease ${x.name}" ${l.q===1?'disabled':''}>−</button>${l.q}<button data-plus="${k}" aria-label="Increase ${x.name}" ${l.q>=9?'disabled':''}>+</button></div>
<a class="textlink" href="${path(l.i)}&edit=${k}">Edit fit</a> <button class="textlink" data-remove="${k}">Remove</button>`}</section></article>`}).join('')}
function bag(){return `<section class="wrap shopping">${top('Your bag','Effortless / '+qty()+' selected')}${qty()?`<div class="receipt"><div>${lines()}${link('shop.html','Keep shopping','textlink')}</div><aside><h2>Summary</h2>${sum()}<p>Standard delivery shown. Choose express at checkout.</p>${link('checkout.html','Demo checkout')}<p class="fine">No payment will be taken.</p></aside></div>`:empty('Your bag is empty.')}</section>`}
function checkout(){return `<section class="wrap shopping">${top('Checkout','Private demo · No payment')}${qty()?`<form class="receipt" id="purchase" autocomplete="off"><div>${address}<fieldset><legend>02 &nbsp; Delivery method</legend><label><input type="radio" name="delivery" checked value="5"> UK standard · £5</label><label><input type="radio" name="delivery" value="10"> UK express · £10</label></fieldset><fieldset><legend>03 &nbsp; Payment</legend><p>Simulation only. No card details required. Nothing will be charged, submitted or shipped.</p></fieldset></div>
<aside><a href="bag.html" class="textlink">Edit bag</a>${lines(true)}<div id="totals">${sum()}</div><button class="primary" type="submit">Place demo order ↗</button></aside></form>`:empty('Your bag is empty.')}</section>`}
function done(){const receipt=state.receipt;
 return `<section class="wrap done">${receipt?`${topic('Effortless / Demo confirmation')}<h1>Thank you.</h1><p>Demo order ${receipt.code} · ${receipt.qty} ${receipt.qty===1?"wig":"wigs"} · £${receipt.total} including delivery.</p>${receipt.delivery?'<p>UK '+(receipt.delivery===10?'express':'standard')+' · £'+receipt.delivery+'</p>':''}<div class="receipt-lines">${(receipt.lines||[]).map(l=>"<div>"+esc(l)+"</div>").join("")}</div><p>No money was taken and no order was sent.</p>`:'<h1>No demo orders yet.</h1>'}${link('shop.html','Back to the shop')}</section>`}

function compareCount(){if($('#comparebar'))$('#comparebar').textContent=state.compare.length===2?'Compare '+state.compare.map(i=>items[i].name).join(' + ')+' ↗':'Select two to compare ↗'}
function counts(){
 compareCount();
 $('.count').textContent=qty();$('.savecount').textContent=state.saved.length?state.saved.length:'';
 $$('[data-heart]').forEach(b=>b.setAttribute('aria-pressed',state.saved.includes(+b.dataset.heart)))
}
function press(b){[...b.parentElement.children].forEach(x=>x.setAttribute('aria-pressed',x===b))}
function say(s){const toast=$('#notice');toast.innerHTML=s;toast.classList.add('on');clearTimeout(say.timer);say.timer=setTimeout(()=>toast.classList.remove('on'),3400)}
let content=({index:home,shop,product,edit:editPage,fit,bag,checkout,confirmation:done}[page])();
root.innerHTML=head+'<main>'+content+'</main>'+foot+'<div role="status" id="notice"></div>';
if(page==='product')D.title=p.name+' · '+p.cut+' | Effortless';
if(page==='shop'){
 renderShop();$('.filters').oninput=renderShop;
 if(params.has('search'))$('#query').focus()
}
if(page==='edit')refreshEdit();
if($('#swatchspace'))colorStudy(0);
if($('#stylespace'))styleStudy(0);
counts();
if($('#cm'))$('#cm').oninput=e=>{
 const v=e.target.value,n=Number(v),size=v&&n>=52&&n<=60&&e.target.validity.valid?n<54.5?'S':n<=57?'M':'L':'';
 $('.sizing').textContent=size?'For '+v+' cm, this demo suggests cap '+size+'. Confirm the fit with your stylist.':'Enter 52 to 60 cm to one decimal place, or ask the stylist about other sizes.';
 state.size=size;persist();
 if(size&&page==='product'){cap=size;adjust()}
};
if($('#purchase')){
 $('#purchase').onchange=e=>{if(e.target.name==='delivery'){delivery=+e.target.value;$('#totals').innerHTML=sum()}};
 $('#purchase').onsubmit=e=>{e.preventDefault();if(!qty())return;state.receipt={delivery,lines:state.bag.map(l=>l.q+" × "+items[l.i].name+" · "+(t==='chroma'?items[l.i].shade+' · ':'')+(l.long?items[l.i].b:items[l.i].a)+"″ · Cap "+l.cap),qty:qty(),total:total()+delivery,code:'RH'+String(Date.now()).slice(-6)};state.bag=[];persist();location.href='confirmation.html'}
}
D.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('close'in d)b.closest('dialog').close();
 if('menu'in d)$('#menu').showModal();
 if('heart'in d){
  let i=+d.heart,k=state.saved.indexOf(i);if(k>=0)state.saved.splice(k,1);else state.saved.unshift(i);
  persist();if(saved)renderShop();if($('#pinned')){
    refreshEdit();
    if(k<0){
     const pin=$('#pinned .tile');
     pin.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
     pin.querySelector('button').focus({preventScroll:true})
    }
  }
  counts();
  if(!$('#pinned'))say(esc(items[i].name)+(k>=0?' removed':' saved')+' · <a href="'+(t==='muse'?'edit.html':'shop.html?saved=1')+'">View saved ↗</a>')
 }
 if('compare'in d){let i=+d.compare,j=state.compare.indexOf(i);
 if(j<0){state.compare.push(i);state.compare=state.compare.slice(-2)}else state.compare.splice(j,1);
 persist();compareCount();$$('[data-compare]').forEach(x=>x.textContent=state.compare.includes(+x.dataset.compare)?'✓ Comparing':'+ Compare');say('<a href="edit.html">'+(state.compare.length===2?'Compare '+state.compare.map(i=>items[i].name).join(' + '):'Choose two styles')+' ↗</a>')}
 if('clear'in d){shadeFilter=-1;familyFilter=-1;$$('[data-swatch]').forEach(x=>x.setAttribute('aria-pressed','false'));$$('[data-family]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.family==='-1'));$('#query').value='';$$('.filters select').forEach(s=>s.selectedIndex=0);renderShop()}
 if('family'in d){if(page==='shop'){familyFilter=+d.family;$$('[data-family]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.family===familyFilter));renderShop()}else styleStudy(+d.family)}
 if('swatch'in d){if(page==='shop'){shadeFilter=shadeFilter===+d.swatch?-1:+d.swatch;$$('[data-swatch]').forEach((x,k)=>x.setAttribute('aria-pressed',shadeFilter===k));renderShop()}else colorStudy(+d.swatch)}
 if('night'in d){night=+d.night;press(b);refreshEdit()}
 if('photo'in d){press(b);$('.zoom').classList.toggle('closeup',+d.photo===1)}
 if('zoom'in d)$('#lightbox').showModal();
 if('wish'in d||'finish'in d){press(b);quiz['wish'in d?0:1]=+('wish'in d?d.wish:d.finish);$('[data-match]').disabled=quiz.includes(-1);$('#picks').innerHTML=''}
 if('match'in d){
 const weight=i=>{const x=items[i];return 3*+(quiz[0]===(x.a<=10?0:x.a<18?1:2))+2*+(quiz[1]===(x.texture==='Straight'?0:x.texture==='Wavy'?1:2))};
 const ids=order.slice().sort((a,b)=>weight(b)-weight(a)).slice(0,3);
 state.shortlist=ids;persist();
 $('#picks').innerHTML='<h2>Your closest matches</h2><p>Length comes first, then texture. Compare the alternatives below.</p>'+grid(ids);$('#picks').scrollIntoView()
 }
 if('length'in d||'size'in d){let v='length'in d?'length':'size';if(v==='length')long=!!+d.length;else cap=sizes[+d.size];adjust();$('#choice [data-'+v+'="'+d[v]+'"]').focus({preventScroll:true})}
 if('sizeguide'in d){$('#sizedetail').open=true;$('#cm').focus()}
 if('add'in d){
 let match=state.bag.find((l,k)=>k!==idx&&l.i===p.id&&l.long===long&&l.cap===cap);
 let q=idx>=0?state.bag[idx].q:1;
 if(match&&match.q+q>9){say('Maximum nine of the same combination. <a href="bag.html">View bag</a>');return}
 if(idx>=0)state.bag.splice(idx,1);
 if(match)match.q+=q;else state.bag.push({i:p.id,long,cap,q});
 persist();location.href='bag.html';
 }
 for(const a of ['plus','minus','remove'])if(a in d){
  let k=+d[a];if(a==='remove')state.bag.splice(k,1);else state.bag[k].q+=a==='plus'?1:-1;persist();$('main').innerHTML=bag();counts();
  $('button[data-'+a+'="'+k+'"]')?.focus({preventScroll:true})
 }
 if('sample'in d)$$('[data-placeholder]').forEach(input=>input.value=input.dataset.placeholder)
});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
if(page==='index'){
 let raf=0;
 const move=()=>{raf=0;D.documentElement.style.setProperty('--travel',Math.min(1,scrollY/innerHeight))};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(move)},{passive:true});move()
}
})();
