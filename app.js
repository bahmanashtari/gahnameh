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
const persian=parts('persian'),islamic=parts('islamic-umalqura');

const PM=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const HM=['محرم','صفر','ربیع‌الاول','ربیع‌الثانی','جمادی‌الاول','جمادی‌الثانی','رجب','شعبان','رمضان','شوال','ذی‌القعده','ذی‌الحجه'];
const KM=['خاکەلێوە','گوڵان','جۆزەردان','پووشپەڕ','گەلاوێژ','خەرمانان','ڕەزبەر','گەڵاڕێزان','سەرماوەز','بەفرانبار','ڕێبەندان','ڕەشەمە'];
const GM=['ژانویه','فوریه','مارس','آوریل','مه','ژوئن','ژوئیه','اوت','سپتامبر','اکتبر','نوامبر','دسامبر'];
const YZ=['هرمزد','بهمن','اردیبهشت','شهریور','سپندارمذ','خرداد','امرداد','دی‌به‌آذر','آذر','آبان','خور','ماه','تیر','گوش','دی‌به‌مهر','مهر','سروش','رشن','فروردین','ورهرام','رام','باد','دی‌به‌دین','دین','ارد','اشتاد','آسمان','زامیاد','مانتره‌سپند','انارام'];
const GATHA=['اهنود','اشتود','سپنتمد','وهوخشتر','وهیشتواشت','اورداد'];

// day of Solar Hijri year (1-based)
const shDoy=d=>{const p=persian(d);return p.m<=6?(p.m-1)*31+p.d:186+(p.m-7)*30+p.d};
const JDN=d=>Math.floor(d.getTime()/DAY)+2440588;
const YZ_EPOCH=1952063; // 16 June 632 (Julian) = 1 Farvardin 1 Yazdgerdi

// each calendar: get(date) -> {y,m,d}, mon(y,m) name, sub(date,parts) small text in cell
const greg=d=>({y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate()});
const zoroDay=p=>p.m===13?GATHA[p.d-1]:YZ[p.d-1];
const CALS=[
 {id:'sh',name:'خورشیدی (هجری شمسی)',get:persian,mon:(y,m)=>PM[m-1],sub:d=>fa(greg(d).d)},
 {id:'hq',name:'قمری (هجری قمری)',get:islamic,mon:(y,m)=>HM[m-1],sub:d=>fa(persian(d).d)},
 {id:'ip',name:'شاهنشاهی',get:d=>{const p=persian(d);return{...p,y:p.y+1180}},mon:(y,m)=>PM[m-1],sub:d=>fa(greg(d).d)},
 {id:'zr',name:'زرتشتی (دینی / باستانی)',get:d=>{const p=persian(d),n=shDoy(d);return n>360?{y:p.y+2359,m:13,d:n-360}:{y:p.y+2359,m:Math.floor((n-1)/30)+1,d:(n-1)%30+1}},mon:(y,m)=>m===13?'گاهان (پنجه)':PM[m-1],sub:(d,p)=>zoroDay(p)},
 {id:'yz',name:'یزدگردی (قدیمی)',get:d=>{const n=JDN(d)-YZ_EPOCH,r=n%365;return r>=360?{y:Math.floor(n/365)+1,m:13,d:r-359}:{y:Math.floor(n/365)+1,m:Math.floor(r/30)+1,d:r%30+1}},mon:(y,m)=>m===13?'گاهان (پنجه)':PM[m-1],sub:(d,p)=>zoroDay(p)},
 {id:'ku',name:'کردی',get:d=>{const p=persian(d);return{...p,y:p.y+1321}},mon:(y,m)=>KM[m-1],sub:d=>fa(greg(d).d)}
];
const NOTES={
 hq:'تاریخ قمری بر پایهٔ تقویم ام‌القری است و ممکن است با تقویم رسمی ایران (رؤیت هلال) یک روز فرق داشته باشد.',
 zr:'ماه‌ها ۳۰ روزه‌اند و پنج روز گاهان (در سال کبیسه شش روز) پایان سال می‌آید. زیر هر روز نام ایزد آن روز آمده است.',
 yz:'سال ۳۶۵ روزهٔ بدون کبیسه، از ۱۶ ژوئن ۶۳۲ میلادی. نوروز آن هر چهار سال یک روز جابه‌جا می‌شود.',
 ku:'همان سال خورشیدی با مبدأ ۶۱۲ پیش از میلاد و نام ماه‌های کردی (سورانی).',
 ip:'همان تقویم خورشیدی با مبدأ تاج‌گذاری کوروش (۱۱۸۰ سال پیش از هجرت).'
};
const full=(c,d)=>{const p=c.get(d);return fa(p.d)+' '+c.mon(p.y,p.m)+' '+fa(p.y)};
const gFull=d=>{const g=greg(d);return fa(g.d)+' '+GM[g.m-1]+' '+fa(g.y)};
const WD=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
const WS=['ش','ی','د','س','چ','پ','ج'];
const col=d=>(d.getUTCDay()+1)%7; // Saturday = 0

const $=id=>document.getElementById(id);
let cal, sel=TODAY, view=TODAY;
const store={get(){try{return localStorage.getItem('gah-cal')}catch(e){return null}},set(v){try{localStorage.setItem('gah-cal',v)}catch(e){}}};

$('cal').innerHTML=CALS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
cal=CALS.find(c=>c.id===store.get())||CALS[0];
$('cal').value=cal.id;

function bounds(d){const p=cal.get(d);let s=d,e=d;
  while(true){const q=cal.get(add(s,-1));if(q.m!==p.m||q.y!==p.y)break;s=add(s,-1)}
  while(true){const q=cal.get(add(e,1));if(q.m!==p.m||q.y!==p.y)break;e=add(e,1)}
  return{s,e,p}}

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
    h+=`<button class="${cls}" data-t="${d.getTime()}" aria-label="${full(cal,d)}"><span class="n">${fa(q.d)}</span><span class="s">${cal.sub(d,q)}</span></button>`}
  $('grid').innerHTML=h;
  $('info').innerHTML='<h3>'+WD[col(sel)]+'، '+full(cal,sel)+'</h3><ul>'+
    CALS.map(c=>`<li class="${c===cal?'on':''}"><span>${c.name}</span><span>${full(c,sel)}${c.id==='zr'||c.id==='yz'?' · روز '+zoroDay(c.get(sel)):''}</span></li>`).join('')+
    `<li><span>میلادی</span><span>${gFull(sel)}</span></li></ul>`;
  $('note').textContent=NOTES[cal.id]||'';
}
function shift(dir){const {s,e}=bounds(view);view=dir>0?add(e,1):add(s,-1);sel=bounds(view).s;if(bounds(TODAY).s.getTime()===sel.getTime())sel=TODAY;render()}

$('cal').addEventListener('change',ev=>{cal=CALS.find(c=>c.id===ev.target.value);store.set(cal.id);view=sel;render()});
$('prev').addEventListener('click',()=>shift(-1));
$('next').addEventListener('click',()=>shift(1));
$('go').addEventListener('click',()=>{view=sel=TODAY;render()});
$('grid').addEventListener('click',ev=>{const b=ev.target.closest('[data-t]');if(!b)return;sel=new Date(+b.dataset.t);render()});
document.addEventListener('keydown',ev=>{if(ev.target.tagName==='SELECT')return;if(ev.key==='ArrowLeft')shift(1);if(ev.key==='ArrowRight')shift(-1)});
let x0=null;
$('grid').addEventListener('touchstart',ev=>{x0=ev.touches[0].clientX},{passive:true});
$('grid').addEventListener('touchend',ev=>{if(x0===null)return;const dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)shift(dx>0?1:-1)});
render();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;const t=local();if(!same(t,TODAY)){const onToday=same(sel,TODAY);TODAY=t;if(onToday)view=sel=TODAY;render()}});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
