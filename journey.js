{
const A=window.APP;
const {say,sayL,cap,win,party,fimg,furl,sv,sgn,openCard,closeCard,rnd,shuf,store,NM}=A;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kid=()=>store.get('name','Kiên')||'Kiên';
const fill=t=>t.replace(/\{N\}/g,kid());
const STAR='<path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/>';

/* ===== chibi kid (original drawing), 100 x 150 box ===== */
const SK='#ffe0c7',HR='#3b2418';
const POSE={idle:[25,-25,0],wave:[20,-128,0],point:[20,-95,0],jump:[132,-132,-10],clap:[-42,42,0],hug:[115,-115,0],walk:[18,-30,0]};
function chibi(o={}){const {pose='idle',face='happy',shirt='#ffc928',pants='#1f5fbf',girl=false,flag=false}=o;const [la,ra,dy]=POSE[pose]||POSE.idle;
  const arm=(x,a)=>`<g transform="translate(${x} 80) rotate(${a})"><rect x="-4.5" y="-3" width="9" height="15" rx="4.5" fill="${shirt}"/><rect x="-3.5" y="9" width="7" height="13" rx="3.5" fill="${SK}"/><circle cx="0" cy="24" r="5.2" fill="${SK}"/></g>`;
  const eye=x=>face==='sleep'?`<path d="M${x-6} 51q6 5 12 0" stroke="${HR}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:face==='laugh'?`<path d="M${x-6} 53q6-8 12 0" stroke="${HR}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="50" rx="5.6" ry="6.6" fill="${HR}"/><circle cx="${x+2}" cy="47" r="2.1" fill="#fff"/><circle cx="${x-1.6}" cy="52.5" r="1" fill="#fff"/>`;
  const mouth=face==='laugh'?'<path d="M43 61q7 13 14 0z" fill="#8a3b2b"/>':face==='sad'?'<path d="M45 67q5-5 10 0" stroke="#8a3b2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>':face==='sleep'?'<circle cx="50" cy="65" r="2.6" fill="#8a3b2b"/>':'<path d="M44.5 62.5q5.5 6 11 0" stroke="#8a3b2b" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  const tears=face==='sad'?'<path d="M33 57q-3 6 0 8q3-2 0-8z" fill="#5fb8ef"/><path d="M67 57q-3 6 0 8q3-2 0-8z" fill="#5fb8ef"/>':'';
  const zz=face==='sleep'?'<text x="80" y="18" font-size="16" font-weight="900" fill="#1f5fbf" font-family="Overpass,Arial">z z</text>':'';
  const hair=girl?`<circle cx="15" cy="42" r="10" fill="${HR}"/><circle cx="85" cy="42" r="10" fill="${HR}"/><path d="M8 33l7 5-7 5z M92 33l-7 5 7 5z" fill="#ff8fb3"/>`:'';
  const fl=flag&&pose==='idle'?`<rect x="72" y="58" width="2.4" height="48" fill="#8a6a4a"/><rect x="74" y="58" width="26" height="18" fill="#da251d"/><polygon points="87,61 88.6,65.6 93.4,65.6 89.5,68.4 91,73 87,70.2 83,73 84.5,68.4 80.6,65.6 85.4,65.6" fill="#ff0"/>`:'';
  return `<g><ellipse cx="50" cy="146" rx="22" ry="4" fill="rgba(0,0,0,.15)"/><g transform="translate(0 ${dy})">
  <rect x="40" y="110" width="8" height="24" rx="4" fill="${SK}"/><rect x="52" y="110" width="8" height="24" rx="4" fill="${SK}"/>
  <ellipse cx="43.5" cy="136" rx="7.5" ry="4.2" fill="#34495e"/><ellipse cx="56.5" cy="136" rx="7.5" ry="4.2" fill="#34495e"/>
  <rect x="36" y="99" width="28" height="17" rx="6" fill="${pants}"/><rect x="34" y="73" width="32" height="34" rx="13" fill="${shirt}"/>
  <path d="M44 75l6 6 6-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  ${hair}<circle cx="19" cy="49" r="6" fill="${SK}"/><circle cx="81" cy="49" r="6" fill="${SK}"/><circle cx="50" cy="44" r="31" fill="${SK}"/>
  <path d="M19 46C17 20 33 9 50 9s33 11 31 37c-4-10-9-15-15-17-4 6-11 8-18 4-4 5-12 6-18 1-5 3-9 7-11 12z" fill="${HR}"/>${girl?'':`<path d="M47 11q4-9 10-1z" fill="${HR}"/>`}
  ${eye(39)}${eye(61)}<ellipse cx="31" cy="60" rx="6" ry="3.5" fill="#ff9eb1" opacity=".7"/><ellipse cx="69" cy="60" rx="6" ry="3.5" fill="#ff9eb1" opacity=".7"/>${mouth}${tears}${zz}${arm(37,la)}${arm(63,ra)}${fl}</g></g>`}
const chibiSvg=(o,cls='')=>`<svg viewBox="0 0 100 150" class="${cls}" style="width:100%;height:auto;display:block">${chibi(o)}</svg>`;
window.CHIBI=chibi;
const jt=$('#jtile');if(jt)jt.innerHTML=chibiSvg({pose:'walk'},'bob');
const hc=$('#hchibi');if(hc){hc.innerHTML=chibiSvg({pose:'wave'});hc.onclick=()=>say(`Hi! I am ${kid()}. Let's go on a journey!`)}

/* ===== scenes ===== */
const DEFS=`<defs><linearGradient id="skD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient><linearGradient id="skE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb46e"/><stop offset="1" stop-color="#ffe6c4"/></linearGradient><linearGradient id="skN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18224a"/><stop offset="1" stop-color="#3d4f92"/></linearGradient></defs>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="10" width="18" height="70" rx="6" fill="#8a5a3b"/><circle cx="0" cy="0" r="46" fill="#3f9b4a"/><circle cx="-32" cy="22" r="30" fill="#4fae55"/><circle cx="32" cy="22" r="30" fill="#4fae55"/><circle cx="-12" cy="-14" r="14" fill="#6cc46a" opacity=".7"/></g>`;
const sky=k=>`<rect width="800" height="500" fill="url(#sk${k})"/>`;
const ground=(c='#8ed16b',y=310)=>`<path d="M0 ${y+20}Q200 ${y-20} 400 ${y+5}T800 ${y}V500H0z" fill="${c}"/>`;
const hills=`<ellipse cx="160" cy="330" rx="260" ry="80" fill="#74c05a"/><ellipse cx="640" cy="330" rx="280" ry="90" fill="#6ab452"/>`;
const pole=(x,y,code,w=96)=>`<rect x="${x-2}" y="${y}" width="5" height="${360-y+10}" fill="#7a7f87"/><image href="${furl(code)}" x="${x+3}" y="${y}" width="${w}" height="${w*.75}" preserveAspectRatio="none"/>`;
const BG={
forest:()=>sky('D')+hills+ground()+tree(90,230)+tree(700,220,1.1)+tree(560,250,.8),
river:()=>sky('D')+hills+ground()+tree(80,220,.9)+`<path d="M0 360Q200 330 400 365T800 350V440Q600 470 400 435T0 450z" fill="#5fb8ef"/><path d="M60 395q20-8 40 0M300 405q20-8 40 0M560 390q20-8 40 0" stroke="#bfe6ff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
farm:()=>sky('D')+ground()+`<rect x="560" y="160" width="180" height="160" fill="#c9783c"/><polygon points="545,165 650,95 755,165" fill="#7d4524"/><rect x="620" y="230" width="60" height="90" fill="#7d4524"/><path d="M620 230l60 90M680 230l-60 90" stroke="#e8c39e" stroke-width="5"/><g stroke="#d8b48a" stroke-width="7"><path d="M0 330H520M20 300V360M120 300V360M220 300V360M320 300V360M420 300V360"/></g>`+tree(750,330,.6),
road:()=>sky('D')+`<rect y="300" width="800" height="200" fill="#8ed16b"/><rect y="330" width="800" height="120" fill="#2b2f36"/>${Array.from({length:7},(_,i)=>`<rect x="${345+i*18}" y="336" width="10" height="108" fill="#fff"/>`).join('')}<path d="M0 390H330M480 390H800" stroke="#ffc928" stroke-width="5" stroke-dasharray="30 20"/>`+tree(60,220,.7)+tree(740,210,.8),
hill:()=>sky('D')+`<ellipse cx="400" cy="560" rx="620" ry="270" fill="#7cc95e"/>`,
mount:()=>sky('E')+`<polygon points="0,330 170,110 340,330" fill="#8e9fb5"/><polygon points="170,110 205,155 185,150 170,170 150,150 135,155" fill="#fff"/><polygon points="250,330 470,70 690,330" fill="#7d8fa8"/><polygon points="470,70 515,125 490,118 470,140 450,118 425,125" fill="#fff"/><polygon points="560,330 700,150 840,330" fill="#97a8bd"/>`+ground('#86c766',320),
night:()=>sky('N')+ground('#3d6b45')+tree(700,230,.9).replace(/#3f9b4a|#4fae55|#6cc46a/g,'#2f5e3a'),
class:()=>`<rect width="800" height="340" fill="#fdf1d6"/><rect y="330" width="800" height="170" fill="#d8b48a"/><rect x="230" y="40" width="300" height="150" rx="8" fill="#2f6b4a" stroke="#b9773e" stroke-width="8"/><text x="380" y="130" font-size="54" fill="#fff" text-anchor="middle" font-family="Overpass,Arial" font-weight="900">A B C</text><rect x="590" y="50" width="150" height="120" fill="#9ed8ff" stroke="#fff" stroke-width="8"/><path d="M665 50v120M590 110h150" stroke="#fff" stroke-width="6"/>`,
room:()=>`<rect width="800" height="340" fill="#e3f1ff"/><rect y="330" width="800" height="170" fill="#e8c39e"/><path d="M0 360H800M0 400H800M0 450H800" stroke="#d6ab80" stroke-width="3"/><rect x="80" y="50" width="170" height="130" fill="#9ed8ff" stroke="#fff" stroke-width="8"/><path d="M165 50v130M80 115h170" stroke="#fff" stroke-width="6"/><ellipse cx="420" cy="440" rx="260" ry="40" fill="#ffd76a" opacity=".6"/>`,
park:()=>sky('D')+hills+ground()+`<ellipse cx="560" cy="420" rx="170" ry="55" fill="#5fb8ef"/><ellipse cx="560" cy="410" rx="120" ry="25" fill="#8fd0f5" opacity=".6"/>`+tree(80,215,1)+tree(330,190,.9)+tree(760,230,.8)+`<path d="M0 30Q400 120 800 30" stroke="#555" stroke-width="2" fill="none"/>`+['vn','jp','br','ca','fr','gb-wls','bt'].map((c,i)=>{const x=40+i*100,y=30+Math.sin(Math.PI*(x/800))*44;return `<image href="${furl(c)}" x="${x}" y="${y}" width="44" height="33" preserveAspectRatio="none"/>`}).join('')+`<rect x="160" y="400" width="120" height="12" rx="4" fill="#9b6b43"/><rect x="170" y="412" width="8" height="30" fill="#7d5233"/><rect x="262" y="412" width="8" height="30" fill="#7d5233"/>`};
// item: [id, x, y, size, look, word, sentence]  look: emoji | {c:chibi opts} | 'flag:xx' | 'sign:id'
function itemSvg(it){const [id,x,y,s,lk]=it;let inner;
  if(typeof lk==='object')inner=`<g transform="translate(${-s/2} ${-s*.75}) scale(${s/100})">${chibi(lk.c)}</g>`;
  else if(lk.startsWith('sign:'))inner=`<rect x="-3" y="0" width="6" height="${s*1.1}" fill="#7a7f87"/><svg x="${-s/2}" y="${-s}" width="${s}" height="${s}" viewBox="0 0 100 100">${sgn(lk.slice(5)).d}</svg>`;
  else if(lk.startsWith('flag:'))inner=`<rect x="-3" y="${-s*.4}" width="6" height="${s*1.6}" fill="#7a7f87"/><image href="${furl(lk.slice(5))}" x="3" y="${-s*.4}" width="${s}" height="${s*.75}" preserveAspectRatio="none"/>`;
  else if(lk.startsWith('v:'))inner=`<svg x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" viewBox="0 0 100 100">${(window.P2V||{})[lk.slice(2)]||''}</svg>`;
  else inner=`${(window.TWSVG&&window.TWSVG(lk,s))||`<text x="0" y="0" font-size="${s}" text-anchor="middle" dominant-baseline="central">${lk}</text>`}${it[7]==='tears'?`<path d="M${-s*.2} ${s*.05}q-6 12 0 15q6-3 0-15z" fill="#5fb8ef"/><path d="M${s*.05} ${s*.1}q-6 12 0 15q6-3 0-15z" fill="#5fb8ef"/>`:''}`;
  const hitc=typeof lk==='object'?`<rect x="${-s/2}" y="${-s*.8}" width="${s}" height="${s*1.55}" fill="transparent"/>`:`<circle r="${s*.6}" cx="${lk.startsWith('flag:')?s/2:0}" cy="${lk.startsWith('sign:')?-s/2:0}" fill="transparent"/>`;
  return `<g transform="translate(${x} ${y})"><g class="hs" data-h="${id}">${hitc}${inner}</g></g>`}
const sceneSvg=(bg,items)=>`<svg viewBox="0 0 800 500">${DEFS}${BG[bg]()}${items.map(itemSvg).join('')}</svg>`;
function bounce(g){g.classList.remove('bn');void g.getBoundingClientRect();g.classList.add('bn')}

/* ===== Story: Kiên and the Little Lost Dragon (original) ===== */
const K=(pose,face='happy')=>({c:{pose,face}});
const P=[
{bg:'forest',en:'One sunny morning, {N} walks in the forest. He sees a little green dragon. The dragon is crying.',vi:'Một buổi sáng đẹp trời, {N} đi dạo trong rừng. Bé thấy một chú rồng con màu xanh. Chú rồng đang khóc.',
 it:[['sun',690,80,90,'☀️','sun','The sun is hot and yellow.'],['bird',300,95,50,'🐦','bird','The bird can fly.'],['bfly',430,170,46,'🦋','butterfly','The butterfly is pretty.'],['flower',230,440,48,'🌼','flower','A yellow flower.'],['kid',150,300,130,K('walk'),'{N}','{N} is walking.'],['dragon',540,380,120,'🐉','dragon','The little dragon is crying.','tears']],q:['Who is crying?','dragon']},
{bg:'forest',en:'Hello! Why are you sad? asks {N}. I am lost, says the little dragon. I can not find my home.',vi:'Xin chào! Sao bạn buồn thế? {N} hỏi. Tớ bị lạc rồi, rồng con nói. Tớ không tìm thấy nhà.',
 it:[['kid',160,300,130,K('wave'),'{N}','{N} is waving. Hello!'],['dragon',520,380,120,'🐉','dragon','The little dragon is sad.','tears'],['rabbit',700,420,70,'🐰','rabbit','The rabbit has long ears. He is listening.'],['owl',90,170,54,'🦉','owl','The owl says hoo hoo.'],['mush',340,450,44,'🍄','mushroom','A little mushroom.']],q:['Who is waving?','kid']},
{bg:'river',en:'They walk to the river. A duck swims. A fish jumps. Duck, do you know my home? Quack! No, says the duck.',vi:'Hai bạn đi tới bờ sông. Một chú vịt đang bơi. Một chú cá nhảy lên. Vịt ơi, bạn có biết nhà tớ không? Cạc cạc! Không biết, vịt nói.',
 it:[['kid',110,280,120,K('point'),'{N}','{N} is pointing at the duck.'],['duck',430,395,72,'🦆','duck','The duck can swim. Quack quack!'],['fish',620,360,56,'🐟','fish','The fish jumps out of the water!'],['frog',250,450,54,'🐸','frog','The frog says ribbit.'],['dragon',690,260,96,'🐉','dragon','The little dragon is looking.'],['cloud',480,80,80,'☁️','cloud','A white cloud.']],q:['Where is the duck?','duck']},
{bg:'farm',en:'They go to the farm. The cow says moo. The pig says oink. The little dragon is hungry. He eats a big red apple. Yum!',vi:'Hai bạn tới nông trại. Bò kêu ò ò. Heo kêu ụt ịt. Rồng con đói bụng. Chú ăn một quả táo đỏ thật to. Ngon quá!',
 it:[['kid',90,280,115,K('clap','laugh'),'{N}','{N} is clapping.'],['cow',470,370,86,'🐄','cow','The cow says moo.'],['pig',300,430,64,'🐷','pig','The pig says oink oink.'],['hen',190,440,52,'🐔','hen','The hen says cluck cluck.'],['dragon',650,390,96,'🐉','dragon','The dragon is hungry.'],['apple',735,330,48,'🍎','apple','A big red apple. Yum!']],q:['What does the dragon eat?','apple']},
{bg:'road',en:'They come to a road. Red light! Stop! They wait. Green light! Go! They hold hands and walk on the crosswalk.',vi:'Hai bạn tới một con đường. Đèn đỏ! Dừng lại! Hai bạn chờ. Đèn xanh! Đi thôi! Hai bạn nắm tay nhau đi trên vạch qua đường.',
 it:[['light',560,250,90,'sign:red','red light','Red light. Stop and wait!'],['stop',190,250,80,'sign:stop','stop sign','The stop sign says stop!'],['kid',380,250,110,K('idle'),'{N}','{N} waits at the crosswalk.'],['dragon',460,300,70,'🐉','dragon','The dragon waits too.'],['car',690,400,80,'🚗','car','The car stops at the red light.'],['bus',110,400,90,'🚌','bus','The bus is big.']],q:['Where is the stop sign?','stop']},
{bg:'hill',en:'On the hill, they see many flags. Look! This flag has a white dragon. It is Bhutan, the land of the dragons. My home! says the little dragon.',vi:'Trên đồi có rất nhiều lá cờ. Nhìn kìa! Lá cờ này có con rồng trắng. Đó là Bhutan, xứ sở của loài rồng. Nhà của tớ! rồng con reo lên.',
 it:[['wales',70,120,90,'flag:gb-wls','Wales','The flag of Wales has a red dragon.'],['bhutan',270,100,110,'flag:bt','Bhutan','The flag of Bhutan has a white dragon.'],['vn',470,120,90,'flag:vn','Vietnam','The flag of Vietnam has a yellow star.'],['jp',650,120,90,'flag:jp','Japan','The flag of Japan has a red circle.'],['kid',560,350,110,K('point'),'{N}','{N} is pointing at the flags.'],['dragon',300,380,100,'🐉','dragon','The little dragon is happy! He jumps.']],q:['Where is the flag of Bhutan?','bhutan']},
{bg:'mount',en:'Mommy dragon is here! She gives the little dragon a big hug. The little dragon jumps and claps. Thank you, {N}!',vi:'Rồng mẹ đây rồi! Rồng mẹ ôm rồng con thật chặt. Rồng con nhảy lên vỗ tay. Cảm ơn bạn, {N}!',
 it:[['mom',560,300,160,'🐲','mommy dragon','Mommy dragon is big. She gives a hug.'],['dragon',400,380,90,'🐉','little dragon','The little dragon is happy.'],['heart',480,170,54,'❤️','heart','I love you, Mommy!'],['kid',140,300,120,K('jump','laugh'),'{N}','{N} jumps. Hooray!'],['rainbow',690,90,90,'🌈','rainbow','A rainbow has many colors.'],['flagbt',40,180,80,'flag:bt','Bhutan','This is Bhutan.']],q:['Who is the mommy dragon?','mom']},
{bg:'night',en:'It is night. {N} waves goodbye. Bye-bye, little dragon! See you again! The end.',vi:'Trời tối rồi. {N} vẫy tay tạm biệt. Tạm biệt rồng con! Hẹn gặp lại! Hết.',
 it:[['moon',640,90,80,'🌙','moon','The moon is in the sky.'],['star1',200,80,40,'⭐','star','A little star.'],['star2',420,60,34,'⭐','star','Twinkle, twinkle, little star.'],['kid',160,300,125,K('wave'),'{N}','{N} waves goodbye. Bye-bye!'],['mom',560,350,120,'🐲','mommy dragon','Mommy dragon says good night.'],['dragon',430,400,80,'🐉','little dragon','The little dragon is sleepy.'],['owl',710,180,50,'🦉','owl','The owl is awake at night.']],q:['Where is the moon?','moon']}];
const STORIES=[{t:'Kiên and the Little Lost Dragon',e:'🐉',u:'Story 1',p:P},...(window.STORIES_EXTRA||[])];
let pg=0,qmode=false,rid=0,sti=null,PP=P;
function storyList(){sti=null;
  $('#stbody').innerHTML=`<h2 style="font-size:clamp(28px,4vw,40px);font-weight:900">${esc(kid())}'s Stories</h2><p class="hint" style="margin:0">Các câu chuyện về hành trình của ${esc(kid())}. Truyện 2–7 dùng từ vựng và mẫu câu PF2. Mỗi trang có tiếng Anh, tiếng Việt, IPA và một câu hỏi.</p>
  <div class="stl">${STORIES.map((s,i)=>`<button data-i="${i}"><span class="ste">${s.e}</span><b>${esc(fill(s.t))}</b><small>${esc(s.u)} · ${s.p.length} trang</small></button>`).join('')}</div>`;
  $('#stbody .stl').onclick=e=>{const b=e.target.closest('button');if(!b)return;sti=+b.dataset.i;PP=STORIES[sti].p;pg=0;say(fill(STORIES[sti].t));setTimeout(drawStory,50)}}
function drawStory(){const P=PP,p=P[pg],en=fill(p.en);qmode=false;
  const SS=A.splitS(en),VV=A.splitS(fill(p.vi));
  $('#stbody').innerHTML=`<div class="bar" style="justify-content:flex-start"><button class="pill alt" id="stback">◀ Stories</button><b style="font-size:20px">${esc(fill(STORIES[sti].t))}</b></div><div class="pdots">${P.map((_,i)=>`<i class="${i===pg?'on':''}"></i>`).join('')}</div>
  <div class="scene" id="scene">${sceneSvg(p.bg,p.it)}</div>
  <div class="ssent" id="stsent">${SS.map((x,k)=>`<div class="srow2" data-k="${k}"><button class="sp" data-k="${k}" aria-label="Play">▶</button><div class="sent" style="font-size:clamp(22px,3.4vw,32px);justify-content:flex-start">${x.split(' ').map(w=>`<button data-w="${esc(w)}"><span>${esc(w)}</span><small class="ipa">${esc(A.ipaW(w)||'')}</small></button>`).join('')}</div></div>`).join('')}</div>
  <p class="vi" style="text-align:center">${esc(fill(p.vi))}</p>
  <div class="bar"><button class="pill alt" id="stp">◀</button><button class="pill" id="stl">▶ Play all</button><button class="pill alt" id="stv">Tiếng Việt</button><button class="pill alt" id="stq" style="background:var(--yel);color:#2b2200">Question</button><button class="pill alt" id="stn">▶▶</button></div>
  <p class="hint" style="text-align:center;margin:0">Trang ${pg+1}/${P.length}. ▶ ở đầu mỗi câu để nghe riêng câu đó; “Play all” đọc cả trang, nghỉ giữa các câu (chỉnh độ dài nghỉ ở Góc bố mẹ). Chạm vào chữ để nghe từng từ, chạm vào tranh để nghe tên.</p>`;
  const rows=[...document.querySelectorAll('#stsent .srow2')];let pid=0,wt=null;
  const hl=k=>{clearInterval(wt);rows.forEach((r,j)=>{r.classList.toggle('sp-on',j===k);r.querySelectorAll('.sent button').forEach(b=>b.classList.remove('hl'))});if(k<0)return;const ws=[...rows[k].querySelectorAll('.sent button')];let i=0;ws[0]&&ws[0].classList.add('hl');wt=setInterval(()=>{ws.forEach(b=>b.classList.remove('hl'));i++;if(i>=ws.length){clearInterval(wt);return}ws[i].classList.add('hl')},430/(A.rate()||.85))};
  const btn=on=>{$('#stl').textContent=on?'⏸ Pause':'▶ Play all'};
  const playAll=()=>{btn(true);pid=A.playSeq(SS,{onStart:hl,onDone:()=>{hl(-1);btn(false)}})};
  $('#stl').onclick=()=>{if(A.isPlaying(pid)){A.stopSpeak();hl(-1);btn(false)}else playAll()};
  $('#stv').onclick=()=>{A.stopSpeak();hl(-1);btn(false);if(!sayL(fill(p.vi),'vi'))say('Vietnamese voice is not on this tablet.')};
  $('#stsent').onclick=e=>{const sp=e.target.closest('.sp');if(sp){const k=+sp.dataset.k;btn(false);hl(k);A.playSeq([SS[k]],{onDone:()=>hl(-1)});return}const b=e.target.closest('[data-w]');if(b){btn(false);say(b.dataset.w.replace(/[.,!?]/g,''))}};
  $('#stback').onclick=()=>{A.stopSpeak();storyList()};$('#stp').onclick=()=>{pg=(pg-1+P.length)%P.length;drawStory()};$('#stn').onclick=()=>{if(pg===P.length-1){win();window.CHEER&&window.CHEER('The end! Great listening!');storyList();say('The end! Great listening!');return}pg++;drawStory()};
  $('#stq').onclick=()=>{A.stopSpeak();hl(-1);btn(false);qmode=true;say(p.q[0]);document.querySelectorAll('#scene .hs').forEach(g=>g.classList.remove('no'))};
  let tries=0;
  $('#scene').onclick=e=>{const g=e.target.closest('.hs');if(!g)return;const it=p.it.find(x=>x[0]===g.dataset.h);bounce(g);btn(false);hl(-1);
    if(qmode){if(it[0]===p.q[1]){say(`Yes! ${fill(it[6])}`);if(!tries)win();qmode=false}else{tries++;g.classList.add('no');say(`That's the ${fill(it[5])}. ${p.q[0]}`)}}
    else say(`${fill(it[5])}. ${fill(it[6])}`)};
  setTimeout(playAll,300)}

/* ===== Picture Hunt: one big picture ===== */
const H=[
['kien',120,330,110,{c:{pose:'wave'}},'{N}','{N} is waving. Hello!'],
['mai',300,300,100,{c:{pose:'jump',girl:true,shirt:'#ff8fb3',pants:'#7a5cc7'}},'Mai','Mai is jumping. Jump, jump!'],
['nam',400,345,100,{c:{pose:'clap',face:'laugh',shirt:'#4fc28a',pants:'#2b2f36'}},'Nam','Nam is clapping. Clap, clap!'],
['lan',220,395,80,{c:{face:'sleep',girl:true,shirt:'#9ed8ff',pants:'#1f5fbf'}},'Lan','Lan is sleeping on the bench. Shh!'],
['bin',700,330,95,{c:{face:'sad',shirt:'#ffb46e',pants:'#34495e'}},'Bin','Bin is crying. His ice cream fell down.'],
['an',490,330,95,{c:{pose:'hug',face:'laugh',girl:true,shirt:'#ffc928',pants:'#4fc28a'}},'An','An is laughing. Ha ha ha!'],
['ice',740,425,40,'🍦','ice cream','The ice cream fell down. Oh no!'],
['elephant',620,250,90,'🐘','elephant','The elephant is big and gray.'],
['giraffe',720,190,100,'🦒','giraffe','The giraffe is tall.'],
['monkey',330,150,52,'🐒','monkey','The monkey is in the tree.'],
['lion',40,410,60,'🦁','lion','The lion says roar!'],
['duck',520,420,54,'🦆','duck','The duck can swim.'],
['fish',620,435,40,'🐟','fish','The fish can swim too.'],
['dragon',560,190,64,'🐉','dragon','The little dragon is playing.'],
['cat',320,450,46,'🐱','cat','The cat says meow.'],
['dog',100,455,50,'🐶','dog','The dog says woof woof.'],
['bird',450,140,42,'🐦','bird','The bird can fly.'],
['rabbit',470,455,46,'🐰','rabbit','The rabbit can jump.'],
['sun',748,95,64,'☀️','sun','It is sunny today.'],
['ball',160,465,34,'⚽','ball','Kick the ball!']];
const HQ=[['Who is waving?',['kien']],['Who is jumping?',['mai']],['Who is clapping?',['nam']],['Who is sleeping?',['lan']],['Who is crying?',['bin']],['Who is laughing?',['an']],
['Where is the elephant?',['elephant']],['Where is the giraffe?',['giraffe']],['Where is the monkey?',['monkey']],['Where is the lion?',['lion']],['Where is the dragon?',['dragon']],['Where is the cat?',['cat']],['Where is the dog?',['dog']],['Where is the ball?',['ball']],
['Who can swim?',['duck','fish']],['Who can fly?',['bird']],['Who is tall?',['giraffe']],['Who is big and gray?',['elephant']],['Who says roar?',['lion']],['Who says meow?',['cat']],['Who is in the tree?',['monkey']],['What fell down?',['ice']],['Where is the sun?',['sun']],['Who can jump?',['rabbit','mai']]];
const K2=(pose,face,girl,shirt,pants)=>({c:{pose,face:face||'happy',girl:!!girl,shirt:shirt||'#ffc928',pants:pants||'#1f5fbf'}});
const SC={
park:{n:'Dragon Park',e:'🐉',bg:'park',it:H,hq:HQ},
class:{n:'Classroom',e:'🏫',bg:'class',it:[
['teacher',690,290,110,'🧑‍🏫','teacher','The teacher is kind.'],['kien',150,310,105,K2('point'),'{N}','{N} is pointing.'],['mai',290,315,95,K2('wave','happy',1,'#ff8fb3','#7a5cc7'),'Mai','Mai is waving.'],
['flag',60,70,60,'flag:vn','flag','It is red and yellow.'],['chair1',420,430,64,'🪑','chair','It is brown.'],['chair2',590,430,64,'🪑','chair','It is brown.'],['table',505,380,130,'v:table','table','It is big.'],
['cr1',450,330,40,'🖍️','crayon','It is red.'],['cr2',500,325,40,'🖍️','crayon','It is red.'],['cr3',550,330,40,'🖍️','crayon','It is red.'],['books',760,180,60,'📚','books','They are on the shelf.'],
['puppet',760,400,90,'v:puppet','puppet','It is funny.'],['scissors',380,470,44,'✂️','scissors','Be careful!'],['ball',240,460,46,'⚽','ball','It is round.'],['globe',665,90,56,'🌍','globe','It is the world!']]},
play:{n:'Playground',e:'🛝',bg:'forest',it:[
['swing',230,330,150,'v:swing','swing','It is blue.'],['slide',480,330,150,'v:slide','slide','It is yellow. Whee!'],['trike',690,430,90,'v:tricycle','tricycle','It has three wheels.'],
['kite',600,110,70,'🪁','kite','It is up in the sky.'],['b1',330,450,40,'⚽','ball','It is round.'],['b2',380,455,40,'⚽','ball','It is round.'],
['bl1',80,150,48,'🎈','balloon','It is red.'],['bl2',125,135,48,'🎈','balloon','It is red.'],['bl3',100,190,48,'🎈','balloon','It is red.'],
['kien',100,350,100,K2('jump','laugh'),'{N}','{N} is jumping.'],['mai',600,340,95,K2('clap','laugh',1,'#ff8fb3','#7a5cc7'),'Mai','Mai is clapping.'],
['dog',770,450,50,'🐶','dog','It says woof woof.'],['bird1',400,90,40,'🐦','bird','It can fly.'],['bird2',450,70,40,'🐦','bird','It can fly.']]},
picnic:{n:'Picnic',e:'🧺',bg:'park',it:[
['kien',90,330,100,K2('idle','laugh'),'{N}','{N} is happy.'],['mai',230,330,95,K2('hug','laugh',1,'#ff8fb3','#7a5cc7'),'Mai','Mai is hungry.'],
['sand',340,440,56,'🥪','sandwich','It is yummy.'],['a1',410,450,44,'🍎','apple','It is red.'],['a2',450,455,44,'🍎','apple','It is red.'],['a3',430,415,44,'🍎','apple','It is red.'],
['ck1',510,450,40,'🍪','cookie','It is sweet.'],['ck2',550,455,40,'🍪','cookie','It is sweet.'],['car1',620,455,44,'🥕','carrot','It is orange.'],['car2',660,450,44,'🥕','carrot','It is orange.'],
['milk',300,380,50,'🥛','milk','It is white.'],['lem',360,370,50,'v:lemonade','lemonade','It is yellow.'],['box',740,440,56,'🍱','lunch box','It has rice.'],
['ant1',480,400,28,'🐜','ant','It is small.'],['ant2',505,395,28,'🐜','ant','It is small.'],['ant3',530,400,28,'🐜','ant','It is small.'],['rabbit',760,330,64,'🐇','rabbit','It likes carrots.']]},
street:{n:'Busy Street',e:'🚦',bg:'road',it:[
['police',560,250,70,'👮','police officer','The police officer helps us.'],['ff',700,255,70,'🧑‍🚒','firefighter','The firefighter is brave.'],['ftruck',640,410,100,'🚒','fire truck','It is red.'],
['bus',140,405,100,'🚌','bus','It is big.'],['taxi',400,425,64,'🚕','taxi','It is yellow.'],['m1',270,440,48,'🏍️','motorbike','It goes vroom!'],['m2',500,395,48,'🏍️','motorbike','It goes vroom!'],['m3',300,385,48,'🏍️','motorbike','It goes vroom!'],
['stop',60,250,70,'sign:stop','stop sign','It is red.'],['light',230,250,70,'sign:red','red light','Stop and wait!'],['hosp',770,240,56,'sign:hosp','hospital sign','H is for hospital.'],
['kien',420,255,90,K2('idle'),'{N}','{N} is waiting.'],['dog',330,280,44,'🐕','dog','It is walking.']]}};
const PLR={fish:'fish',sheep:'sheep',scissors:'scissors',books:'books'};
const plw=w=>PLR[w]||(w.endsWith('s')?w:w+'s');
const isWho=it=>typeof it[4]==='object'||/teacher|police|firefighter/.test(it[5]);
const art2=w=>/^(the |a |an )/.test(w)||/s$/.test(w)&&!/bus|glass/.test(w)?w:(/^[aeiou]/i.test(w)?'an ':'a ')+w;
let hk='park',hm='explore',hq=null,htries=0,mis2=null;
function lineOf(it){const w=fill(it[5]);if(typeof it[4]==='object')return `Who is this? This is ${w}. ${fill(it[6])}`;if(/teacher|police|firefighter/.test(it[5]))return `Who is this? This is ${art2(w)}. ${fill(it[6])}`;return `What do you see? I see ${art2(w)}. ${fill(it[6])}`}
function groups(S){const g={};S.it.forEach(x=>{if(typeof x[4]!=='object')(g[x[5]]=g[x[5]]||[]).push(x)});return g}
function drawHunt(){const S=SC[hk];
  $('#hbody').innerHTML=`<div class="tabs" id="hsc">${Object.entries(SC).map(([k,s])=>`<button data-k="${k}" aria-pressed="${k===hk}"><span class="te">${s.e}</span>${s.n}</button>`).join('')}</div>
   <div class="bar" style="justify-content:flex-start" id="hmodes">${[['explore','Explore'],['find','Find it!'],['mission','Mission'],['count','Count']].map(([k,n])=>`<button class="pill ${hm===k?'':'alt'}" data-m="${k}">${n}</button>`).join('')}</div>
   <div id="htop"></div>
   <div class="scene" id="hscene">${sceneSvg(S.bg,S.it)}</div>
   <div class="bar"><button class="pill alt" id="hl">🔊 Listen again</button><button class="pill" id="hn" style="${hm==='explore'?'display:none':''}">New ▶</button></div>
   <p class="hint" style="margin:0"><b>Explore</b>: chạm để nghe “What do you see? I see…”. <b>Find it!</b>: nghe câu hỏi rồi chạm. <b>Mission</b>: tìm đủ 4 thứ trong danh sách (chạm 🔊 để nghe từ). <b>Count</b>: đếm “How many … do you see?”. Các cảnh Classroom, Playground, Picnic, Busy Street dùng từ vựng PF2.</p>`;
  $('#hsc').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;hk=b.dataset.k;say(SC[hk].n+'!');start()};
  $('#hmodes').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;hm=b.dataset.m;start()};
  $('#hl').onclick=()=>{if(hm==='mission'&&mis2)say(`Find: ${mis2.ws.filter(w=>!mis2.got.includes(w)).map(art2).join(', ')}.`);else if(hq)say(hq.q);else say(S.n+'!')};$('#hn').onclick=start;
  $('#hscene').onclick=e=>{const g=e.target.closest('.hs');if(!g)return;const it=S.it.find(x=>x[0]===g.dataset.h);bounce(g);tap(it,g)}}
function start(){drawHunt();hq=null;mis2=null;const S=SC[hk];
  if(hm==='explore'){say(`${S.n}! What do you see?`);return}
  if(hm==='find'){const qs=[...(S.hq||[]).map(([q,a])=>({q,a})),...S.it.filter(x=>!isWho(x)).map(x=>({q:`Where is the ${x[5]}?`,a:S.it.filter(y=>y[5]===x[5]).map(y=>y[0])})),...S.it.filter(x=>typeof x[4]==='object').map(x=>({q:`Who is ${fill(x[6]).split(' is ')[1].replace(/[.!]/g,'').split(' ')[0]}?`,a:[x[0]]}))];hq=rnd(qs);htries=0;$('#htop').innerHTML=`<div class="q" style="font-size:clamp(24px,4.5vw,40px)">${esc(hq.q)}<small class="ipa">${esc(A.ipaOf(hq.q))}</small></div>`;say(hq.q);return}
  if(hm==='mission'){const ws=shuf([...new Set(S.it.filter(x=>typeof x[4]!=='object').map(x=>x[5]))]).slice(0,4);mis2={ws,got:[]};drawMis();A.playSeq(['Mission!',`Find ${ws.length} things.`,...ws.map(w=>art2(w)[0].toUpperCase()+art2(w).slice(1)+'.')],{gap:900});return}
  if(hm==='count'){const g=groups(S),ks=Object.keys(g).filter(k=>g[k].length>1),pool=ks.length?ks:Object.keys(g);const w=rnd(pool),n=g[w].length;const q=`How many ${plw(w)} do you see?`;hq={q,count:n,w};
    const opts=shuf([n,...shuf([1,2,3,4,5].filter(x=>x!==n)).slice(0,2)]);htries=0;
    $('#htop').innerHTML=`<div class="q" style="font-size:clamp(24px,4.5vw,40px)">${esc(q)}<small class="ipa">${esc(A.ipaOf(q))}</small></div><div class="opts" style="grid-template-columns:repeat(3,minmax(0,1fr));width:min(420px,100%);margin:6px auto">${opts.map(x=>`<button class="opt hc" data-n="${x}" style="min-height:70px;font-size:40px">${x}</button>`).join('')}</div>`;
    say(q);$('#htop').onclick=e=>{const b=e.target.closest('.hc');if(!b||b.classList.contains('no'))return;const x=+b.dataset.n;if(x===n){b.classList.add('yes');const ans=`I see ${NUMW[n]} ${n>1?plw(w):w}.`;say(`Yes! ${ans}`);if(!htries)win();setTimeout(()=>{if(hm==='count'&&$('#v-hunt').classList.contains('on'))start()},2800)}else{htries++;b.classList.add('no');say("Let's count again!")}}}}
window.HUNT={SC,lineOf,art2,plw};
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
function drawMis(){$('#htop').innerHTML=`<div class="mis">${mis2.ws.map(w=>`<button data-w="${esc(w)}" class="${mis2.got.includes(w)?'ok':''}"><span>🔊</span>${mis2.got.includes(w)?'✓ ':''}${esc(w)}<small class="ipa">${esc(A.ipaOf(w))}</small></button>`).join('')}</div>`;
  $('#htop .mis').onclick=e=>{const b=e.target.closest('[data-w]');if(b)say(art2(b.dataset.w)+'.')}}
function tap(it,g){if(hm==='explore'){say(lineOf(it));return}
  if(hm==='find'&&hq){if(hq.a.includes(it[0])){const ok=`Yes! ${lineOf(it).split('? ')[1]||''}`;say(ok);if(!htries)win();const r=++rid;setTimeout(()=>{if(r===rid&&hm==='find'&&$('#v-hunt').classList.contains('on'))start()},Math.max(2800,ok.length*85))}else{htries++;g.classList.add('no');say(`That's ${art2(fill(it[5]))}. ${hq.q}`)}return}
  if(hm==='mission'&&mis2){const w=it[5];if(mis2.ws.includes(w)&&!mis2.got.includes(w)){mis2.got.push(w);drawMis();say(`I see ${art2(w)}!`);if(mis2.got.length===mis2.ws.length){win(2);window.CHEER&&window.CHEER('Mission complete!');setTimeout(()=>say('Mission complete! Great looking!'),1200)}}else say(`That's ${art2(fill(w))}.`);return}
  say(lineOf(it))}

/* ===== Journey map + companion ===== */
const ST=[
{t:'About Me',e:'🧒',v:'me',s:"Hi! I am {N}. Let's make my passport and say hello!",vi:'Làm hộ chiếu, tự giới thiệu'},
{t:'Flag World',e:'🚩',v:'flags',s:"Let's visit the flags! Tap a flag. Then say it!",vi:'Xem cờ, nói tên nước'},
{t:'Hello',e:'👋',v:'topics',set:()=>window.TOPIC_SET('hello','learn'),s:"Let's learn to say hello!",vi:'Chào hỏi'},
{t:'Sign Street',e:'🛑',v:'signs',s:"Road signs! Tap a sign and say it.",vi:'Biển báo'},
{t:'Listen & Drive',e:'🚦',v:'light',s:"Listen and drive! Turn left, turn right, go straight!",vi:'Nghe lệnh lái xe'},
{t:'Fruit',e:'🍌',v:'topics',set:()=>window.TOPIC_SET('fruit','play'),s:"Fruit time! Listen and find the fruit.",vi:'Trái cây'},
{t:'Story Time',e:'📖',v:'story',s:"Story time! The little lost dragon. Answer the questions!",vi:'Nghe truyện, trả lời câu hỏi'},
{t:'Animals',e:'🐼',v:'topics',set:()=>window.TOPIC_SET('animals','play'),s:"Animals! Listen and find.",vi:'Động vật'},
{t:'Read: I see a',e:'📚',v:'sight',set:()=>window.SIGHT_SET(0,'read'),s:"Let's read! I see a star!",vi:'Đọc câu sight words'},
{t:'Picture Hunt',e:'🔎',v:'hunt',s:"Picture hunt in Dragon Park! Who is jumping?",vi:'Tìm trong tranh'},
{t:'Paint a Flag',e:'🎨',v:'paint',s:"Let's paint flags! Choose a color.",vi:'Tô cờ'},
{t:'My Body',e:'👀',v:'topics',set:()=>window.TOPIC_SET('body','play'),s:"My body! Eyes, nose, hands. Listen and find.",vi:'Cơ thể'},
{t:'Build: I like',e:'🧩',v:'sight',set:()=>window.SIGHT_SET(3,'build'),s:"Build a sentence! I like flags!",vi:'Xếp câu'},
{t:'Big Quiz',e:'🏆',v:'find',s:"The big quiz! Find it!",vi:'Đố vui tổng hợp'}];
const jget=()=>store.get('journey',{i:0,done:[],round:1});
const need=()=>jget().round>1?4:3;
let mis=null,lastI=null;
const SP=(i)=>({x:i%2?290:110,y:90+i*120});
function drawJourney(){const j=jget(),H=90+ST.length*120,cur=Math.min(j.i,ST.length-1);
  const pts=ST.map((_,i)=>SP(i));let d=`M${pts[0].x} ${pts[0].y}`;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];d+=`C${a.x} ${a.y+70} ${b.x} ${b.y-70} ${b.x} ${b.y}`}
  const from=lastI!=null&&lastI!==cur?SP(lastI):SP(cur),to=SP(cur);
  $('#jbody').innerHTML=`<div style="display:flex;align-items:center;gap:14px;margin-bottom:10px"><div style="width:70px;flex:none">${chibiSvg({pose:'wave'})}</div><div><h2 style="font-size:clamp(26px,4vw,38px);font-weight:900">${esc(kid())}'s Journey</h2><p class="hint" style="margin:0">Vòng ${j.round} · Mỗi chặng cần ${need()} sao. Đã xong ${j.done.length}/${ST.length} chặng.</p></div></div>
  <svg id="jmap" viewBox="0 0 400 ${H}"><path d="${d}" stroke="#2b2f36" stroke-width="40" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#ffc928" stroke-width="4" fill="none" stroke-dasharray="18 14"/>
  ${ST.map((s,i)=>{const p=pts[i],dn=j.done.includes(i),lock=i>j.i;return `<g class="stop" data-i="${i}" opacity="1"><circle cx="${p.x}" cy="${p.y}" r="36" fill="#fff"/><circle cx="${p.x}" cy="${p.y}" r="31" fill="${dn?'#1f8a4c':i===cur?'#ffc928':lock?'#b8c2d1':'#1f5fbf'}"/><g transform="translate(${p.x} ${p.y})">${(window.TWSVG&&window.TWSVG(s.e,34))||`<text font-size="30" text-anchor="middle" dominant-baseline="central">${s.e}</text>`}</g>
   <circle cx="${p.x+26}" cy="${p.y-26}" r="13" fill="${dn?'#ffc928':'#fff'}" stroke="#2b2f36" stroke-width="2"/><text x="${p.x+26}" y="${p.y-25}" font-size="13" font-weight="900" text-anchor="middle" dominant-baseline="central" font-family="Overpass,Arial">${dn?'★':i+1}</text>
   <text x="${p.x+(i%2?-48:48)}" y="${p.y+5}" font-size="17" font-weight="900" text-anchor="${i%2?'end':'start'}" font-family="Overpass,Arial" fill="currentColor">${esc(s.t)}</text></g>`}).join('')}
  <g id="chw" style="transform:translate(${from.x+(cur%2?-62:-8)}px,${from.y-112}px)"><g class="bob"><g transform="scale(.62)">${chibi({pose:'walk'})}</g></g></g></svg>
  <div class="bar" style="margin-top:12px"><button class="pill alt" id="jreset">Bắt đầu lại hành trình</button></div>`;
  $('#jmap').style.color='var(--ink)';
  if(from!==to){requestAnimationFrame(()=>requestAnimationFrame(()=>{const c=$('#chw');if(c)c.style.transform=`translate(${to.x+(cur%2?-62:-8)}px,${to.y-112}px)`}))}
  lastI=cur;
  setTimeout(()=>{const g=document.querySelector(`#jmap .stop[data-i="${cur}"]`);if(g)g.scrollIntoView({block:'center',behavior:'smooth'})},300);
  $('#jmap').onclick=e=>{const g=e.target.closest('.stop');if(!g)return;const i=+g.dataset.i;if(i>jget().i){say('Not yet! Finish the stop before.');return}openStop(i)};
  $('#jreset').onclick=()=>{store.set('journey',{i:0,done:[],round:1});lastI=null;drawJourney()}}
function openStop(i){const s=ST[i],line=fill(`Stop ${i+1}: ${s.t}! ${s.s} Get ${need()} stars!`);
  openCard({kind:'w',html:`<div style="width:46%;margin:0 auto">${chibiSvg({pose:'point'})}</div>`,word:s.t,echo:"Let's go!",line,
    extra:`<p class="vi">${esc(s.vi)} — cần ${need()} sao</p><button class="good" id="jgo" style="font-size:24px">Let's go!</button>`});
  $('#jgo').onclick=()=>{mis={i,got:0,need:need()};closeCard();if(s.set)s.set();say("Let's go!");if(location.hash.slice(1)===s.v)window.ONVIEW&&window.ONVIEW(s.v);location.hash=s.v;hud()}}
function hud(){const h=$('#hud'),v=location.hash.slice(1);if(!mis||v==='journey'||v===''||v==='home'){h.classList.remove('on');return}
  h.innerHTML=`<svg viewBox="10 5 80 75">${chibi({pose:'idle'})}</svg><span>${esc(ST[mis.i].t)} · ★ ${mis.got}/${mis.need}</span>`;h.classList.add('on')}
$('#hud').onclick=()=>{location.hash='journey'};
window.ONWIN=n=>{if(!mis)return;mis.got+=n;hud();if(mis.got>=mis.need){const i=mis.i;mis=null;hud();const j=jget();if(!j.done.includes(i))j.done.push(i);j.i=Math.max(j.i,i+1);
  const all=j.done.length>=ST.length;if(all){j.round++;j.i=0;j.done=[]}store.set('journey',j);
  setTimeout(()=>{party();openCard({kind:'w',html:`<div style="width:46%;margin:0 auto">${chibiSvg({pose:'jump',face:'laugh'})}</div>`,word:all?'You did it!':'Stamp!',echo:'I did it!',
    line:all?fill(`Wow! {N} finished the whole journey! You are a super star! Let's go again!`):fill(`Great job, {N}! You finished ${ST[i].t}! Next stop: ${ST[i+1].t}!`),
    extra:`<button class="good" id="jback" style="font-size:22px">Back to the map</button>`});$('#jback').onclick=()=>{closeCard();location.hash='journey'}},1600)}};

const prev=window.ONVIEW;
window.ONVIEW=v=>{if(prev)prev(v);if(v==='journey')drawJourney();else if(v==='story'){if(sti==null)storyList();else drawStory()}else if(v==='hunt'){start()}hud()};
const v0=location.hash.slice(1);if(['journey','story','hunt'].includes(v0))window.ONVIEW(v0);
}
