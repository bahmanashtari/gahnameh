{
const fa=n=>new Intl.NumberFormat('fa-IR',{useGrouping:false}).format(n);
const DAY=864e5;
// all dates are UTC-midnight Date objects for the local calendar day
const mk=(y,m,d)=>new Date(Date.UTC(y,m,d));
const local=()=>{const n=new Date();return mk(n.getFullYear(),n.getMonth(),n.getDate())};
let TODAY=local();
const add=(d,n)=>new Date(d.getTime()+n*DAY);
const same=(a,b)=>a.getTime()===b.getTime();

const parts=cal=>{const f=new Intl.DateTimeFormat('en-u-ca-'+cal+'-nu-latn',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});
  return d=>{const o={};for(const p of f.formatToParts(d))if(p.type==='year'||p.type==='month'||p.type==='day'||p.type==='relatedYear')o[p.type]=parseInt(p.value,10);return{y:o.year??o.relatedYear,m:o.month,d:o.day}}};
const persian=parts('persian');

const PM=['فروردین','اردیبهشت','خرداد','تیر','امرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const GM=['ژانویه','فوریه','مارس','آوریل','مه','ژوئن','ژوئیه','اوت','سپتامبر','اکتبر','نوامبر','دسامبر'];
const YZ=['اورمزد','وهمن','اردیبهشت','شهریور','سپندارمذ','خرداد','امرداد','دی‌بآذر','آذر','آبان','خور','ماه','تیر','گوش','دی‌بمهر','مهر','سروش','رشن','فروردین','ورهرام','رام','باد','دی‌بدین','دین','ارد','اشتاد','آسمان','زامیاد','مانتره‌سپند','انارام'];
const GATHA=['اهنود','اشتود','سپنتمد','وهوخشتر','وهیشتواشت','اورداد'];

// day of the Khorshidi (solar) year (1-based)
const shDoy=d=>{const p=persian(d);return p.m<=6?(p.m-1)*31+p.d:186+(p.m-7)*30+p.d};

// each calendar: get(date) -> {y,m,d}, mon(y,m) name, sub(date,parts) small text in cell
const greg=d=>({y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate()});
const zoroDay=p=>p.m===13?GATHA[p.d-1]:YZ[p.d-1];
const CALS=[
 {id:'sh',name:'خورشیدی',get:persian,mon:(y,m)=>PM[m-1],sub:d=>fa(greg(d).d)},
 {id:'ip',name:'شاهنشاهی',get:d=>{const p=persian(d);return{...p,y:p.y+1180}},mon:(y,m)=>PM[m-1],sub:d=>fa(greg(d).d)},
 {id:'zr',name:'زرتشتی (دینی / باستانی)',get:d=>{const p=persian(d),n=shDoy(d);return n>360?{y:p.y+2359,m:13,d:n-360}:{y:p.y+2359,m:Math.floor((n-1)/30)+1,d:(n-1)%30+1}},mon:(y,m)=>m===13?'گاهان (پنجه)':PM[m-1],sub:(d,p)=>zoroDay(p)}
];
const NOTES={
 zr:'ماه‌ها ۳۰ روزه‌اند و پنج روز گاهان (در سال کبیسه شش روز) پایان سال می‌آید. زیر هر روز نام ایزد آن روز آمده است.',
 ip:'همان ماه‌های خورشیدی، با سال‌شماری از تاج‌گذاری کوروش بزرگ.'
};
const full=(c,d)=>{const p=c.get(d);return fa(p.d)+' '+c.mon(p.y,p.m)+' '+fa(p.y)};
const gFull=d=>{const g=greg(d);return fa(g.d)+' '+GM[g.m-1]+' '+fa(g.y)};
const WD=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
const WS=['ش','ی','د','س','چ','پ','ج'];
const col=d=>(d.getUTCDay()+1)%7; // Saturday = 0

const $=id=>document.getElementById(id);
let cal, sel=TODAY, view=TODAY;
const store={get(){try{return localStorage.getItem('gah-cal')}catch(e){return null}},set(v){try{localStorage.setItem('gah-cal',v)}catch(e){}}};

$('cal').insertAdjacentHTML('beforeend',CALS.map(c=>`<button data-v="${c.id}" role="radio">${c.name.split(' (')[0]}</button>`).join(''));
cal=CALS.find(c=>c.id===store.get())||CALS[0];
function tabs(){const t=$('cal'),i=t.querySelector('i');let on;for(const b of t.querySelectorAll('button')){const s=b.dataset.v===cal.id;b.setAttribute('aria-checked',String(s));if(s)on=b}
  if(on){i.style.width=on.offsetWidth+'px';i.style.insetInlineStart=(t.getBoundingClientRect().right-on.getBoundingClientRect().right)+'px'}}
tabs();addEventListener('resize',tabs);if(document.fonts)document.fonts.ready.then(tabs);

function bounds(d){const p=cal.get(d);let s=d,e=d;
  while(true){const q=cal.get(add(s,-1));if(q.m!==p.m||q.y!==p.y)break;s=add(s,-1)}
  while(true){const q=cal.get(add(e,1));if(q.m!==p.m||q.y!==p.y)break;e=add(e,1)}
  return{s,e,p}}

const EV=window.GAH_EVENTS||{};
function events(d){const q=cal.get(d),list=(EV[cal.id]||[]).filter(e=>e[0]===q.m&&e[1]===q.d).map(e=>e[2]+(e[3]?' ('+fa(cal.id==='ip'?e[3]+1180:cal.id==='zr'?e[3]+2359:e[3])+')':''));
  if(cal.id==='sh'){const g=greg(d);for(const e of EV.shGreg||[])if(e[0]===g.m&&e[1]===g.d)list.push(e[2])}
  if((cal.id==='sh'||cal.id==='ip')&&q.m===12&&col(d)===3&&cal.get(add(d,8)).m===1)list.unshift('شب چهارشنبه‌سوری');
  return list}
function render(){
  const {s,e,p}=bounds(view);
  $('today').innerHTML='امروز <b>'+WD[col(TODAY)]+' '+full(cal,TODAY)+'</b>';
  const gs=greg(s),ge=greg(e);
  const range=gs.m===ge.m?GM[gs.m-1]+' '+fa(gs.y):GM[gs.m-1]+(gs.y!==ge.y?' '+fa(gs.y):'')+' – '+GM[ge.m-1]+' '+fa(ge.y);
  $('title').innerHTML=cal.mon(p.y,p.m)+' '+fa(p.y)+'<small>'+range+'</small>';
  let h=WS.map(w=>`<div class="wd">${w}</div>`).join('');
  h+='<div></div>'.repeat(col(s));
  for(let d=s;d<=e;d=add(d,1)){const q=cal.get(d);
    const cls=['c',col(d)===6?'fri':'',same(d,TODAY)?'t':'',same(d,sel)?'sel':''].join(' ');
    const ev=events(d),main=ev.some(t=>t!=='نبر');
    h+=`<button class="${cls}" data-t="${d.getTime()}" aria-label="${full(cal,d)}${ev.length?'، '+ev.join('، '):''}"><span class="n">${fa(q.d)}</span><span class="s">${cal.sub(d,q)}</span><i class="${main?'ev':ev.length?'nb':''}"></i></button>`}
  $('grid').innerHTML=h;
  const se=events(sel);
  const evs=se.length?'<ul class="evs">'+se.map(t=>`<li>${t}</li>`).join('')+'</ul>':'<p class="none">مناسبتی ثبت نشده است.</p>';
  $('info').innerHTML='<section class="sec"><h3>'+WD[col(sel)]+'، '+full(cal,sel)+'</h3>'+evs+'</section>'+
    '<section class="sec"><h4>این روز در گاه‌شمارهای دیگر</h4><ul class="cmp">'+
    CALS.filter(c=>c!==cal).map(c=>`<li><span>${c.name}</span><span>${full(c,sel)}${c.id==='zr'?' · روز '+zoroDay(c.get(sel)):''}</span></li>`).join('')+
    `<li><span>میلادی</span><span>${gFull(sel)}</span></li></ul></section>`;
  const nt=NOTES[cal.id];
  $('note').innerHTML=nt?'<h4>دربارهٔ گاه‌شمار '+cal.name+'</h4><p>'+nt+'</p>':'';
  $('note').hidden=!nt;
}
function shift(dir){const {s,e}=bounds(view);view=dir>0?add(e,1):add(s,-1);sel=bounds(view).s;if(bounds(TODAY).s.getTime()===sel.getTime())sel=TODAY;render()}

$('cal').addEventListener('click',ev=>{const b=ev.target.closest('[data-v]');if(!b||b.dataset.v===cal.id)return;cal=CALS.find(c=>c.id===b.dataset.v);store.set(cal.id);tabs();view=sel;render()});
const sheet=$('sheet'),scrim=$('scrim');
function openSheet(){scrim.hidden=sheet.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('sheet-open')));sheet.querySelector('[aria-checked=true]')?.focus()}
function closeSheet(){document.body.classList.remove('sheet-open');setTimeout(()=>{if(!document.body.classList.contains('sheet-open'))scrim.hidden=sheet.hidden=true},300);$('themebtn').focus()}
$('themebtn').addEventListener('click',openSheet);scrim.addEventListener('click',closeSheet);
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!sheet.hidden)closeSheet()});
let sy=null;sheet.addEventListener('touchstart',ev=>{sy=ev.touches[0].clientY},{passive:true});sheet.addEventListener('touchend',ev=>{if(sy!==null&&ev.changedTouches[0].clientY-sy>60)closeSheet();sy=null});
$('prev').addEventListener('click',()=>shift(-1));
$('next').addEventListener('click',()=>shift(1));
$('go').addEventListener('click',()=>{view=sel=TODAY;render()});
// Splash cards (dev test): every occasion of the day from all three calendars, one card each.
const SP=window.GAH_SPLASH||{};
function dayCards(d){const m=new Map();
  for(const c of CALS){const q=c.get(d);let l=(EV[c.id]||[]).filter(e=>e[0]===q.m&&e[1]===q.d).map(e=>e[2]);
    if(c.id==='sh'){const g=greg(d);for(const e of EV.shGreg||[])if(e[0]===g.m&&e[1]===g.d)l.push(e[2])}
    for(const t of l){if(!SP[t])continue;if(!m.has(t))m.set(t,[]);m.get(t).push(c.name.split(' (')[0])}}
  return [...m].map(([t,cs])=>({...SP[t],cals:cs}))}
let cards=[],ci=0;
function showCard(){const k=cards[ci],sp=$('splash');
  sp.querySelector('.art').innerHTML=k.art;sp.querySelector('.tag').textContent='گاه‌شمار '+k.cals.join(' و ');
  sp.querySelector('h2').textContent=k.title;sp.querySelector('.txt').textContent=k.text;
  sp.querySelector('.count').textContent=cards.length>1?fa(ci+1)+' از '+fa(cards.length):'';
  $('spnext').textContent=ci<cards.length-1?'بعدی':'ورود به تقویم';sp.scrollTop=0}
function openCards(d){cards=dayCards(d);ci=0;if(!cards.length)return;showCard();const sp=$('splash');sp.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>sp.classList.add('on')));$('spnext').focus()}
function nextCard(){if(ci<cards.length-1){ci++;showCard();return}const sp=$('splash');sp.classList.remove('on');setTimeout(()=>{sp.hidden=true},250)}
$('spnext').addEventListener('click',nextCard);
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('splash').hidden)nextCard()});
$('grid').addEventListener('click',ev=>{const b=ev.target.closest('[data-t]');if(!b)return;sel=new Date(+b.dataset.t);render();openCards(sel)});
document.addEventListener('keydown',ev=>{if(!sheet.hidden||!$('splash').hidden)return;if(ev.key==='ArrowLeft')shift(1);if(ev.key==='ArrowRight')shift(-1)});
let x0=null;
$('grid').addEventListener('touchstart',ev=>{x0=ev.touches[0].clientX},{passive:true});
$('grid').addEventListener('touchend',ev=>{if(x0===null)return;const dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)shift(dx>0?1:-1)});
function look(){const t=window.gahTheme&&gahTheme.get();if(!t)return;
  for(const [id,v] of [['mode',t.mode],['acc',t.acc]])for(const b of $(id).children)b.setAttribute('aria-checked',String(b.dataset.v===v))}
for(const [id,key] of [['mode','gah-mode'],['acc','gah-acc']])$(id).addEventListener('click',ev=>{const b=ev.target.closest('[data-v]');if(!b||!window.gahTheme)return;gahTheme.set(key,b.dataset.v);look()});
look();
render();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;const t=local();if(!same(t,TODAY)){const onToday=same(sel,TODAY);TODAY=t;if(onToday)view=sel=TODAY;render()}});
{const sp=$('splash');if(sp){sp.addEventListener('click',()=>sp.classList.add('out'));sp.addEventListener('animationend',e=>{if(e.animationName==='sp-out')sp.remove()})}}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
