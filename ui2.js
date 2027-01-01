// A2Z v1.9 : নতুন মডার্ন ইন্টারফেস (সেটিং থেকে আগেরগুলোতে ফেরা যায়)
'use strict';
const P2={
  cus:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 6M18 15c2.500.5 4 2.500 4 5"/>',
  sup:'<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  cash:'<path d="M2 7h20v11H2z"/><circle cx="12" cy="12.500" r="2.500"/><path d="M5 10v5M19 10v5"/>',
  pay:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
  qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h1"/>',
  rc:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M13 7l-3 5h4l-3 5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  calc:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M8 6h8M8 11h0M12 11h0M16 11h0M8 15h0M12 15h0M16 15v3M8 18h4"/>',
  rep:'<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/>',
  backup:'<path d="M7 18a5 5 0 010-10 6 6 0 0111 2 4 4 0 01-1 8M12 12v8M9 15l3-3 3 3"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  admin:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>'};
const ic2=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P2[k]}</svg>`;

const st2=document.createElement('style');
st2.textContent=`
body[data-ui=new]{--r:22px}
:root:not([data-t]) body[data-ui=new],:root[data-t=dark] body[data-ui=new]{--bg:#0b0d12;--card:#151922;--line:#252b38}
body[data-ui=new] header{background:var(--bg);color:var(--ink);border:0;border-radius:0;padding:14px 16px 6px;max-width:520px;margin:auto}
body[data-ui=new] header small{color:var(--mut);opacity:1}
body[data-ui=new] header button{color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:50%;width:42px;height:42px;padding:0;display:flex;align-items:center;justify-content:center}
body[data-ui=new] .box{border-radius:var(--r);box-shadow:none;padding:16px}
body[data-ui=new] main button,body[data-ui=new] input,body[data-ui=new] select,body[data-ui=new] textarea{border-radius:14px}
body[data-ui=new] main{padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))}
body[data-ui=new] nav{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));max-width:496px;margin:auto;border:1px solid var(--line);border-radius:26px;padding:6px;gap:4px;box-shadow:0 10px 30px #0005}
body[data-ui=new] nav button{border:0;border-radius:20px;background:transparent;min-width:0}
body[data-ui=new] nav button.on{background:var(--acc,var(--get));color:var(--bg)}
body[data-ui=new] #tt{bottom:calc(100px + env(safe-area-inset-bottom,0px))}
.bal{background:linear-gradient(135deg,#4338ca,#7c3aed 55%,#be185d);color:#fff;border-radius:28px;padding:20px;margin-bottom:14px}
.bal small{opacity:.85}.bal .n{font-size:40px;font-weight:700;line-height:1.3;overflow-wrap:anywhere}
.bal .two div{background:#ffffff24;border-radius:16px;padding:10px 12px;font-size:20px;font-weight:700}.bal .two small{display:block;font-size:13px;font-weight:400}
.acts{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 4px;margin:0 0 16px}
.acts button{margin:0;padding:0;border:0;background:none;font-size:12px;font-weight:600;line-height:1.25;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.acts i{width:58px;height:58px;border-radius:20px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--c) 18%,var(--card));color:var(--c)}
:root[data-t=dark] .acts i,:root[data-t=night] .acts i,:root[data-t=hc] .acts i{color:var(--d)}
.acts svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tl{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.tl:last-child{border:0}.tl span{flex:1;min-width:0;overflow-wrap:anywhere}.tl small{color:var(--mut)}`;
document.head.appendChild(st2);

const oldHome=views.home;
views.home=()=>{
  if(UI().home!='new')return oldHome();
  const [r,g]=totals(),net=r-g;
  const keys=Object.keys(SYS).filter(k=>k!='admin'||me.role=='admin');
  const rows=D.p.flatMap((p,i)=>p.t.map((t,j)=>({...t,n:p.n,i,j}))).sort((a,b)=>b.d.localeCompare(a.d)||b.j-a.j).slice(0,5);
  return `<div class="bal"><small>নিট হিসাব</small><div class="n">${signed(net)}</div>
  <div class="two"><div><small>মোট পাবো</small>${tk(r)}</div><div><small>মোট দেবো</small>${tk(g)}</div></div></div>
  <div class="acts">${keys.map(k=>`<button onclick="goSys('${k}')"><i style="--c:${SYS[k][4]};--d:${SYS[k][5]}">${ic2(k)}</i><span>${SYS[k][1]}</span></button>`).join('')}</div>
  <div class="box"><b>আজকের সারাংশ</b><div class="row"><span>আজ পাবো</span><b class="get">${tk(day(1))}</b></div><div class="row"><span>আজ দিলাম</span><b class="give">${tk(day(-1))}</b></div>${btn('বাকির তালিকা','dues()')}</div>
  <div class="box"><b>সাম্প্রতিক লেনদেন</b>${rows.length
    ?rows.map(t=>`<div class="tl" onclick="cur=${t.i};draw()"><i class="ini">${esc(Array.from(t.n)[0]||'?')}</i><span>${esc(t.n)}<br><small>${esc(t.d)}</small></span><b class="${t.a<0?'give':'get'}">${t.a<0?'−':'+'}${tk(t.a)}</b></div>`).join('')
    :`<p>এখনো কোনো লেনদেন নেই।</p>${btn('+ নতুন কাস্টমার যোগ করুন',"goSys('cus')",'pg')}`}</div>`};

const oldDraw=draw;
draw=function(){document.body.dataset.ui=UI().home=='new'?'new':'';oldDraw()};
Object.assign(E,{'নিট হিসাব':'Net balance','সাম্প্রতিক লেনদেন':'Recent entries','এখনো কোনো লেনদেন নেই।':'No entries yet.','✦ নতুন':'✦ New'});
if(me)draw();
