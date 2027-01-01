// A2Z v2.3 : একটাই নতুন সাজ (আলো ও অন্ধকার), নতুন আইকন
'use strict';
for(const k in TH)delete TH[k];
Object.assign(TH,{light:['আলো','#06505f'],dark:['অন্ধকার','#04323d']});
LS.set('a2zUI',{home:'app',color:'one'});
const F=d=>`<path class="f" d="${d}"/>`,S=d=>`<path d="${d}"/>`;
Object.assign(P2,{
 home:F('M5 10h14v11H5z')+S('M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6'),
 cus:F('M4 4h16v17H4z')+S('M4 4h16v17H4zM8 2v4M16 2v4M8 18c1-5 7-5 8 0')+'<circle cx="12" cy="11" r="2.5"/>',
 sup:F('M4 9h16v11H4z')+S('M3 4h18v5H3zM4 9v11h16V9M9 13h6'),
 cash:F('M3 7h18v13H3z')+S('M3 7h18v13H3zM6 7l10-4 2 4M15 12h6v4h-6z'),
 pay:F('M7 2h10v20H7z')+S('M7 2h10v20H7zM10 18h4M10 8h4M10 11h4M12 8c2 0 2 3 0 3l2 3'),
 qr:F('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z')+S('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3M20 14v6h-6'),
 rc:F('M13 2L5 14h6l-1 8 9-13h-6z')+S('M13 2L5 14h6l-1 8 9-13h-6z'),
 cal:F('M3 5h18v5H3z')+S('M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15l3 3 5-5'),
 calc:F('M4 3h16v6H4z')+S('M4 3h16v18H4zM4 9h16M8 13h2M9 12v2M14 13h2M8 18h2M14 17h2M14 19h2'),
 rep:F('M12 3a9 9 0 109 9h-9z')+S('M12 3a9 9 0 109 9h-9zM16 2.500A7 7 0 0121.500 8H16z'),
 backup:F('M4 4h13l3 3v13H4z')+S('M4 4h13l3 3v13H4zM8 4v5h7V4M8 20v-6h8v6'),
 profile:F('M4 4h16v16H4z')+S('M4 4h16v16H4zM7 20c1-6 9-6 10 0')+'<circle cx="12" cy="10" r="3"/>',
 set:F('M4 4h16v16H4z')+S('M4 7h16M4 12h16M4 17h16M9 5v4M15 10v4M7 15v4'),
 admin:F('M4 10h16v11H4z')+S('M4 10h16v11H4zM8 10V7a4 4 0 018 0v3M12 14v3')});
const C4={cus:'#0d7a6b',sup:'#b45309',cash:'#3f7d20',pay:'#b4235a',qr:'#334155',rc:'#0369a1',cal:'#c2410c',calc:'#5b46b5',rep:'#1d4ed8',backup:'#7c5a3a',profile:'#0e7490',set:'#475569',admin:'#9f1239'};
for(const k in SYS){SYS[k][0]=ic2(k);SYS[k][4]=SYS[k][5]=C4[k]}
const st5=document.createElement('style');
st5.textContent=`
html:root[data-t]{--bg:#eef5f5;--card:#fff;--ink:#0b2a31;--mut:#557077;--line:#d3e3e4;--get:#08775c;--give:#bd3f28;--gold:#f5a524;color-scheme:light}
html:root[data-t=dark]{--bg:#071b21;--card:#0e2a32;--ink:#e8f5f6;--mut:#93b1b7;--line:#1f434c;--get:#48d6ae;--give:#ff8f73;color-scheme:dark}
body,body .hero{--head:#06505f!important;--head2:#06505f!important;--acc:#0b7285!important}
html:root[data-t=dark] body{--acc:#5fd0dd!important}
html body[data-ui=app] header{border-radius:0;border-bottom:4px solid var(--gold);background:#06505f}
html body[data-ui=app] header>#ab{border-radius:14px;border-color:var(--gold)}
html body main .box{border:1px solid var(--line);border-radius:12px;box-shadow:none}
html body .hero{border-radius:12px;border-left:6px solid var(--gold)}
.hero i svg{display:block;width:32px;height:32px}
.hero svg,.acts svg,.hub svg,nav svg,.ei svg{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
svg .f{fill:currentColor;stroke:none;opacity:.25}
html body[data-ui=app] .acts{background:none;box-shadow:none;padding:0;gap:8px}
html body[data-ui=app] .acts button{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 2px}
html body[data-ui=app] .acts i,html .hub i{border-radius:14px;background:var(--c);color:#fff}
html body[data-ui=app] nav .mid i{border-radius:18px;background:var(--gold);color:#102a30}
nav button svg{display:block;width:24px;height:24px;margin:0 auto 2px}
.ei svg{width:20px;height:20px;vertical-align:-4px;margin-right:8px}`;
document.head.appendChild(st5);
const acct5=views.acct;
views.acct=()=>{const h=acct5();return sec=='set'?setPage().replace(/<div class="box"><b>থিম<\/b><div class="sw">[\s\S]*?<\/div><\/div>/,''):h};
const EI={'🏦':'cash','🔳':'qr','🧾':'rep'};
const draw5=draw;
draw=function(){draw5();
  const n=$('n').children,key=['home','cus','qr','pay','profile'];
  if(n.length==5)key.forEach((k,i)=>{const o=n[i].querySelector('svg');if(o)o.outerHTML=ic2(k)});
  setTimeout(()=>document.querySelectorAll('#m button').forEach(b=>{const t=b.firstChild,m=t&&t.nodeType==3&&t.data.match(/^(🏦|🔳|🧾)\s*/u);
    if(m){t.data=t.data.slice(m[0].length);b.insertAdjacentHTML('afterbegin',`<span class="ei">${ic2(EI[m[1]])}</span>`)}}))};
Object.assign(E,{'আলো':'Light','অন্ধকার':'Dark'});
prefs();if(me)draw();

// v2.4 : বাছাই করা ব্যাংক (লোগো ফাইল না থাকলে নামের অক্ষর দেখাবে)
const TOPB=[['Dutch-Bangla Bank (DBBL)','dbbl','DBBL'],['City Bank','city','CITY'],['United Commercial Bank (UCB)','ucb','UCB'],['BRAC Bank','brac','BRAC'],['Pubali Bank','pubali','PBL'],['Islami Bank Bangladesh','islami','IBBL'],['Al-Arafah Islami Bank','alarafah','AIBL']];
const noLogo=(i,t)=>{const s=document.createElement('span');s.className='lg bx';s.textContent=t;i.replaceWith(s)};
const bImg=b=>`<img class="lg wl" src="logos/${b[1]}.png" alt="" onerror="noLogo(this,'${b[2]}')">`;
const oldLogo=bankLogo;
bankLogo=x=>{const b=TOPB.find(b=>b[0]==x.bank);return b&&!okImg(x.logo)?bImg(b):oldLogo(x)};
function useBank(i){const n=TOPB[i][0];$('bn').value=n;pickBank(n);$('bo').value='';$('bf').scrollIntoView()}
const st6=document.createElement('style');
st6.textContent=`.lg.bx{display:inline-flex;align-items:center;justify-content:center;background:var(--acc);color:var(--bg);font-size:11px;font-weight:700}
.bk4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.bk4 button{margin:0;padding:10px 2px;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:6px}.bk4 .lg{width:44px;height:44px}`;
document.head.appendChild(st6);
const acct6=views.acct;
views.acct=()=>{const h=acct6();return sec!='pay:bank'?h:`<div class="box"><b>ব্যাংক বাছুন</b><div class="bk4">${TOPB.map((b,i)=>btn(bImg(b)+`<span>${b[2]}</span>`,`useBank(${i})`)).join('')}</div></div>`+h};
Object.assign(E,{'ব্যাংক বাছুন':'Choose a bank'});
if(me)draw();
