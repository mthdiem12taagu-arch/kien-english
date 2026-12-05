{
const A=window.APP;
const {say,sayL,win,fimg,rnd,shuf,store,NM,disp,ipaOf,openCard,viW,viL}=A;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=p=>window.P2PIC?window.P2PIC(p):A.pic(p);
Object.assign(window.P2V||(window.P2V={}),{
eiffel:'<path d="M50 6l4 14h-8zM46 20h8l4 26H42zM40 46h20l14 46H62q-12-22-24 0H26z" fill="#8a6a4a"/><path d="M38 46h24M44 30h12M30 70h40" stroke="#5a4630" stroke-width="3"/><path d="M50 6v-4" stroke="#5a4630" stroke-width="2"/>',
pyramids:'<rect y="86" width="100" height="14" fill="#e8c38a"/><polygon points="34,20 66,86 2,86" fill="#e0b060"/><polygon points="34,20 66,86 40,86" fill="#c99645"/><polygon points="74,40 98,86 50,86" fill="#e0b060"/><polygon points="74,40 98,86 78,86" fill="#c99645"/><circle cx="86" cy="16" r="8" fill="#ffcc1a"/>',
steppyr:'<rect y="88" width="100" height="12" fill="#8ed16b"/><rect x="10" y="74" width="80" height="14" fill="#b0a08a"/><rect x="20" y="60" width="60" height="14" fill="#c2b29a"/><rect x="30" y="46" width="40" height="14" fill="#b0a08a"/><rect x="38" y="30" width="24" height="16" fill="#c2b29a"/><rect x="45" y="30" width="10" height="58" fill="#8f7f69"/><path d="M45 34h10M45 42h10M45 50h10M45 58h10M45 66h10M45 74h10M45 82h10" stroke="#6f6150" stroke-width="2"/>',
greatwall:'<rect width="100" height="100" fill="#cfe9ff"/><path d="M0 70Q20 40 40 56T80 36T100 30V100H0z" fill="#7cc95e"/><path d="M0 70Q20 40 40 56T80 36T100 30" stroke="#b9a07a" stroke-width="10" fill="none"/><path d="M0 64Q20 34 40 50T80 30T100 24" stroke="#9c8462" stroke-width="3" stroke-dasharray="4 3" fill="none"/><rect x="34" y="40" width="10" height="14" fill="#9c8462"/><rect x="74" y="22" width="10" height="14" fill="#9c8462"/>',
bigben:'<rect x="36" y="30" width="28" height="66" fill="#c9a86a"/><polygon points="36,30 50,4 64,30" fill="#6b5a3a"/><circle cx="50" cy="42" r="10" fill="#fff" stroke="#5a4630" stroke-width="2"/><path d="M50 42V35M50 42l5 3" stroke="#222" stroke-width="2"/><path d="M42 58h16M42 70h16M42 82h16" stroke="#a98a50" stroke-width="3"/>',
opera:'<rect y="74" width="100" height="26" fill="#5fb8ef"/><rect x="8" y="66" width="84" height="10" fill="#d9c9a8"/><path d="M14 66Q22 26 40 20Q34 44 40 66z" fill="#fff" stroke="#c9d1dc" stroke-width="2"/><path d="M36 66Q46 22 66 14Q58 42 64 66z" fill="#fff" stroke="#c9d1dc" stroke-width="2"/><path d="M60 66Q70 34 86 30Q80 50 86 66z" fill="#fff" stroke="#c9d1dc" stroke-width="2"/>',
windmill:'<rect y="86" width="100" height="14" fill="#8ed16b"/><polygon points="40,40 60,40 66,88 34,88" fill="#b5523b"/><polygon points="38,40 50,26 62,40" fill="#5a3a2a"/><rect x="45" y="70" width="10" height="18" fill="#5a3a2a"/><g transform="rotate(20 50 38)" fill="#f5efe0" stroke="#8a6a4a" stroke-width="1.5"><rect x="47" y="4" width="6" height="34"/><rect x="47" y="38" width="6" height="34"/><rect x="16" y="35" width="34" height="6"/><rect x="50" y="35" width="34" height="6"/></g><circle cx="50" cy="38" r="4" fill="#5a3a2a"/>',
waterfall:'<rect width="100" height="100" fill="#cfe9ff"/><rect x="0" y="20" width="100" height="22" fill="#6aa84f"/><rect x="18" y="40" width="64" height="44" fill="#5fb8ef"/><path d="M26 42v40M38 42v40M50 42v40M62 42v40M74 42v40" stroke="#e3f6ff" stroke-width="3"/><ellipse cx="50" cy="88" rx="44" ry="10" fill="#e3f6ff"/><rect x="0" y="40" width="18" height="60" fill="#8a6a4a"/><rect x="82" y="40" width="18" height="60" fill="#8a6a4a"/>',
halong:'<rect width="100" height="100" fill="#cfe9ff"/><rect y="64" width="100" height="36" fill="#3fa7c9"/><path d="M8 66Q10 30 20 26Q30 30 30 66z" fill="#3f8a4a"/><path d="M34 66Q36 14 50 10Q62 18 62 66z" fill="#2f7a3a"/><path d="M68 66Q70 38 80 34Q90 40 92 66z" fill="#3f8a4a"/><path d="M40 80h22l-4 6H44z" fill="#8a4b25"/><path d="M50 80V66l9 10z" fill="#f28c28"/>'});
const C=[
{c:'vn',k:'as',lm:['v:halong','Hạ Long Bay','It is blue and green. It has many little islands.'],an:['🐃','water buffalo','It is big. It is black. It helps on the farm.'],fd:['🍜','phở','It is hot. It is yummy. I like phở!'],w:['☀️','hot','It is hot. I wear a T-shirt.']},
{c:'jp',k:'as',lm:['🗻','Mount Fuji','It is tall. It is white on top.'],an:['🐒','snow monkey','It has a red face. It likes hot water.'],fd:['🍣','sushi','It has rice and fish. I like sushi!'],w:['❄️','snowy','It is snowy. I wear a sweater.']},
{c:'cn',k:'as',lm:['v:greatwall','the Great Wall','It is long. It is very, very long.'],an:['🐼','panda','It is black and white. It eats bamboo.'],fd:['🥟','dumplings','They are small. They are yummy.'],w:['🌤️','sunny','It is sunny. I wear a cap.']},
{c:'th',k:'as',lm:['🛕','a golden temple','It is gold. It is big.'],an:['🐘','elephant','It is big. It is gray. It has a long nose.'],fd:['🥭','mango sticky rice','It is sweet. It is yellow and white.'],w:['☀️','hot','It is hot. I wear a T-shirt.']},
{c:'in',k:'as',lm:['🕌','the Taj Mahal','It is white. It is big.'],an:['🐯','tiger','It is orange and black. It can run fast.'],fd:['🍛','curry','It is hot. It is spicy!'],w:['☀️','hot','It is hot. I wear a cap.']},
{c:'fr',k:'eu',lm:['v:eiffel','the Eiffel Tower','It is tall. It is brown.'],an:['🐓','rooster','It says cock-a-doodle-doo!'],fd:['🥐','croissant','It is yummy. It looks like a moon!'],w:['🌧️','rainy','It is rainy. I take an umbrella.']},
{c:'gb',k:'eu',lm:['v:bigben','Big Ben','It is a big clock. It is tall. Ding dong!'],an:['🐶','corgi dog','It is small. It has short legs.'],fd:['🐟🍟','fish and chips','It is yummy. I like fish and chips!'],w:['🌧️','rainy','It is rainy. I take an umbrella.']},
{c:'it',k:'eu',lm:['🏟️','the Colosseum','It is big. It is very old.'],an:['🐺','wolf','It is gray. It says awoo!'],fd:['🍕','pizza','It is round. It is yummy. I like pizza!'],w:['☀️','sunny','It is sunny. I wear a cap.']},
{c:'nl',k:'eu',lm:['v:windmill','a windmill','It is big. It turns in the wind.'],an:['🐄','cow','It is black and white. It says moo.'],fd:['🧀','cheese','It is yellow. It is yummy.'],w:['🌬️','windy','It is windy. The flag is flying!']},
{c:'ch',k:'eu',lm:['🏔️','the Alps','They are tall. They are white with snow.'],an:['🐄','cow','It has a big bell. It says moo.'],fd:['🍫','chocolate','It is brown. It is sweet. I like chocolate!'],w:['❄️','snowy','It is snowy. I wear a sweater.']},
{c:'eg',k:'af',lm:['v:pyramids','the pyramids','They are big. They are very old.'],an:['🐪','camel','It is brown. It walks in the sand.'],fd:['🫓','flatbread','It is round. It is flat.'],w:['☀️','hot','It is very hot. I drink water.']},
{c:'ke',k:'af',lm:['⛰️','Mount Kenya','It is tall. It is big.'],an:['🦁','lion','It is big. It says roar!'],fd:['🌽','corn','It is yellow. It is yummy.'],w:['☀️','sunny','It is sunny. I wear a cap.']},
{c:'za',k:'af',lm:['⛰️','Table Mountain','It is flat on top, like a table!'],an:['🐧','penguin','It is black and white. It can swim.'],fd:['🍇','grapes','They are purple. They are sweet.'],w:['🌤️','sunny','It is sunny. I wear a T-shirt.']},
{c:'us',k:'na',lm:['🗽','the Statue of Liberty','It is tall. It is green.'],an:['🦅','bald eagle','It is brown and white. It can fly high.'],fd:['🍔','a hamburger','It is big. It is yummy.'],w:['🌤️','sunny','It is sunny. I wear a cap.']},
{c:'ca',k:'na',lm:['v:waterfall','Niagara Falls','It is big. It has lots of water.'],an:['🐻‍❄️','polar bear','It is white. It is big.'],fd:['🥞','pancakes','They are sweet. I like pancakes!'],w:['❄️','snowy','It is snowy. I wear a sweater.']},
{c:'mx',k:'na',lm:['v:steppyr','a pyramid','It has many steps. It is very old.'],an:['🦅','eagle','It is brown. It is on the flag of Mexico!'],fd:['🌮','a taco','It is yummy. I like tacos!'],w:['☀️','hot','It is hot. I wear a T-shirt.']},
{c:'br',k:'sa',lm:['🌳🌴','the Amazon rainforest','It is green. It is very, very big.'],an:['🦜','parrot','It is red, blue and yellow. It can talk!'],fd:['🍍','a pineapple','It is yellow. It is sweet.'],w:['☀️','hot','It is hot. I wear a T-shirt.']},
{c:'ar',k:'sa',lm:['🏔️','the Andes','They are tall. They are long.'],an:['🐧','penguin','It is black and white. It can swim.'],fd:['🥩','beef','It is meat. It is yummy.'],w:['🥶','cold','It is cold. I wear a sweater.']},
{c:'pe',k:'sa',lm:['⛰️','Machu Picchu','It is on a mountain. It is very old.'],an:['🦙','llama','It is white. It is soft.'],fd:['🥔','potatoes','They are brown. They are yummy.'],w:['🌤️','sunny','It is sunny. I wear a cap.']},
{c:'au',k:'oc',lm:['v:opera','the Opera House','It is white. It looks like boats!'],an:['🦘','kangaroo','It is brown. It can jump!'],fd:['🥧','a meat pie','It is hot. It is yummy.'],w:['☀️','hot','It is hot. I wear a T-shirt.']},
{c:'nz',k:'oc',lm:['🏔️','mountains','They are tall. They are white on top.'],an:['🐑','sheep','It is white. It says baa.'],fd:['🥝','kiwi fruit','It is green. It is sweet.'],w:['🌧️','rainy','It is rainy. I take an umbrella.']}];
const ART=w=>/^(the |a |an )/i.test(w)?w:(/^[aeiou]/i.test(w)?'an ':'a ')+w;
const CONT={na:['North America','#ffb46e','M60 90C110 40 270 40 305 95C320 135 262 160 240 190C220 222 205 232 192 262C170 240 150 205 120 182C88 160 50 128 60 90Z',[175,120]],
sa:['South America','#7cc95e','M222 275C262 262 302 282 302 322C302 362 272 402 252 432C236 412 226 372 216 342C206 312 200 288 222 275Z',[255,340]],
eu:['Europe','#9ed8ff','M372 78C402 56 462 58 472 90C478 116 442 136 412 136C384 136 360 110 372 78Z',[420,98]],
af:['Africa','#ffd76a','M392 160C442 150 502 160 512 200C522 250 492 302 462 352C442 332 422 292 402 262C380 230 365 180 392 160Z',[450,240]],
as:['Asia','#ff9eb1','M482 66C562 36 702 46 742 98C762 140 722 192 662 212C622 226 592 252 560 242C530 232 500 192 482 152C470 120 466 90 482 66Z',[610,130]],
oc:['Oceania','#c3a6f0','M640 322C680 302 742 312 752 350C757 386 712 402 682 397C652 392 630 352 640 322Z M770 392c6-6 16-2 14 8-2 10-14 12-16 4z',[695,355]]};
let mode='map',ck=null,rid=0;
function mapSvg(){return `<svg viewBox="0 0 800 450" class="wmap"><rect width="800" height="450" rx="24" fill="#bfe3ff"/>${Object.entries(CONT).map(([k,[n,col,d,[lx,ly]]])=>`<g class="wc" data-k="${k}"><path d="${d}" fill="${col}" stroke="#fff" stroke-width="4"/><text x="${lx}" y="${ly}" text-anchor="middle" font-size="20" font-weight="900" font-family="Overpass,Arial" fill="#1b1f26">${n}</text>${C.filter(x=>x.k===k).map((x,i,a)=>`<image href="${A.furl(x.c)}" x="${lx-a.length*19+i*38}" y="${ly+10}" width="34" height="25" preserveAspectRatio="xMidYMid meet" opacity="${stamps().includes(x.c)?1:.55}"/>`).join('')}</g>`).join('')}<g id="wplane" style="transition:transform 1.2s ease-in-out;pointer-events:none"><g transform="translate(620 150)">${(window.TWSVG&&window.TWSVG('✈️',54))||''}</g></g></svg>`}
function draw(){rid++;const tabs=`<div class="bar" style="justify-content:flex-start"><button class="pill ${mode!=='quiz'?'':'alt'}" data-m="map">Explore</button><button class="pill ${mode==='quiz'?'':'alt'}" data-m="quiz">Quiz</button></div>`;
  if(mode==='quiz')return quiz(tabs);
  if(mode==='map'){$('#wbody').innerHTML=`${tabs}<div class="bar" style="justify-content:flex-start"><button class="pill" id="wpass" style="background:var(--yel);color:#2b2200">🛂 My passport: ${stamps().length}/${C.length}</button></div><p class="hint" style="margin:0">Chạm vào một châu lục: máy bay bay tới đó. Mở đủ 4 thẻ của một nước (công trình, con vật, món ăn, thời tiết) để nhận dấu hộ chiếu. Sưu tầm đủ ${C.length} dấu!</p>${mapSvg()}`;
    $('#wpass').onclick=()=>{mode='pass';draw()};
    $('#wbody .wmap').onclick=e=>{const g=e.target.closest('.wc');if(!g)return;ck=g.dataset.k;const [lx,ly]=CONT[ck][3];const pl=document.querySelector('#wplane');if(pl)pl.style.transform=`translate(${lx-620}px,${ly-150}px)`;say(`Let's fly to ${CONT[ck][0]}!`);setTimeout(()=>{mode='cont';draw()},1300)}}
  else if(mode==='pass'){const st=stamps();$('#wbody').innerHTML=`${tabs}<div class="bar" style="justify-content:flex-start"><button class="pill alt" id="wback">◀ Map</button><b style="font-size:24px">🛂 My passport</b></div><div class="wpass">${C.map(x=>`<button data-c="${x.c}" class="${st.includes(x.c)?'got':''}">${fimg(x.c)}<b>${esc(disp(x.c))}</b>${st.includes(x.c)?'<i>VISITED</i>':''}</button>`).join('')}</div>`;$('#wback').onclick=()=>{mode='map';draw()};$('#wbody .wpass').onclick=e=>{const b=e.target.closest('[data-c]');if(b)country(b.dataset.c)};say(`You have ${st.length} stamps!`)}
  else if(mode==='cont'){const list=C.filter(x=>x.k===ck);
    $('#wbody').innerHTML=`${tabs}<div class="bar" style="justify-content:flex-start"><button class="pill alt" id="wback">◀ Map</button><b style="font-size:24px">${CONT[ck][0]}</b></div><div class="wcl">${list.map(x=>`<button data-c="${x.c}">${fimg(x.c)}<b>${esc(disp(x.c))}</b><small class="vi">${esc(viW(NM[x.c]))}</small><span class="wmini">${P(x.lm[0])}${P(x.an[0])}${P(x.fd[0])}</span></button>`).join('')}</div>`;
    $('#wback').onclick=()=>{mode='map';draw()};
    $('#wbody .wcl').onclick=e=>{const b=e.target.closest('button');if(!b)return;country(b.dataset.c)}}}
let seen=new Set();
const stamps=()=>store.get('stamps',[]);
function stampCheck(c){if(seen.size<4||stamps().includes(c))return;const s=[...stamps(),c];store.set('stamps',s);setTimeout(()=>{A.closeCard();win(2);window.CHEER&&window.CHEER(`Stamp! You visited ${NM[c]}!`);A.playSeq([`Stamp!`,`You visited ${NM[c]}!`,`You have ${s.length} stamps.`],{gap:700});country(c)},6500)}
function country(c){const x=C.find(y=>y.c===c),nm=NM[c];mode='country';if(window.__lastC!==c){seen=new Set();window.__lastC=c}
  const tiles=[['lm','What do you see?',`I see ${x.lm[1]}.`,x.lm],['an','What do you see?',`I see ${ART(x.an[1])}.`,x.an],['fd','What do you have?',`I have ${x.fd[1]}.`,x.fd],['w','How is the weather?','',x.w]];
  $('#wbody').innerHTML=`<div class="bar" style="justify-content:flex-start"><button class="pill alt" id="wback">◀ ${CONT[x.k][0]}</button></div>
   <div class="wch"><div style="width:min(220px,45%)">${fimg(c)}</div><div><h2 style="font-size:clamp(30px,5vw,46px);font-weight:900">${esc(disp(c))}</h2><small class="ipa" style="font-size:18px">${esc(ipaOf(nm))}</small><small class="vi" style="font-size:18px">${esc(viW(nm))}</small><button class="pill" id="wsay" style="margin-top:8px">This is ${esc(disp(c))}. It is in ${CONT[x.k][0]}.</button><div class="hint" style="margin-top:6px">${stamps().includes(c)?'🛂 Đã có dấu hộ chiếu nước này!':'Mở đủ 4 thẻ để nhận dấu hộ chiếu 🛂'}</div></div></div>
   <div class="wtiles">${tiles.map(([k,q,a,t],i)=>`<button data-i="${i}">${P(t[0])}<b>${esc(t[1])}</b><small class="vi" style="color:inherit">${esc(viW(t[1]))}</small><small>${['Landmark','Animal','Food','Weather'][i]}</small></button>`).join('')}</div>`;
  const intro=`This is ${nm}. It is in ${CONT[x.k][0]}.`;say(intro);$('#wsay').onclick=()=>say(intro);
  $('#wback').onclick=()=>{mode='cont';draw()};
  $('#wbody .wtiles').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [k,q,a,t]=tiles[+b.dataset.i];
    seen.add(k);openCard({kind:'w',html:`<div style="width:60%;margin:0 auto" class="p2big">${P(t[0])}</div>`,word:t[1],line:[q,a,t[2]].filter(Boolean).join(' '),echo:a||t[1],after:()=>stampCheck(c),
      extra:`<div class="bridge">${fimg(c)}<span>${esc(disp(c))}</span></div>`})}}
function quiz(tabs){const r0=rid;const x=rnd(C),others=shuf(C.filter(y=>y!==x&&y.k!==x.k)).slice(0,3),opts=shuf([x,...others]);const t=rnd(['an','lm','fd','w2']);
  let q,ok,pics;const nm=NM[x.c];
  if(t==='an'){q=`Where does the ${x.an[1]} live?`;ok=`Yes! ${x.an[2]} It lives in ${nm}.`;pics=o=>fimg(o.c)}
  else if(t==='lm'){q=`Where is ${x.lm[1]}?`;ok=`Yes! ${x.lm[1][0].toUpperCase()+x.lm[1].slice(1)} is in ${nm}.`;pics=o=>fimg(o.c)}
  else if(t==='fd'){q=`What do people eat in ${nm}?`;ok=`Yes! ${x.fd[2]}`;pics=o=>P(o.fd[0])}
  else{q=`Which flag is ${nm}? It is in ${CONT[x.k][0]}.`;ok=`Yes! This is ${nm}.`;pics=o=>fimg(o.c)}
  let tries=0;
  $('#wbody').innerHTML=`${tabs}<div class="quiz"><button class="q" id="wq" style="font-size:clamp(24px,4.5vw,40px)">${esc(q)}<small class="ipa">${esc(ipaOf(q))}</small></button>${t==='an'?`<div class="qshow" style="width:min(200px,50%)">${P(x.an[0])}</div>`:t==='lm'?`<div class="qshow" style="width:min(200px,50%)">${P(x.lm[0])}</div>`:''}
   <div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${pics(o)}</button>`).join('')}</div><div class="bar"><button class="pill alt" id="wh">Listen again</button><button class="pill" id="wn">Next</button></div></div>`;
  say(q);$('#wq').onclick=$('#wh').onclick=()=>say(q);$('#wn').onclick=()=>{rid++;quiz(tabs)};
  $('#wbody .opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.classList.contains('no'))return;const o=opts[+b.dataset.i];
    if(o===x){b.classList.add('yes');say(ok);if(!tries)win();setTimeout(()=>{if(r0===rid&&mode==='quiz')quiz(tabs)},Math.max(2800,ok.length*80))}
    else{tries++;b.classList.add('no');say(t==='fd'?`That is ${o.fd[1]}. People eat it in ${NM[o.c]}.`:`That's ${NM[o.c]}. Try again!`)}}}
document.addEventListener('click',e=>{const b=e.target.closest('#wbody [data-m]');if(!b)return;mode=b.dataset.m;draw()});
window.WDATA=C;window.WCONT=CONT;const prev=window.ONVIEW;
window.ONVIEW=v=>{if(prev)prev(v);if(v==='world'){mode=mode==='quiz'?'quiz':mode==='pass'?'pass':'map';draw()}};
if(location.hash.slice(1)==='world')window.ONVIEW('world');
}
