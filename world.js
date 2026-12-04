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
{c:'vn',k:'as',lm:['v:halong','Hạ Long Bay','Hạ Long Bay has many little rock islands.'],an:['🐃','water buffalo','The water buffalo helps on the rice field.'],fd:['🍜','phở','I have phở. Yum!'],w:['☀️','hot','It is hot in Vietnam. Wear a T-shirt!']},
{c:'jp',k:'as',lm:['🗻','Mount Fuji','Mount Fuji is tall. It has snow on top.'],an:['🐒','snow monkey','Snow monkeys sit in hot water in Japan.'],fd:['🍣','sushi','I have sushi.'],w:['❄️','snowy','It is snowy in Japan in winter. Wear a sweater!']},
{c:'cn',k:'as',lm:['v:greatwall','the Great Wall','The Great Wall is very, very long.'],an:['🐼','panda','The panda eats bamboo.'],fd:['🥟','dumplings','I have dumplings.'],w:['🌤️','sunny','It is sunny in China today.']},
{c:'th',k:'as',lm:['🛕','a golden temple','Thailand has many golden temples.'],an:['🐘','elephant','The elephant is big.'],fd:['🥭','mango sticky rice','I have mango sticky rice.'],w:['☀️','hot','It is hot in Thailand. Wear a cap!']},
{c:'in',k:'as',lm:['🕌','the Taj Mahal','The Taj Mahal is a big white building.'],an:['🐯','tiger','The tiger is orange and black.'],fd:['🍛','curry','I have curry. It is spicy!'],w:['☀️','hot','It is hot in India.']},
{c:'fr',k:'eu',lm:['v:eiffel','the Eiffel Tower','The Eiffel Tower is very tall.'],an:['🐓','rooster','The rooster is a symbol of France.'],fd:['🥐','croissant','I have a croissant.'],w:['🌧️','rainy','It is rainy in France. Take an umbrella!']},
{c:'gb',k:'eu',lm:['v:bigben','Big Ben','Big Ben is a big clock tower. Ding dong!'],an:['🐶','corgi dog','The Queen loved corgi dogs.'],fd:['🐟🍟','fish and chips','I have fish and chips.'],w:['🌧️','rainy','It is rainy in the United Kingdom.']},
{c:'it',k:'eu',lm:['🏟️','the Colosseum','The Colosseum is very old.'],an:['🐺','wolf','There is a wolf in an old story of Rome.'],fd:['🍕','pizza','I have pizza!'],w:['☀️','sunny','It is sunny in Italy.']},
{c:'nl',k:'eu',lm:['v:windmill','a windmill','The Netherlands has many windmills.'],an:['🐄','cow','Dutch cows give milk for cheese.'],fd:['🧀','cheese','I have cheese.'],w:['🌬️','windy','It is windy in the Netherlands.']},
{c:'ch',k:'eu',lm:['🏔️','the Alps','The Alps are tall, snowy mountains.'],an:['🐄','cow','Swiss cows wear big bells.'],fd:['🍫','chocolate','I have Swiss chocolate.'],w:['❄️','snowy','It is snowy in the Alps. Put on your sweater!']},
{c:'eg',k:'af',lm:['v:pyramids','the pyramids','The pyramids are very big and very old.'],an:['🐪','camel','The camel walks in the desert.'],fd:['🫓','flatbread','I have flatbread.'],w:['☀️','hot','It is very hot in Egypt. I am thirsty!']},
{c:'ke',k:'af',lm:['⛰️','Mount Kenya','Mount Kenya is a tall mountain.'],an:['🦁','lion','The lion says roar!'],fd:['🌽','corn','People in Kenya eat ugali. It is made from corn.'],w:['☀️','sunny','It is sunny in Kenya.']},
{c:'za',k:'af',lm:['⛰️','Table Mountain','Table Mountain is flat on top, like a table!'],an:['🐧','penguin','Penguins live on a beach in South Africa!'],fd:['🍇','grapes','I have grapes.'],w:['🌤️','sunny','It is sunny in South Africa.']},
{c:'us',k:'na',lm:['🗽','the Statue of Liberty','The Statue of Liberty holds a torch.'],an:['🦅','bald eagle','The bald eagle can fly high.'],fd:['🍔','hamburger','I have a hamburger.'],w:['🌤️','sunny','It is sunny in the United States today.']},
{c:'ca',k:'na',lm:['v:waterfall','Niagara Falls','Niagara Falls is a very big waterfall.'],an:['🐻‍❄️','polar bear','The polar bear is white.'],fd:['🥞','pancakes','I have pancakes with maple syrup.'],w:['❄️','snowy','It is snowy in Canada. Wear a sweater!']},
{c:'mx',k:'na',lm:['v:steppyr','a pyramid','Mexico has old pyramids with many steps.'],an:['🦅','eagle','There is an eagle on the flag of Mexico.'],fd:['🌮','taco','I have a taco.'],w:['☀️','hot','It is hot in Mexico.']},
{c:'br',k:'sa',lm:['🌳🌴','the Amazon rainforest','The Amazon is a very big forest.'],an:['🦜','parrot','The parrot can talk!'],fd:['🍍','pineapple','I have pineapple.'],w:['☀️','hot','It is hot in Brazil.']},
{c:'ar',k:'sa',lm:['🏔️','the Andes','The Andes are very long mountains.'],an:['🐧','penguin','Penguins live in the south of Argentina.'],fd:['🥩','beef','People in Argentina eat a lot of beef.'],w:['🥶','cold','It is cold in the south of Argentina.']},
{c:'pe',k:'sa',lm:['⛰️','Machu Picchu','Machu Picchu is an old city on a mountain.'],an:['🦙','llama','The llama has soft fur.'],fd:['🥔','potatoes','Peru has many kinds of potatoes!'],w:['🌤️','sunny','It is sunny in Peru.']},
{c:'au',k:'oc',lm:['v:opera','the Opera House','The Sydney Opera House looks like big white sails.'],an:['🦘','kangaroo','The kangaroo can jump.'],fd:['🥧','meat pie','I have a meat pie.'],w:['☀️','hot','It is hot in Australia.']},
{c:'nz',k:'oc',lm:['🏔️','mountains','New Zealand has tall mountains.'],an:['🐑','sheep','New Zealand has many, many sheep.'],fd:['🥝','kiwi fruit','I have a kiwi fruit.'],w:['🌧️','rainy','It is rainy and green in New Zealand.']}];
const CONT={na:['North America','#ffb46e','M60 90C110 40 270 40 305 95C320 135 262 160 240 190C220 222 205 232 192 262C170 240 150 205 120 182C88 160 50 128 60 90Z',[175,120]],
sa:['South America','#7cc95e','M222 275C262 262 302 282 302 322C302 362 272 402 252 432C236 412 226 372 216 342C206 312 200 288 222 275Z',[255,340]],
eu:['Europe','#9ed8ff','M372 78C402 56 462 58 472 90C478 116 442 136 412 136C384 136 360 110 372 78Z',[420,98]],
af:['Africa','#ffd76a','M392 160C442 150 502 160 512 200C522 250 492 302 462 352C442 332 422 292 402 262C380 230 365 180 392 160Z',[450,240]],
as:['Asia','#ff9eb1','M482 66C562 36 702 46 742 98C762 140 722 192 662 212C622 226 592 252 560 242C530 232 500 192 482 152C470 120 466 90 482 66Z',[610,130]],
oc:['Oceania','#c3a6f0','M640 322C680 302 742 312 752 350C757 386 712 402 682 397C652 392 630 352 640 322Z M770 392c6-6 16-2 14 8-2 10-14 12-16 4z',[695,355]]};
let mode='map',ck=null,rid=0;
function mapSvg(){return `<svg viewBox="0 0 800 450" class="wmap"><rect width="800" height="450" rx="24" fill="#bfe3ff"/>${Object.entries(CONT).map(([k,[n,col,d,[lx,ly]]])=>`<g class="wc" data-k="${k}"><path d="${d}" fill="${col}" stroke="#fff" stroke-width="4"/><text x="${lx}" y="${ly}" text-anchor="middle" font-size="20" font-weight="900" font-family="Overpass,Arial" fill="#1b1f26">${n}</text>${C.filter(x=>x.k===k).map((x,i,a)=>`<image href="${A.furl(x.c)}" x="${lx-a.length*19+i*38}" y="${ly+10}" width="34" height="25" preserveAspectRatio="xMidYMid meet"/>`).join('')}</g>`).join('')}</svg>`}
function draw(){rid++;const tabs=`<div class="bar" style="justify-content:flex-start"><button class="pill ${mode!=='quiz'?'':'alt'}" data-m="map">Explore</button><button class="pill ${mode==='quiz'?'':'alt'}" data-m="quiz">Quiz</button></div>`;
  if(mode==='quiz')return quiz(tabs);
  if(mode==='map'){$('#wbody').innerHTML=`${tabs}<p class="hint" style="margin:0">Bản đồ đơn giản: chạm vào một châu lục để xem các nước. Mỗi nước có 4 thẻ: công trình nổi tiếng, con vật, món ăn, thời tiết — dùng lại mẫu câu PF2.</p>${mapSvg()}`;
    $('#wbody .wmap').onclick=e=>{const g=e.target.closest('.wc');if(!g)return;ck=g.dataset.k;mode='cont';say(CONT[ck][0]+'!');draw()}}
  else if(mode==='cont'){const list=C.filter(x=>x.k===ck);
    $('#wbody').innerHTML=`${tabs}<div class="bar" style="justify-content:flex-start"><button class="pill alt" id="wback">◀ Map</button><b style="font-size:24px">${CONT[ck][0]}</b></div><div class="wcl">${list.map(x=>`<button data-c="${x.c}">${fimg(x.c)}<b>${esc(disp(x.c))}</b><small class="vi">${esc(viW(NM[x.c]))}</small><span class="wmini">${P(x.lm[0])}${P(x.an[0])}${P(x.fd[0])}</span></button>`).join('')}</div>`;
    $('#wback').onclick=()=>{mode='map';draw()};
    $('#wbody .wcl').onclick=e=>{const b=e.target.closest('button');if(!b)return;country(b.dataset.c)}}}
function country(c){const x=C.find(y=>y.c===c),nm=NM[c];mode='country';
  const tiles=[['lm','What do you see?',`I see ${x.lm[1]}.`,x.lm],['an','What do you see?',`I see a ${x.an[1]}.`,x.an],['fd','What do you have?',`I have ${x.fd[1]}.`,x.fd],['w','How is the weather?',x.w[2],x.w]];
  $('#wbody').innerHTML=`<div class="bar" style="justify-content:flex-start"><button class="pill alt" id="wback">◀ ${CONT[x.k][0]}</button></div>
   <div class="wch"><div style="width:min(220px,45%)">${fimg(c)}</div><div><h2 style="font-size:clamp(30px,5vw,46px);font-weight:900">${esc(disp(c))}</h2><small class="ipa" style="font-size:18px">${esc(ipaOf(nm))}</small><small class="vi" style="font-size:18px">${esc(viW(nm))}</small><button class="pill" id="wsay" style="margin-top:8px">This is ${esc(disp(c))}. It is in ${CONT[x.k][0]}.</button></div></div>
   <div class="wtiles">${tiles.map(([k,q,a,t],i)=>`<button data-i="${i}">${P(t[0])}<b>${esc(t[1])}</b><small class="vi" style="color:inherit">${esc(viW(t[1]))}</small><small>${['Landmark','Animal','Food','Weather'][i]}</small></button>`).join('')}</div>`;
  const intro=`This is ${nm}. It is in ${CONT[x.k][0]}.`;say(intro);$('#wsay').onclick=()=>say(intro);
  $('#wback').onclick=()=>{mode='cont';draw()};
  $('#wbody .wtiles').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [k,q,a,t]=tiles[+b.dataset.i];
    openCard({kind:'w',html:`<div style="width:60%;margin:0 auto" class="p2big">${P(t[0])}</div>`,word:t[1],line:`${q} ${a} ${t[2]}`,echo:a,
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
window.WDATA=C;const prev=window.ONVIEW;
window.ONVIEW=v=>{if(prev)prev(v);if(v==='world'){mode=mode==='quiz'?'quiz':'map';draw()}};
if(location.hash.slice(1)==='world')window.ONVIEW('world');
}
