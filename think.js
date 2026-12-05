{
const A=window.APP;
const {say,win,rnd,shuf,store,ipaOf}=A;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=p=>window.P2PIC?window.P2PIC(p):A.pic(p);
const LV=['Level 1: cờ & biển báo','Level 2: trộn','Level 3: cuộc sống'];
/* ---- Sort it ---- */
const SORT=[
{l:1,q:'Stars or no stars?',A:['⭐','stars'],B:['🚫','no stars'],it:[['f:vn','A','Vietnam'],['f:cn','A','China'],['f:us','A','the United States'],['f:jp','B','Japan'],['f:fr','B','France'],['f:ca','B','Canada']]},
{l:1,q:'Red or no red?',A:['c:red','red'],B:['🚫','no red'],it:[['f:jp','A','Japan'],['f:ca','A','Canada'],['f:tr','A','Turkey'],['f:se','B','Sweden'],['f:ua','B','Ukraine'],['f:ar','B','Argentina']]},
{l:1,q:'Circle or triangle?',A:['sh:circle','circle'],B:['sh:triangle','triangle'],it:[['s:noentry','A','no entry'],['s:speed','A','speed limit'],['s:left','A','turn left'],['s:yield','B','give way'],['s:kids','B','children'],['s:train','B','train']]},
{l:2,q:'Blue sign or red sign?',A:['c:blue','blue'],B:['c:red','red'],it:[['s:park','A','parking'],['s:bus','A','bus stop'],['s:left','A','turn left'],['s:stop','B','stop'],['s:noentry','B','no entry'],['s:yield','B','give way']]},
{l:2,q:'Can it fly?',A:['🕊️','can fly'],B:['🚫','cannot fly'],it:[['🐦','A','bird'],['🦋','A','butterfly'],['✈️','A','airplane'],['🐟','B','fish'],['🐘','B','elephant'],['🚗','B','car']]},
{l:2,q:'Hot country or cold country?',A:['☀️','hot'],B:['❄️','cold'],it:[['f:th','A','Thailand'],['f:eg','A','Egypt'],['f:br','A','Brazil'],['f:fi','B','Finland'],['f:is','B','Iceland'],['f:ca','B','Canada']]},
{l:3,q:'Fruit or vegetable?',A:['🍎','fruit'],B:['🥦','vegetable'],it:[['🍌','A','banana'],['🍇','A','grapes'],['🍓','A','strawberry'],['🥕','B','carrot'],['🥦','B','broccoli'],['🌽','B','corn']]},
{l:3,q:'Animal or toy?',A:['🐾','animal'],B:['🧸','toy'],it:[['🐶','A','dog'],['🐄','A','cow'],['🐰','A','rabbit'],['⚽','B','ball'],['🪁','B','kite'],['v:blocks','B','blocks']]},
{l:3,q:'In the sky or in the water?',A:['☁️','sky'],B:['🌊','water'],it:[['🌙','A','moon'],['🐦','A','bird'],['🚁','A','helicopter'],['🐟','B','fish'],['🐳','B','whale'],['🚢','B','ship']]},
{l:3,q:'Hot or cold?',A:['🔥','hot'],B:['🧊','cold'],it:[['☀️','A','sun'],['🍲','A','soup'],['☕','A','hot drink'],['❄️','B','snow'],['🍦','B','ice cream'],['⛄','B','snowman']]}];
/* ---- What comes next ---- */
const TOK={1:[['c:red','red'],['c:white','white'],['c:blue','blue'],['c:yellow','yellow'],['f:vn','Vietnam'],['f:jp','Japan'],['f:fr','France'],['s:stop','stop'],['s:green','green light'],['s:red','red light']],
2:[['sh:circle','circle'],['sh:square','square'],['sh:triangle','triangle'],['f:br','Brazil'],['f:ca','Canada'],['s:park','parking'],['🚗','car'],['🚌','bus']],
3:[['🍎','apple'],['🍌','banana'],['☀️','sun'],['🌙','moon'],['🐶','dog'],['🐱','cat'],['🌸','flower'],['🍃','leaf'],['👟','shoe'],['🧦','sock']]};
const PATS={1:['AB','AB'],2:['AB','AAB','ABB'],3:['AAB','ABB','ABC']};
/* ---- Which has more ---- */
const CMP={1:[[['f:us','the United States',50],['f:vn','Vietnam',1],'Which flag has more stars?'],[['f:cn','China',5],['f:pa','Panama',2],'Which flag has more stars?'],[['f:au','Australia',6],['f:nz','New Zealand',4],'Which flag has more stars?'],[['f:ph','the Philippines',3],['f:cl','Chile',1],'Which flag has more stars?'],[['f:ve','Venezuela',8],['f:pa','Panama',2],'Which flag has more stars?']],
2:[[['rep:🍎:5','five apples',5],['rep:🍎:3','three apples',3],'Which has more apples?'],[['rep:🚗:4','four cars',4],['rep:🚗:2','two cars',2],'Which has more cars?'],[['rep:⭐:6','six stars',6],['rep:⭐:4','four stars',4],'Which has more stars?'],[['rep:🎈:3','three balloons',3],['rep:🎈:1','one balloon',1],'Which has more balloons?']],
3:[[['🐘','the elephant',9],['🐭','the mouse',1],'Which is bigger?'],[['🦒','the giraffe',9],['🐧','the penguin',2],'Which is taller?'],[['🐜','the ant',1],['🐶','the dog',5],'Which is smaller?',true],[['🚌','the bus',8],['🚲','the bike',2],'Which is bigger?'],[['🐢','the turtle',1],['🐇','the rabbit',9],'Which is faster?']]};
/* ---- What comes first ---- */
const SEQ={1:[{q:'How do we cross the road?',s:[['s:stop','Stop.'],['👀','Look left and right.'],['s:walk','Walk on the crosswalk.']]},{q:'Let\'s take the bus!',s:[['s:bus','Wait at the bus stop.'],['🚌','Get on the bus.'],['🪑','Sit down.']]}],
2:[{q:'How do we wash our hands?',s:[['💧','Wet your hands.'],['🧼','Use soap.'],['🙌','Clean hands!']]},{q:'How does a plant grow?',s:[['v:seed','A seed.'],['🌱','A little plant.'],['🌻','A big flower.']]},{q:'How do we get dressed?',s:[['🧦','Put on socks.'],['👟','Put on shoes.'],['🚶','Go out.']]}],
3:[{q:'What happens in a day?',s:[['🌅','Morning.'],['☀️','Afternoon.'],['🌙','Night.']]},{q:'How does a butterfly grow?',s:[['🥚','An egg.'],['🐛','A caterpillar.'],['🦋','A butterfly.']]},{q:'Lunch time! What is first?',s:[['🧼','Wash your hands.'],['🍚','Eat lunch.'],['🪥','Brush your teeth.']]},{q:'How do we grow up?',s:[['👶','A baby.'],['🧒','A child.'],['🧑','A grown-up.']]}]};
/* ---- What should we do ---- */
const DO={1:[{q:'Red light! What do we do?',g:['✋','We stop.'],b:['🏃','We run.']},{q:'The sign says no entry. What do we do?',g:['↩️','We turn back.'],b:['🚶','We go in.']},{q:'We want to cross the road. What do we do?',g:['👀','Look left and right.'],b:['🙈','Close my eyes.']},{q:'Green light! What do we do?',g:['🚶','We go.'],b:['😴','We sleep.']}],
2:[{q:'Your friend wants your toy. What do you do?',g:['🤝','I share.'],b:['😠','I say no and grab it.']},{q:'Your friend is sad. What do you do?',g:['🤗','I give a hug.'],b:['😆','I laugh.']},{q:'Many children are waiting. What do you do?',g:['⏳','I wait for my turn.'],b:['🏃','I push and go first.']},{q:'Your teacher is talking. What do you do?',g:['👂','I listen.'],b:['🗣️','I shout.']}],
3:[{q:'It is raining. What do you take?',g:['☂️','An umbrella.'],b:['🕶️','Sunglasses.']},{q:'Your hands are dirty. It is lunch time!',g:['🧼','I wash my hands.'],b:['🍚','I eat now.']},{q:'It is cold and snowy. What do you wear?',g:['🧥','A warm coat.'],b:['🩳','Shorts.']},{q:'It is night. What do you do?',g:['😴','I go to sleep.'],b:['⚽','I play soccer.']},{q:'You see a bottle on the ground.',g:['♻️','I recycle it.'],b:['🙈','I leave it.']}]};
const GAMES=[['match','Match it!','Nối từ Anh–Việt'],['sort','Sort it','Phân loại'],['next','What comes next?','Quy luật'],['more','Which has more?','So sánh'],['first','What comes first?','Thứ tự'],['do','What should we do?','Ứng xử']];
let g='match',lvl=store.get('tlvl',1),streak=0,rid=0;
const rp=p=>{if(p.startsWith('rep:')){const [,e,n]=p.split(':');return `<div class="rep">${Array.from({length:+n},()=>`<span>${P(e)}</span>`).join('')}</div>`}return P(p)};
function frame(inner){$('#tkbody').innerHTML=`<div class="bar" style="justify-content:flex-start" id="tkg">${GAMES.map(([k,n,v])=>`<button class="pill ${k===g?'':'alt'}" data-g="${k}">${n}<small style="display:block;font-size:12px;font-weight:700;opacity:.8">${v}</small></button>`).join('')}</div>
  <div class="bar" style="justify-content:flex-start" id="tkl">${[1,2,3].map(l=>`<button class="pill ${l===lvl?'':'alt'}" data-l="${l}" style="font-size:14px">${LV[l-1]}</button>`).join('')}</div><div class="quiz" id="tkm">${inner}</div>
  <p class="hint">Trò chơi tư duy: phân loại, quy luật, so sánh, sắp xếp thứ tự, ứng xử. Level 1 dùng cờ và biển báo; đúng liền 5 câu sẽ tự lên level — càng lên cao càng ít cờ, nhiều kiến thức cuộc sống.</p>`;
  $('#tkg').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;g=b.dataset.g;run()};
  $('#tkl').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lvl=+b.dataset.l;store.set('tlvl',lvl);streak=0;run()}}
function good(n=1){win(n);streak++;if(streak>=5&&lvl<3){lvl++;store.set('tlvl',lvl);streak=0;setTimeout(()=>{say(`Level ${lvl}! Super!`);window.CHEER&&window.CHEER(`Level ${lvl}! Super!`)},1800)}}
const pickL=o=>o[lvl]||o[1];
function run(){rid++;({match,sort,next,more,first,do:doit})[g]()}
const Q=q=>`<button class="q" id="tq" style="font-size:clamp(24px,4.5vw,40px)">${esc(q)}<small class="ipa">${esc(ipaOf(q))}</small></button>`;
const bindQ=q=>{const b=$('#tq');if(b)b.onclick=()=>say(q)};
const nextBtn=()=>`<div class="bar"><button class="pill" id="tkn">Next</button></div>`;
function sort(){const pool=SORT.filter(r=>r.l===lvl);const r=rnd(pool.length?pool:SORT),its=shuf(r.it);let i=0,tries=0;const r0=rid;
  const draw=()=>{const x=its[i];frame(`${Q(r.q)}<div class="sbins"><button class="sbin" data-b="A">${P(r.A[0])}<b>${esc(r.A[1])}</b><div class="sbx" id="bxA"></div></button><div class="scur">${x?P(x[0]):'🎉'}</div><button class="sbin" data-b="B">${P(r.B[0])}<b>${esc(r.B[1])}</b><div class="sbx" id="bxB"></div></button></div>${nextBtn()}`);bindQ(r.q);
    its.slice(0,i).forEach(y=>{$('#bx'+y[1]).insertAdjacentHTML('beforeend',`<span>${P(y[0])}</span>`)});
    $('#tkn').onclick=sort;
    document.querySelectorAll('.sbin').forEach(b=>b.onclick=()=>{if(!x)return;if(b.dataset.b===x[1]){say(`${x[2]}. ${x[1]==='A'?r.A[1]:r.B[1]}!`);i++;if(i>=its.length){good(2);setTimeout(()=>{if(r0===rid)say('All done! Great sorting!')},1200)}draw()}else{tries++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');say(`Hmm. ${x[2]}. Try again!`)}})};
  draw();say(r.q)}
function next(){const toks=shuf(pickL(TOK)),pt=rnd(pickL(PATS)),n=pt.length,un=toks.slice(0,n===3&&pt==='ABC'?3:2),map={A:un[0],B:un[1],C:un[2]||un[0]};
  const seq=[];const reps=pt.length===2?3:2;for(let k=0;k<reps;k++)for(const ch of pt)seq.push(map[ch]);const ans=seq.pop();
  const opts=shuf([ans,...shuf(toks.filter(t=>t!==ans)).slice(0,2)]);let tries=0;const q='What comes next?';
  frame(`${Q(q)}<div class="pseq">${seq.map(t=>`<span>${P(t[0])}</span>`).join('')}<span class="pq">?</span></div><div class="opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${opts.map((t,i)=>`<button class="opt" data-i="${i}">${P(t[0])}</button>`).join('')}</div>${nextBtn()}`);
  bindQ(q);say(`${seq.map(t=>t[1]).join(', ')}. What comes next?`);$('#tkn').onclick=next;
  $('#tkm .opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.classList.contains('no'))return;const t=opts[+b.dataset.i];
    if(t===ans){b.classList.add('yes');document.querySelector('.pq').innerHTML=P(t[0]);say(`Yes! ${[...seq,ans].map(x=>x[1]).join(', ')}!`);if(!tries)good();const r0=rid;setTimeout(()=>{if(r0===rid&&g==='next')next()},3200)}
    else{tries++;b.classList.add('no');say(`Not ${t[1]}. Look again!`)}}}
function more(){const c=rnd(pickL(CMP)),[a,b,q,less]=c,items=shuf([a,b]);const win1=less?(a[2]<b[2]?a:b):(a[2]>b[2]?a:b);let tries=0;
  frame(`${Q(q)}<div class="opts">${items.map((x,i)=>`<button class="opt" data-i="${i}" style="min-height:180px">${rp(x[0])}</button>`).join('')}</div>${nextBtn()}`);
  bindQ(q);say(q);$('#tkn').onclick=more;
  $('#tkm .opts').onclick=e=>{const bt=e.target.closest('.opt');if(!bt||bt.classList.contains('no'))return;const x=items[+bt.dataset.i];
    if(x===win1){bt.classList.add('yes');const other=x===a?b:a;const ok=q.includes('stars')&&x[0].startsWith('f:')?`Yes! ${x[1]} has ${x[2]} stars. ${other[1]} has ${other[2]}.`:`Yes! ${x[1][0].toUpperCase()+x[1].slice(1)}!`;say(ok);if(!tries)good();const r0=rid;setTimeout(()=>{if(r0===rid&&g==='more')more()},3000)}
    else{tries++;bt.classList.add('no');say('Look again!')}}}
function first(){const s=rnd(pickL(SEQ)),order=shuf(s.s.map((x,i)=>i));let k=0,tries=0;
  frame(`${Q(s.q)}<div class="opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${order.map(i=>`<button class="opt sq" data-i="${i}"><span class="sqn"></span>${P(s.s[i][0])}<small>${esc(s.s[i][1])}</small></button>`).join('')}</div>${nextBtn()}`);
  bindQ(s.q);say(s.q+' Tap one, two, three.');$('#tkn').onclick=first;
  $('#tkm .opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.classList.contains('yes'))return;const i=+b.dataset.i;
    if(i===k){b.classList.add('yes');b.querySelector('.sqn').textContent=k+1;say(`${['One','Two','Three'][k]}. ${s.s[i][1]}`);k++;if(k===3){if(!tries)good();const r0=rid;setTimeout(()=>{if(r0===rid&&g==='first'){say(s.s.map(x=>x[1]).join(' '))}},1800)}}
    else{tries++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');say(k===0?'What comes first?':'What comes next?')}}}
function doit(){const d=rnd(pickL(DO)),opts=shuf([['g',d.g],['b',d.b]]);let tries=0;
  frame(`${Q(d.q)}<div class="opts">${opts.map(([t,o],i)=>`<button class="opt dq" data-i="${i}">${P(o[0])}<small>${esc(o[1])}<i class="ipa">${esc(ipaOf(o[1]))}</i></small></button>`).join('')}</div>${nextBtn()}`);
  bindQ(d.q);say(d.q);$('#tkn').onclick=doit;
  $('#tkm .opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.classList.contains('no'))return;const [t,o]=opts[+b.dataset.i];
    if(t==='g'){b.classList.add('yes');say(`Yes! ${o[1]} Good thinking!`);if(!tries)good();const r0=rid;setTimeout(()=>{if(r0===rid&&g==='do')doit()},3000)}
    else{tries++;b.classList.add('no');say(`${o[1]} Hmm, is that good? Try again!`)}}}

function matchPool(){const vw=A.viW;
  if(lvl===1)return ['vn','jp','cn','kr','th','fr','de','it','gb','us','ca','br','au','in','ru','es','mx','eg','se','ch'].map(c=>['f:'+c,A.disp(c),vw(A.NM[c])]).filter(x=>x[2]);
  const src=lvl===2?window.TDATA.T.filter(t=>!['world','hello'].includes(t.k)).flatMap(t=>t.items):window.P2DATA.U.flatMap(u=>[...u.ask,...u.ext]);
  const seen=new Set();return src.map(x=>[x[0],x[1],vw(x[1])]).filter(x=>x[2]&&!/[(\/]/.test(x[2])&&!/^[fs]:/.test(x[0])&&x[1].split(' ').length<=2&&!seen.has(x[2])&&seen.add(x[2]))}
function match(){const pool=shuf(matchPool()),pr=pool.slice(0,4),right=shuf(pr.map((x,i)=>i));let sel=null,done=0,tries=0;const r0=rid;
  const q='Match the words!';
  frame(`${Q(q)}<p class="hint" style="margin:0;text-align:center">Chạm từ tiếng Anh (nghe đọc), rồi chạm nghĩa tiếng Việt tương ứng.</p><div class="mt"><div class="mtc" id="mtl">${pr.map((x,i)=>`<button data-i="${i}">${P(x[0])}<b>${esc(x[1])}</b></button>`).join('')}</div><div class="mtc" id="mtr">${right.map(i=>`<button data-i="${i}"><b>${esc(pr[i][2])}</b></button>`).join('')}</div></div>${nextBtn()}`);
  bindQ(q);say(q);$('#tkn').onclick=match;
  $('#mtl').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok'))return;document.querySelectorAll('#mtl button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.i;say(pr[sel][1])};
  $('#mtr').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok'))return;if(sel==null){say('Tap an English word first!');return}
    const i=+b.dataset.i;if(i===sel){b.classList.add('ok');const l=document.querySelector(`#mtl button[data-i="${i}"]`);l.classList.remove('sel');l.classList.add('ok');say(`Yes! ${pr[i][1]}!`);sel=null;done++;if(done===4){if(tries<2)good(2);setTimeout(()=>{if(r0===rid&&g==='match'){say('All matched! Great reading!');setTimeout(()=>{if(r0===rid&&g==='match')match()},2200)}},900)}}
    else{tries++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');say('Try again!')}}}
const prev=window.ONVIEW;
window.ONVIEW=v=>{if(prev)prev(v);if(v==='think')run()};
if(location.hash.slice(1)==='think')window.ONVIEW('think');
}
