// A2Z v1.8 : প্রতিটি বিষয় আলাদা সিস্টেম (নিজস্ব রং ও ডিজাইন), আলাদা পেমেন্ট, লাইভ QR
'use strict';

/* ---------- নতুন ব্যাংক ---------- */
delete BANKS['অন্যান্য ব্যাংক'];
Object.assign(BANKS,{'AB Bank':'ABBLBDDH','Al-Arafah Islami Bank':'ALARBDDH','Bangladesh Commerce Bank':'BCBLBDDH','Modhumoti Bank':'MODHBDDH','Social Islami Bank (SIBL)':'SOIVBDDH','অন্যান্য ব্যাংক':''});
const BANK_LOGO={'City Bank':'city','BRAC Bank':'brac','AB Bank':'abbank','Al-Arafah Islami Bank':'alarafah','Bangladesh Commerce Bank':'bcb','Modhumoti Bank':'modhumoti','Social Islami Bank (SIBL)':'sibl'};
const bankImg=(name,own)=>!okImg(own)&&BANK_LOGO[name]?`<img class="lg wl" src="logos/${BANK_LOGO[name]}.png" alt="">`:badge(own,String(name||'B')[0],COL.bank);
bankLogo=x=>bankImg(x.bank,x.logo);

/* ---------- সিস্টেম তালিকা: আইকন, নাম, বিবরণ, হেডার রং ২টি, ডার্ক থিমের রং ---------- */
const SYS={
  cus:['👥','কাস্টমার','বাকি আদায়ের খাতা','#08634a','#12946d','#4fd8a8'],
  sup:['🚚','সাপ্লায়ার','মহাজনের দেনার খাতা','#8a3b0c','#c7641c','#ffab6b'],
  cash:['💵','ক্যাশবক্স','নগদ জমা ও খরচ','#4d5d0e','#7c9418','#c3dc5c'],
  pay:['💳','পেমেন্ট','মোবাইল ব্যাংকিং ও ব্যাংক','#8c1457','#c9297e','#ff85c0'],
  qr:['🔳','QR কালেক্ট','নম্বর বসান, QR নিন','#10151f','#3a4558','#a9bbdd'],
  rc:['📱','রিচার্জ হিসাব','রিচার্জের বাকি লেখা','#075985','#0e8fc4','#6cd0f5'],
  cal:['📅','ক্যালেন্ডার','রিমাইন্ডার','#8f1d1d','#cf3b3b','#ff9292'],
  calc:['🧮','ক্যালকুলেটর','হিসাব করে খাতায় বসান','#37306b','#5c52ad','#b4aaff'],
  rep:['📊','রিপোর্ট','প্রিন্ট ও শেয়ার','#14427a','#2468bd','#86bbff'],
  backup:['🗄️','ব্যাকআপ','হিসাব রাখা ও ফেরত আনা','#4a4038','#7a6a5c','#d6c2ae'],
  profile:['🧑','প্রোফাইল','নাম, দোকান, ঠিকানা','#0f5e63','#1a9097','#6fdde3'],
  set:['⚙️','সেটিং','থিম ও ইন্টারফেস আলাদা','#2f3b45','#536675','#b5c9d8'],
  admin:['🛡️','অ্যাডমিন','ইউজার ব্যবস্থাপনা','#5b1220','#932235','#ff96a8']};

const css=document.createElement('style');
css.textContent=Object.entries(SYS).map(([k,[,,,a,b,d]])=>
  `:root:not([data-t=hc]) body[data-s=${k}]:not([data-one]),:root:not([data-t=hc]) .sys-${k}{--head:${a};--head2:${b};--acc:${a}}
:root[data-t=dark] body[data-s=${k}]:not([data-one]),:root[data-t=night] body[data-s=${k}]:not([data-one]),:root[data-t=dark] .sys-${k},:root[data-t=night] .sys-${k}{--acc:${d}}`).join('\n')+`
.hero{display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,var(--head),var(--head2,#12775a));color:#fff;border-radius:20px;padding:14px;margin-bottom:10px}
.hero i{font-style:normal;font-size:34px}.hero span{flex:1}.hero b{display:block;font-size:20px}.hero small{opacity:.85}
.hero button{width:auto;margin:0;background:#fff2;color:#fff;border-color:#fff6}
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.sg button{margin:0;border:0;color:#fff;background:linear-gradient(145deg,var(--head),var(--head2,#12775a));min-height:98px;border-radius:18px;padding:10px 4px;font-size:14px}
.sg i{display:block;font-style:normal;font-size:28px}.sg small{display:none;opacity:.85;font-weight:400}
.sg.list{grid-template-columns:1fr}.sg.list button{display:flex;gap:14px;align-items:center;text-align:left;min-height:64px;padding:10px 16px;font-size:17px}.sg.list small{display:block;font-size:12px}
.sg.big2{grid-template-columns:1fr 1fr}.sg.big2 button{min-height:130px;font-size:17px}.sg.big2 i{font-size:40px}.sg.big2 small{display:block;font-size:12px}
.sum{text-align:center;border-top:5px solid var(--acc,var(--get))}
.item{display:flex;gap:10px;align-items:center;text-align:left;border-left:5px solid var(--acc,var(--get))}.item span{flex:1}
.ini{width:42px;height:42px;flex:none;border-radius:50%;background:var(--acc,var(--get));color:var(--bg);display:flex;align-items:center;justify-content:center;font-weight:700;font-style:normal}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cards button{margin:0;border-top:5px solid var(--acc,var(--get));overflow-wrap:anywhere}.cards .ini{margin:0 auto 6px;border-radius:12px}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips button{width:auto;flex:1;margin:0;display:flex;flex-direction:column;align-items:center;font-size:12px;padding:8px 6px}.chips .on{border:3px solid var(--acc,var(--get))}.chips .lg{width:36px;height:36px}
.num{font-size:24px;font-weight:700;text-align:center;letter-spacing:1px}
.qbox{text-align:center;border:3px dashed var(--acc,var(--get))}#qr canvas,#qr img{max-width:100%}
.date{min-width:62px;text-align:center;background:var(--acc,var(--get));color:var(--bg);border-radius:12px;padding:6px;font-style:normal}.date b{display:block;font-size:24px}
.calc .keys button{border-radius:50%;aspect-ratio:1;font-size:22px;padding:0}.calc #r{background:var(--bg);border-radius:12px;padding:16px;font-size:34px;overflow-wrap:anywhere}
.nav5 span{font-size:12px}`;
document.head.appendChild(css);

/* ---------- ইন্টারফেস পছন্দ (থিম থেকে আলাদা) ---------- */
const UI=()=>({home:'app',color:'many',...LS.get('a2zUI',{})});
function setUI(k,v){LS.set('a2zUI',{...UI(),[k]:v});draw()}

const sysKey=()=>cur!==null?(D.p[cur].k=='s'?'sup':'cus'):tab=='acct'?(sec.startsWith('pay')?'pay':sec=='menu'?'':sec):tab=='home'?'':tab;
function goSys(k){
  if(k=='pay'||k=='profile'||k=='set'){sec=k;eb=-1;tmpLogo='';go('acct')}else go(k);
  scrollTo(0,0)}
const hero=k=>{const s=SYS[k];return s?`<div class="hero np"><i>${s[0]}</i><span><b>${s[1]}</b><small>${s[2]}</small></span>${btn('হোম',"go('home')")}</div>`:''};
const inside=()=>cur===null&&tab=='acct'&&(sec.startsWith('pay:'));

draw=function(){
  const k=sysKey(),b=document.body;
  b.dataset.s=k;UI().color=='one'?b.setAttribute('data-one',''):b.removeAttribute('data-one');
  $('m').innerHTML=(inside()?'':hero(k))+(cur!==null?ledger():views[tab]());
  const on=cur!==null?k:tab=='acct'?k:tab;
  $('n').innerHTML=[['home','হোম',NI.home],['cus','কাস্টমার',NI.cus],['sup','সাপ্লায়ার',NI.sup],['pay','পেমেন্ট','<svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 10h18M7 15h4"/></svg>'],['rep','রিপোর্ট',NI.rep]]
    .map(([k,t,i])=>btn(i+`<span>${t}</span>`,`goSys('${k}')`,on==k?'nav5 on':'nav5')).join('');
  hdr()};

const totals=()=>{let r=0,g=0;D.p.forEach(p=>{const b=bal(p);b>0?r+=b:g-=b});return [r,g]};
const cashTotal=()=>D.cash.reduce((s,x)=>s+x,0);
const signed=a=>(a<0?'−':'')+tk(a);

/* ---------- হোম ---------- */
views.home=()=>{const [r,g]=totals(),u=UI();
  const keys=Object.keys(SYS).filter(k=>k!='admin'||me.role=='admin');
  return `<div class="two"><div class="box get">মোট পাবো<div class="big">${tk(r)}</div></div><div class="box give">মোট দেবো<div class="big">${tk(g)}</div></div></div>
  <div class="box"><b>আজকের সারাংশ</b><div class="row"><span>আজ পাবো</span><b class="get">${tk(day(1))}</b></div><div class="row"><span>আজ দিলাম</span><b class="give">${tk(day(-1))}</b></div>${btn('বাকির তালিকা','dues()')}</div>
  <div class="sg ${u.home=='grid'?'':u.home}">${keys.map(k=>`<button class="sys-${k}" onclick="goSys('${k}')"><i>${SYS[k][0]}</i><span>${SYS[k][1]}<small>${SYS[k][2]}</small></span></button>`).join('')}</div>`};

/* ---------- কাস্টমার (তালিকা) ও সাপ্লায়ার (কার্ড) আলাদা ---------- */
const amt=p=>{const b=bal(p);return `<b class="${b<0?'give':'get'}">${b<0?'দেবো':'পাবো'} ${tk(b)}</b>`};
list=function(type){
  const l=D.p.map((p,i)=>[p,i]).filter(([p])=>p.k==type&&(p.n+p.ph).toLowerCase().includes(q.toLowerCase()));
  if(!l.length)return '<p>কাউকে পাওয়া যায়নি। উপরে নাম লিখে নতুন খাতা খুলুন।</p>';
  const ini=p=>`<i class="ini">${esc(Array.from(p.n)[0]||'?')}</i>`;
  return type=='c'
    ?l.map(([p,i])=>`<button class="item" onclick="cur=${i};draw()">${ini(p)}<span>${esc(p.n)}<br><small>${esc(p.ph)}</small></span>${amt(p)}</button>`).join('')
    :`<div class="cards">${l.map(([p,i])=>`<button onclick="cur=${i};draw()">${ini(p)}${esc(p.n)}<br><small>${esc(p.ph)}</small><br>${amt(p)}</button>`).join('')}</div>`};
const party=k=>{const ps=D.p.filter(p=>p.k==k),t=ps.reduce((s,p)=>s+(k=='c'?Math.max(bal(p),0):Math.max(-bal(p),0)),0),name=k=='c'?'কাস্টমার':'সাপ্লায়ার';
  return `<div class="box sum">${k=='c'?'কাস্টমারের কাছে পাবো':'সাপ্লায়ারকে দেবো'}<div class="big ${k=='c'?'get':'give'}">${tk(t)}</div><small>${name}: ${ps.length}</small></div>
  <details class="box"${ps.length?'':' open'}><summary><b>+ নতুন ${name} যোগ করুন</b></summary>${inp('nm',name+'ের নাম')}${inp('ph','মোবাইল নম্বর','type="tel"')}${btn('নতুন খাতা খুলুন',`add('${k}')`,'pg')}</details>
  ${inp('s','নাম বা নম্বর দিয়ে খুঁজুন',`oninput="q=this.value;$('l').innerHTML=list('${k}')"`)}<div id="l">${list(k)}</div>`};
views.cus=()=>party('c');
views.sup=()=>party('s');

/* ---------- ক্যাশবক্স ---------- */
views.cash=()=>{const c=cashTotal();
  return `<div class="box sum">ক্যাশবক্সে আছে<div class="big">${signed(c)}</div></div>
  <div class="box">${inp('c','টাকার পরিমাণ','inputmode="decimal"')}<div class="two">${btn('ক্যাশ ইন','cash(1)','pg')}${btn('ক্যাশ আউট','cash(-1)','pr')}</div>${D.cash.length?btn('শেষ ক্যাশ এন্ট্রি মুছুন','delC()'):''}</div>
  ${D.cash.length?`<div class="box"><b>সাম্প্রতিক এন্ট্রি</b><table>${D.cash.slice(-30).reverse().map(a=>`<tr><td>${a<0?'⬆️ ক্যাশ আউট':'⬇️ ক্যাশ ইন'}</td><td class="${a<0?'give':'get'}">${a<0?'−':'+'}${tk(a)}</td></tr>`).join('')}</table></div>`:''}`};

/* ---------- পেমেন্ট সিস্টেম ---------- */
paySec=function(){const s=acc(),b=banks();
  return `<div class="box"><b>মোবাইল ব্যাংকিং</b><div class="two">${Object.entries(M).filter(([k])=>k!='bank').map(([k,t])=>btn(`${ico(k)}<span>${t}</span><small>${esc(s[k]||'যোগ করা নেই')}</small>`,`open1('pay:${k}')`,'tile')).join('')}</div></div>
  <div class="box"><b>ব্যাংক</b>${btn(`🏦 ব্যাংক অ্যাকাউন্ট (${b.length})`,"open1('pay:bank')")}</div>
  <div class="box"><b>টাকা নেওয়া ও হিসাব</b>${btn('🔳 QR দিয়ে টাকা নিন',"goSys('qr')",'pg')}${btn('🧾 পেমেন্টের ইতিহাস',"open1('pay:history')")}</div>`};
function payHistory(){
  const rows=D.p.flatMap(p=>p.t.filter(t=>t.m).map(t=>({...t,n:p.n}))).sort((a,b)=>b.d.localeCompare(a.d));
  const sum={};rows.forEach(t=>sum[t.m]=(sum[t.m]||0)+Math.abs(t.a));
  return back('pay','পেমেন্টের ইতিহাস')+(rows.length
    ?`<div class="box"><b>মাধ্যম অনুযায়ী মোট লেনদেন</b>${Object.entries(sum).map(([k,v])=>`<div class="row"><span>${esc(M[k]||k)}</span><b>${tk(v)}</b></div>`).join('')}</div><div class="box"><table>${rows.map(t=>`<tr><td>${esc(t.d)}</td><td>${esc(t.n)}<br><small>${esc([M[t.m]||t.m,t.x&&'TrxID: '+t.x].filter(Boolean).join(' · '))}</small></td><td class="${t.a<0?'give':'get'}">${t.a<0?'−':'+'}${tk(t.a)}</td></tr>`).join('')}</table></div>`
    :'<div class="box">এখনো কোনো পেমেন্ট নেই। কাস্টমারের খাতায় লেনদেন লেখার সময় মাধ্যম বেছে নিন।</div>')}

/* প্রোফাইল ও সেটিং: ফিরে যান মানে হোম (উপরের হেডারে) */
const noBack=f=>()=>f().replace(/^<div class="box row">[\s\S]*?<\/div>/,'');
const profilePage=noBack(profileSec),setPage=noBack(setSec),payPage=()=>paySec();
const uiBox=()=>{const u=UI(),o=(k,v,t)=>btn(t,`setUI('${k}','${v}')`,u[k]==v?'pg':'');
  return `<div class="box"><b>ইন্টারফেস: হোম পেজের সাজ</b><div class="w">${o('home','app','◉ অ্যাপ')}${o('home','new','✦ নতুন')}${o('home','grid','▦ গ্রিড')}${o('home','list','☰ তালিকা')}${o('home','big2','◫ বড় কার্ড')}</div></div>
  <div class="box"><b>সিস্টেমের রং</b><div class="two">${o('color','many','প্রতিটির আলাদা')}${o('color','one','থিমের এক রং')}</div></div>`};
views.acct=()=>{setTimeout(status);
  if(sec=='pay:bank')return bankSec();
  if(sec=='pay:history')return payHistory();
  if(sec.startsWith('pay:'))return walletSec(sec.slice(4));
  if(sec=='pay')return payPage();
  if(sec=='profile')return profilePage();
  if(sec=='set')return uiBox()+setPage();
  return menuSec()};

/* ---------- QR: নম্বর বসালেই তৈরি ---------- */
let qk='bkash';
const digits=s=>en(String(s)).replace(/[^\d]/g,'');
const methods=()=>({...Object.fromEntries(Object.entries(M).filter(([k])=>k!='bank')),bank:'Bank',other:'অন্য নম্বর'});
views.qr=()=>{const b=banks(),s=acc();
  return `<div class="box"><div class="chips">${Object.entries(methods()).map(([k,t])=>`<button data-k="${k}" class="${k==qk?'on':''}" onclick="qPick('${k}')">${k=='other'?'<span class="lg" style="background:#5c6678">#</span>':ico(k)}<span>${t}</span></button>`).join('')}</div>
  <select id="qb" aria-label="ব্যাংক অ্যাকাউন্ট" onchange="qBank()"${qk=='bank'&&b.length?'':' hidden'}>${b.map((x,i)=>`<option value="${i}">${esc(x.bank)} · ${esc(x.acc)}</option>`).join('')}</select>
  ${inp('qn','নম্বর বসান',`class="num" inputmode="numeric" maxlength="20" oninput="qDraw()" value="${esc(qk=='bank'?(b[0]||{}).acc||'':s[qk]||'')}"`)}
  ${inp('a','টাকার পরিমাণ (না দিলেও চলবে)','inputmode="decimal" oninput="qDraw()"')}</div>
  <div class="box qbox"><div id="qi"></div><div id="qr"></div><p id="qh"></p><div id="qx" hidden><div class="two">${btn('⬇️ QR ডাউনলোড','qSave()','pg')}${btn('📤 শেয়ার','qShare()')}</div>${btn('এই নম্বর সেভ করে রাখুন','qKeep()')}</div>
  <small>এটি সাধারণ QR। স্ক্যান করলে নম্বর (ও টাকার অঙ্ক) দেখাবে। bKash/Nagad অ্যাপ দিয়ে সরাসরি পেমেন্ট হবে না, তার জন্য তাদের দেওয়া মার্চেন্ট QR লাগে।</small></div>
  ${btn('পেমেন্ট সিস্টেমে যান',"goSys('pay')")}`};
function qPick(k){qk=k;const b=banks();
  document.querySelectorAll('.chips button').forEach(x=>x.classList.toggle('on',x.dataset.k==k));
  $('qb').hidden=!(k=='bank'&&b.length);
  $('qn').value=k=='bank'?(b[$('qb').value]||{}).acc||'':acc()[k]||'';qDraw()}
function qBank(){$('qn').value=(banks()[$('qb').value]||{}).acc||'';qDraw()}
// সঠিক নম্বর: bKash/Nagad/Upay ১১ সংখ্যা, Rocket ১১-১২, ব্যাংক/অন্য ৬-২০
function qData(){
  const raw=en($('qn').value).replace(/[\s-]/g,''),n=digits(raw),a=num('a');
  if(!n)return {hint:'উপরে নম্বর বসান, QR নিজে থেকেই তৈরি হবে।'};
  const mobile=qk!='bank'&&qk!='other';
  const ok=!/[^\d+]/.test(raw)&&(qk=='rocket'?/^01[3-9]\d{8,9}$/.test(n):mobile?/^01[3-9]\d{8}$/.test(n):n.length>=6&&n.length<=20);
  if(!ok)return {hint:qk=='rocket'?'Rocket নম্বর ১১ বা ১২ সংখ্যার দিন।':mobile?'01 দিয়ে শুরু ১১ সংখ্যার সঠিক নম্বর দিন।':'৬ থেকে ২০ সংখ্যার নম্বর দিন।'};
  let label=qk=='other'?'':M[qk],text=n;
  const x=qk=='bank'?banks()[$('qb').value]:null;
  if(x&&digits(x.acc)==n){label=x.bank;text=`Bank: ${x.bank}\nName: ${x.holder||''}\nA/C: ${x.acc}\nRouting: ${x.routing||''}`+(a?`\nAmount: ${a} BDT`:'')}
  else if(a)text=`${label?label+' ':''}${n} Amount ${a} BDT`;
  return {n,a,label,text,name:x?x.holder||'':acc().n||''}}
function qDraw(){
  const d=qData();$('qr').innerHTML='';$('qi').innerHTML='';$('qx').hidden=true;$('qh').textContent=d.hint||'';
  if(d.hint)return;
  try{new QRCode($('qr'),{text:d.text,width:220,height:220,correctLevel:QRCode.CorrectLevel.L})}
  catch(e){$('qh').textContent='QR তৈরি হয়নি। ইন্টারনেট দেখুন বা নাম ইংরেজিতে ছোট করে লিখুন।';return}
  $('qi').innerHTML=`<b>${esc(d.label||'')}</b><div class="num">${esc(d.n)}</div>${d.a?`<div class="big">${tk(d.a)}</div>`:''}`;
  $('qx').hidden=false}
// নাম, নম্বর ও টাকা সহ সাদা ছবি
function qImage(){
  const d=qData(),src=$('qr').querySelector('canvas');if(d.hint||!src)return null;
  const c=document.createElement('canvas');c.width=600;c.height=760;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,600,760);x.fillStyle='#111';x.textAlign='center';
  x.font='bold 40px sans-serif';x.fillText(d.label||d.name||'A2Z',300,70,560);
  x.imageSmoothingEnabled=false;x.drawImage(src,70,110,460,460);
  x.font='bold 44px sans-serif';x.fillText(d.n,300,640,560);
  x.font='30px sans-serif';x.fillText([d.name,d.a?d.a+' BDT':''].filter(Boolean).join('  ·  '),300,700,560);
  return {c,d}}
function qSave(){const r=qImage();if(!r)return;const a=document.createElement('a');a.href=r.c.toDataURL('image/png');a.download=`qr-${r.d.n}.png`;a.click()}
function qShare(){const r=qImage();if(!r)return;
  r.c.toBlob(b=>{const f=new File([b],`qr-${r.d.n}.png`,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else qSave()})}
function qKeep(){const d=qData();if(d.hint)return;
  if(qk=='bank'||qk=='other')return alertBox('ব্যাংক অ্যাকাউন্ট সেভ করতে পেমেন্ট সিস্টেমের "ব্যাংক"-এ যান।');
  const put=()=>{D.set={...acc(),[qk]:d.n};save();toast('সেভ হয়েছে')};
  acc()[qk]&&acc()[qk]!=d.n?ask(`আগের ${M[qk]} নম্বর বদলে ${d.n} রাখবেন?`,`Replace the saved ${M[qk]} number with ${d.n}?`,put):put()}
const viewQr=views.qr;
views.qr=()=>{setTimeout(()=>$('qn')&&qDraw());return viewQr()};

/* ---------- রিচার্জ, ক্যালেন্ডার, ক্যালকুলেটর ---------- */
views.rc=()=>`<div class="box">${inp('ph','মোবাইল নম্বর',`class="num" type="tel" oninput="op(this.value)"`)}<p id="op" style="text-align:center">অপারেটর: —</p><div class="w">${[20,50,100,200].map(v=>btn(tk(v),`$('a').value=${v}`)).join('')}</div>${inp('a','টাকার পরিমাণ','inputmode="decimal"')}<select id="who" aria-label="কাস্টমার">${D.p.map((p,i)=>p.k=='c'?`<option value="${i}">${esc(p.n)}</option>`:'').join('')}</select>${btn('খাতায় বাকি যোগ করুন','rc()','pg')}<small>এখান থেকে আসল রিচার্জ যায় না, শুধু হিসাব রাখা হয়।</small></div>`;
const MON=['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];
views.cal=()=>`<div class="box">${inp('d','তারিখ',`type="date" value="${today()}"`)}${inp('e','রিমাইন্ডার: বাকি আদায়, হাট, ছুটি')}${btn('রিমাইন্ডার রাখুন','ev()','pg')}</div>`+D.ev.map((e,i)=>`<div class="box row"><i class="date"><b>${esc(e.d.slice(8))}</b>${MON[+e.d.slice(5,7)-1]||''}</i><span style="flex:1">${esc(e.e)}</span><span>${btn('মুছুন',`delEv(${i})`)}</span></div>`).join('');
const viewCalc=views.calc;
views.calc=()=>`<div class="calc">${viewCalc()}</div>`;

/* ---------- রিপোর্ট ও ব্যাকআপ আলাদা ---------- */
const oldRep=views.rep;
views.rep=()=>{const h=oldRep(),i=h.indexOf('<div class="box np"><b>ব্যাকআপ</b>'),j=h.indexOf('<div class="box np"><b>লেনদেনের তারিখ বাছুন</b>');return h.slice(0,i)+h.slice(j)};
views.backup=()=>{const h=oldRep(),i=h.indexOf('<div class="box np"><b>ব্যাকআপ</b>'),j=h.indexOf('<div class="box np"><b>লেনদেনের তারিখ বাছুন</b>');return h.slice(i,j)};

Object.assign(E,{'বাকি আদায়ের খাতা':'Customer dues','মহাজনের দেনার খাতা':'Supplier dues','ক্যাশবক্স':'Cashbox','নগদ জমা ও খরচ':'Cash in and out','মোবাইল ব্যাংকিং ও ব্যাংক':'Mobile banking and banks','নম্বর বসান, QR নিন':'Type a number, get a QR','রিচার্জের বাকি লেখা':'Record recharge dues','রিমাইন্ডার':'Reminders','হিসাব করে খাতায় বসান':'Calculate and add','প্রিন্ট ও শেয়ার':'Print and share','হিসাব রাখা ও ফেরত আনা':'Save and restore','নাম, দোকান, ঠিকানা':'Name, shop, address','থিম ও ইন্টারফেস আলাদা':'Theme and interface','ইউজার ব্যবস্থাপনা':'Manage users',
'কাস্টমারের কাছে পাবো':'Customers owe','সাপ্লায়ারকে দেবো':'Owed to suppliers','+ নতুন কাস্টমার যোগ করুন':'+ Add customer','+ নতুন সাপ্লায়ার যোগ করুন':'+ Add supplier','ক্যাশবক্সে আছে':'In the cashbox','সাম্প্রতিক এন্ট্রি':'Recent entries','⬇️ ক্যাশ ইন':'⬇️ Cash in','⬆️ ক্যাশ আউট':'⬆️ Cash out',
'টাকা নেওয়া ও হিসাব':'Collect and track','🔳 QR দিয়ে টাকা নিন':'🔳 Collect with QR','🧾 পেমেন্টের ইতিহাস':'🧾 Payment history','পেমেন্টের ইতিহাস':'Payment history','মাধ্যম অনুযায়ী মোট লেনদেন':'Total by method','যোগ করা নেই':'Not added',
'অন্য নম্বর':'Other number','নম্বর বসান':'Enter number','টাকার পরিমাণ (না দিলেও চলবে)':'Amount (optional)','⬇️ QR ডাউনলোড':'⬇️ Download QR','📤 শেয়ার':'📤 Share','এই নম্বর সেভ করে রাখুন':'Save this number','পেমেন্ট সিস্টেমে যান':'Go to Payment',
'ইন্টারফেস: হোম পেজের সাজ':'Interface: home layout','▦ গ্রিড':'▦ Grid','☰ তালিকা':'☰ List','◫ বড় কার্ড':'◫ Big cards','সিস্টেমের রং':'Section colours','প্রতিটির আলাদা':'One each','থিমের এক রং':'Theme colour'});
