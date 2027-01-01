// A2Z v2.0 : অ্যাপ-স্টাইল সাজ (রঙিন হেডার, আইকন সারি, মাঝে QR বাটন)
'use strict';
const st3=document.createElement('style');
st3.textContent=`
body[data-ui=app] header{background:var(--head2,#12775a);color:#fff;border:0;border-radius:0}
body[data-ui=app] .box{border-radius:14px;box-shadow:0 1px 6px #0002}
body[data-ui=app] main{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}
body[data-ui=app] main button,body[data-ui=app] input,body[data-ui=app] select{border-radius:10px}
#hx{display:none}
:root body[data-ui=app] header{background:var(--head2,#12775a);border:0;border-radius:0 0 24px 24px;max-width:none;padding:16px 14px;margin:0}
body[data-ui=app] header>#logo,body[data-ui=app] header>div:not(#hx){display:none}
body[data-ui=app] header>#hx{display:block;order:-1;flex:1;min-width:0}
body[data-ui=app] header>#ab{order:-2;width:54px;height:54px;padding:0;border-radius:50%;border:2px solid #fff;display:flex;align-items:center;justify-content:center;flex:none}
body[data-ui=app] header>#ab[hidden]{display:none}
body[data-ui=app] header #ab .av{width:46px;height:46px}
body[data-ui=app] header>button:not(#ab){width:40px;height:40px;padding:0;border:0;border-radius:50%;background:#ffffff2b;color:#fff}
#hx b{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body[data-ui=app] header #hx button{width:auto;margin:4px 0 0;border:0;border-radius:30px;background:#fff;color:#0b2f27;padding:3px 16px;font-size:14px}
body[data-ui=app] main{padding-top:14px}
body[data-ui=app] .acts{background:var(--card);border-radius:18px;padding:16px 6px;box-shadow:0 2px 10px #0002}
body[data-ui=app] .acts i{width:50px;height:50px;border-radius:50%}
body[data-ui=app] nav{align-items:flex-end}
body[data-ui=app] nav button{border:0;border-radius:0;background:transparent;min-width:0}
body[data-ui=app] nav .on{color:var(--acc,var(--get))}
body[data-ui=app] nav .mid i{display:flex;width:60px;height:60px;margin:-30px auto 2px;border-radius:50%;background:var(--head2,#12775a);color:#fff;border:4px solid var(--card);align-items:center;justify-content:center}
body[data-ui=app] nav .mid svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}`;
st3.textContent+=`.pi svg{display:block;width:24px;height:24px;margin:0 auto 2px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}`;
document.head.appendChild(st3);

let showBal=false;
const hx=document.createElement('div');hx.id='hx';hx.innerHTML='<b id="hn"></b><button id="bp"></button>';
$('logo').after(hx);
const balText=()=>{const [r,g]=totals();$('bp').textContent=showBal?signed(r-g):L=='en'?'৳ Show balance':'৳ ব্যালেন্স দেখুন'};
$('bp').onclick=()=>{showBal=!showBal;balText()};
const home2=views.home;
views.home=()=>{
  if(UI().home!='app')return home2();
  const [r,g]=totals();
  const keys=Object.keys(SYS).filter(k=>k!='admin'||me.role=='admin');
  const rows=D.p.flatMap((p,i)=>p.t.map((t,j)=>({...t,n:p.n,i,j}))).sort((a,b)=>b.d.localeCompare(a.d)||b.j-a.j).slice(0,5);
  return `<div class="acts">${keys.map(k=>`<button onclick="goSys('${k}')"><i style="--c:${SYS[k][4]};--d:${SYS[k][5]}">${ic2(k)}</i><span>${SYS[k][1]}</span></button>`).join('')}</div>
  <div class="two"><div class="box get">মোট পাবো<div class="big">${tk(r)}</div></div><div class="box give">মোট দেবো<div class="big">${tk(g)}</div></div></div>
  <div class="box"><b>আজকের সারাংশ</b><div class="row"><span>আজ পাবো</span><b class="get">${tk(day(1))}</b></div><div class="row"><span>আজ দিলাম</span><b class="give">${tk(day(-1))}</b></div>${btn('বাকির তালিকা','dues()')}</div>
  ${rows.length?`<div class="box"><b>সাম্প্রতিক লেনদেন</b>${rows.map(t=>`<div class="tl" onclick="cur=${t.i};draw()"><i class="ini">${esc(Array.from(t.n)[0]||'?')}</i><span>${esc(t.n)}<br><small>${esc(t.d)}</small></span><b class="${t.a<0?'give':'get'}">${t.a<0?'−':'+'}${tk(t.a)}</b></div>`).join('')}</div>`:''}`};

const draw2=draw;
draw=function(){
  draw2();
  if(UI().home!='app')return;
  document.body.dataset.ui='app';
  const n=$('n').children;  // হোম, কাস্টমার, সাপ্লায়ার, পেমেন্ট, রিপোর্ট
  if(n.length<5)return;
  $('hn').textContent=$('who_am').textContent;balText();
  const pr=n[4],on=cur===null&&tab=='acct'&&sec=='profile';pr.className='nav5'+(on?' on':'');
  pr.setAttribute('onclick',"goSys('profile')");pr.innerHTML=`<span class="pi">${ic2('profile')}</span><span>${L=='en'?'Profile':'প্রোফাইল'}</span>`;
  const q3=n[2];q3.className='nav5 mid'+(tab=='qr'&&cur===null?' on':'');
  q3.setAttribute('onclick',"goSys('qr')");q3.innerHTML=`<i>${ic2('qr')}</i><span>${L=='en'?'QR':'QR কোড'}</span>`};
Object.assign(E,{'◉ অ্যাপ':'◉ App'});
if(me)draw();
