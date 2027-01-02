// A2Z v2.7 : নীল থিম, নতুন মোবাইল ব্যাংকিং ও ব্যাংক পাতা
'use strict';
Object.assign(TH,{light:['আলো','#06278a'],dark:['অন্ধকার','#0a1a4f']});
const st27=document.createElement('style');
st27.textContent=`
html:root[data-t]{--bg:#f1f6fe;--card:#fff;--ink:#0a1740;--mut:#536290;--line:#d5e2f7;--gold:#05adee}
html:root[data-t=dark]{--bg:#070d22;--card:#101a3a;--ink:#eaf1ff;--mut:#9dadd6;--line:#25356a}
html:root body,html:root body .hero{--head:#06278a!important;--head2:#06278a!important;--acc:#0b5ed7!important}
html:root[data-t=dark] body{--acc:#3cc4f5!important}
html:root body[data-ui=app] header,html:root body .hero{background:#06278a}
.mb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.mb button{margin:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 6px;overflow-wrap:anywhere}
.mb .lg{width:52px;height:52px}.mb small,.bc small{color:var(--mut);font-weight:400}
.bc{border-top:6px solid #05adee!important}.bc .no{font-size:22px;font-weight:700;letter-spacing:1px;overflow-wrap:anywhere}
.bi{width:44px;height:44px;border-radius:12px;background:#fff;object-fit:contain}
html body main .chips{display:grid;grid-template-columns:repeat(4,1fr)}
html body main .chips button[data-k=bank],html body main .chips button[data-k=other]{grid-column:span 2}`;
document.head.appendChild(st27);
const BI='<img class="lg wl" src="logos/bank.png" alt="">';
const ico27=ico;
ico=k=>k=='bank'?BI:ico27(k);
paySec=function(){const s=acc(),b=banks();
 return back('menu','পেমেন্ট')+`<b>মোবাইল ব্যাংকিং</b><div class="mb">${Object.entries(M).filter(([k])=>k!='bank').map(([k,t])=>btn(`${ico(k)}<span>${t}</span><small>${esc(s[k]||'নম্বর যোগ করুন')}</small>`,`open1('pay:${k}')`)).join('')}</div>
 <b>ব্যাংক</b><button class="ln" onclick="open1('pay:bank')">${BI}<span>ব্যাংক অ্যাকাউন্ট<small>${b.length?b.length+' টি যোগ করা আছে':'অ্যাকাউন্ট যোগ করুন'}</small></span><b>›</b></button>
 ${btn('QR দিয়ে টাকা নিন',"goSys('qr')",'pg')}${btn('পেমেন্টের ইতিহাস',"open1('pay:history')")}`};
const bank27=bankSec;
bankSec=function(){
 // আগের পাতার ফর্মটি রাখা হয়, অ্যাকাউন্টগুলো নতুন কার্ডে
 const t=document.createElement('div');t.innerHTML=bank27();
 const form=t.querySelector('#bf').outerHTML,b=banks();
 return back('pay','ব্যাংক')+b.map((x,i)=>`<div class="box bc"><div class="row" style="justify-content:flex-start">${bankLogo(x)}<span><b>${esc(x.bank)}</b><br><small>${esc(x.holder||'')}</small></span></div><div class="no">${esc(x.acc)}</div><small>${esc([x.branch,x.routing&&'রাউটিং: '+x.routing,x.swift&&'SWIFT: '+x.swift].filter(Boolean).join(' · '))}</small><div class="two">${btn('কপি করুন',`copyBank(${i})`,'pg')}${btn('WhatsApp',`sendBank(${i})`)}</div><div class="two">${btn('বদলান',`editBank(${i})`)}${btn('মুছুন',`delBank(${i})`)}</div></div>`).join('')+form};
if(me)draw();
