{
const A=window.APP;
const {say,sayL,cap,mkU,win,fimg,sv,sgn,pic,openCard,rnd,shuf,store,disp,NM,ipaOf,ipaW,viW,viL}=A;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const kidName=()=>store.get('name','Kiên')||'Kiên';
const kidAge=()=>store.get('age',4);
const kidFrom=()=>store.get('from','vn');
const fill=t=>t.replace(/\{N\}/g,kidName()).replace(/\{A\}/g,kidAge()).replace(/\{C\}/g,NM[kidFrom()]||'Vietnam');

/* ===== World of Words: [picture, word, sentence, bridge picture, bridge line] ===== */
const T=[
{k:'hello',n:'Hello',e:'👋',q:w=>`Find: ${w}!`,items:[
['👋','hello','Hello! Hi! Wave your hand.','f:vn','Wave the flag! Hello, everyone!'],
['🙋','my name is','My name is {N}. What is your name?'],
['🌅','good morning','Good morning, Mom! Good morning, Dad!'],
['🌙','good night','Good night. Sleep well.','f:tr','Look! A moon on the flag of Turkey.'],
['🙏','thank you','Thank you! You are welcome.'],
['😊','smile','Smile! I am happy.'],
['🤗','hug','I hug my mom.'],
['🤝','shake hands','Let\'s shake hands. Nice to meet you!'],
['🙇','bow','Bow and say hello.','f:jp','In Japan, people bow to say hello.'],
['😘','kiss','A kiss for you!','f:fr','In France, people say hello with a kiss on the cheek.'],
['🥺','sorry','I am sorry. Are you OK?'],
['🖐️','goodbye','Goodbye! See you later!']]},
{k:'world',n:'Hello World',e:'🌏',q:w=>`Which flag says ${w}?`,items:[
['f:vn','Xin chào','In Vietnam, we say: Xin chào! In English, we say: Hello!',0,0,'Xin chào','vi'],
['f:jp','Konnichiwa','In Japan, people say: Konnichiwa! It means hello.',0,0,'こんにちは','ja'],
['f:cn','Nǐ hǎo','In China, people say: Nee how! It means hello.',0,0,'你好','zh'],
['f:kr','Annyeong','In South Korea, people say: Annyeong! It means hello.',0,0,'안녕하세요','ko'],
['f:th','Sawasdee','In Thailand, people say: Sawasdee! It means hello.',0,0,'สวัสดี','th'],
['f:in','Namaste','In India, people say: Namaste! It means hello.',0,0,'नमस्ते','hi'],
['f:fr','Bonjour','In France, people say: Bonjour! It means hello.',0,0,'Bonjour','fr'],
['f:es','Hola','In Spain, people say: Hola! It means hello.',0,0,'Hola','es'],
['f:de','Hallo','In Germany, people say: Hallo! It means hello.',0,0,'Hallo','de'],
['f:it','Ciao','In Italy, people say: Chow! It means hello.',0,0,'Ciao','it'],
['f:br','Olá','In Brazil, people say: Oh-lah! It means hello.',0,0,'Olá','pt'],
['f:ru','Privet','In Russia, people say: Privet! It means hello.',0,0,'Привет','ru'],
['f:sa','Marhaba','In Saudi Arabia, people say: Marhaba! It means hello.',0,0,'مرحبا','ar'],
['f:ke','Jambo','In Kenya, people say: Jambo! It means hello.',0,0,'Jambo','sw']]},
{k:'body',n:'Body',e:'👀',q:w=>`Show me: ${w}!`,items:[
['👀','eyes','I see with my eyes.','s:walk','Use your eyes. Look left, look right, then walk.'],
['👂','ears','I hear with my ears.','s:horn','Beep beep! I hear a car.'],
['👃','nose','I smell with my nose.'],
['👄','mouth','I eat with my mouth.'],
['🦷','teeth','I brush my teeth.'],
['💇','hair','I comb my hair.'],
['🙂','face','This is my face. I can smile.'],
['✋','hand','I wave my hand.','s:stop','Hand up means stop!'],
['☝️','finger','I point with my finger.','f:vn','Point to the yellow star!'],
['💪','arm','My arm is strong.'],
['🦵','leg','I run with my legs.'],
['🦶','foot','I walk with my feet.','s:walk','Walk on the crosswalk.']]},
{k:'fruit',n:'Fruit',e:'🍌',q:w=>`Where is the ${w}?`,items:[
['🍎','apple','The apple is red.','f:jp','Red, like the circle on the flag of Japan!'],
['🍌','banana','The banana is yellow.','f:vn','Yellow, like the star on the flag of Vietnam!'],
['🍐','pear','The pear is green.','f:ng','Green, like the flag of Nigeria!'],
['🍇','grapes','The grapes are purple. I see many grapes.'],
['🍊','orange','The orange is orange!','f:in','Orange, like the top of the flag of India!'],
['🍉','watermelon','The watermelon is green, white and red.','f:it','Green, white and red, like the flag of Italy!'],
['🥭','mango','The mango is sweet.','f:ph','Many mangoes grow in the Philippines.'],
['🍍','pineapple','The pineapple is spiky. Ouch!'],
['🥥','coconut','The coconut is hard.'],
['🍓','strawberry','The strawberry is red.','f:ca','Red, like the leaf on the flag of Canada!'],
['🍋','lemon','The lemon is sour! Yuck!'],
['🥝','kiwi','The kiwi is green inside.','f:nz','In New Zealand, a kiwi is also a bird!']]},
{k:'animals',n:'Animals',e:'🐼',q:w=>`Where is the ${w}?`,items:[
['🐱','cat','The cat says meow.'],['🐶','dog','The dog says woof woof.'],
['🐦','bird','The bird can fly.','f:ug','There is a bird on the flag of Uganda!'],
['🐷','pig','The pig says oink oink.'],['🦆','duck','The duck can swim. Quack quack!'],['🐄','cow','The cow says moo.'],
['🐰','rabbit','The rabbit can jump.'],['🐑','sheep','The sheep says baa.','f:nz','New Zealand has many, many sheep!'],
['🐴','horse','The horse can run fast.'],
['🦘','kangaroo','The kangaroo can jump high.','f:au','Kangaroos live in Australia.'],
['🐨','koala','The koala sleeps in a tree.','f:au','Koalas live in Australia.'],
['🐼','panda','The panda is black and white.','f:cn','Pandas live in China.'],
['🐘','elephant','The elephant is big.','f:th','Thailand loves elephants.'],
['🐯','tiger','The tiger is orange and black.','f:in','Tigers live in India.'],
['🦁','lion','The lion says roar!','f:ke','Lions live in Kenya.'],
['🦒','giraffe','The giraffe is tall.','f:tz','Giraffes live in Tanzania.'],
['🦅','eagle','The eagle can fly high.','f:mx','There is an eagle on the flag of Mexico!'],
['🦜','parrot','The parrot can talk!','f:dm','There is a parrot on the flag of Dominica!'],
['🐉','dragon','The dragon is not real. It is in a story.','f:gb-wls','There is a red dragon on the flag of Wales!'],
['🐧','penguin','The penguin can swim.','f:ar','Penguins live in Argentina too.'],
['🐪','camel','The camel walks in the desert.','f:eg','Camels live in Egypt.'],
['🐻‍❄️','polar bear','The polar bear is white.','f:ca','Polar bears live in Canada.'],
['🐒','monkey','The monkey climbs trees.','f:br','Monkeys live in Brazil.'],
['🐟','fish','The fish can swim.']]},
{k:'family',n:'Family & Home',e:'👨‍👩‍👦',q:w=>`Where is the ${w}?`,items:[
['👩','mom','This is my mom. I love my mom.'],['👨','dad','This is my dad. My dad is tall.'],
['👶','baby','The baby is small.'],['👵','grandma','This is my grandma.'],['👴','grandpa','This is my grandpa.'],
['👦','brother','This is my brother.'],['👧','sister','This is my sister.'],
['🐘','big','The elephant is big.','f:us','The flag of the United States is big, with fifty stars!'],
['🐭','small','The mouse is small.'],['🦒','tall','The giraffe is tall.'],
['🚗','car','I have a toy car.','s:park','Park your car here!'],
['⚽','ball','Kick the ball!','f:br','Brazil loves soccer.'],
['📖','book','I read a book about flags.'],
['🪆','doll','This doll is from Russia.','f:ru','White, blue and red, like the flag of Russia!'],
['🛏️','bed','I sleep in my bed.'],['📦','box','Put the toys in the box.'],
['v:lego','blocks','I build a flag with blocks!','f:de','Black, red, yellow blocks make Germany!']]},
{k:'daily',n:'My Day',e:'🪥',q:w=>`Find: ${w}!`,items:[
['⏰','wake up','I wake up in the morning.'],['🧼','wash','I wash my hands.'],['🪥','brush','I brush my teeth.'],
['💇','comb','I comb my hair.'],['🍚','eat','I eat rice.'],['🥛','drink','I drink milk.'],
['🚶','walk','I walk to school.','s:walk','Walk on the crosswalk.'],['🏃','run','I run fast!'],['🤸','jump','I jump up and down.'],
['🏊','swim','I swim in the pool.'],['🪑','sit','Sit down, please.'],['🧸','play','I play with my toys.'],
['🖍️','draw','I draw a flag.','f:se','Blue and yellow. I draw Sweden!'],['😴','sleep','I go to sleep. Good night!']]},
{k:'feel',n:'Feelings',e:'😀',q:w=>`Who is ${w}?`,items:[
['😀','happy','I am happy!','s:green','Green light! I am happy. Let\'s go!'],['😢','sad','I am sad. I need a hug.'],
['😠','angry','I am angry. Take a deep breath.','s:red','Red light. Stop and breathe.'],['😨','scared','I am scared. Hold my hand.'],
['🥱','tired','I am tired. I want to sleep.'],['🤩','excited','I am excited! Wow!'],['😋','hungry','I am hungry. I want rice.'],['🤒','sick','I am sick. I go to the doctor.','s:hosp','The hospital helps sick people.']]},
{k:'weather',n:'Weather',e:'☀️',q:w=>`Find: ${w}!`,items:[
['☀️','sunny','It is sunny.','f:mk','A big sun, like the flag of North Macedonia!'],['🌧️','rainy','It is rainy. Take an umbrella!'],
['☁️','cloudy','It is cloudy.'],['🌬️','windy','It is windy. The flag is flying!','f:vn','Look, the flag of Vietnam is flying in the wind!'],
['❄️','snowy','It is snowy.','f:ca','It is snowy in Canada.'],['🥵','hot','It is hot today.','f:vn','It is hot in Vietnam.'],
['🥶','cold','It is cold. Wear a coat.','f:fi','It is cold in Finland.'],['🌈','rainbow','A rainbow has many colors.']]},
{k:'jobs',n:'Jobs',e:'👮',q:w=>`Who is the ${w}?`,items:[
['👮','police officer','The police officer helps on the road.','s:stop','Stop! The police officer says stop.'],
['🧑‍⚕️','doctor','The doctor helps sick people.','s:hosp','The doctor works at the hospital.'],
['🧑‍🚒','firefighter','The firefighter puts out fires.'],
['🧑🚌','bus driver','The bus driver drives the bus.','s:bus','The bus stops at the bus stop.'],
['🧑‍🏫','teacher','The teacher helps me learn.'],['🧑‍🍳','chef','The chef cooks food.'],
['🧑‍🌾','farmer','The farmer grows rice.'],
['🧑‍✈️','pilot','The pilot flies a plane.','f:jp','The plane flies to Japan!'],
['👷','builder','The builder builds a house.']]},
{k:'go',n:'Vehicles',e:'🚌',q:w=>`Where is the ${w}?`,items:[
['🚗','car','The car goes on the road.','s:speed','Not faster than fifty!'],['🚌','bus','The bus is big.','s:bus','Wait at the bus stop.'],
['🚚','truck','The truck is long.'],['🚲','bike','I ride my bike.','s:bike','Bikes go here.'],
['🏍️','motorbike','The motorbike goes vroom!','f:vn','Many people ride motorbikes in Vietnam.'],
['🚆','train','The train goes choo choo!','s:train','Watch out! A train is coming.'],
['✈️','plane','The plane flies in the sky.','f:jp','Let\'s fly to Japan!'],['🚢','boat','The boat goes on the water.'],
['🚕','taxi','The taxi is yellow.'],['🚑','ambulance','The ambulance goes to the hospital.','s:hosp','Hospital!'],
['🚒','fire truck','The fire truck is red.'],['🚓','police car','The police car says nee naw!'],['🚁','helicopter','The helicopter flies.']]}];

let tk='body',tmode='learn';
const SPK={'Nǐ hǎo':'Nee how','Ciao':'Chow','Olá':'Oh-lah','Xin chào':'Sin chow'};const sp=t=>t.replace(/Nǐ hǎo|Ciao|Olá|Xin chào/g,m=>SPK[m]);
const art=w=>(/^[aeiou]/i.test(w)?'an ':'a ')+w;
const PLW=new Set(['eyes','ears','teeth','grapes','blocks']);
const PEOPLE=new Set(['mom','dad','baby','grandma','grandpa','brother','sister']);
const ADJ=new Set(['big','small','tall']);
function pre(k,w){if(k==='body')return PLW.has(w)?`What are these? They are my ${w}.`:`What is this? It is my ${w}.`;
  if(k==='fruit'||k==='animals'||k==='go')return `What do you see? I see ${PLW.has(w)?w:art(w)}.`;
  if(k==='family')return PEOPLE.has(w)?`Who is this? This is my ${w}.`:ADJ.has(w)?'':PLW.has(w)?`What are these? They are ${w}.`:`What is this? It is ${art(w)}.`;
  if(k==='feel')return 'How do you feel?';if(k==='weather')return 'How is the weather?';if(k==='jobs')return `Who is this? This is ${art(w)}.`;return ''}
const it2o=(t,x)=>({kind:'w',pic:x[0],word:x[1],line:[pre(t.k,x[1]),fill(x[2]),x[4]||''].filter(Boolean).join(' '),echo:x[1],
  extra:x[3]?`<div class="bridge">${pic(x[3],'em')}<span>${esc(x[4])}</span></div>`:'',
  after:x[5]?()=>{setTimeout(()=>sayL(x[5],x[6]),200)}:null});
function drawTopics(){
  $('#ttabs').innerHTML=T.map(t=>`<button data-k="${t.k}" aria-pressed="${t.k===tk}"><span class="te">${t.e}</span>${t.n}</button>`).join('');
  $('#tmode').innerHTML=[['learn','Learn'],['play','Play']].map(([k,n])=>`<button class="pill ${k===tmode?'':'alt'}" data-m="${k}">${n}</button>`).join('');
  const t=T.find(x=>x.k===tk);
  if(tmode==='learn'){$('#tbody').innerHTML=`<div class="wgrid">${t.items.map((x,i)=>`<button data-i="${i}">${pic(x[0])}<span>${esc(x[1])}</span><small class="ipa">${esc(ipaOf(x[1]))}</small><small class="vi">${esc(viW(x[1]))}</small></button>`).join('')}</div>`;
    $('#tbody .wgrid').onclick=e=>{const b=e.target.closest('button');if(b)openCard(it2o(t,t.items[+b.dataset.i]))}}
  else tq(t)}
$('#ttabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tk=b.dataset.k;const t=T.find(x=>x.k===tk);say(t.n);drawTopics()};
$('#tmode').onclick=e=>{const b=e.target.closest('button');if(!b)return;tmode=b.dataset.m;drawTopics()};
function tq(t){const pool=t.items.filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i),a=rnd(pool),o=shuf([a,...shuf(pool.filter(x=>x!==a)).slice(0,3)]),q=t.q(a[1]);let tries=0;
  $('#tbody').innerHTML=`<div class="quiz"><button class="q" id="tqq">${esc(q)}</button><div class="opts">${o.map((x,i)=>`<button class="opt" data-i="${i}">${pic(x[0])}</button>`).join('')}</div><div class="bar"><button class="pill alt" id="tqh">Listen again</button><button class="pill" id="tqn">Next</button></div></div>`;
  say(sp(q));$('#tqq').onclick=$('#tqh').onclick=()=>say(sp(q));$('#tqn').onclick=()=>tq(t);
  $('#tbody .opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.classList.contains('no'))return;const x=o[+b.dataset.i];
    if(x===a){b.classList.add('yes');const ok=sp(`Yes! ${a[1]}! ${fill(a[2])}`);say(ok);if(a[5])setTimeout(()=>sayL(a[5],a[6]),150);if(!tries)win();setTimeout(()=>{if(tmode==='play'&&tk===t.k&&$('#v-topics').classList.contains('on'))tq(t)},Math.max(2800,ok.length*85))}
    else{tries++;b.classList.add('no');say(sp(`Oops! That's ${x[1]}. Try again!`))}}}

/* ===== Sight Word Sentences ===== */
const S=[
{n:'I see a',sw:['i','see','a'],s:[['I see a flag.','f:vn'],['I see a star.','f:cn'],['I see a moon.','f:tr'],['I see a stop sign.','s:stop'],['I see a cat.','🐱'],['I see a bus.','🚌']]},
{n:'It is',sw:['it','is'],s:[['It is red.','s:red'],['It is Japan.','f:jp'],['It is a circle.','f:bd'],['It is a panda.','🐼'],['It is hot.','🥵'],['It is a banana.','🍌']]},
{n:'This is my',sw:['this','is','my'],s:[['This is my nose.','👃'],['This is my mom.','👩'],['This is my dad.','👨'],['This is my car.','🚗'],['This is my flag.','f:vn'],['This is my hand.','✋']]},
{n:'I like',sw:['i','like'],s:[['I like flags.','f:ca'],['I like Brazil.','f:br'],['I like apples.','🍎'],['I like dogs.','🐶'],['I like trains.','🚆'],['I like to jump.','🤸']]},
{n:'I can',sw:['i','can'],s:[['I can run.','🏃'],['I can jump.','🤸'],['I can stop.','s:stop'],['I can go.','s:green'],['I can swim.','🏊'],['I can see a dragon.','f:gb-wls']]},
{n:'Look at the',sw:['look','at','the'],s:[['Look at the sign.','s:noentry'],['Look at the moon.','f:sg'],['Look at the eagle.','f:mx'],['Look at the big elephant.','🐘'],['Look at the red light.','s:red'],['Look left and right.','s:walk']]},
{n:'Where is',sw:['where','is','the','here'],s:[['Where is the star?','f:cl'],['Where is Japan?','f:jp'],['Where is the cat?','🐱'],['Where is my ball?','⚽'],['Where is the bus stop?','s:bus'],['Here it is!','👉']]},
{n:'We go',sw:['we','go','to','the'],s:[['We go.','s:green'],['We stop.','s:red'],['We go to school.','🏫'],['We go to the hospital.','s:hosp'],['We go to the zoo.','🦁'],['We go to Japan.','f:jp']]},
{n:'big & little',sw:['the','is','big','little'],s:[['The elephant is big.','🐘'],['The mouse is little.','🐭'],['The bus is big.','🚌'],['The baby is little.','👶'],['The flag is big.','f:us'],['The star is little.','f:pa']]},
{n:'I have',sw:['i','have','a','one','two'],s:[['I have two eyes.','👀'],['I have one nose.','👃'],['I have two hands.','🙌'],['I have a blue car.','🚙'],['I have a red ball.','v:redball'],['I have a flag.','f:vn']]},
{n:'and',sw:['and','it','is'],s:[['It is red and white.','f:ca'],['It is blue and yellow.','f:se'],['It is green and red.','🍉'],['Mom and Dad.','👨‍👩‍👦'],['Cats and dogs.','🐱🐶'],['Stop and look.','s:stop']]},
{n:'Can you',sw:['can','you','yes','help','find'],s:[['Can you see it?','f:np'],['Can you jump?','🤸'],['Can you find Peru?','f:pe'],['Can you help me?','🤝'],['Yes, I can!','👍'],['Can you find the moon?','f:pk']]},
{n:'My name is',sw:['my','am','i','what'],s:[['My name is {N}.','f:vn'],['I am {A}.','🎂'],['I am from {C}.','FROM'],['I am happy.','😀'],['I am a boy.','👦'],['What is your name?','🙋']]},
{n:'please & thank you',sw:['please','thank','you','come','play','here','are'],s:[['Please help me.','🙏'],['Thank you!','😊'],['Come and play!','🧸'],['Can I play, please?','⚽'],['Here you are.','🎁'],['You are my friend.','🤝']]},
{n:'colors',sw:['the','is','red','yellow','blue'],s:[['The sun is yellow.','☀️'],['The sky is blue.','🌤️'],['The apple is red.','🍎'],['The leaf is green.','🍃'],['The star is yellow.','f:vn'],['The cross is blue.','f:fi']]},
{n:'Do you like',sw:['do','you','like','yes','no','not'],s:[['Do you like cats?','🐱'],['Yes, I do!','👍'],['Do you like rain?','🌧️'],['No, I do not.','👎'],['Do you like Canada?','f:ca'],['I like it!','😍']]},
{g:'pf2',n:'U1 It is a',sw:['it','is','a'],s:[['It is a chair.','🪑'],['It is a puppet.','v:puppet'],['It is a red crayon.','🖍️'],['It is a ladybug.','🐞'],['It is a red circle.','🔴'],['It is a flag.','f:vn']]},
{g:'pf2',n:'U2 What are these?',sw:['what','are','these','they','my'],s:[['What are these?','👀'],['They are my eyes.','👀'],['They are my hands.','🙌'],['They are wings.','🪽'],['What is this?','👃'],['It is my nose.','👃']]},
{g:'pf2',n:'U3 Who is this?',sw:['who','this','is','my','they','are'],s:[['Who is this?','👩'],['This is my mother.','👩'],['This is my father.','👨'],['This is my baby sister.','👶'],['Who are they?','👴👵'],['They are my grandparents.','👴👵']]},
{g:'pf2',n:'U4 I want',sw:['i','want','a','please','we'],s:[['I want a car, please.','🚗'],['I want a ball, please.','⚽'],['I want a teddy bear.','🧸'],['I want the flag of Brazil.','f:br'],['We share our toys.','🧸'],['What do you want?','🤔']]},
{g:'pf2',n:'U5 I have',sw:['i','have','a','an','two'],s:[['I have a sandwich.','🥪'],['I have an apple.','🍎'],['I have two carrots.','🥕🥕'],['I have milk.','🥛'],['I have a cookie.','🍪'],['What do you have?','🍱']]},
{g:'pf2',n:'U6 Put on',sw:['put','on','your','my','please','help'],s:[['Put on your shoes.','👟'],['Put on your socks.','🧦'],['I want a skirt, please.','👗'],['My T-shirt is pink.','v:pinkshirt'],['It is rainy. I am wet.','🌧️'],['Help me, please.','🙏']]},
{g:'pf2',n:'U7 I see',sw:['i','see','a','the','four'],s:[['I see a fish.','🐟'],['I see a black cat.','🐈‍⬛'],['I see a white dog.','🐩'],['The puppy is hungry.','🐕'],['The kitten is thirsty.','🐈'],['I see four stars.','f:nz']]},
{g:'pf2',n:'U8 How many?',sw:['how','many','do','you','see','five'],s:[['How many stars do you see?','f:cn'],['I see five stars.','f:cn'],['How many balloons?','🎈🎈🎈'],['I see two firefighters.','🧑‍🚒🧑‍🚒'],['We recycle.','♻️'],['The seed can grow.','🌱']]},
{g:'pf2',n:'U9 They are',sw:['they','are','what','these','look','at'],s:[['They are scissors.','✂️'],['They are books.','📚'],['What are these?','v:markers'],['They are markers.','v:markers'],['The snail is slow.','🐌'],['Look at the leaf.','🍃']]},
{g:'pf2',n:'U10 I smell with',sw:['i','with','my','your','for'],s:[['I smell with my nose.','👃'],['I see with my eyes.','👀'],['I hear with my ears.','👂'],['I taste with my tongue.','👅'],['I touch with my hands.','✋'],['Wait for your turn.','⏳']]},
{g:'pf2',n:'U11 She is my',sw:['she','he','is','my','it','they'],s:[['She is my grandmother.','👵'],['He is my grandfather.','👴'],['She is my aunt.','👩'],['He is my uncle.','👨'],['It is my house.','🏠'],['They are my pets.','🐶🐱']]},
{g:'pf2',n:'U12 We play',sw:['i','have','we','go','down','the'],s:[['I have a kite.','🪁'],['I have three blocks.','v:blocks'],['We go down the slide.','🛝'],['The clouds are gray.','☁️'],['The wind can blow.','🌬️'],['We share toys.','🧸']]}];
const ALLSW=[...new Set(S.flatMap(x=>x.sw))];
const key=w=>w.toLowerCase().replace(/[^a-zêôăâđơư'-]/gi,'');
const showW=w=>w==='i'?'I':w;
let si=store.get('sset',0),sm='read',sj=0,run=0;
const spic=p=>pic(p==='FROM'?'f:'+kidFrom():p);
function drawSight(){if(si>=S.length)si=0;
  $('#smode').innerHTML=[['read','Read'],['find','Find the word'],['build','Build the sentence']].map(([k,n])=>`<button class="pill ${k===sm?'':'alt'}" data-m="${k}">${n}</button>`).join('');
  const grp=S[si].g||'basic';$('#ssets').innerHTML=`<button data-g="basic" class="sgb" aria-pressed="${grp==='basic'}">Basic ▸</button><button data-g="pf2" class="sgb" aria-pressed="${grp==='pf2'}">PF2 ▸</button>`+S.map((x,i)=>(x.g||'basic')!==grp?'':`<button data-i="${i}" aria-pressed="${i===si}">${x.g?'':(i+1)+'. '}${esc(x.n)}</button>`).join('');
  run++;if(sm==='read')sRead();else if(sm==='find')sFind();else sBuild()}
$('#smode').onclick=e=>{const b=e.target.closest('button');if(!b)return;sm=b.dataset.m;sj=0;drawSight()};
$('#ssets').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g){si=S.findIndex(x=>(x.g||'basic')===b.dataset.g);sj=0;store.set('sset',si);say(b.dataset.g==='pf2'?'P F two sentences!':'Basic sentences!');drawSight();return}si=+b.dataset.i;sj=0;store.set('sset',si);say(S[si].n);drawSight()};
const toks=t=>fill(t).split(' ');
function sRead(){const set=S[si],[t,p]=set.s[sj],w=toks(t);
  $('#sbody').innerHTML=`<div class="spic">${spic(p)}</div><div class="sent" id="sent">${w.map((x,i)=>`<button data-i="${i}" class="${set.sw.includes(key(x))?'sw':''}"><span>${esc(x)}</span><small class="ipa">${esc(ipaW(x)||'')}</small></button>`).join('')}</div>
   <div class="bar"><button class="pill alt" id="sprev">◀</button><button class="pill" id="slis">Listen</button><button class="pill alt" id="sslow">Word by word</button><button class="pill alt" id="sturn">Your turn</button><button class="pill alt" id="snext">▶</button></div>
   <div class="turn" id="sturnbox"><button class="good" id="sgood"><svg width="24" height="24" viewBox="0 0 24 24" fill="#ffc928"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>Bé đọc được rồi!</button></div>
   <p class="vi" style="text-align:center;font-size:18px;margin:0">${esc(viL(fill(t)))}</p><p class="hint" style="text-align:center;margin:0">Câu ${sj+1}/${set.s.length}</p>`;
  const els=[...document.querySelectorAll('#sent button')];
  $('#sent').onclick=e=>{const b=e.target.closest('button');if(b){hl(els,+b.dataset.i);say(key(w[+b.dataset.i])==='i'?'I':w[+b.dataset.i].replace(/[.,!?]/g,''))}};
  $('#slis').onclick=()=>karaoke(w,els);$('#sslow').onclick=()=>slow(w,els);
  $('#sturn').onclick=()=>{say('Your turn! Read it!');$('#sturnbox').classList.add('on')};
  $('#sgood').onclick=()=>{win();say(rnd(['Great reading!','Wow! You can read!','Super reader!']));$('#sturnbox').classList.remove('on')};
  $('#sprev').onclick=()=>{sj=(sj-1+set.s.length)%set.s.length;sRead();karaoke(toks(set.s[sj][0]),[...document.querySelectorAll('#sent button')])};
  $('#snext').onclick=()=>{if(sj===set.s.length-1){sj=0;const ids=S.map((x,i)=>i).filter(i=>(S[i].g||'basic')===(set.g||'basic'));si=ids[(ids.indexOf(si)+1)%ids.length];store.set('sset',si);drawSight()}else{sj++;sRead()}karaoke(toks(S[si].s[sj][0]),[...document.querySelectorAll('#sent button')])};
  setTimeout(()=>karaoke(w,els),150)}
function hl(els,i){els.forEach((e,j)=>e.classList.toggle('hl',j===i))}
function karaoke(w,els){const r=++run,text=w.join(' ');cap(text);const starts=[];let c=0;w.forEach(x=>{starts.push(c);c+=x.length+1});
  let got=false,i=0;const per=430/(A.rate()||.85);hl(els,0);
  const tm=setInterval(()=>{if(got||r!==run){clearInterval(tm);return}i++;if(i>=w.length){clearInterval(tm);setTimeout(()=>r===run&&hl(els,-1),500);return}hl(els,i)},per);
  try{const u=mkU(text);u.onboundary=e=>{if(r!==run)return;if(e.name&&e.name!=='word')return;got=true;let k=0;while(k+1<starts.length&&starts[k+1]<=e.charIndex)k++;hl(els,k)};
    u.onend=()=>{if(r===run)setTimeout(()=>r===run&&hl(els,-1),400)};speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function slow(w,els){const r=++run;let i=0;const step=()=>{if(r!==run)return;if(i>=w.length){hl(els,-1);return}hl(els,i);const x=w[i].replace(/[.,!?]/g,'');try{speechSynthesis.cancel();speechSynthesis.speak(mkU(x))}catch(e){}cap(x);i++;setTimeout(step,950)};step()}
function sFind(){const set=S[si],a=rnd(set.sw),o=shuf([a,...shuf(ALLSW.filter(x=>x!==a)).slice(0,3)]);let tries=0;const ex=set.s.find(x=>toks(x[0]).some(y=>key(y)===a));
  $('#sbody').innerHTML=`<button class="q" id="sfq">Find the word: ${esc(showW(a))}</button><div class="wopts">${o.map(x=>`<button data-w="${x}">${esc(showW(x))}</button>`).join('')}</div><div class="bar"><button class="pill alt" id="sfh">Listen again</button><button class="pill" id="sfn">Next</button></div>`;
  const q=`Find the word: ${showW(a)}.`;say(q);$('#sfq').onclick=$('#sfh').onclick=()=>say(q);$('#sfn').onclick=sFind;
  $('#sbody .wopts').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('no'))return;
    if(b.dataset.w===a){b.style.background='var(--ok)';b.style.color='#fff';const ok=`Yes! ${showW(a)}! ${ex?fill(ex[0]):''}`;say(ok);if(!tries)win();const r=run;setTimeout(()=>{if(r===run&&sm==='find')sFind()},Math.max(2600,ok.length*90))}
    else{tries++;b.classList.add('no');b.style.opacity=.35;say(`That's ${showW(b.dataset.w)}. Try again!`)}}}
function sBuild(){const set=S[si],[t,p]=rnd(set.s),w=toks(t);let o=w.map((x,i)=>i);if(w.length>1){do o=shuf(o);while(o.every((x,i)=>x===i))}let n=0,wrong=0;
  $('#sbody').innerHTML=`<div class="spic" style="width:min(220px,60%)">${spic(p)}</div><div class="slots" id="slots">${w.map(()=>'<span>&nbsp;</span>').join('')}</div><div class="tiles2" id="tl2">${o.map(i=>`<button data-i="${i}">${esc(w[i])}</button>`).join('')}</div><div class="bar"><button class="pill alt" id="sbh">Listen</button><button class="pill" id="sbn">New sentence</button></div>`;
  const text=w.join(' ');say(`Listen. ${text}`);$('#sbh').onclick=()=>say(text);$('#sbn').onclick=sBuild;
  const slots=[...document.querySelectorAll('#slots span')];
  $('#tl2').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('used'))return;const i=+b.dataset.i;
    if(key(w[i])===key(w[n])){slots[n].textContent=w[i];b.classList.add('used');n++;document.querySelectorAll('#tl2 .glow').forEach(x=>x.classList.remove('glow'));
      if(n===w.length){say(`${text} You did it!`);win(2)}else say(w[i].replace(/[.,!?]/g,''))}
    else{wrong++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');say(w[i].replace(/[.,!?]/g,'')+'? Listen: '+text);
      if(wrong>=2){const g=[...document.querySelectorAll('#tl2 button:not(.used)')].find(x=>key(w[+x.dataset.i])===key(w[n]));if(g)g.classList.add('glow')}}}}

/* ===== About Me ===== */
const SIGNS='<svg viewBox="0 0 60 100" style="height:100%;width:auto"><rect x="27" y="20" width="6" height="80" fill="#7a7f87"/><polygon points="30,2 52,38 8,38" fill="#d62828"/><polygon points="30,11 45,34 15,34" fill="#fff"/><rect x="28" y="17" width="4" height="10" fill="#111"/><rect x="28" y="29" width="4" height="3" fill="#111"/><circle cx="30" cy="55" r="15" fill="#1f5fbf"/><path d="M30 66V48M23 54l7-8 7 8" stroke="#fff" stroke-width="4" fill="none"/><rect x="16" y="73" width="28" height="22" rx="3" fill="#1f5fbf"/><path d="M22 84h16M32 79l6 5-6 5" stroke="#fff" stroke-width="3" fill="none"/></svg>';
const LK=[['flags','f:br'],['road signs','SIGNS'],['trains','🚆'],['cars','🚗'],['Lego','v:lego'],['drawing','🖍️'],['play dough','🎨'],['animals','🐼'],['bananas','🍌'],['swimming','🏊'],['music','🎵'],['soccer','⚽']];
const lkPic=w=>{const p=(LK.find(x=>x[0]===w)||[])[1];return p==='SIGNS'?SIGNS:pic(p)};
const FR=[['Yuki','jp',5,'👧','pandas'],['Leo','br',4,'👦','soccer'],['Emma','fr',5,'👧','drawing'],['Min-jun','kr',4,'🧒','trains'],['Liam','ca',6,'👦','snow'],['Amara','ke',5,'👧','lions'],['Oliver','au',4,'👦','kangaroos'],['Sofia','es',5,'👧','dancing'],['Arjun','in',5,'👦','tigers'],['Mia','de',4,'👧','cars']];
const andL=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const likes=()=>store.get('likes',['flags','road signs','Lego']);
function meLines(){const lk=likes();return[`Hello! My name is ${kidName()}.`,`I am ${kidAge()} years old.`,`I am from ${NM[kidFrom()]||'Vietnam'}.`,lk.length?`I like ${andL(lk)}.`:'',`Nice to meet you!`].filter(Boolean)}
const stk=(icon,word)=>`<span class="stk"><span class="si">${icon}</span><small>${esc(word)}</small></span>`;
function meHtml(){const lk=likes(),f=kidFrom(),parts=lk.map(w=>stk(lkPic(w),w));
  const andH=parts.length<2?parts.join(''):parts.slice(0,-1).join('<span class="sep">,</span>')+'<span class="sep">and</span>'+parts[parts.length-1];
  return [`Hello! My name is ${esc(kidName())}.`,`I am <b class="num">${kidAge()}</b> years old.`,`I am from ${stk(fimg(f),disp(f))}.`,lk.length?`I like ${andH}.`:'','Nice to meet you!'].filter(Boolean)}
let fpOpen=false,fpCont=null;
const CN={as:'Asia',eu:'Europe',af:'Africa',na:'North America',sa:'South America',oc:'Oceania'};
function drawMe(){const lk=likes(),from=kidFrom(),lines=meLines();if(!fpCont)fpCont=A.F[from]?A.F[from][0]:'as';
  $('#mebody').innerHTML=`<div class="pass"><h3>MY PASSPORT</h3><div class="pgrid"><div style="display:grid;gap:10px;justify-items:center"><span style="font-size:110px;line-height:1">🧒</span><div style="width:100%">${fimg(from)}</div></div>
   <div style="display:grid;gap:12px"><label>Name / Tên bé<input id="mname" maxlength="24" value="${esc(kidName())}"></label>
   <div><div style="font-weight:700;margin-bottom:4px">Age</div><div class="ages">${[3,4,5,6,7].map(a=>`<button data-a="${a}" aria-pressed="${a===kidAge()}">${a}</button>`).join('')}</div></div>
   <div><div style="font-weight:700;margin-bottom:4px">From</div><button id="mfromb" class="fromb" aria-expanded="${fpOpen}">${fimg(from)}</button></div></div></div>
   <div class="fpick" id="fpick" style="display:${fpOpen?'block':'none'}"><div class="tabs" id="fptabs">${Object.entries(CN).map(([k,n])=>`<button data-c="${k}" aria-pressed="${k===fpCont}">${n}</button>`).join('')}</div>
     <div class="fpg" id="fpg">${A.codes.filter(c=>A.F[c][0]===fpCont).map(c=>`<button data-f="${c}" aria-label="${esc(disp(c))}" class="${c===from?'on':''}">${fimg(c)}</button>`).join('')}</div></div>
   <div><div style="font-weight:700;margin-bottom:6px">I like</div><div class="likes2">${LK.map(([w])=>`<button data-l="${w}" aria-label="${w}" aria-pressed="${lk.includes(w)}">${lkPic(w)}</button>`).join('')}</div></div>
   <div class="mlines" id="mlines">${meHtml().map((h,i)=>`<button data-i="${i}">${h}<small class="ipa">${esc(ipaOf(lines[i]))}</small><small class="vi">${esc(viL(lines[i]))}</small></button>`).join('')}</div>
   <div class="bar" style="justify-content:flex-start"><button class="pill" id="mread" style="background:var(--yel);color:#2b2200">Read my card</button><button class="pill alt" id="mturn">Your turn</button></div>
   <div class="turn" id="mturnbox"><button class="good" id="mgood"><svg width="24" height="24" viewBox="0 0 24 24" fill="#ffc928"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>Bé tự giới thiệu được rồi!</button></div></div>
   <h2 style="font-size:clamp(26px,4vw,36px);font-weight:900;margin-top:26px">Meet my friends</h2><p class="hint">Chạm vào bạn: bạn tự giới thiệu và hỏi tên bé. Bé trả lời: “My name is ${esc(kidName())}. I am from ${esc(disp(from))}.”</p>
   <div class="friends" id="friends">${FR.map((f,i)=>`<button data-i="${i}"><span style="font-size:60px;line-height:1">${f[3]}</span>${fimg(f[1])}${f[0]}</button>`).join('')}</div>`;
  $('#mname').onchange=e=>{store.set('name',e.target.value.trim()||'Kiên');drawMe()};
  $('#mfromb').onclick=()=>{fpOpen=!fpOpen;drawMe();if(fpOpen)say('Where are you from?')};
  $('#fptabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;fpCont=b.dataset.c;say(CN[fpCont]);drawMe()};
  $('#fpg').onclick=e=>{const b=e.target.closest('button');if(!b)return;store.set('from',b.dataset.f);fpOpen=false;drawMe();say(`I am from ${NM[b.dataset.f]}.`)};
  document.querySelector('.ages').onclick=e=>{const b=e.target.closest('button');if(!b)return;store.set('age',+b.dataset.a);drawMe();say(`I am ${b.dataset.a} years old.`)};
  document.querySelector('.likes2').onclick=e=>{const b=e.target.closest('button');if(!b)return;let l=likes();const w=b.dataset.l;const on=!l.includes(w);l=on?[...l,w]:l.filter(x=>x!==w);store.set('likes',l);drawMe();say(on?`I like ${w}!`:w)};
  $('#mlines').onclick=e=>{const b=e.target.closest('button');if(!b)return;const st=e.target.closest('.stk');if(st){say(st.querySelector('small').textContent);return}say(lines[+b.dataset.i])};
  $('#mread').onclick=()=>say(meLines().join(' '));
  $('#mturn').onclick=()=>{say(`Your turn! Say: Hello! My name is ${kidName()}.`);$('#mturnbox').classList.add('on')};
  $('#mgood').onclick=()=>{win(2);say('Wonderful! Nice to meet you!');$('#mturnbox').classList.remove('on')};
  $('#friends').onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=FR[+b.dataset.i];
    openCard({kind:'w',html:`<div style="display:grid;justify-items:center;gap:10px"><span class="em">${f[3]}</span><div style="width:60%">${fimg(f[1])}</div></div>`,word:f[0],echo:`My name is ${kidName()}.`,
      line:`Hi! My name is ${f[0]}. I am ${f[2]} years old. I am from ${NM[f[1]]}. I like ${f[4]}. What is your name?`,
      extra:`<div class="bridge"><span>Bé trả lời: “My name is ${esc(kidName())}. I am from ${esc(disp(kidFrom()))}. I like ${esc(likes()[0]||'flags')}.”</span></div>`})}}

window.TDATA={T,S,LK,FR,meLines};window.KARAOKE=karaoke;window.TOPIC_SET=(k,m)=>{tk=k;tmode=m};window.SIGHT_SET=(i,m)=>{si=i;sm=m;sj=0};
window.ONVIEW=v=>{run++;if(v==='topics')drawTopics();else if(v==='sight')drawSight();else if(v==='me')drawMe()};
window.ONVIEW(location.hash.slice(1));
}
