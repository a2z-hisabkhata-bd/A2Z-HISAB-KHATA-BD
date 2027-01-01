// A2Z v2.2 : প্রোফাইলের ভেতরে সেটিং, পেমেন্ট, অ্যাডমিন ও ব্যাকআপ
'use strict';
const HUB=[['pay','পেমেন্ট','বিকাশ, নগদ ও ব্যাংক'],['set','সেটিং','থিম, ভাষা ও পিন'],['backup','ব্যাকআপ','হিসাব রাখা ও ফেরত আনা'],['admin','অ্যাডমিন','ইউজার ব্যবস্থাপনা']];
const st4=document.createElement('style');
st4.textContent=`.hub{padding:4px 14px}
.hub button{display:flex;align-items:center;gap:14px;width:100%;margin:0;padding:12px 0;border:0;border-bottom:1px solid var(--line);border-radius:0!important;background:none;text-align:left;min-height:64px}
.hub button:last-child{border:0}
.hub i{width:44px;height:44px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--c) 20%,var(--card));color:var(--c)}
:root[data-t=dark] .hub i,:root[data-t=night] .hub i,:root[data-t=hc] .hub i{color:var(--d)}
.hub svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.hub span{flex:1;font-size:16px}.hub small{display:block;color:var(--mut);font-weight:400;font-size:13px}
.hub b{color:var(--mut)}
.pe summary{font-weight:700;padding:4px 0;cursor:pointer}
.pe .box{background:none;border:0;box-shadow:none;padding:0;margin:10px 0 0}`;
document.head.appendChild(st4);
let peOpen=false;
const hubPage=()=>{const p=prof(),name=p.name||me.n||me.m;
  return `<div class="box row" style="justify-content:flex-start">${badge(p.photo,name[0],'#5c7268')}<span><b>${esc(name)}</b><br><small>${esc([p.shop,me.m].filter(Boolean).join(' · '))}</small></span></div>
  <div class="box hub">${HUB.filter(([k])=>k!='admin'||me.role=='admin').map(([k,t,s])=>`<button onclick="goSys('${k}')"><i style="--c:${SYS[k][4]};--d:${SYS[k][5]}">${ic2(k)}</i><span>${t}<small>${s}</small></span><b>›</b></button>`).join('')}</div>
  <details class="box pe"${peOpen?' open':''} ontoggle="peOpen=this.open"><summary>প্রোফাইল এডিট করুন</summary>${profilePage()}</details>
  ${btn('লগআউট','logout()','pr')}`};
const acct4=views.acct;
views.acct=()=>{if(sec=='menu'||sec=='profile'){setTimeout(status);return hubPage()}return acct4()};
// হোম থেকে সরানো আইকন (অ্যাপ সাজে প্রোফাইল নিচের বারে আছে)
const home4=views.home;
views.home=()=>{const k=HUB.map(x=>x[0]);if(UI().home=='app')k.push('profile');
  return home4().replace(new RegExp(`<button[^>]*onclick="goSys\\('(${k.join('|')})'\\)"[\\s\\S]*?</button>`,'g'),'')};
const draw4=draw;
draw=function(){draw4();
  const k=sysKey(),h=document.querySelector('#m .hero button');
  if(h&&HUB.some(x=>x[0]==k)){h.textContent=L=='en'?'← Profile':'← প্রোফাইল';h.setAttribute('onclick',"goSys('profile')")}
  const n=$('n').children[4];
  if(UI().home=='app'&&n&&cur===null&&(sec=='menu'&&tab=='acct'||tab=='backup'||tab=='admin'||tab=='acct'&&sec=='set'))n.classList.add('on')};
Object.assign(E,{'বিকাশ, নগদ ও ব্যাংক':'bKash, Nagad and banks','থিম, ভাষা ও পিন':'Theme, language and PIN','প্রোফাইল এডিট করুন':'Edit profile'});
if(me)draw();
