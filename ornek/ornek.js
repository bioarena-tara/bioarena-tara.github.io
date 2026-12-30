/* BioArena canlı örnekler: gerçek ekranlar, uydurma isimler. Sunucuya hiçbir istek gitmez, hiçbir şey kaydedilmez. */
(function(){
var P=new URLSearchParams(location.search),ne=P.get('ornek');if(!ne)return;
var F0=window.fetch;window.fetch=function(u){if(/script\.google/.test(String(u&&u.url||u))&&ne!=='telefon')return new Promise(function(){});return F0.apply(this,arguments)};
if(window.top!==window)setInterval(function(){document.documentElement.style.scrollbarWidth='none'},500);
/* örnekte yapılan ayar bu cihazdaki gerçek paneli değiştirmesin */
var AN={};try{['btTahta','btTur','btAn','btSes','cy_ad','tsq_g','ba_lv','ilk5'].forEach(function(k){AN[k]=localStorage.getItem(k)});var geri=function(){Object.keys(AN).forEach(function(k){if(localStorage.getItem(k)!==AN[k]){if(AN[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,AN[k])}})};setInterval(geri,400);addEventListener('pagehide',geri)}catch(e){}
var SO=[['Which organ makes bile?',['Stomach','Liver','Heart','Lung'],1],['Where does most absorption happen?',['Mouth','Large intestine','Small intestine','Oesophagus'],2],['Which molecule carries genetic information?',['DNA','Glucose','Starch','Water'],0],['Which enzyme breaks down starch?',['Pepsin','Lipase','Insulin','Amylase'],3],['Where is ATP mainly made?',['Nucleus','Mitochondrion','Ribosome','Cell wall'],1]];
var AD=['Ada Yıldız','Can Demir','Deniz Aksoy','Ece Koral','Mert Tuna','Lara Ergin','Kaan Işık','Zeynep Ulu','Ege Barlas','Defne Sarı'],TUR=20000,SN=10;
function an(){var t=Date.now(),n=Math.floor(t/TUR),b=n*TUR+3000;return{t:t,n:n,i:n%SO.length,bas:b,bit:b+SN*1000,s:SO[n%SO.length]}}
/* ---- öğrenci telefonu, canlı yarışma ---- */
if(ne==='telefon'){var kim='x',cev={},pu=0,sonra={};window.fetch=function(u,o){var q;try{q=JSON.parse(o.body)}catch(e){return F0.apply(this,arguments)}var a=an(),r={};
 if(q.f==='cyKatil'){kim=q.a[2];r={ad:q.a[1]}}
 else if(q.f==='cyCevap'){cev[a.n]=[q.a[3],q.a[4]];r={ok:1}}
 else if(q.f==='cyDurum'){var bi=a.t>=a.bit,z=bi?a.n+1:a.n,g={v:a.n*2+(bi?1:0),n:SO.length,q:{i:z%SO.length,bas:z*TUR+3000,sn:SN,s:SO[z%SO.length][0],o:SO[z%SO.length][1]}};
  if(bi){var c=cev[a.n];if(sonra[a.n]===undefined){var d=c&&c[0]===a.s[2]?1:0,p=d?Math.round(1000-c[1]/SN/2):0;pu+=p;sonra[a.n]=[d,p,pu,d?2:7]}g.r={i:a.i,d:a.s[2],k:AD.length+1,so:{}};g.r.so[kim]=sonra[a.n];g.v=a.n*2+1}
  r={now:a.t,g:g}}
 return Promise.resolve(new Response(JSON.stringify({r:r})))};
 var iz=setInterval(function(){var i=document.getElementById('a');if(i&&!i.value){i.value='Ada Yıldız';clearInterval(iz)}},100);return}
/* ---- uygulama açılınca örnek bilgiler ---- */
var n=0,z=setInterval(function(){if(++n>400)return clearInterval(z);if(typeof run!=='function'||typeof btTahta!=='function')return;clearInterval(z);try{kur()}catch(e){console.error(e)}},50);
function serit(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:8px;transform:translateX(-50%);z-index:99995;background:rgba(10,4,20,.82);color:#FFD968;font:700 12.5px system-ui;padding:6px 13px;border-radius:99px;pointer-events:none;white-space:nowrap';document.body.appendChild(d)}
function kur(){if(P.get('tahta')==='1'){document.documentElement.classList.add('tahta')}else if(P.get('tahta')==='0')document.documentElement.classList.remove('tahta');btTahta();window.yrTur=function(){};
 if(ne==='ogrenci')ogrenci();else ogretmen()}
function bekle(x,ms){return new Promise(function(ok){setTimeout(function(){ok(x)},ms||350)})}
function ogretmen(){var DP=null,OG={'9':['9D','9E','9F'],'10':['10A','10B'],'HZA':['HZA']};
 window.run=function(f){var a=[].slice.call(arguments,2);
  if(f==='teacherHome'){var c=OG[a[0]]||['9D'];return bekle({classes:c.map(function(x){return{sube:x,n:24}}),homeworks:[{id:'o1',ad:'Digestive System Quiz',subeler:c.join(', '),bas:'28.12 08:00',bit:'30.12 22:00',n:10,durum:'Yayında'},{id:'o2',ad:'Cell Respiration',subeler:c[0],bas:'02.01 08:00',bit:'05.01 22:00',n:12,durum:'Taslak'}]})}
  if(f==='todayData')return bekle({bk:'bugün 08:10',list:[{k:'open',p:1,t:'Digestive System Quiz sürüyor',s:'24 öğrenciden 17’si bitirdi',pct:71},{k:'msg',p:2,t:'2 yeni öğrenci mesajı',s:'Ada ve Can cevap bekliyor'},{k:'end',p:3,t:'Enzymes ödevi bitti',s:'Sınıf ortalaması 82'}]});
  if(f==='ozInit'){var l=[];(OG[a[0]]||['9D']).forEach(function(s,j){AD.slice(j*3,j*3+4).forEach(function(x,k){l.push({sube:s,ad:x,no:String(100+j*10+k)})})});return bekle({l:l,son:[]})}
  if(f==='dokCalisma'){var r={};(a[0]||[]).forEach(function(k){r[k.k]=SO.concat(SO).map(function(q){return{q:q[0],o:q[1],a:q[2],e:'The right answer is '+q[1][q[2]]+'.'}})});return bekle(r)}
  if(f==='dersProg'){if(a[0])DP=a[0];else if(!DP){DP={p:{},k:{'10A':'10:energy'}};DP.p[new Date().getDay()]={1:'9D',3:'10A',6:'9F'}}return bekle({p:DP.p,k:DP.k,s:['HZA','9D','9E','9F','10A','10B','10İ','10J','10K']})}
  if(f==='ilk5Veri'){var v={};(a[0]||[]).forEach(function(c){v[c]=/^10/.test(c)?{k:{},e:{}}:{k:{'9:enzymes':[42,90],'9:carbs':[60,95],'9:inorganic':[70,92]},e:{}}});return bekle(v)}
  if(f==='yrAc')return bekle({l:[{id:'tahtamod',q:'Tahtada yansıma oluyor, ne yapmalıyım?',a:'Üst çubuktaki Tahta modu’na bas.',s:[['#hdrTh','Tahta modu’na bas']]},{id:'rapor',q:'Ödev sonuçlarını nerede görürüm?',a:'Diğer araçlar’da Raporlar’a bas.',s:[['#vLevel .grid3','Önce sınıf düzeyine bas'],['.kpt|Diğer araçlar','Diğer araçlar’ı aç'],['.tool|Raporlar','Raporlar’a bas']]}],ist:[],os:[['Şifremi nasıl değiştiririm?',4]]});
  if(f==='yrSor')return bekle({d:'ok',a:'Bu bir örnek ekran. Gerçek panelde sorunu burada yanıtlarım.',s:[]});
  if(/^(lockAlerts|teacherMessages|introLeft|onSayi|yrSay|zmBadge|teacherCheck|dokInit|dokKutu)/.test(f))return new Promise(function(){});
  return new Promise(function(o,no){setTimeout(function(){no(new Error('Bu bir örnek ekran, burada gerçek bilgi yok.'))},400)})};
 T.token='ornek';T.level='9';['hdrHome','hdrOut'].forEach(function(i){document.getElementById(i).classList.remove('hide')});window.logout=function(){show('vLevel')};
 if(ne==='yarisma')return yarisma();serit('Örnek ekran · isimler uydurma · dokunup gezebilirsin');show('vLevel')}
function yarisma(){var P2={},h;AD.forEach(function(x,j){P2[j]={k:j,ad:x,p:3000-j*230,n:4,s:0,d:1}});CYH=h={snf:'9D',pin:'00000',hk:'o',mev:AD.length,S:SO.map(function(q){return{s:q[0],o:q[1],a:q[2]}}),i:0,sira:-1,st:'ornek',P:P2,l:AD.map(function(x,j){return['i'+j,x,j]}),c:{},sn:SN,z:[],off:0,dur:0};window.cyDon=window.cyTik=window.cyBitir=function(){};window.cyKap=function(){};window.cyDur=function(){};cySes.cal=cySes.vur=function(){};cyPen();var ek='';
 setInterval(function(){var a=an(),e;h.i=a.i;if(a.t<a.bas){var g=Math.ceil((a.bas-a.t)/1000);if(ek!=='g'+a.n+g){ek='g'+a.n+g;h.c={};document.getElementById('cyT').innerHTML=cyUst('Question '+(a.i+1)+' / '+SO.length)+'<div style="flex:1;display:flex;align-items:center;justify-content:center"><div style="font-size:42vh;line-height:1;font-weight:900;color:#FFD52E;text-shadow:0 12px 0 #B36B00;animation:cyPop .45s both">'+g+'</div></div>'}return}
  if(a.t<a.bit){if(ek!=='s'+a.n){ek='s'+a.n;cyEkran()}var k=(a.bit-a.t)/1000;if(e=document.getElementById('cyB'))e.style.width=k/SN*100+'%';if(e=document.getElementById('cyZ'))e.textContent=Math.ceil(k);if(e=document.getElementById('cyC'))e.textContent='✋ '+Math.min(AD.length,Math.floor((SN-k)*1.4))+' / '+AD.length+' answered';return}
  if(ek!=='r'+a.n){ek='r'+a.n;h.c={};h.l.forEach(function(x,j){var d=(j*7+a.n)%4!==0;h.c[x[0]]=[d?a.s[2]:(a.s[2]+1+j)%4,900];if(d)P2[j].p+=500+(j*53+a.n*31)%450});cySonuc()}
  if(e=document.getElementById('cyG'))e.style.width=Math.max(0,((a.n+1)*TUR-a.t)/(TUR-3000-SN*1000)*100)+'%'},100)}
function ogrenci(){var G=function(d){return new Date(Date.now()+d*864e5).toISOString()},ev={me:{ad:'Ada Yıldız',sube:'10A',level:'10'},credits:1240,title:{name:'Enzyme Expert',idx:2,step:500,names:['Cell Rookie','Enzyme Expert','DNA Detective','Gene Master','Bio Legend'],next:1500},rulesAt:'01.10.2026',homeworks:[{id:'a',ad:'Digestive System Quiz',state:'open',n:5,bit:G(2)},{id:'b',ad:'Cell Respiration',state:'done',n:10,score:85},{id:'c',ad:'Enzymes',state:'upcoming',n:8,bas:G(3),bit:G(6)}]},i=0,dg=0,ce=[];
 window.google={script:{run:new Proxy({},{get:function(){return function(){return window.google.script.run}}})}};
 window.run=function(f,a,ok){if(f==='studentHome')return setTimeout(function(){ok(ev)},300);if(f==='studentInbox')return setTimeout(function(){ok({unread:1,items:[{key:'1',type:'reply',title:'Öğretmeninin yanıtı',text:'Çok güzel bir soru Ada! Safra, karaciğerde üretilir ve safra kesesinde depolanır.',at:'28.12.2026 17:40',read:false}]})},300);
  if(f==='yrAc')return setTimeout(function(){ok({kal:5,l:[{id:'sifredegis',q:'Şifremi nasıl değiştiririm?',a:'Sağ üstteki Diğer’e, sonra Change password’e bas.',s:[['#mnB','Diğer’e bas'],['#s5 .tbtns .ib|Change password','Buraya bas']]},{id:'odevnerede',q:'Ödevime nasıl başlarım?',a:'Yeşil Start tuşuna bas.',s:[['.hw .btn|Start','Yeşil Start tuşuna bas']]}]})},300);
  if(f==='yrSor')return setTimeout(function(){ok({d:'disi',kal:5,a:'Bu soru uygulama kullanımıyla ilgili değil. Hâlâ 5 hakkın var, soru sorabilirsin.'})},400)};
 S.token='ornek';S.exp=Date.now()+9e9;S.home=ev;
 function sor(){var q=SO[i];S.hw={id:'a',ad:'Digestive System Quiz'};S.ex={max:2,used:0,cost:10};renderQ({i:i+1,n:SO.length,points:20,gold:i===2,remaining:60,time:60,type:'mcq',question:q[0],options:q[1]});window.onbeforeunload=null}
 function bit(){showResult({score:dg*20,status:'Tamam',C:dg,W:SO.length-dg,B:0,P:0,credit:dg*10-(SO.length-dg)*5,credits:1240+dg*10-(SO.length-dg)*5,title:{name:'Enzyme Expert'},weak:dg<5?['Digestion']:[],open:true,review:SO.map(function(q,j){return{i:j+1,r:ce[j]===q[2]?'C':'W',got:ce[j]===q[2]?20:0,points:20,type:'mcq',question:q[0],options:q[1],correct:q[2],your:ce[j]}})},'Digestive System Quiz')}
 window.openHw=function(){i=0;dg=0;ce=[];sor()};window.openResult=function(){dg=4;ce=SO.map(function(q,j){return j===3?0:q[2]});bit()};window.send=function(v){stopQTimer();ce[i]=v;if(v===SO[i][2])dg++;S.busy=true;setTimeout(function(){S.busy=false;if(++i<SO.length)sor();else bit()},350)};window.logout=function(){renderHome()};window.showHome=function(){stopQTimer();renderHome()};
 serit('Örnek ekran · Start’a bas, ödevi çöz');renderHome()}
})();
