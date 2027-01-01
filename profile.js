// A2Z v1.7 : আলাদা প্রোফাইল, সেটিং ও পেমেন্ট পেজ
'use strict';
M.upay='Upay';
const COL={bkash:'#a8336b',nagad:'#d9641e',rocket:'#6b3fa0',upay:'#1d6fb8',bank:'#1f5f8b'};
const BANKS={'Dutch-Bangla Bank (DBBL)':'DBBLBDDH','City Bank':'CIBLBDDH','United Commercial Bank (UCB)':'UCBLBDDH','Islami Bank Bangladesh':'IBBLBDDH','BRAC Bank':'BRAKBDDH','Sonali Bank':'BSONBDDH','Eastern Bank':'EBLDBDDH','Prime Bank':'PRBLBDDH','Pubali Bank':'PUBABDDH','Mutual Trust Bank':'MTBLBDDH','Bank Asia':'BALBBDDH','অন্যান্য ব্যাংক':''};
const FIELDS={holder:'অ্যাকাউন্ট হোল্ডারের নাম',acc:'অ্যাকাউন্ট নম্বর',branch:'শাখা (ব্রাঞ্চ)',routing:'রাউটিং নম্বর',swift:'SWIFT কোড'};
let sec='menu',eb=-1,tmpLogo='';
const DIV={'ঢাকা':'ঢাকা গাজীপুর নারায়ণগঞ্জ নরসিংদী মানিকগঞ্জ মুন্সিগঞ্জ টাঙ্গাইল কিশোরগঞ্জ ফরিদপুর গোপালগঞ্জ মাদারীপুর রাজবাড়ী শরীয়তপুর',
'চট্টগ্রাম':'চট্টগ্রাম কক্সবাজার কুমিল্লা ব্রাহ্মণবাড়িয়া চাঁদপুর ফেনী নোয়াখালী লক্ষ্মীপুর খাগড়াছড়ি রাঙ্গামাটি বান্দরবান',
'রাজশাহী':'রাজশাহী চাঁপাইনবাবগঞ্জ নওগাঁ নাটোর পাবনা সিরাজগঞ্জ বগুড়া জয়পুরহাট',
'খুলনা':'খুলনা বাগেরহাট সাতক্ষীরা যশোর ঝিনাইদহ মাগুরা নড়াইল কুষ্টিয়া চুয়াডাঙ্গা মেহেরপুর',
'বরিশাল':'বরিশাল ভোলা পটুয়াখালী বরগুনা পিরোজপুর ঝালকাঠি',
'সিলেট':'সিলেট মৌলভীবাজার হবিগঞ্জ সুনামগঞ্জ',
'রংপুর':'রংপুর দিনাজপুর ঠাকুরগাঁও পঞ্চগড় নীলফামারী লালমনিরহাট কুড়িগ্রাম গাইবান্ধা',
'ময়মনসিংহ':'ময়মনসিংহ জামালপুর শেরপুর নেত্রকোণা'};
const opts=(a,sel,first)=>`<option value="">${first}</option>`+a.map(n=>`<option value="${n}"${n==sel?' selected':''}>${n}</option>`).join('');
const districts=d=>DIV[d]?DIV[d].split(' '):[];
function pickDiv(d){$('pt').innerHTML=opts(districts(d),'','জেলা বাছুন')}
const open1=k=>{sec=k;eb=-1;tmpLogo='';draw();scrollTo(0,0)};
const back=(to,title)=>`<div class="box row">${btn('← ফিরে যান',`open1('${to}')`,'bk')}<b>${title}</b></div>`;
const prof=()=>D.prof||{};
const okImg=s=>typeof s=='string'&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';
const banks=()=>{if(Array.isArray(D.banks))return D.banks;const s=D.set||{};return s.bank?[{bank:'অন্যান্য ব্যাংক',acc:s.bank,holder:s.n||''}]:[]};
const badge=(img,text,col)=>okImg(img)?`<img class="lg" src="${okImg(img)}" alt="">`:`<span class="lg" style="background:${col}">${esc(text)}</span>`;
const LOGO={bkash:'logos/bkash.png',nagad:'logos/nagad.png',rocket:'logos/rocket.png',upay:'logos/upay.png'};
ico=k=>{const own=okImg((D.set||{})['logo_'+k]);return own||LOGO[k]?`<img class="lg wl" src="${own||LOGO[k]}" alt="${M[k]}">`:badge('',M[k][0],COL[k])};
const bankLogo=x=>!okImg(x.logo)&&x.bank=='City Bank'?'<img class="lg wl" src="logos/city.png" alt="City Bank">':badge(x.logo,String(x.bank||'B')[0],COL.bank);
// ছবি ছোট করে (৯৬px) রাখা হয়
function readImg(file,done){if(!file)return;const u=URL.createObjectURL(file),i=new Image();
  i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const s=Math.min(i.width,i.height);c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,96,96);URL.revokeObjectURL(u);done(c.toDataURL('image/png'))};
  i.onerror=()=>{URL.revokeObjectURL(u);alertBox('ছবিটি পড়া যায়নি')};i.src=u}
const file=(label,fn)=>`<label class="fl">${label}<input type="file" accept="image/*" onchange="${fn}"></label>`;
function hdr(){if(!me)return;$('who_am').textContent=prof().shop||prof().name||me.n||me.m;const p=okImg(prof().photo);$('ab').innerHTML=p?`<img class="av" src="${p}" alt="">`:'👤'}

/* প্রোফাইল */
function profileSec(){const p=prof();return back('menu','প্রোফাইল')+`<div class="box"><div class="row" style="justify-content:flex-start">${badge(p.photo,(p.name||me.n||'A')[0],'#5c7268')}<span><b>${esc(p.name||me.n||me.m)}</b><br><small>${esc(me.m)} · ${me.role=='admin'?'অ্যাডমিন':'ইউজার'}</small></span></div>
${file('প্রোফাইল ছবি','setPhoto(this)')}${inp('pn','আপনার নাম',`value="${esc(p.name||me.n||'')}"`)}${inp('ps','দোকান / ব্যবসার নাম',`value="${esc(p.shop||'')}"`)}<select id="pv" aria-label="বিভাগ" onchange="pickDiv(this.value)">${opts(Object.keys(DIV),p.div,'বিভাগ বাছুন')}</select><select id="pt" aria-label="জেলা">${opts(districts(p.div),p.dist,'জেলা বাছুন')}</select>${inp('pa','গ্রাম / রাস্তা / থানা',`value="${esc(p.addr||'')}"`)}${btn('প্রোফাইল সেভ করুন','saveProf()','pg')}</div>`}
function saveProf(){D.prof={...prof(),name:$('pn').value.trim(),shop:$('ps').value.trim(),addr:$('pa').value.trim(),div:$('pv').value,dist:$('pt').value};save();draw();toast('সেভ হয়েছে')}
function setPhoto(el){readImg(el.files[0],d=>{D.prof={...prof(),photo:d};save();draw()})}

/* পেমেন্ট */
function paySec(){const s=acc(),b=banks();
return back('menu','পেমেন্ট অপশন')+`<div class="two">${Object.entries(M).map(([k,t])=>btn(`${ico(k)}<span>${t}</span><small>${esc(k=='bank'?b.length+' টি':s[k]||'যোগ করা নেই')}</small>`,`open1('pay:${k}')`,'tile')).join('')}</div>`}
function walletSec(k){const s=acc(),t=M[k];
return back('pay',t)+`<div class="box"><div class="row" style="justify-content:center">${ico(k)}</div>${inp('sn','অ্যাকাউন্টের নাম',`value="${esc(s.n||'')}"`)}${inp('wn',t+' নম্বর',`type="tel" value="${esc(s[k]||'')}"`)}${btn('সেভ করুন',`setWallet('${k}')`,'pg')}${file(t+' লোগো বদলান',`setLogo('${k}',this)`)}</div>`}
function setWallet(k){D.set={...acc(),n:$('sn').value.trim(),[k]:$('wn').value.trim()};save();draw();toast('সেভ হয়েছে')}
function bankSec(){const b=banks(),e=b[eb]||{};
return back('pay','ব্যাংক')+`${b.map((x,i)=>`<div class="box"><div class="row" style="justify-content:flex-start">${bankLogo(x)}<b>${esc(x.bank)}</b></div>${Object.entries(FIELDS).filter(([k])=>x[k]).map(([k,t])=>`<div class="row"><small>${t}</small><b>${esc(x[k])}</b></div>`).join('')}<div class="two">${btn('কপি করুন',`copyBank(${i})`)}${btn('WhatsApp',`sendBank(${i})`)}</div><div class="two">${btn('বদলান',`editBank(${i})`)}${btn('মুছুন',`delBank(${i})`)}</div></div>`).join('')}
<div class="box" id="bf"><b>${eb<0?'নতুন ব্যাংক যোগ করুন':'ব্যাংকের তথ্য বদলান'}</b><select id="bn" aria-label="ব্যাংক" onchange="pickBank(this.value)">${Object.keys(BANKS).map(n=>`<option${(e.bank&&(BANKS[e.bank]!==undefined?e.bank:'অন্যান্য ব্যাংক'))==n?' selected':''}>${n}</option>`).join('')}</select>
${inp('bo','ব্যাংকের নাম লিখুন (তালিকায় না থাকলে)',`value="${esc(e.bank&&BANKS[e.bank]===undefined?e.bank:'')}"`)}${Object.entries(FIELDS).map(([k,t])=>inp('b_'+k,t,`value="${esc(e[k]??(k=='swift'?'DBBLBDDH':''))}"`)).join('')}${file('ব্যাংকের লোগো যোগ করুন','readImg(this.files[0],d=>{tmpLogo=d;toast(\'লোগো নেওয়া হয়েছে\')})')}${btn('ব্যাংক সেভ করুন','saveBank()','pg')}${eb<0?'':btn('বাতিল','eb=-1;draw()')}<small>SWIFT কোড বিদেশ থেকে টাকা আনতে লাগে। শাখাভেদে আলাদা হতে পারে, তাই ব্যাংক থেকে মিলিয়ে নিন।</small></div>`}
function setLogo(k,el){readImg(el.files[0],d=>{D.set={...acc(),['logo_'+k]:d};save();draw()})}
function pickBank(n){$('b_swift').value=BANKS[n]||''}
function saveBank(){const other=$('bo').value.trim(),x={bank:other||$('bn').value};for(const k in FIELDS)x[k]=$('b_'+k).value.trim();
  if(other&&x.swift===BANKS[$('bn').value])x.swift='';
  if(!x.holder||!x.acc)return alertBox('হোল্ডারের নাম ও অ্যাকাউন্ট নম্বর লিখুন');
  const b=[...banks()];x.logo=tmpLogo||(b[eb]||{}).logo||'';if(eb<0)b.push(x);else b[eb]=x;D.banks=b;eb=-1;tmpLogo='';save();draw();toast('সেভ হয়েছে')}
function editBank(i){eb=i;tmpLogo='';draw();$('bf').scrollIntoView()}
function delBank(i){ask('এই ব্যাংক অ্যাকাউন্ট মুছবেন?','Delete this bank account?',()=>{const b=[...banks()];b.splice(i,1);D.banks=b;eb=-1;save();draw()})}
const bankText=x=>['ব্যাংক: '+x.bank,...Object.entries(FIELDS).filter(([k])=>x[k]).map(([k,t])=>t+': '+x[k])].join('\n');
function copyBank(i){const t=bankText(banks()[i]),no=()=>alertBox(t);try{navigator.clipboard.writeText(t).then(()=>toast('কপি হয়েছে'),no)}catch(e){no()}}
function sendBank(i){open('https://wa.me/?text='+encodeURIComponent(bankText(banks()[i])),'_blank','noopener')}

/* সেটিং */
function setSec(){return back('menu','সেটিং')+`<div class="box"><b>ভাষা</b>${btn(L=='bn'?'English':'বাংলা','setL()')}</div>
<div class="box"><b>থিম</b><div class="sw">${Object.entries(TH).map(([k,[n,c]])=>btn(`<i style="background:${c}"></i><span>${n}</span>`,`pickT('${k}')`,T==k?'on':'')).join('')}</div></div>
<div class="box"><b>পিন বদলান</b>${inp('op1','পুরনো পিন','type="password"')}${inp('op2','নতুন পিন','type="password"')}${btn('পিন বদলান','changePin()')}</div>
<div class="box"><p id="sy"></p>${cloud?btn('এখনই সিঙ্ক করুন','syncNow()'):''}</div>`}

function menuSec(){const p=prof();return `<div class="box row" style="justify-content:flex-start">${badge(p.photo,(p.name||me.n||'A')[0],'#5c7268')}<span><b>${esc(p.name||me.n||me.m)}</b><br><small>${esc([p.dist,p.div].filter(Boolean).join(', ')||me.m)}</small></span></div>
<div class="two">${[['profile','🧑','প্রোফাইল'],['set','⚙️','সেটিং'],['pay','💳','পেমেন্ট অপশন']].map(([k,i,t])=>btn(`<i>${i}</i><span>${t}</span>`,`open1('${k}')`,'tile')).join('')}${me.role=='admin'?btn('<i>🛡️</i><span>অ্যাডমিন প্যানেল</span>',"go('admin')",'tile'):''}</div>${btn('লগআউট','logout()','pr')}`}
views.acct=()=>(setTimeout(status),sec.startsWith('pay:')?(sec=='pay:bank'?bankSec():walletSec(sec.slice(4))):{menu:menuSec,profile:profileSec,pay:paySec,set:setSec}[sec]());

/* QR কালেক্ট */
views.qr=()=>{const s=acc(),b=banks();return `<div class="box"><input type="hidden" id="w"><div class="w">${Object.entries(M).filter(([k])=>k=='bank'?b.length:s[k]).map(([k,t])=>btn(`${ico(k)}<span>${t}</span>`,`pick('${k}',this)`)).join('')}</div>
${b.length?`<select id="qb" aria-label="ব্যাংক অ্যাকাউন্ট">${b.map((x,i)=>`<option value="${i}">${esc(x.bank)} · ${esc(x.acc)}</option>`).join('')}</select>`:''}${inp('a','টাকার পরিমাণ','inputmode="decimal"')}${btn('QR তৈরি করুন','mkqr()','pg')}<div id="qr"></div><div id="qi" style="text-align:center"></div><small>এটি সাধারণ QR। স্ক্যান করলে নম্বর ও টাকার অঙ্ক দেখাবে, গ্রাহক নিজে টাকা পাঠাবেন।</small></div>${btn('নম্বর ও ব্যাংক যোগ বা বদল করুন',"sec='pay';go('acct')")}`};
function mkqr(){const a=num('a'),k=$('w').value;if(!k||!a)return alertBox('মাধ্যম বাছুন ও টাকা লিখুন');
  let text,info;
  if(k=='bank'){const x=banks()[$('qb').value];text=`Bank: ${x.bank}\nName: ${x.holder||''}\nA/C: ${x.acc}\nRouting: ${x.routing||''}\nAmount: ${a} BDT`;info=`${esc(x.bank)}<br>${esc(x.holder||'')}<br>${esc(x.acc)}`}
  else{const s=acc();text=`${M[k]} ${s[k]} Amount ${a} BDT`;info=`<b>${esc(s.n||'')}</b><br>${M[k]}: ${esc(s[k])}`}
  $('qr').innerHTML='';try{new QRCode($('qr'),{text,width:200,height:200,correctLevel:QRCode.CorrectLevel.L});$('qi').innerHTML=info+`<br>${tk(a)}`}catch(e){alertBox('QR তৈরি হয়নি। ইন্টারনেট দেখুন বা নাম ইংরেজিতে ছোট করে লিখুন।')}}
Object.assign(E,{'← ফিরে যান':'← Back','পেমেন্ট অপশন':'Payment options','গ্রাম / রাস্তা / থানা':'Village / road / thana','ব্যাংক':'Bank','প্রোফাইল':'Profile','পেমেন্ট':'Payment','সেটিং':'Settings','ভাষা':'Language','প্রোফাইল ছবি':'Profile photo','আপনার নাম':'Your name','দোকান / ব্যবসার নাম':'Shop name','ঠিকানা':'Address','প্রোফাইল সেভ করুন':'Save profile','মোবাইল ব্যাংকিং':'Mobile banking','নম্বর সেভ করুন':'Save numbers','ব্যাংক অ্যাকাউন্ট':'Bank accounts','নতুন ব্যাংক যোগ করুন':'Add bank','ব্যাংকের তথ্য বদলান':'Edit bank','ব্যাংকের নাম লিখুন (তালিকায় না থাকলে)':'Bank name (if not listed)','অ্যাকাউন্ট হোল্ডারের নাম':'Account holder name','অ্যাকাউন্ট নম্বর':'Account number','শাখা (ব্রাঞ্চ)':'Branch','রাউটিং নম্বর':'Routing number','SWIFT কোড':'SWIFT code','ব্যাংকের লোগো যোগ করুন':'Add bank logo','ব্যাংক সেভ করুন':'Save bank','কপি করুন':'Copy','বদলান':'Edit','নম্বর ও ব্যাংক যোগ বা বদল করুন':'Add or edit numbers and banks'});
