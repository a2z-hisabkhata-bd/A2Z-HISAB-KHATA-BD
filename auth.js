// A2Z v1.5 : অ্যাকাউন্ট, সিঙ্ক ও অ্যাডমিন প্যানেল
'use strict';
const VER=2.1;
const LS={get(k,d=null){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}};
const en=s=>s.trim().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))).map(x=>x.toString(16).padStart(2,'0')).join('');
const T2=(bn,e)=>L=='en'?e:bn;
const empty=()=>({p:[],cash:[],ev:[]});
const OLD_NUMBERS={bkash:'01786973619',nagad:'01786973619',rocket:'017869736195'};
let CFG={},cloud=false,me=null,ses=null,signup=false;

// পুরনো (v1.4) হিসাব: শুধু আগের মালিকের অ্যাকাউন্টে যাবে
function legacy(m){const u=LS.get('a2zU'),d=LS.get('a2z');if(!d||LS.get('a2zMoved')||(u&&u.m!==m))return null;if(!d.set)d.set={...OLD_NUMBERS};return d}

/* ---------- সার্ভার ---------- */
async function api(path,{method='GET',body,auth=true,retry=true}={}){
  const h={apikey:CFG.supabaseKey,'Content-Type':'application/json'};
  if(auth&&ses)h.Authorization='Bearer '+ses.access_token;
  const r=await fetch(CFG.supabaseUrl.replace(/\/$/,'')+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body)});
  if(r.status==401&&auth&&retry&&ses){await refresh();return api(path,{method,body,auth,retry:false})}
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
  if(!r.ok){const e=new Error(j&&(j.msg||j.message||j.error_description||j.error_code)||r.status);e.status=r.status;throw e}
  return j}
async function refresh(){
  const j=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',auth:false,body:{refresh_token:ses.refresh_token}});
  ses={access_token:j.access_token,refresh_token:j.refresh_token}}

/* ---------- সিঙ্ক ---------- */
const meta=()=>LS.get('a2zm:'+me.id,{rev:0,dirty:false});
const setMeta=m=>LS.set('a2zm:'+me.id,m);
let timer,busy=false,seq=0;
function save(){
  if(!me)return;
  if(!LS.set('a2z:'+me.id,D))return alertBox(T2('সেভ করা যায়নি','Could not save'));
  if(!cloud)return;
  seq++;setMeta({...meta(),dirty:true});clearTimeout(timer);timer=setTimeout(push,800);status()}
function status(){const s=$('sy');if(s)s.textContent=!cloud?T2('শুধু এই ফোনে','This phone only'):!ses?T2('অফলাইন','Offline'):meta().dirty?T2('সিঙ্ক বাকি…','Not synced…'):T2('সিঙ্ক হয়েছে ✓','Synced ✓')}
async function push(){
  if(!cloud||!ses||busy||!meta().dirty)return status();
  busy=true;const at=seq;
  try{const rev=await api('/rest/v1/rpc/save_book',{method:'POST',body:{p_data:D,p_rev:meta().rev}});
    if(rev<0)await conflict();else setMeta({rev,dirty:seq!==at})}
  catch(e){if(/blocked/.test(e.message))return blocked()}
  finally{busy=false;status()}
  if(meta().dirty&&seq!==at)push()}
const serverBook=async()=>(await api(`/rest/v1/books?select=data,rev&user_id=eq.${me.id}`))[0];
async function conflict(){
  const s=await serverBook();if(!s)return setMeta({rev:0,dirty:true});
  choose(T2('অন্য ডিভাইসে এই হিসাব বদলেছে। কোনটি রাখবেন?','This book changed on another device. Which copy to keep?'),
    T2('সার্ভারেরটি','Server copy'),()=>{LS.set('a2zc:'+me.id,D);D=s.data;LS.set('a2z:'+me.id,D);setMeta({rev:s.rev,dirty:false});draw();status()},
    T2('এই ফোনেরটি','This phone'),()=>{setMeta({rev:s.rev,dirty:true});push()})}
async function pull(){
  if(!cloud||!ses)return;
  if(meta().dirty)return push();
  const s=await serverBook();
  if(s&&s.rev!==meta().rev&&!meta().dirty){D=s.data;LS.set('a2z:'+me.id,D);setMeta({rev:s.rev,dirty:false});draw()}
  status()}
function blocked(){LS.del('a2zV:'+me.m);pop(T2('এই অ্যাকাউন্ট বন্ধ করা হয়েছে।','This account is blocked.'),()=>location.reload());$('dg').onclose=()=>location.reload()}
function choose(msg,a,fa,b,fb){
  pop(msg,()=>{});$('dy').textContent=a;$('dx').textContent=b;
  const reset=()=>{$('dy').textContent=T2('ঠিক আছে','OK');$('dx').textContent=T2('বাতিল','Cancel');$('dx').onclick=()=>$('dg').close()};
  $('dy').onclick=()=>{$('dg').close();reset();fa()};$('dx').onclick=()=>{$('dg').close();reset();fb()}}

/* ---------- লগইন ও রেজিস্ট্রেশন ---------- */
function lockUi(){
  const hasUsers=cloud||LS.get('a2zUsers',[]).length||LS.get('a2zU');
  if(!hasUsers)signup=true;
  $('lt').textContent=signup?T2('নতুন অ্যাকাউন্ট খুলুন','Create account'):location.hash=='#admin'?T2('অ্যাডমিন লগইন','Admin log in'):T2('লগইন করুন','Log in');
  $('ln').hidden=!signup;$('lg2').textContent=signup?T2('অ্যাকাউন্ট খুলুন','Sign up'):T2('প্রবেশ করুন','Log in');
  $('lsw').textContent=signup?T2('আগে থেকেই অ্যাকাউন্ট আছে','I have an account'):T2('নতুন অ্যাকাউন্ট খুলুন','Create account');
  $('lw').textContent=cloud?T2('পিন ভুলে গেলে অ্যাডমিনকে জানান।','Forgot it? Contact the admin.'):T2('এই অ্যাকাউন্ট ও হিসাব শুধু এই ফোনে থাকবে। নিয়মিত ব্যাকআপ রাখুন।','Accounts and data stay on this phone only. Keep backups.')}
function swap(){signup=!signup;$('le').textContent='';lockUi()}
async function login(){
  const m=en($('lm').value),pin=en($('lp').value),name=$('ln').value.trim(),no=t=>$('le').textContent=t;
  if(!/^01[3-9]\d{8}$/.test(m))return no(T2('সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন','Enter a valid 11-digit number'));
  if(signup&&!name)return no(T2('আপনার নাম লিখুন','Enter your name'));
  const min=cloud?6:4;
  if(pin.length<(signup?min:4))return no(T2(`পিন/পাসওয়ার্ড কমপক্ষে ${min} অক্ষরের দিন`,`Use at least ${min} characters`));
  $('lg2').disabled=true;no('');
  try{cloud?await cloudLogin(m,pin,name):await localLogin(m,pin,name)}
  catch(e){no(errText(e))}finally{$('lg2').disabled=false}}
function errText(e){const t=String(e.message);
  if(/already/i.test(t))return T2('এই নম্বরে আগে থেকেই অ্যাকাউন্ট আছে','This number already has an account');
  if(/credential/i.test(t))return T2('নম্বর বা পিন মেলেনি','Wrong number or PIN');
  if(/blocked/.test(t))return T2('এই অ্যাকাউন্ট বন্ধ করা হয়েছে','This account is blocked');
  if(e instanceof TypeError)return T2('সার্ভারে সংযোগ হয়নি। ইন্টারনেট দেখুন।','Cannot reach the server');
  return T2('হয়নি: ','Failed: ')+t}
async function localLogin(m,pin,name){
  const users=LS.get('a2zUsers',[]),old=LS.get('a2zU');
  if(!users.length&&old)users.push({id:old.m,m:old.m,n:'',h:old.h,role:'admin',active:true});
  let u=users.find(x=>x.m===m);const h=await hash(m+':'+pin);
  if(signup){if(u)throw new Error('already');u={id:m,m,n:name,h,role:users.length?'user':'admin',active:true,at:today()};users.push(u)}
  else{if(!u||u.h!==h)throw new Error('credential');if(!u.active)throw new Error('blocked')}
  LS.set('a2zUsers',users);
  let d=LS.get('a2z:'+u.id);
  if(!d){const o=legacy(m);d=o||empty();if(o)LS.set('a2zMoved',1);LS.set('a2z:'+u.id,d)}
  open_(u,d)}
async function cloudLogin(m,pin,name){
  const email=m+'@'+(CFG.authDomain||'a2z-khata.app'),vk='a2zV:'+m;
  try{
    const j=await api(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',auth:false,body:signup?{email,password:pin,data:{name}}:{email,password:pin}});
    if(!j.access_token)throw new Error(T2('Supabase-এ "Confirm email" বন্ধ করুন','Turn off "Confirm email" in Supabase'));
    ses={access_token:j.access_token,refresh_token:j.refresh_token};
    const p=(await api(`/rest/v1/profiles?select=*&id=eq.${j.user.id}`))[0];
    if(!p||!p.active){ses=null;throw new Error('blocked')}
    const u={id:p.id,m,n:p.name,role:p.role,active:true};
    LS.set(vk,{h:await hash(m+':'+pin),u});me=u;
    let d=LS.get('a2z:'+u.id);const s=await serverBook();
    if(s&&!meta().dirty){d=s.data;setMeta({rev:s.rev,dirty:false});LS.set('a2z:'+u.id,d)}
    let upload=false;
    if(!d){const o=LS.get('a2z:'+m)||legacy(m);d=o||empty();if(o){LS.set('a2zMoved',1);upload=true}LS.set('a2z:'+u.id,d)}
    open_(u,d);if(upload)save();else push()
  }catch(e){
    // ইন্টারনেট না থাকলে: এই ফোনে আগে লগইন করা থাকলে খোলা যাবে
    const c=LS.get(vk);
    if(e instanceof TypeError&&!signup&&c&&c.h===await hash(m+':'+pin))return open_(c.u,LS.get('a2z:'+c.u.id)||empty());
    throw e}}
function open_(u,d){
  me=u;D=d;LS.set('a2zLast',u.m);const wantAdmin=location.hash=='#admin';if(wantAdmin&&u.role=='admin'){tab='admin';cur=null}$('lk').hidden=true;$('lp').value='';$('who_am').textContent=u.n||u.m;
  $('ab').hidden=false;draw();status();
  const m=[];if(CFG.notice)m.push(String(CFG.notice));
  if(+CFG.version>VER)m.push(T2('নতুন সংস্করণ এসেছে। অ্যাপ বন্ধ করে আবার খুলুন।','A new version is available. Reopen the app.'));
  D.ev.filter(e=>e.d==today()).forEach(e=>m.push(T2('আজ: ','Today: ')+e.e));
  if(wantAdmin&&u.role!='admin')m.push(T2('এই অ্যাকাউন্ট অ্যাডমিন নয়।','This account is not an admin.'));
  const show=n=>{if(n)m.unshift(n);if(m.length)pop(m.join('\n'))};
  if(cloud&&ses)api('/rest/v1/app_settings?select=notice&id=eq.1').then(r=>show(r[0]&&r[0].notice),()=>show());
  else show(cloud?'':LS.get('a2zN',''))}
function logout(){
  const go2=()=>{ses=null;location.reload()};
  if(cloud&&me&&meta().dirty)return pop(T2('কিছু হিসাব এখনো সার্ভারে যায়নি (এই ফোনে আছে)। তবুও লগআউট?','Some changes are not synced yet (kept on this phone). Log out?'),go2);
  go2()}
async function changePin(){
  const old=en($('op1').value),nw=en($('op2').value),min=cloud?6:4;
  if(nw.length<min)return alertBox(T2(`নতুন পিন কমপক্ষে ${min} অক্ষরের দিন`,`Use at least ${min} characters`));
  try{
    if(cloud){
      await api('/auth/v1/token?grant_type=password',{method:'POST',auth:false,body:{email:me.m+'@'+(CFG.authDomain||'a2z-khata.app'),password:old}});
      await api('/auth/v1/user',{method:'PUT',body:{password:nw}});
      LS.set('a2zV:'+me.m,{h:await hash(me.m+':'+nw),u:me})
    }else{
      const users=LS.get('a2zUsers',[]),u=users.find(x=>x.id===me.id);
      if(u.h!==await hash(me.m+':'+old))throw new Error('credential');
      u.h=await hash(me.m+':'+nw);LS.set('a2zUsers',users)}
    $('op1').value=$('op2').value='';toast(T2('পিন বদলানো হয়েছে','PIN changed'))
  }catch(e){alertBox(errText(e))}}

views.acct=()=>(setTimeout(status),`<div class="box"><b>${esc(me.n||me.m)}</b><br><small>${esc(me.m)} · ${me.role=='admin'?'অ্যাডমিন':'ইউজার'}</small><p id="sy"></p></div>
<div class="box"><b>থিম</b><div class="sw">${Object.entries(TH).map(([k,[n,c]])=>btn(`<i style="background:${c}"></i><span>${n}</span>`,`pickT('${k}')`,T==k?'on':'')).join('')}</div></div>
<div class="box"><b>পিন বদলান</b>${inp('op1','পুরনো পিন','type="password"')}${inp('op2','নতুন পিন','type="password"')}${btn('পিন বদলান','changePin()')}</div>
<div class="box">${me.role=='admin'?btn('অ্যাডমিন প্যানেল',"go('admin')",'pg'):''}${cloud?btn('এখনই সিঙ্ক করুন','syncNow()'):''}${btn('লগআউট','logout()','pr')}</div>`);
function syncNow(){pull().then(status,e=>alertBox(errText(e)))}

/* ---------- অ্যাডমিন প্যানেল ---------- */
let U=[];
views.admin=()=>{if(me.role!='admin')return '';setTimeout(loadAdmin);
  return `<div class="box"><b>অ্যাডমিন প্যানেল</b><div id="as">লোড হচ্ছে…</div></div><div class="box"><b>লিঙ্ক</b><br><small>ইউজার লিঙ্ক</small>${btn('ইউজার লিঙ্ক কপি করুন',"copyLink('')",'pg')}<small>অ্যাডমিন লিঙ্ক</small>${btn('অ্যাডমিন লিঙ্ক কপি করুন',"copyLink('#admin')")}</div><div class="box"><b>সব ইউজারের জন্য নোটিশ</b>${inp('an','নোটিশ লিখুন (খালি রাখলে বন্ধ)','maxlength="300"')}${btn('নোটিশ সেভ করুন','setNotice()','pg')}</div>${inp('au','ইউজার খুঁজুন','oninput="userList()"')}<div id="al"></div>`};
function copyLink(h){const u=location.origin+location.pathname+h;const no=()=>alertBox(u);
  try{navigator.clipboard.writeText(u).then(()=>toast(T2('কপি হয়েছে','Copied')),no)}catch(e){no()}}
async function loadAdmin(){
  try{
    let n;
    if(cloud){
      U=await api('/rest/v1/rpc/admin_users',{method:'POST',body:{}});
      n=(await api('/rest/v1/app_settings?select=notice&id=eq.1'))[0].notice
    }else{
      U=LS.get('a2zUsers',[]).map(u=>({id:u.id,mobile:u.m,name:u.n,role:u.role,active:u.active,ledgers:(LS.get('a2z:'+u.id)||empty()).p.length}));
      n=LS.get('a2zN','')}
    if(!$('al'))return;
    $('an').value=n;$('as').textContent=T2(`মোট ইউজার: ${U.length} · সক্রিয়: ${U.filter(u=>u.active).length}`,`Users: ${U.length} · Active: ${U.filter(u=>u.active).length}`);
    userList()
  }catch(e){if($('as'))$('as').textContent=errText(e)}}
function userList(){const s=$('au').value.toLowerCase();
  $('al').innerHTML=U.map((u,i)=>[u,i]).filter(([u])=>(u.name+u.mobile).toLowerCase().includes(s)).map(([u,i])=>`<div class="box"><div class="row"><span><b>${esc(u.name||'—')}</b><br><small>${esc(u.mobile)} · খাতা: ${+u.ledgers}</small></span><b class="${u.active?'get':'give'}">${u.role=='admin'?'অ্যাডমিন':u.active?'সক্রিয়':'বন্ধ'}</b></div>${u.id===me.id?'':`<div class="two">${btn(u.active?'বন্ধ করুন':'চালু করুন',`toggleUser(${i})`)}${btn('নতুন পিন দিন',`resetPin(${i})`)}</div>`}</div>`).join('')}
function toggleUser(i){const u=U[i];
  pop(`${u.name||u.mobile}: ${u.active?T2('বন্ধ করবেন?','block?'):T2('চালু করবেন?','unblock?')}`,async()=>{
    try{
      if(cloud)await api('/rest/v1/rpc/admin_set_active',{method:'POST',body:{p_user:u.id,p_active:!u.active}});
      else{const a=LS.get('a2zUsers',[]);a.find(x=>x.id===u.id).active=!u.active;LS.set('a2zUsers',a)}
      loadAdmin()
    }catch(e){alertBox(errText(e))}})}
function resetPin(i){const u=U[i],pw=String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000);
  pop(T2(`${u.name||u.mobile}-এর নতুন পিন হবে ${pw}। লিখে রাখুন। বদলাবেন?`,`New PIN for ${u.name||u.mobile} will be ${pw}. Note it down. Change?`),async()=>{
    try{
      if(cloud)await api('/rest/v1/rpc/admin_reset_password',{method:'POST',body:{p_user:u.id,p_password:pw}});
      else{const a=LS.get('a2zUsers',[]);a.find(x=>x.id===u.id).h=await hash(u.mobile+':'+pw);LS.set('a2zUsers',a)}
      toast(T2('নতুন পিন সেট হয়েছে','New PIN set'))
    }catch(e){alertBox(errText(e))}})}
async function setNotice(){const n=$('an').value.trim();
  try{if(cloud)await api('/rest/v1/app_settings?id=eq.1',{method:'PATCH',body:{notice:n}});else LS.set('a2zN',n);toast(T2('সেভ হয়েছে','Saved'))}
  catch(e){alertBox(errText(e))}}

Object.assign(E,{'পিন বদলান':'Change PIN','পুরনো পিন':'Old PIN','নতুন পিন':'New PIN','অ্যাডমিন প্যানেল':'Admin panel','এখনই সিঙ্ক করুন':'Sync now','লগআউট':'Log out','লোড হচ্ছে…':'Loading…','সব ইউজারের জন্য নোটিশ':'Notice to all users','নোটিশ লিখুন (খালি রাখলে বন্ধ)':'Notice (empty = off)','নোটিশ সেভ করুন':'Save notice','ইউজার খুঁজুন':'Search users','অ্যাডমিন':'Admin','ইউজার':'User','সক্রিয়':'Active','বন্ধ':'Blocked','বন্ধ করুন':'Block','চালু করুন':'Unblock','নতুন পিন দিন':'Reset PIN','নগদ টাকা':'Cash','পেমেন্টের মাধ্যম':'Payment method','TrxID (bKash/Nagad হলে)':'TrxID (for bKash/Nagad)','এই খাতার PDF':'PDF of this ledger'});

addEventListener('hashchange',()=>{if(!me)return lockUi();if(location.hash=='#admin'&&me.role=='admin')go('admin')});
Object.assign(E,{'থিম':'Theme','সবুজ':'Green','নীল':'Blue','বেগুনি':'Purple','গোলাপি':'Pink','ডার্ক':'Dark','রাত':'Night','হাই কনট্রাস্ট':'High contrast','লিঙ্ক':'Links','ইউজার লিঙ্ক':'User link','অ্যাডমিন লিঙ্ক':'Admin link','ইউজার লিঙ্ক কপি করুন':'Copy user link','অ্যাডমিন লিঙ্ক কপি করুন':'Copy admin link'});
addEventListener('online',()=>{if(me&&cloud&&ses)pull().catch(()=>{})});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&me&&cloud&&ses)pull().catch(()=>{})});
(async()=>{
  try{CFG=await(await fetch('config.json?t='+Date.now(),{cache:'no-store'})).json();LS.set('a2zCfg',CFG)}
  catch(e){CFG=LS.get('a2zCfg',{})}
  cloud=!!(CFG.supabaseUrl&&CFG.supabaseKey);
  $('lm').value=LS.get('a2zLast')||(LS.get('a2zU')||{}).m||'';
  lockUi();$('lg2').disabled=false;
})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
