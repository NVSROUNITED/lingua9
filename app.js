const I18N={
fr:{from:"Je parle",hero:"Apprends 9 langues, à ton rythme",sub:"Leçons courtes, prononciation audio, alphabets et défis. Gratuit, sans compte.",lessons:"Leçons",challenges:"Défis",alpha:"Alphabet & sons",tips:"À retenir",words:"mots",mastered:"maîtrisés",learn:"Découvrir",practice:"S'exercer",prev:"Précédent",next:"Suivant",listen:"Écouter",back:"Retour",quiz:"Quiz",quizD:"10 questions à choix multiples",ear:"Écoute",earD:"Reconnais le mot à l'oreille",match:"Paires",matchD:"Relie les mots à leur sens",sprint:"Sprint 60 s",sprintD:"Un maximum de bonnes réponses",build:"Écriture",buildD:"Reconstitue le mot signe par signe",daily:"Défi du jour",dailyD:"10 mots, les mêmes pour tous aujourd'hui",review:"Mes erreurs",reviewD:"Revois ce que tu as raté",noerr:"Aucune erreur à revoir. Bravo !",score:"Score",again:"Recommencer",well:"Bien joué !",novoice:"La voix n'a pas pu être chargée. Vérifie que le dossier « audio » est à côté de l'application.",streak:"jours",choose:"Choisis la bonne réponse",whatHear:"Qu'as-tu entendu ?",write:"Écris",erase:"Effacer",best:"Record"},
en:{from:"I speak",hero:"Learn 9 languages at your own pace",sub:"Short lessons, audio, alphabets and challenges. Free, no account.",lessons:"Lessons",challenges:"Challenges",alpha:"Alphabet & sounds",tips:"Remember",words:"words",mastered:"mastered",learn:"Discover",practice:"Practise",prev:"Previous",next:"Next",listen:"Listen",back:"Back",quiz:"Quiz",quizD:"10 multiple-choice questions",ear:"Listening",earD:"Recognise the word by ear",match:"Pairs",matchD:"Match words to meanings",sprint:"60 s sprint",sprintD:"As many right answers as you can",build:"Writing",buildD:"Rebuild the word sign by sign",daily:"Daily challenge",dailyD:"10 words, the same for everyone today",review:"My mistakes",reviewD:"Review what you missed",noerr:"Nothing to review. Well done!",score:"Score",again:"Play again",well:"Well done!",novoice:"The voice could not be loaded. Check that the “audio” folder sits next to the app.",streak:"days",choose:"Pick the right answer",whatHear:"What did you hear?",write:"Write",erase:"Erase",best:"Best"},
ar:{from:"أتكلم",hero:"تعلم 9 لغات على راحتك",sub:"دروس قصيرة ونطق صوتي وأبجديات وتحديات. مجانا ودون حساب.",lessons:"الدروس",challenges:"التحديات",alpha:"الحروف والأصوات",tips:"للتذكر",words:"كلمة",mastered:"متقنة",learn:"اكتشف",practice:"تمرن",prev:"السابق",next:"التالي",listen:"استمع",back:"رجوع",quiz:"اختبار",quizD:"10 أسئلة اختيار من متعدد",ear:"الاستماع",earD:"تعرف على الكلمة بالسمع",match:"الأزواج",matchD:"صل الكلمة بمعناها",sprint:"سباق 60 ثانية",sprintD:"أكبر عدد من الإجابات الصحيحة",build:"الكتابة",buildD:"ركب الكلمة حرفا حرفا",daily:"تحدي اليوم",dailyD:"10 كلمات موحدة للجميع اليوم",review:"أخطائي",reviewD:"راجع ما أخطأت فيه",noerr:"لا أخطاء للمراجعة. أحسنت!",score:"النتيجة",again:"أعد المحاولة",well:"أحسنت!",novoice:"تعذر تحميل الصوت. تأكد من وجود مجلد audio بجانب التطبيق.",streak:"أيام",choose:"اختر الإجابة الصحيحة",whatHear:"ماذا سمعت؟",write:"اكتب",erase:"امسح",best:"أفضل نتيجة"}};

/* ---------- données ---------- */
const ITEMS=[];
UNITS.forEach(u=>u.items=u.rows.trim().split("\n").map((line,i)=>{
 const [fr,en,es,pt,ru,rur,uk,ukr,ar,arr,zh,zhr,ja,jar]=line.split("|");
 const it={id:u.id+i,n:ITEMS.length,unit:u.id,t:{fr,en,es,pt,ru,uk,ar,zh,ja},r:{ru:rur,uk:ukr,ar:arr,zh:zhr,ja:jar}};
 ITEMS.push(it);return it;}));

/* ---------- état ---------- */
const KEY="lingua9";
let S={from:(navigator.language||"fr").slice(0,2),xp:0,streak:0,day:"",ok:{},err:{},best:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
if(!LANGS[S.from])S.from="en";
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let L=null,tab="lessons",timer=null,token=0;
const $=s=>document.querySelector(s), app=$("#app");
const T=()=>I18N[S.from]||I18N.en, ui=()=>I18N[S.from]?S.from:"en";
const today=(d=new Date())=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const w=(it,l)=>`<span lang="${l}" dir="${LANGS[l].rtl?"rtl":"ltr"}">${esc(it.t[l])}</span>`;
const shuffle=(a,rnd=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=(fn,ms)=>{const t=token;setTimeout(()=>{if(t===token)fn()},ms)};

function mark(it,good){
 const k=L+":"+it.id;
 if(good){
  S.ok[k]=(S.ok[k]||0)+1; if(S.err[k]&&--S.err[k]<=0)delete S.err[k]; S.xp+=10;
  const now=today();
  if(S.day!==now){const y=new Date();y.setDate(y.getDate()-1);S.streak=S.day===today(y)?S.streak+1:1;S.day=now}
 }else S.err[k]=(S.err[k]||0)+1;
 save();header();
}
const known=(items,l=L)=>items.filter(i=>(S.ok[l+":"+i.id]||0)>0).length;

/* ---------- audio ---------- */
/* Voix enregistrées : audio/<langue>.js contient des MP3 en base64
   (w0… = mots, a0… = alphabet). Fonctionne aussi hors ligne, sans serveur. */
window.AUDIO=window.AUDIO||{};
let actx=null,source=null,playId=0;const loading={},buffers={};
function loadVoice(l){
 if(AUDIO[l])return Promise.resolve();
 return loading[l]=loading[l]||new Promise((ok,ko)=>{
  const s=document.createElement("script");s.src="audio/"+l+".js";s.onload=ok;
  s.onerror=()=>{delete loading[l];s.remove();ko(new Error("audio "+l))};document.head.append(s)});
}
function stopVoice(){playId++;if(source){try{source.stop()}catch(e){}source=null}}
async function play(key,l=L){
 stopVoice();const id=playId;
 try{
  actx=actx||new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==="suspended")actx.resume();
  await loadVoice(l);
  const k=l+key;
  if(!buffers[k]){
   const bin=atob(AUDIO[l][key]),b=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);
   buffers[k]=await actx.decodeAudioData(b.buffer);
  }
  if(id!==playId)return;
  source=actx.createBufferSource();source.buffer=buffers[k];source.connect(actx.destination);source.start();
 }catch(e){const n=$("#novoice");if(n)n.hidden=false}
}
const say=it=>play("w"+it.n);

/* ---------- écrans ---------- */
function header(){
 $("#stats").textContent=`⭐ ${S.xp} XP · 🔥 ${S.streak} ${T().streak}`;
 $("#l-from").textContent=T().from;
 $("#from").innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===S.from?"selected":""}>${v.name}</option>`).join("");
 document.documentElement.lang=ui();
 document.body.dir=LANGS[ui()].rtl?"rtl":"ltr";
}
function screen(html){token++;clearInterval(timer);app.innerHTML=html;window.scrollTo(0,0)}
const on=(sel,fn)=>app.querySelectorAll(sel).forEach(e=>e.onclick=()=>fn(e));

function home(){
 stopVoice();
 L=null;const t=T();
 screen(`<h1>${t.hero}</h1><p class="mut">${t.sub}</p><div class="grid langs">${
 Object.entries(LANGS).filter(([k])=>k!==S.from).map(([k,v])=>{
  const n=known(ITEMS,k);
  return `<button class="card lang" data-l="${k}"><span class="glyph" style="background:${v.c}">${v.glyph}</span>
  <strong style="font-size:20px">${v.name}</strong><span class="mut">${n} / ${ITEMS.length} ${t.mastered}</span>
  <span class="bar"><i style="width:${n/ITEMS.length*100}%;display:block"></i></span></button>`}).join("")}</div>`);
 on("[data-l]",e=>{L=e.dataset.l;tab="lessons";course()});
}

function course(){
 const t=T(),m=LANGS[L];
 let body="";
 if(tab==="lessons"){
  body=`<div class="grid">${UNITS.map(u=>`<button class="card unit" data-u="${u.id}"><span class="ic">${u.icon}</span><div>
   <strong>${u.title[ui()]}</strong><div class="mut">${known(u.items)} / ${u.items.length} ${t.words}</div>
   <div class="bar"><i style="width:${known(u.items)/u.items.length*100}%"></i></div></div></button>`).join("")}</div>
   <h2>${t.tips}</h2><div class="card">${TIPS[L][ui()].map(x=>`<p>• ${x}</p>`).join("")}</div>`;
 }else if(tab==="challenges"){
  body=`<div class="grid">${[["daily","📅"],["quiz","🎯"],["ear","🎧"],["match","🧩"],["sprint","⏱️"],["build","✍️"],["review","🔁"]].map(([k,i])=>
   `<button class="card unit" data-c="${k}"><span class="ic">${i}</span><div><strong>${t[k]}</strong>
   <div class="mut">${t[k+"D"]}</div>${S.best[L+k]!=null?`<small>${t.best} : ${S.best[L+k]}</small>`:""}</div></button>`).join("")}</div>`;
 }else{
  let ai=0;const ex=ALPHA_EX[L]||[];
  body=ALPHA[L].map(([title,list])=>`<h2>${title}</h2><div class="letters" dir="${m.rtl?"rtl":"ltr"}">${list.split(",").map(x=>{
   const i=x.indexOf(" "),g=x.slice(0,i),s=x.slice(i+1);
   const k=ai++;
   return `<button data-say="${L==="ja"?k%46:k}"><b>${g}</b><small dir="auto">${s}</small>${ex[k]?`<small lang="${L}"><strong>${ex[k]}</strong></small>`:""}</button>`}).join("")}</div>`).join("");
 }
 screen(`<h1 style="color:${m.c}">${m.name}</h1>
  <div class="tabs">${["lessons","challenges","alpha"].map(k=>`<button data-t="${k}" aria-pressed="${tab===k}">${t[k]}</button>`).join("")}</div>
  <p class="mut" id="novoice" hidden>🔇 ${t.novoice}</p>${body}`);
 on("[data-t]",e=>{tab=e.dataset.t;course()});
 on("[data-u]",e=>lesson(UNITS.find(u=>u.id===e.dataset.u),0));
 on("[data-c]",e=>challenge(e.dataset.c));
 on("[data-say]",e=>play("a"+e.dataset.say));
 loadVoice(L).catch(()=>{$("#novoice")&&($("#novoice").hidden=false)});
}

const backBtn=()=>`<button id="back">${T().back}</button>`;
const bindBack=()=>{$("#back").onclick=course};

function lesson(u,i){
 const t=T(),it=u.items[i];
 screen(`<div class="stage"><p class="mut">${u.icon} ${u.title[ui()]} · ${i+1} / ${u.items.length}</p>
 <div class="card flash"><div class="big">${w(it,L)}</div>${it.r[L]?`<div class="rom" dir="ltr">${esc(it.r[L])}</div>`:""}
 <div style="font-size:21px">${w(it,S.from===L?"en":S.from)}</div><button id="say">🔊 ${t.listen}</button></div>
 <div class="row">${backBtn()}<button id="prev" ${i?"":"disabled"}>${t.prev}</button>
 <button class="primary" id="next">${i<u.items.length-1?t.next:t.practice}</button></div></div>`);
 bindBack();$("#say").onclick=()=>say(it);
 $("#prev").onclick=()=>lesson(u,i-1);
 $("#next").onclick=()=>i<u.items.length-1?lesson(u,i+1):quiz(shuffle(u.items),"mix",null,u.items);
 say(it);
}

/* quiz : mode "mix" (deux sens), "ear" (audio) */
function quiz(list,mode,key,pool=ITEMS){
 let n=0,score=0;
 const next=()=>{
  if(n>=list.length)return result(key,score,`${score} / ${list.length}`,()=>quiz(shuffle(list),mode,key,pool));
  const it=list[n],t=T(),src=S.from;
  const rev=mode==="mix"&&n%2===1;
  const ask=rev?L:src, ans=mode==="ear"?src:(rev?src:L);
  const seen=new Set([it.t[ans]]),wrong=[];
  for(const x of shuffle(pool.length>=4?pool:ITEMS)){if(!seen.has(x.t[ans])&&x.t[ask]!==it.t[ask]){seen.add(x.t[ans]);wrong.push(x);if(wrong.length===3)break}}
  const opts=shuffle([it,...wrong]);
  screen(`<div class="stage"><p class="mut">${n+1} / ${list.length} · ${t.score} ${score}</p><div class="card flash">
  <p class="mut">${mode==="ear"?t.whatHear:t.choose}</p>
  ${mode==="ear"?`<button id="say" class="big">🔊</button>`:`<div class="big">${w(it,ask)}</div>`}</div>
  <div class="opts">${opts.map((o,k)=>`<button data-k="${k}">${w(o,ans)}</button>`).join("")}</div><div class="row">${backBtn()}</div></div>`);
  bindBack();
  if(mode==="ear"){$("#say").onclick=()=>say(it);say(it)}
  let done=false;
  on("[data-k]",b=>{
   if(done)return;done=true;
   const good=opts[b.dataset.k]===it;
   b.classList.add(good?"good":"wrong");
   if(!good)app.querySelector(`[data-k="${opts.indexOf(it)}"]`).classList.add("good");
   else score++;
   mark(it,good);if(mode!=="ear")say(it);
   n++;wait(next,good?800:1800);
  });
 };
 next();
}

function result(key,score,label,again){
 if(key&&(S.best[L+key]==null||score>S.best[L+key])){S.best[L+key]=score;save()}
 const t=T();
 screen(`<div class="stage"><div class="card flash"><div style="font-size:52px">🏆</div><h1>${t.well}</h1><div class="big">${label}</div></div>
 <div class="row">${backBtn()}<button class="primary" id="again">${t.again}</button></div></div>`);
 bindBack();$("#again").onclick=again;
}

function match(){
 const t=T(),seen=new Set(),set=[];
 for(const x of shuffle(ITEMS)){const a=x.t[L],b=x.t[S.from];if(!seen.has(a)&&!seen.has(b)){seen.add(a);seen.add(b);set.push(x);if(set.length===6)break}}
 const tiles=shuffle(set.flatMap((x,i)=>[[i,L],[i,S.from]]));
 let sel=null,found=0,miss=0;
 screen(`<div class="stage"><h2>${t.match}</h2><div class="opts" style="grid-template-columns:repeat(3,1fr)">${
  tiles.map(([i,l],k)=>`<button data-k="${k}">${w(set[i],l)}</button>`).join("")}</div><div class="row">${backBtn()}</div></div>`);
 bindBack();
 on("[data-k]",b=>{
  const [i,l]=tiles[b.dataset.k];
  if(l===L)say(set[i]);
  if(!sel){sel={b,i,l};b.classList.add("sel-on");return}
  if(sel.b===b){b.classList.remove("sel-on");sel=null;return}
  sel.b.classList.remove("sel-on");
  if(sel.i===i&&sel.l!==l){[sel.b,b].forEach(e=>e.classList.add("done"));found++;mark(set[i],true);
   if(found===set.length)wait(()=>result("match",Math.max(0,100-miss*10),Math.max(0,100-miss*10)+" / 100",match),500);
  }else{miss++;const a=sel.b;[a,b].forEach(e=>e.classList.add("wrong"));setTimeout(()=>[a,b].forEach(e=>e.classList.remove("wrong")),500)}
  sel=null;
 });
}

function sprint(){
 let score=0,left=60;
 const t=T();
 const next=()=>{
  const it=shuffle(ITEMS)[0],opts=[it];
  for(const x of shuffle(ITEMS)){if(opts.every(o=>o.t[L]!==x.t[L]&&o.t[S.from]!==x.t[S.from]))opts.push(x);if(opts.length===4)break}
  const mix=shuffle(opts);
  $("#box").innerHTML=`<div class="card flash"><div class="big">${w(it,S.from)}</div></div><div class="opts">${mix.map((o,k)=>`<button data-k="${k}">${w(o,L)}</button>`).join("")}</div>`;
  on("[data-k]",b=>{const good=mix[b.dataset.k]===it;mark(it,good);if(good)score++;else left=Math.max(1,left-3);$("#sc").textContent=score;next()});
 };
 screen(`<div class="stage"><p>⏱️ <b id="time">60</b> s · ${t.score} <b id="sc">0</b></p><div id="box"></div><div class="row">${backBtn()}</div></div>`);
 bindBack();next();
 timer=setInterval(()=>{left--;if(left<=0)return result("sprint",score,String(score),sprint);$("#time").textContent=left},1000);
}

function build(){
 const list=shuffle(ITEMS.filter(x=>{const n=[...x.t[L].replace(/\s/g,"")].length;return n>=2&&n<=10&&!/[…?？]/.test(x.t[L])})).slice(0,8);
 let n=0,score=0;
 const next=()=>{
  if(n>=list.length)return result("build",score,`${score} / ${list.length}`,build);
  const it=list[n],t=T(),target=[...it.t[L].replace(/\s/g,"")];
  let letters=shuffle(target);
  if(letters.join("")===target.join(""))letters=[...letters].reverse();
  let picked=[],locked=false;
  screen(`<div class="stage"><p class="mut">${n+1} / ${list.length} · ${t.score} ${score}</p><div class="card flash">
  <p class="mut">${t.write}</p><div class="big">${w(it,S.from)}</div>${it.r[L]?`<div class="rom" dir="ltr">${esc(it.r[L])}</div>`:""}</div>
  <div class="slot" id="slot" dir="${LANGS[L].rtl?"rtl":"ltr"}" lang="${L}"></div>
  <div class="row tiles" dir="${LANGS[L].rtl?"rtl":"ltr"}">${letters.map((c,k)=>`<button data-k="${k}" lang="${L}">${esc(c)}</button>`).join("")}</div>
  <div class="row">${backBtn()}<button id="erase">${t.erase}</button></div></div>`);
  bindBack();
  $("#erase").onclick=()=>{if(locked)return;picked=[];$("#slot").textContent="";app.querySelectorAll("[data-k]").forEach(e=>e.classList.remove("done"))};
  on("[data-k]",b=>{
   if(locked)return;
   b.classList.add("done");picked.push(letters[b.dataset.k]);$("#slot").textContent=picked.join("");
   if(picked.length===target.length){
    locked=true;const good=picked.join("")===target.join("");
    if(good)score++;
    mark(it,good);say(it);
    $("#slot").innerHTML=(good?"✅ ":"❌ ")+w(it,L);
    n++;wait(next,good?1100:2400);
   }
  });
 };
 next();
}

function challenge(k){
 if(k==="quiz")quiz(shuffle(ITEMS).slice(0,10),"mix","quiz");
 else if(k==="ear")quiz(shuffle(ITEMS).slice(0,10),"ear","ear");
 else if(k==="match")match();
 else if(k==="sprint")sprint();
 else if(k==="build")build();
 else if(k==="daily"){
  let s=[...today()+L].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
  const rnd=()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;
  quiz(shuffle(ITEMS,rnd).slice(0,10),"mix","daily");
 }else{
  const list=ITEMS.filter(i=>S.err[L+":"+i.id]);
  if(!list.length)screen(`<div class="stage"><div class="card flash"><div class="big">✅</div><p>${T().noerr}</p></div><div class="row">${backBtn()}</div></div>`),bindBack();
  else quiz(shuffle(list).slice(0,15),"mix",null);
 }
}

$("#home").onclick=home;
$("#from").onchange=e=>{S.from=e.target.value;save();header();home()};
header();home();
