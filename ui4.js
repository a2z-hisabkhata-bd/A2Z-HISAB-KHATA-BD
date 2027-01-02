// A2Z v2.6 : টালি, ক্যাশবক্স, QR, পেমেন্ট, মেনু - নিচের পাঁচ ট্যাব
'use strict';
const st26=document.createElement('style');
st26.textContent=`
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 4px;margin-bottom:12px}
.g4 button,#n button{margin:0;border:0;background:none;border-radius:12px;min-width:0}
.g4 button{padding:4px 0;font-size:13px;line-height:1.3;display:flex;flex-direction:column;align-items:center;gap:6px}
.g4 i,.ln i{width:46px;height:46px;flex:none;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--c) 16%,var(--card));color:var(--c)}
.g4 svg,.ln svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ln{display:flex;align-items:center;gap:12px;width:100%;margin:0;border:0;border-bottom:1px solid var(--line);border-radius:0!important;background:none;text-align:left;padding:12px 0}
.ln span{flex:1;min-width:0;overflow-wrap:anywhere}.ln small{display:block;color:var(--mut);font-weight:400}
.sum2{display:grid;grid-template-columns:1fr 1fr;text-align:center}
.fab{position:fixed;right:16px;bottom:calc(88px + env(safe-area-inset-bottom,0px));width:auto;border-radius:30px!important;padding:14px 20px;box-shadow:0 4px 14px #0004;z-index:5}
.f3{display:flex;gap:6px}.f3 button{margin:0 0 8px}.f3 .on{border:2px solid var(--acc)}`;
document.head.appendChild(st26);
let flt='all',ck='';
const CK={sale:['ক্যাশ বেচা',1],buy:['ক্যাশ কেনা',-1],exp:['খরচ',-1],oin:['মালিক দিল',1],oout:['মালিক নিল',-1]};
const row=(k,title,sub,right,fn,c)=>`<button class="ln" onclick="${fn}"><i style="--c:${c||SYS[k][4]}">${ic2(k)}</i><span>${title}${sub?`<small>${sub}</small>`:''}</span><b>${right||'›'}</b></button>`;
const people=()=>D.p.map((p,i)=>[p,i,bal(p)]).filter(([p,,b])=>(p.n+p.ph).toLowerCase().includes(q.toLowerCase())&&(flt=='all'||(flt=='get'?b>0:b<0)))
 .map(([p,i,b])=>`<button class="ln" onclick="cur=${i};draw()"><i class="ini">${esc(Array.from(p.n)[0]||'?')}</i><span>${esc(p.n)}<small>${p.k=='s'?'সাপ্লায়ার':'কাস্টমার'}</small></span><b class="${b<0?'give':'get'}">${tk(b)}</b></button>`).join('')||'<p>কোনো খাতা নেই। নিচের বাটনে নতুন খাতা খুলুন।</p>';
views.home=()=>{const [r,g]=totals();
 const G=[['cus','কাস্টমার'],['sup','সাপ্লায়ার'],['stock','স্টক হিসাব','rep','#c2410c'],['note','ব্যবসার নোট','set','#b45309'],['tag','গ্রুপ তাগাদা','cal','#08775c'],['backup','ডাটা ব্যাকআপ'],['rc','রিচার্জ হিসাব'],['calc','ক্যালকুলেটর']];
 return `<div class="g4">${G.map(([k,t,ik=k,c])=>`<button onclick="go('${k}')"><i style="--c:${c||SYS[ik][4]}">${ic2(ik)}</i>${t}</button>`).join('')}</div>
 <div class="box sum2"><div class="get"><div class="big">${tk(r)}</div>মোট পাবো</div><div class="give"><div class="big">${tk(g)}</div>মোট দেবো</div></div>
 ${inp('s','নাম বা নম্বর দিয়ে খুঁজুন',`value="${esc(q)}" oninput="q=this.value;$('l').innerHTML=people()"`)}
 <div class="f3" style="margin-top:8px">${[['all','সব'],['get','পাবো'],['give','দেবো']].map(([k,t])=>btn(t,`flt='${k}';draw()`,flt==k?'on':'')).join('')}${btn('রিপোর্ট',"go('rep')")}</div>
 <div class="box" id="l">${people()}</div>${btn('+ নতুন কাস্টমার/সাপ্লায়ার',"go('cus')",'pg fab')}`};
// ক্যাশ: D.cash আগের মতোই সংখ্যার তালিকা, ধরন থাকে D.cx-এ
const cx=()=>(D.cx||[]).filter(e=>CK[e.k]&&D.cash[e.i]===CK[e.k][1]*e.a);
function cadd(){const v=num('c');if(!v)return alertBox('টাকার পরিমাণ লিখুন');const a=CK[ck][1]*v,i=D.cash.push(a)-1;D.cx=cx().filter(e=>e.i!==i);D.cx.push({i,k:ck,a:v,d:today(),no:$('cn').value.trim()});save();draw();toast('সেভ হয়েছে')}
views.cash=()=>{const all=cx(),t=all.filter(e=>e.d==today()),sum=(l,k)=>l.reduce((s,e)=>s+(e.k==k?e.a:0),0),c=cashTotal();
 if(ck)return `${btn('ফিরে যান',"ck='';draw()")}<div class="box"><b>${CK[ck][0]}</b>${inp('c','টাকার পরিমাণ','inputmode="decimal"')}${inp('cn','নোট')}${btn('সেভ করুন','cadd()','pg')}</div><div class="box">${all.filter(e=>e.k==ck).reverse().map(e=>`<div class="ln"><span>${esc(e.no||CK[ck][0])}<small>${esc(e.d)}</small></span><b>${tk(e.a)}</b></div>`).join('')||'<p>এখনো কোনো এন্ট্রি নেই।</p>'}</div>`;
 return `<div class="box sum2"><div><div class="big">${tk(sum(t,'sale'))}</div>আজকের বেচা</div><div><div class="big ${c<0?'give':''}">${c<0?'−':''}${tk(c)}</div>বর্তমান ক্যাশ</div></div>
 <div class="box">${Object.entries(CK).map(([k,[n,s]])=>row('cash',n,'',`<span class="${s>0?'get':'give'}">${tk(sum(all,k))}</span>`,`ck='${k}';draw()`,s>0?'#08775c':'#bd3f28')).join('')}</div>${D.cash.length?btn('শেষ ক্যাশ এন্ট্রি মুছুন','delC()'):''}`};
views.tag=()=>{const l=D.p.filter(p=>bal(p)>0);return `<div class="box"><b>গ্রুপ তাগাদা</b>${l.map(p=>{const m=encodeURIComponent(`${p.n}, আপনার বাকি ${tk(bal(p))}। অনুগ্রহ করে পরিশোধ করুন।`);return `<div class="ln"><span>${esc(p.n)}<small>${tk(bal(p))}</small></span>${p.ph?`<a class="get" href="sms:${esc(p.ph)}?body=${m}">SMS</a><a class="get" target="_blank" rel="noopener" href="https://wa.me/${wa(p.ph)}?text=${m}">WhatsApp</a>`:'<small>নম্বর নেই</small>'}</div>`}).join('')||'<p>কারও কাছে বাকি নেই।</p>'}</div>`};
views.note=()=>`<div class="box"><b>ব্যবসার নোট</b><textarea id="nt" rows="10" style="width:100%">${esc(D.note||'')}</textarea>${btn('সেভ করুন',"D.note=$('nt').value;save();toast('সেভ হয়েছে')",'pg')}</div>`;
function sadd(){const n=$('sn2').value.trim(),v=num('sq');if(!n)return alertBox('পণ্যের নাম লিখুন');(D.st=D.st||[]).push({n,q:v});save();draw()}
function sch(i,s){D.st[i].q=Math.max(0,+D.st[i].q+s);save();draw()}
function sdel(i){pop('পণ্যটি মুছবেন?',()=>{D.st.splice(i,1);save();draw()})}
views.stock=()=>`<div class="box">${inp('sn2','পণ্যের নাম')}${inp('sq','পরিমাণ','inputmode="decimal"')}${btn('পণ্য যোগ করুন','sadd()','pg')}</div><div class="box">${(D.st||[]).map((s,i)=>`<div class="ln"><span>${esc(s.n)}<small>মজুদ: ${+s.q}</small></span>${btn('−1',`sch(${i},-1)`)}${btn('+1',`sch(${i},1)`)}${btn('মুছুন',`sdel(${i})`)}</div>`).join('')||'<p>কোনো পণ্য নেই।</p>'}</div>`;
views.menu=()=>{const R=(k,t,f)=>row(k,t,'','',f);
 return `<div class="box"><b>${esc($('who_am').textContent)}</b><small style="display:block">${esc(me.m||'')}</small></div>
 <div class="box"><b class="get">পেমেন্ট</b>${R('pay','একাউন্ট সমূহ',"goSys('pay')")}${R('qr','আমার QR',"go('qr')")}</div>
 <div class="box"><b class="get">হিসাব</b>${R('cash','বেচা কেনা ও ক্যাশ হিসাব',"go('cash')")}${R('cus','বাকি হিসাব',"go('home')")}${R('rep','মালিকের রিপোর্ট',"go('rep')")}${R('cal','ক্যালেন্ডার',"go('cal')")}</div>
 <div class="box"><b class="get">অন্যান্য</b>${R('profile','প্রোফাইল',"goSys('profile')")}${R('set','সেটিংস',"goSys('set')")}${R('backup','ব্যাকআপ',"go('backup')")}${me.role=='admin'?R('admin','অ্যাডমিন',"go('admin')"):''}</div>${btn('লগ-আউট','logout()','pr')}`};
const draw6=draw;
draw=function(){draw6();if(tab!='cash')ck='';
 const pay=tab=='acct'&&sec.startsWith('pay'),on=cur!==null?'home':pay?'pay':['home','cash','qr'].includes(tab)?tab:['cus','sup','stock','note','tag','rc','calc'].includes(tab)?'home':'menu';
 $('n').innerHTML=[['home','টালি',"go('home')"],['cash','ক্যাশবক্স',"go('cash')"],['qr','QR কোড',"go('qr')"],['pay','পেমেন্ট',"goSys('pay')"],['menu','মেনু',"go('menu')"]].map(([k,t,f])=>`<button class="nav5${on==k?' on':''}" onclick="${f}"><span class="pi">${ic2(k=='menu'?'set':k)}</span><span>${L=='en'?({home:'Ledger',cash:'Cashbox',qr:'QR code',pay:'Payment',menu:'Menu'})[k]:t}</span></button>`).join('')};
if(me)draw();
