// GastroCase oyun akışı. Durum S içindedir; ciz() ekranı S'den üretir.
{
const $=q=>document.querySelector(q), pano=$('#pano');
const BOS=()=>({g:'tanitim',id:null,ac:{h:[],m:[],t:[]},on:[],mo:0,sec:[],adim:'h',kn:0,yan:[],denge:0,sinav:null,rot:null});
let S=BOS(), kayit={}, ses=false;
try{kayit=JSON.parse(localStorage.getItem('gastrovaka1')||'{}')||{}}catch{}
const sakla=()=>{try{localStorage.setItem('gastrovaka1',JSON.stringify(kayit))}catch{}};
// Karne (js/karne.js): her deneme bu cihazda ayrıca saklanır, öğrenci karne dosyasını indirip hocasına gönderir.
const duz=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,160);
const uzun=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,600);
function denemeOzet(v){const p=puanla(v);return{tur:'vaka',vakaId:v.id,vakaAd:duz(v.tani),rot:v.rot,puan:p,
 kararlar:v.k.map((k,i)=>{const y=S.yan[i];return{s:duz(k.s),y:y?duz(k.o?k.o[y.i][0]:y.d+' '+k.birim):'',ok:!!(y&&y.ok)}}),
 atlanan:['h','m','t'].flatMap(b=>v[b].filter((x,i)=>x[2]>0&&(b==='m'?!mDurum(v,i):!S.ac[b].includes(i))).map(x=>duz(x[0]))).slice(0,30),
 gereksiz:v.t.filter((x,i)=>x[2]<0&&S.ac.t.includes(i)).map(x=>duz(x[0])).slice(0,30),
 kesinti:dokum(v).map(x=>({b:x.b,tur:x.tur,ne:duz(x.ne),sec:duz(x.sec),p:Math.round(x.p*10)/10,neden:uzun(x.neden)}))}}
function sinavOzet(){const s=S.sinav,d=s.y.filter(y=>y&&y.ok).length;return{tur:'sinav',vakaId:'sinav',vakaAd:(s.banka?'Soru bankası, ':'')+s.q.length+(s.banka?' soru':' soruluk sınav'),rot:'karma',
 puan:{top:Math.round(100*d/s.q.length),dogru:d,soru:s.q.length},
 kararlar:s.q.map(([id,ki],i)=>{const k=VAKA.find(v=>v.id===id).k[ki],y=s.y[i],ok=!!(y&&y.ok);return{v:id,s:duz(k.s),y:y?duz(k.o?k.o[y.i][0]:y.d+' '+k.birim):'',ok,
  dogru:ok?'':duz(k.o?k.o.find(x=>x[1])[0]:k.doz.join('-')+' '+k.birim),neden:ok||!y?'':uzun(k.o?k.o[y.i][2]+' '+k.o.find(x=>x[1])[2]:k.no),p:ok?0:Math.round(1000/s.q.length)/10}})}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const vk=()=>VAKA.find(v=>v.id===S.id), rotAd=r=>ROT.find(x=>x[0]===r)[1];
const ADIM=[['h','Öykü'],['m','Muayene'],['t','Tetkik'],['k','Karar'],['s','Sonuç']];
const RUTBE=[[0,'Yeni asistan'],[400,'Nöbetçi asistan'],[1300,'Kıdemli asistan'],[2300,'Başasistan'],[3300,'Uzman']];
const toplam=()=>VAKA.reduce((a,v)=>a+(kayit[v.id]||0),0), cozulen=l=>l.filter(v=>v.id in kayit).length;
// Seçenek sırası: her soru için sabit, konumdan ipucu vermeyen karıştırma
const sira=(k,ek)=>k.o.map((_,i)=>i).sort((a,b)=>tohum(k.o[a][0]+ek)-tohum(k.o[b][0]+ek));
function tohum(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822507);return(h^h>>>13)>>>0}
const karistir=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hal=d=>d>=75?['Dengeli','#7fe0b8']:d>=50?['İzlem gerekiyor','#f2c744']:d>=25?['Kritik','#ff9a5c']:['Kötüleşiyor','#ff6b62'];
const dengeOynat=n=>S.denge=Math.max(5,Math.min(100,S.denge+n));
const trSes=()=>self.speechSynthesis?.getVoices().find(v=>v.lang.startsWith('tr'));
function soyle(t){const p=$('#soz');p.hidden=!t;p.textContent=t||'';if(ses&&t&&trSes()){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.voice=trSes();speechSynthesis.speak(u)}}
const alt=`<footer class="kucuk"><p>Eğitim amaçlıdır. Hastalar kurgudur; içerik uzman denetiminden geçmemiştir ve klinik kararın yerini tutmaz.</p><p>© 2026 Prof. Dr. Remzi Adnan Akdoğan, RTEÜ Tıp Fakültesi Gastroenteroloji Bilim Dalı. Tüm hakları saklıdır. İçerik ve yazılım izinsiz kopyalanamaz, çoğaltılamaz ve dağıtılamaz.</p></footer>`;
const anaD='<button data-e="ev">Ana ekran</button>';

// --- Giriş: yerel profil (sunucu yok; bilgiler yalnız bu cihazda), tema, müzik ---
const oku=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},yazK=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
// Gelişim: soru başına son yanıt (S_K) ve vaka bölüm puanları (B_K), yalnız bu cihazda.
const S_K='gastrocase-soru',B_K='gastrocase-bolum',N_K='gastrocase-not';
function soruYaz(id,ki,ok){const o=oku(S_K,{}),a=id+':'+ki,x=o[a]||[0,0,0,0];o[a]=[x[0]+(ok?1:0),x[1]+(ok?0:1),ok?1:0,Date.now()];yazK(S_K,o)}
const bolumYaz=(id,p)=>{const l=oku(B_K,[]);l.push({id,h:p.h,m:p.m,t:p.t,k:p.k});yazK(B_K,l.slice(-500))};
const TUMSORU=VAKA.flatMap(v=>v.k.map((_,i)=>({a:v.id+':'+i,id:v.id,i,rot:v.rot,lvl:v.lvl})));
const LVL={1:'Temel',2:'Orta',3:'İleri'},BDUR={hepsi:'Tümü',yeni:'Çözmediklerim',yanlis:'Yanlışlarım'};
const suz=(f,o=oku(S_K,{}))=>TUMSORU.filter(q=>(!f.rot||q.rot===f.rot)&&(!f.lvl||q.lvl===+f.lvl)&&(f.dur==='hepsi'||(f.dur==='yeni'?!o[q.a]:o[q.a]&&!o[q.a][2])));
// Özgün çizgi simgeler (24x24)
const cz=d=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SIM={
 nobet:'<path d="M6 18v-6a6 6 0 0 1 12 0v6M4 21h16v-3H4zM12 2v2M3.5 5.5 5 7M20.5 5.5 19 7M12 10v4M10 12h4"/>',
 servis:'<path d="M3 6v13M3 15h18v4M21 15v-2a4 4 0 0 0-4-4h-6v6"/><circle cx="7" cy="11.5" r="2"/>',
 kons:'<path d="M3 5h11v8H8l-3 3v-3H3zM17 9h4v8h-2v3l-3-3h-5v-1.5"/>',
 pol:'<path d="M6 3H4v5a4.5 4.5 0 0 0 9 0V3h-2M8.500 12.500V15a5 5 0 0 0 10 0v-2"/><circle cx="18.500" cy="11" r="2"/>',
 endo:'<path d="M4 4h5v4H4zM6.500 8v5a4 4 0 0 0 8 0V9a3 3 0 0 1 6 0v6"/><circle cx="20.500" cy="17.500" r="2"/><path d="M20.500 21.500v.5M17.500 20l-.5.500"/>',
 hep:'<path d="M3 9c0-3 3-4 7-4h8c2.500 0 3.500 1.500 3 3.500-.8 3-4 4-6.500 5-2 .8-3 4.500-6 5.500C5 20 3 14 3 9zM12 5c0 3 .5 6 2 8.500"/>',
 ibh:'<path d="M5 20V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2v3M9 9h5a1.750 1.750 0 0 1 0 3.500h-4a1.750 1.750 0 0 0 0 3.500h2"/>',
 pb:'<path d="M9 3c0 3-4 4-4 8a4 4 0 0 0 8 0c0-3-2-3.500-2-5M11 6c3 0 5 2 5 6v9M16 16c2 0 3.500-.5 5-2"/>',
 kyb:'<path d="M3 4h18v13H3zM8 21h8M12 17v4M6 11h3l1.500-3.500 3 6L15 11h3"/>',
 tx:'<path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4M12 9v6M9 12h6"/>',
 banka:'<path d="M4 5h12v14H4zM8 19v2h12V8h-4"/><path d="M8 9.500a2 2 0 1 1 2.700 1.900c-.5.200-.7.600-.7 1.100M10 15.500v.01"/>',
 sinav:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9 2h6M12 2v3"/>',
 arsiv:'<path d="M3 5h18v4H3zM5 9v11h14V9M10 13h4"/>',
 defter:'<path d="M4 20V4M4 20h16M8 16l3.500-4 3 2.500L20 8M16 8h4v4"/>',
 karne:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16l1.500 1.500L14 14.500"/>',
 kitap:'<path d="M4 4h4v16H4zM8 6h4v14H8zM13.500 6.500l3.800-1L21 19l-3.800 1z"/>',
 kural:'<path d="M9 18h6M10 21h4M8.500 15C6.500 13.500 5.500 11.500 5.500 9a6.500 6.500 0 0 1 13 0c0 2.500-1 4.500-3 6z"/>'
};
const ARAC=[['banka','Soru bankası','Konu ve zorluğa göre soru çözün'],['sinav','10 soruluk sınav','Karışık, hızlı deneme'],['defter','Gelişim defteri','Yanlışlar ve zayıf konular'],['kitap','Kitaplık','Kılavuzlar ve yayınlar'],['arsiv','Vaka arşivi','Bütün hastalar'],['karne','Karnem','Rotasyon ortalamaları'],['kural','Altın kurallar','Akılda kalacaklar']];
// Rütbe rozeti: beş kademe, her kademede bir taç yaprağı daha dolar
const rozet=i=>`<svg class="rozet" viewBox="0 0 64 64" width="72" height="72" aria-hidden="true">${[0,1,2,3,4].map(n=>`<ellipse cx="32" cy="13" rx="8" ry="11" transform="rotate(${n*72} 32 32)" class="${n<=i?'dolu':''}"/>`).join('')}<circle cx="32" cy="32" r="13"/><text x="32" y="38" text-anchor="middle">${i+1}</text></svg>`;
let PROF=oku('gastrocase-profil',null);
const ROLAD={misafir:'Misafir',asistan:'Asistan',uzman:'Uzman / Öğretim üyesi',yonetici:'Yönetici'};
const ROLLER=[['asistan','Asistan','Vakaları çözün, puan dökümünüzü ve karnenizi görün.','<path d="M7 3h7l5 5v13H7z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 13h6M10 17h6M10 9h3" stroke="currentColor" stroke-width="2"/>'],
 ['uzman','Uzman / Öğretim üyesi','Vakaları çözün, inceleyin; onay, revizyon ya da hata notu bırakın.','<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 17v3M13.5 18.5h3" stroke="currentColor" stroke-width="2"/>'],
 ['yonetici','Yönetici','Öğrencilerin karne dosyalarını ve uzman notlarını tabloda toplayın.','<path d="M3 7h7l2 2h9v11H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 15h8" stroke="currentColor" stroke-width="2"/>']];
const ikon=d=>`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">${d}</svg>`;
function temaUygula(t){const r=document.documentElement;if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme}
let TEMA=oku('gastrocase-tema','oto');temaUygula(TEMA);
// Müzik: telifsiz, tarayıcıda üretilen yumuşak bir arka plan sesi (varsayılan kapalı).
const Muzik={c:null,ana:null,z:null,n:0,acik:false,ses:oku('gastrocase-ses',.35),
 baslat(){if(this.acik)return;const A=self.AudioContext||self.webkitAudioContext;if(!A)return;this.c=this.c||new A();this.c.resume?.();
  this.ana=this.c.createGain();this.ana.gain.value=this.ses*.25;const f=this.c.createBiquadFilter();f.type='lowpass';f.frequency.value=1400;this.ana.connect(f);f.connect(this.c.destination);
  this.acik=true;this.n=0;const ak=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9]];
  const nota=(fr,t0,sure,tur,v)=>{const o=this.c.createOscillator(),g=this.c.createGain();o.type=tur;o.frequency.value=fr;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+sure*.3);g.gain.linearRampToValueAtTime(0,t0+sure);o.connect(g);g.connect(this.ana);o.start(t0);o.stop(t0+sure+.05)};
  const adim=()=>{if(!this.acik)return;const t=this.c.currentTime+.05,a=ak[this.n++%4];a.forEach(fr=>nota(fr,t,4.4,'sine',.18));a.concat(a.map(x=>x*2)).forEach((fr,i)=>nota(fr*2,t+i*.66,.6,'triangle',.05))};
  adim();this.z=setInterval(adim,4000)},
 durdur(){this.acik=false;clearInterval(this.z);if(this.ana){const a=this.ana;a.gain.linearRampToValueAtTime(0,this.c.currentTime+.4);setTimeout(()=>a.disconnect(),600)}},
 ayarla(v){this.ses=v;yazK('gastrocase-ses',v);if(this.ana)this.ana.gain.value=v*.25}};
// CSV (Excel için ; ayırıcı) ve dosya indirme
const csvH=v=>{let x=String(v??'');if(/^[=+\-@\t\r]/.test(x))x="'"+x;return/[;"\n\r]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};
const csv=L=>'\ufeff'+L.map(r=>r.map(csvH).join(';')).join('\r\n');
function indir(ad,metin){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([metin],{type:'text/csv'}));a.download=ad;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function csvOku(t){t=t.replace(/^\ufeff/,'');const R=[];let r=[],h='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
 if(q){if(c==='"'){if(t[i+1]==='"'){h+='"';i++}else q=false}else h+=c}else if(c==='"')q=true;else if(c===';'){r.push(h);h=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(h);R.push(r);r=[];h=''}else h+=c}
 if(h||r.length){r.push(h);R.push(r)}return R.map(r=>r.map(x=>x.replace(/^'(?=[=+\-@])/,'')))}
const dosyaAdi=s=>String(s||'kullanici').toLocaleLowerCase('tr').replace(/[^a-z0-9ğüşıöç-]+/g,'-').slice(0,40);
async function ozet(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('gastrocase:'+t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{let h=0;for(const c of'gastrocase:'+t)h=Math.imul(h^c.charCodeAt(0),16777619);return'f'+(h>>>0).toString(16)}}
// Uzman incelemeleri ve yönetici tablosu
const INC='gastrocase-inceleme',YON='gastrocase-yonetim';
const INTUR={onay:'Onay',revizyon:'Revizyon isteği',hata:'Hata bildirimi'};


// Şık türü: z zararlı (seçilmemeli), g gereksiz, boş düz yanlış. Ceza puanı ve hastanın durumuna etkisi türe göre.
const TUR={z:['Zararlı seçim.','Bu hastada seçilmemeli.','Seçilmemeli'],g:['Gereksiz seçim.','Bu hastada katkısı yok.','Gereksiz']};
const KCEZA={z:5,g:2,'':0},TCEZA={z:7,g:3,'':5},DENGE={z:-22,g:-8,'':-14};
// Muayene: S.on öncelik verilen, S.ac.m açılan sistemler. 2 öncelikle bakıldı, 1 sonradan bakıldı, 0 bakılmadı. Bakılan hiçbir sistem puan götürmez.
const mDurum=(v,i)=>{const e=MUAYENE.plan(v).es[i];return e.some(k=>S.on.includes(k)&&S.ac.m.includes(k))?2:e.some(k=>S.ac.m.includes(k))?1:0};
const mPuan=v=>{const k=v.m.map((x,i)=>i).filter(i=>v.m[i][2]>0);return Math.round(15*k.reduce((a,i)=>a+mDurum(v,i)/2,0)/k.length)};
function puanla(v){
 const oran=(l,a)=>{const k=l.map((x,i)=>[x[2],i]).filter(x=>x[0]>0);return k.filter(x=>a.includes(x[1])).length/k.length};
 const bos=(l,a)=>a.filter(i=>l[i][2]===0).length, zarar=S.ac.t.filter(i=>v.t[i][2]<0).reduce((a,i)=>a+TCEZA[v.t[i][3]||''],0);
 const kc=S.yan.reduce((a,y,n)=>a+(y&&!y.ok&&v.k[n].o?KCEZA[v.k[n].o[y.i][3]||'']:0),0);
 const h=Math.max(0,Math.round(15*oran(v.h,S.ac.h))-bos(v.h,S.ac.h)),m=mPuan(v);
 const t=Math.max(0,Math.round(25*oran(v.t,S.ac.t))-zarar),k=Math.max(0,Math.round(45*S.yan.filter(y=>y.ok).length/v.k.length)-kc);
 return{h,m,t,k,top:h+m+t+k};
}
// Puan dökümü: kesilen her puan, nedeni ve doğru yaklaşımla. Bölüm puanı yuvarlanır ve 0'ın altına inmez.
const sayi=n=>(Math.round(n*10)/10).toLocaleString('tr-TR');
function dokum(v){
 const K=[],kis=s=>String(s).replace(/<[^>]*>/g,'');
 for(const[b,ad,tam]of[['h','Öykü',15]]){const nk=v[b].filter(x=>x[2]>0).length;
  v[b].forEach((x,i)=>{const ac=S.ac[b].includes(i);
   if(x[2]>0&&!ac)K.push({b:ad,tur:'atla',ne:x[0],p:tam/nk,neden:`Kilit soru sorulmadı. Bulgu: ${x[1]}`});
   if(x[2]===0&&ac)K.push({b:ad,tur:'g',ne:x[0],p:1,neden:'Bu hastada kararı değiştirmeyen soru; her biri 1 puan götürür.'})})}
 const mk=v.m.filter(x=>x[2]>0).length,mp=MUAYENE.plan(v);
 v.m.forEach((x,i)=>{if(!(x[2]>0))return;const d=mDurum(v,i);if(d===2)return;const sa=mp.es[i].map(k=>MUAYENE.S.find(z=>z[0]===k)[1]).join(' / ');
  K.push({b:'Muayene',tur:d?'gec':'atla',ne:x[0],p:15/mk/(d?2:1),neden:`${d?'Muayene edildi ama öncelik verilmedi':'Muayene edilmedi'} (${sa}). Bulgu: ${x[1]}`})});
 const nt=v.t.filter(x=>x[2]>0).length;
 v.t.forEach((x,i)=>{const ac=S.ac.t.includes(i);
  if(x[2]>0&&!ac)K.push({b:'Tetkik',tur:'atla',ne:x[0],p:25/nt,neden:`Gerekli tetkik istenmedi. Sonucu: ${x[1]}`});
  if(x[2]<0&&ac)K.push({b:'Tetkik',tur:x[3]||'g',ne:x[0],p:TCEZA[x[3]||''],neden:`${x[3]==='z'?'Zararlı istem':'Gereksiz istem'}. ${x[1]}`})});
 v.k.forEach((k,n)=>{const y=S.yan[n];if(!y||y.ok)return;const pay=45/v.k.length;
  if(k.o){const o=k.o[y.i],d=k.o.find(x=>x[1]);K.push({b:'Karar',tur:o[3]||'yanlis',ne:kis(k.s),sec:o[0],p:pay+KCEZA[o[3]||''],neden:`${o[2]} Doğrusu: ${d[0]}. ${d[2]}`})}
  else K.push({b:'Karar',tur:'yanlis',ne:kis(k.s),sec:`${y.d} ${k.birim}`,p:pay,neden:k.no})});
 return K;
}
// Rastlantısal bulgu geri bildirimi (puanı etkilemez)
function rastHtml(v){const r=MUAYENE.rast(v);if(!r)return'';const g=S.ac.m.includes(r.k),ad=MUAYENE.S.find(x=>x[0]===r.k)[1];
 return`<div class="rast"><h3>Rastlantısal bulgu</h3><p><b>${g?'Bu bulgu muayenenizde vardı.':'Bu bulgu gözden kaçtı.'}</b> ${ad}: ${r.bulgu}</p><p>${r.anlam}</p><p class="kucuk">${g?'Asıl tanıyla ilgisi yok, puanı etkilemez. Fark ettiniz mi?':'Bu sistem muayene edilmedi. Puanı etkilemez; tam sistemik muayenenin neden gerekli olduğunu gösterir.'}</p></div>`}
const KTUR={atla:'Atlandı',gec:'Öncelik verilmedi',g:'Gereksiz',z:'Zararlı',yanlis:'Yanlış'};
function dokumHtml(v,p){const K=dokum(v);
 if(!K.length)return'<div class="dokum"><h3>Puan dökümü</h3><p>Hiç puan kesilmedi.</p></div>';
 const bol=[['Öykü',p.h,15],['Muayene',p.m,15],['Tetkik',p.t,25],['Karar',p.k,45]];
 return`<div class="dokum"><h3>Puan dökümü: neden puan kesildi?</h3>${bol.map(([ad,al,tam])=>{const l=K.filter(x=>x.b===ad);if(!l.length)return'';const ham=l.reduce((a,x)=>a+x.p,0);
  return`<h4>${ad}: ${al}/${tam}${tam-ham<0?' (bölüm puanı 0’ın altına inmez)':''}</h4><ul>${l.map(x=>`<li class="k-${x.tur}"><b class="eksi">−${sayi(x.p)}</b> <span class="etk">${KTUR[x.tur]}</span> ${esc(x.ne)}${x.sec?`<br><span class="kucuk">Seçiminiz: ${esc(x.sec)}</span>`:''}<br><span class="kucuk">${x.neden}</span></li>`).join('')}</ul>`}).join('')}
 <p class="toplam">Toplam: 100 − ${100-p.top} = <b>${p.top}</b></p><p class="kucuk">Kilit soru, muayene ve gerekli tetkikin payı bölümün tam puanının kilit öğe sayısına bölünmesidir; öncelik verilmeden bakılan kilit muayene payının yarısını alır, tam sistemik muayene yapmak puan götürmez; yanlış karar ${sayi(45/v.k.length)} puan, zararlı şık ek 5, gereksiz şık ek 2 puan götürür. Bölüm puanları tam sayıya yuvarlanır.</p></div>`}
function soruHtml(k,y,ek){
 let o='';
 if(k.o)o='<div class="liste">'+sira(k,ek).map(i=>{const x=k.o[i],c=y?(x[1]?'dogru':(y.i===i?'yanlis ':'')+(x[3]?'tuz '+x[3]:'')):'';return`<button class="${c}" data-e="yanit" data-i="${i}" ${y?'disabled':''}>${x[0]}${y&&!x[1]&&x[3]?`<small class="etiket ${x[3]}">${TUR[x[3]][2]}</small>`:''}</button>`}).join('')+'</div>';
 else o=y?`<p>Yanıtınız: <b>${esc(y.d)} ${k.birim}</b></p>`:`<form class="doz"><input id="doz" inputmode="decimal" autocomplete="off" aria-label="Yanıt (${k.birim})" required><b>${k.birim}</b><button class="ana">Onayla</button></form><p class="kucuk" id="dozuyari" role="alert"></p>`;
 if(y){const g=k.o?(k.o[y.i][1]?k.o[y.i][2]:k.o[y.i][2]+' Doğrusu: '+k.o.find(x=>x[1])[2]):y.ok?k.ok.replace(/^Doğru( aralık)?: /,(m,a)=>a?'Aralık: ':''):k.no;
  const tu=!y.ok&&k.o?k.o[y.i][3]:'';
  o+=tu?`<div class="geri ${tu}" role="alert"><b class="${tu==='z'?'k':'u'}">${TUR[tu][0]}</b> <b>${TUR[tu][1]}</b> ${g}</div>`:`<div class="geri" role="status"><b class="${y.ok?'i':'k'}">${y.ok?'Doğru.':'Yanlış.'}</b> ${g}</div>`}
 return`<h3>${k.s}</h3>${o}`;
}
const G={
tanitim:()=>`<h1>GastroCase</h1><p>${VAKA.length} sanal hasta, ${ROT.length} rotasyon. Hastayla konuşun, muayene edin, tetkik isteyin, dozu hesaplayın, kararınızı verin.</p><button class="ana" data-e="kapi">Kliniğe girin</button><p class="kucuk">Asistan hekimler için gastroenteroloji ve hepatoloji simülatörü. Hastalar kurgudur.</p>`,
giris(){const f=S.form,yuk=self.GVUygulama&&!self.GVUygulama.ayrik;
 const form=!f?'':f==='asistan'?`<form class="rolform" data-f="asistan"><h3>Asistan girişi</h3><label>Ad soyad<input id="fAd" maxlength="100" autocomplete="name" value="${esc(PROF?.rol==='asistan'?PROF.ad||'':'')}"></label><label>Öğrenci / asistan no (isteğe bağlı)<input id="fNo" maxlength="30" inputmode="numeric" autocomplete="off" value="${esc(PROF?.rol==='asistan'?PROF.no||'':'')}"></label><div class="sira"><button class="ana">Kliniğe gir</button><button type="button" data-e="formkapat">Vazgeç</button></div></form>`
  :f==='uzman'?`<form class="rolform" data-f="uzman"><h3>Uzman / öğretim üyesi girişi</h3><label>Unvan ve ad soyad<input id="fAd" maxlength="100" required autocomplete="name" placeholder="Örneğin Doç. Dr. Ad Soyad" value="${esc(PROF?.rol==='uzman'?PROF.ad||'':'')}"></label><div class="sira"><button class="ana">Kliniğe gir</button><button type="button" data-e="formkapat">Vazgeç</button></div></form>`
  :`<form class="rolform" data-f="yonetici"><h3>Yönetici girişi</h3>${localStorage.getItem('gastrocase-pin')?'<label>PIN<input id="fPin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" required></label>':'<label>Bu cihaz için PIN belirleyin (isteğe bağlı)<input id="fPin" type="password" inputmode="numeric" autocomplete="new-password" maxlength="12"></label>'}<p class="kucuk">PIN yalnız bu cihazdaki paneli kapatır; gerçek bir güvenlik önlemi değildir. Veriler sunucuya gitmez.</p><p class="kucuk" id="fUyari" role="alert"></p><div class="sira"><button class="ana">Panele gir</button><button type="button" data-e="formkapat">Vazgeç</button></div></form>`;
 return`<div class="kapi"><div class="kapi-sol"><h1>GastroCase</h1><p>Sanal gastroenteroloji vaka simülatörü</p>
 <div class="baglar"><button class="bag" data-e="misafir">Misafir olarak dene</button>${yuk?'<button class="bag" data-e="yukle">Uygulamayı yükle</button>':''}</div><p class="kucuk" id="yukleIpucu" hidden></p>
 <div class="tema" role="group" aria-label="Görünüm">${[['light','Açık','☀'],['dark','Koyu','☾'],['oto','Otomatik','◐']].map(([k,a,i])=>`<button data-e="tema" data-i="${k}" aria-pressed="${TEMA===k}"><span aria-hidden="true">${i}</span> ${a}</button>`).join('')}</div>
 <div class="muzik"><button data-e="muzik" aria-pressed="${Muzik.acik}"><span aria-hidden="true">♫</span> ${Muzik.acik?'Müziği kapat':'Müziği aç'}</button><input id="ses" type="range" min="0" max="1" step="0.05" value="${Muzik.ses}" aria-label="Müzik sesi"></div></div>
 <div class="kapi-sag"><h2>Nasıl giriyorsunuz?</h2>${PROF&&PROF.rol!=='misafir'&&!f?`<p class="devam">Son giriş: <b>${ROLAD[PROF.rol]}${PROF.ad?', '+esc(PROF.ad):''}</b> <button class="ana" data-e="devam">Devam et</button></p>`:''}
 <div class="kartlar">${ROLLER.map(([k,a,d,ic])=>`<button class="kart k-${k}" data-e="rol" data-i="${k}" aria-pressed="${f===k}"><span class="ik">${ikon(ic)}</span><span><b>${a}</b><small>${d}</small></span></button>`).join('')}</div>${form}
 <p class="kucuk">Giriş için hesap gerekmez. Ad, numara ve sonuçlar yalnız bu cihazda saklanır; hiçbir sunucuya gönderilmez.</p></div></div>${alt}`},
incele(){const l=oku(INC,[]);return`<div>${anaD}</div><h2>İncelemelerim</h2><p>Vaka sonunda bıraktığınız notlar bu cihazda saklanır. Dosyayı indirip yöneticiye gönderin.</p>
 <div class="sira"><button class="ana" data-e="incindir" ${l.length?'':'disabled'}>İnceleme dosyasını indir (${l.length})</button></div>
 ${l.length?`<div class="liste">${l.map((x,i)=>`<div class="not n-${x.tur}"><b>${INTUR[x.tur]}</b> · ${esc(x.vakaAd)} <span class="kucuk">(${rotAd(x.rot)}, ${new Date(x.tarih).toLocaleString('tr-TR',{dateStyle:'short',timeStyle:'short'})})</span><p>${esc(x.metin)||'<i>Not yok</i>'}</p><button data-e="incsil" data-i="${i}">Sil</button></div>`).join('')}</div>`:'<p class="kucuk">Henüz inceleme yok. Bir vakayı bitirince sonuç ekranının altında inceleme kutusu çıkar.</p>'}`},
yonetim(){const y=oku(YON,{k:[],i:[]}),rs=ROT.map(r=>r[1]);
 return`<div>${anaD}</div><h2>Yönetici paneli</h2><p>Öğrencilerin gönderdiği karne dosyalarını ve uzmanların inceleme dosyalarını seçin. Dosyalar yalnız bu cihazda okunur ve saklanır.</p>
 <label class="dosya"><span class="ana">Dosya seç (karne ya da inceleme, CSV)</span><input id="yDosya" type="file" accept=".csv,text/csv" multiple></label><p class="kucuk" id="yDurum" role="status"></p>
 <h3>Öğrenciler (${y.k.length})</h3>${y.k.length?`<div class="tablo"><table><thead><tr><th>Ad soyad</th><th>No</th><th>Karne tarihi</th><th>Çözülen</th><th>Ortalama</th>${rs.map(r=>`<th>${r}</th>`).join('')}<th></th></tr></thead><tbody>${y.k.map((k,i)=>`<tr><td>${esc(k.ad||'Adsız')}</td><td>${esc(k.no)}</td><td>${esc(k.tarih)}</td><td>${esc(k.cozulen)}</td><td>${esc(k.ort)}</td>${rs.map(r=>`<td>${esc(k.rot?.[r]??'')}</td>`).join('')}<td><button data-e="ysil" data-i="k${i}" aria-label="Sil">×</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="kucuk">Henüz karne dosyası yok.</p>'}
 <h3>Uzman notları (${y.i.length})</h3>${y.i.length?`<div class="tablo"><table><thead><tr><th>Uzman</th><th>Tür</th><th>Vaka</th><th>Rotasyon</th><th>Not</th><th>Tarih</th><th></th></tr></thead><tbody>${y.i.map((x,i)=>`<tr><td>${esc(x.ad)}</td><td>${esc(x.tur)}</td><td>${esc(x.vaka)}</td><td>${esc(x.rot)}</td><td>${esc(x.metin)}</td><td>${esc(x.tarih)}</td><td><button data-e="ysil" data-i="i${i}" aria-label="Sil">×</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="kucuk">Henüz inceleme dosyası yok.</p>'}
 <div class="sira"><button class="ana" data-e="yindir" ${y.k.length+y.i.length?'':'disabled'}>Sınıf özetini indir</button><button data-e="ytemizle" ${y.k.length+y.i.length?'':'disabled'}>${S.sil?'Emin misiniz? Tablo silinir':'Tabloyu temizle'}</button></div>`},
ev(){const p=toplam(),i=RUTBE.findLastIndex(r=>p>=r[0]),n=RUTBE[i+1];
 return`<div class="profil"><span>${ROLAD[PROF?.rol||'misafir']}${PROF?.ad?': <b>'+esc(PROF.ad)+'</b>':''}</span>${PROF?.rol==='uzman'?`<button data-e="incele">İncelemelerim (${oku(INC,[]).length})</button>`:''}${PROF?.rol==='yonetici'?'<button data-e="yonetim">Yönetici paneli</button>':''}<button data-e="cikis">Giriş ekranı</button></div><div class="kunye">${rozet(i)}<div><p class="kucuk">Rütbeniz</p><h2>${RUTBE[i][1]}</h2><p><b>${p}</b> puan, <b>${cozulen(VAKA)}</b>/${VAKA.length} vaka</p><div class="olc"><i style="width:${n?100*(p-RUTBE[i][0])/(n[0]-RUTBE[i][0]):100}%"></i></div><p class="kucuk">${n?`${n[1]} düzeyine ${n[0]-p} puan kaldı.`:'En üst rütbedesiniz.'} İlerleme yalnız bu tarayıcıda saklanır.</p></div></div>
 <h3>Rotasyonunuzu seçin</h3><div class="rot">${ROT.map(r=>{const l=VAKA.filter(v=>v.rot===r[0]),c=cozulen(l);return`<button data-e="rot" data-i="${r[0]}"><span class="sim">${cz(SIM[r[0]]||'')}</span><span><b>${r[1]}</b><small>${r[2]}</small></span><span class="iler"><em>${c}/${l.length}</em><span class="olc"><i style="width:${100*c/l.length}%"></i></span></span></button>`}).join('')}</div>
 <div class="sira"><button class="ana" data-e="karma">Karma tur: sıradaki hasta</button>${trSes()?`<button data-e="ses" aria-pressed="${ses}">Hasta sesi: ${ses?'açık':'kapalı'}</button>`:''}</div>
 <h3>Çalışma araçları</h3><div class="arac">${ARAC.map(([k,a,d])=>`<button data-e="${k}">${cz(SIM[k])}<span><b>${a}</b><small>${d}</small></span></button>`).join('')}</div>${alt}`},
rot(){const l=VAKA.filter(v=>v.rot===S.rot),r=ROT.find(x=>x[0]===S.rot);return`<div>${anaD}</div><h2>${r[1]}</h2><p>${r[2]}</p>${vakaListe(l)}<h3>Altın kurallar</h3><ul>${KURAL[S.rot].map(x=>`<li>${x}</li>`).join('')}</ul>${alt}`},
arsiv:()=>`<div>${anaD}</div><h2>Vaka arşivi</h2><input id="ara" type="search" placeholder="Yakınma, rotasyon veya hasta adı" aria-label="Vaka ara"><div id="sonuc">${vakaListe(VAKA)}</div>`,
karne(){const l=ROT.map(r=>{const v=VAKA.filter(x=>x.rot===r[0]),c=v.filter(x=>x.id in kayit);return[r[1],c.length?Math.round(c.reduce((a,x)=>a+kayit[x.id],0)/c.length):null]});
 const z=l.filter(x=>x[1]!==null).sort((a,b)=>a[1]-b[1])[0];
 return`<div>${anaD}</div><h2>Karnem</h2><p>${z?`En çok çalışmanız gereken rotasyon: <b>${z[0]}</b> (ortalama ${z[1]}).`:'Henüz vaka çözmediniz. İlk vakadan sonra rotasyon ortalamalarınız burada görünür.'}</p><div class="cub" style="grid-template-columns:minmax(0,150px) minmax(0,1fr) 40px">${l.map(x=>`<span>${x[0]}</span><div class="olc"><i style="width:${x[1]||0}%"></i></div><em>${x[1]??'–'}</em>`).join('')}</div>${self.GVKarne?.html?.()??''}<div><button data-e="sil">${S.sil?'Emin misiniz? Tüm ilerleme silinir':'İlerlemeyi sıfırla'}</button></div>`},
kural:()=>`<div>${anaD}</div><h2>Altın kurallar</h2>${ROT.map(r=>`<div><h3>${r[1]}</h3><ul>${KURAL[r[0]].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}`,
kitap(){return`<div>${anaD}</div><h2>Kitaplık</h2><p>Vakaların dayandığı kılavuz ve yayınlar. Bir kaynağı açınca onu kullanan hastaları görürsünüz. Uygulamadan önce güncel sürümü ve ülke ruhsatını kontrol edin.</p><div class="suzgec"><label>Ara<input id="kara" type="search" placeholder="Konu, dernek, dergi ya da yıl"></label><label>Rotasyon<select id="krot"><option value="">Bütün rotasyonlar</option>${ROT.map(r=>`<option value="${r[0]}">${r[1]}</option>`).join('')}</select></label></div><div id="kliste">${kitapListe('','')}</div>
 <h3>Temel kitaplar</h3><ul><li>Sleisenger ve Fordtran’s Gastrointestinal and Liver Disease, 12. baskı, Elsevier, 2026.</li><li>Kayaalp, Tıbbi Farmakoloji, 13. baskı, 2012 (ilaç ve tedavi).</li><li>Stern, Cifu ve Altkorn, Semptomdan Tanıya İç Hastalıkları, 4. baskı, 2022 (tanısal yaklaşım).</li></ul><p class="kucuk">Kitaplar güncel kılavuzla çeliştiğinde kılavuz esas alındı.</p>`},
banka(){const f=S.bf,o=oku(S_K,{}),n=suz(f,o).length,gr=(ad,k,l)=>`<fieldset class="cip"><legend>${ad}</legend>${l.map(([d,t])=>`<button data-e="bsuz" data-i="${k}:${d}" aria-pressed="${String(f[k])===String(d)}">${t}</button>`).join('')}</fieldset>`;
 return`<div>${anaD}</div><h2>Soru bankası</h2><p>${TUMSORU.length} karar ve doz sorusu. Süzgeçleri seçin; yanıtlarınız gelişim defterine işlenir, vaka puanınızı değiştirmez.</p>${gr('Rotasyon','rot',[['','Tümü'],...ROT.map(r=>[r[0],r[1]])])}${gr('Zorluk','lvl',[['','Tümü'],...Object.entries(LVL)])}${gr('Sorular','dur',Object.entries(BDUR))}${gr('Kaç soru?','say',[[10,'10'],[20,'20'],[50,'50']])}<div><button class="ana" data-e="bbasla" ${n?'':'disabled'}>${n?`Başla: ${Math.min(n,f.say)} soru`:'Bu süzgeçte soru yok'}</button></div><p class="kucuk">Süzgece uyan ${n} soru var.</p>`},
defter(){const o=oku(S_K,{}),t=TUMSORU.filter(q=>o[q.a]),yn=t.filter(q=>!o[q.a][2]),b=oku(B_K,[]),yz=(x,y)=>y?Math.round(100*x/y):0;
 const rl=ROT.map(r=>{const q=t.filter(x=>x.rot===r[0]);return[r[0],r[1],q.length,yz(q.filter(x=>o[x.a][2]).length,q.length)]}),za=rl.filter(x=>x[2]>=3&&x[3]<75).sort((a,b)=>a[3]-b[3]).slice(0,3);
 const bl=[['Öykü','h',15],['Muayene','m',15],['Tetkik','t',25],['Karar','k',45]].map(([ad,k,tam])=>[ad,b.length?Math.round(100*b.reduce((a,x)=>a+x[k],0)/b.length/tam):null]);
 const cub=l=>`<div class="cub gen">${l.map(x=>`<span>${x[0]}</span><div class="olc"><i style="width:${x[1]||0}%"></i></div><em>${x[1]===null?'–':'%'+x[1]}</em>`).join('')}</div>`;
 return`<div>${anaD}</div><h2>Gelişim defteri</h2><div class="sayac"><p><b>${t.length}</b>yanıtlanan soru</p><p><b>${t.length?'%'+yz(t.length-yn.length,t.length):'–'}</b>doğru (son yanıt)</p><p><b>${yn.length}</b>tekrar bekleyen</p></div>
 ${t.length?'':'<p>Vaka, sınav ya da soru bankasında yanıt verdikçe bu sayfa dolar. Doğru bildikleriniz listeden düşer, yanlışlar tekrar için bekler.</p>'}
 ${za.length?`<div><h3>Önce bunlara çalışın</h3><div class="liste">${za.map(x=>`<button class="mu" data-e="bzayif" data-i="${x[0]}"><span><b>${x[1]}</b><small>${x[2]} soruda %${x[3]} doğru. Bu rotasyondan soru çözün.</small></span></button>`).join('')}</div></div>`:''}
 ${t.length?`<div><h3>Rotasyona göre doğru oranı</h3>${cub(rl.map(x=>[x[1],x[2]?x[3]:null]))}</div>`:''}
 ${b.length?`<div><h3>Vakanın hangi adımında zorlanıyorsunuz?</h3>${cub(bl)}<p class="kucuk">Son ${b.length} vaka çözümünün ortalaması.</p></div>`:''}
 ${yn.length?`<div><h3>Tekrar bekleyen sorular</h3><div class="sira"><button class="ana" data-e="btekrar">Yanlışlarımı yeniden çöz (${Math.min(yn.length,20)})</button></div><div class="yanl">${yn.sort((a,b)=>o[b.a][3]-o[a.a][3]).slice(0,40).map(q=>{const v=VAKA.find(x=>x.id===q.id),k=v.k[q.i],d=k.o&&k.o.find(x=>x[1]);return`<details><summary>${k.s}<small>${rotAd(v.rot)}. ${v.tani}</small></summary><p><b>${d?d[0]:(k.doz[0]===k.doz[1]?k.doz[0]:k.doz.join('-')).toString().replace(/\./g,',')+' '+k.birim}</b></p><p>${d?d[2]:k.ok.replace(/^Doğru( aralık)?: /,'')}</p></details>`}).join('')}</div>${yn.length>40?`<p class="kucuk">En son yanlış yapılan 40 soru gösteriliyor.</p>`:''}</div>`:''}
 <div class="rolform"><label>Kendi notlarım<textarea id="dNot" rows="5" maxlength="8000" placeholder="Akılda kalmasını istedikleriniz">${esc(oku(N_K,''))}</textarea></label><p class="kucuk" id="dNotDurum" role="status">Yazdıkça bu cihaza kaydedilir.</p></div>`},
sinav(){const s=S.sinav;if(s.n>=s.q.length){const d=s.y.filter(y=>y.ok).length;return`<div>${anaD}</div><h2>${s.banka?'Soru bankası: sonuç':'Sınav bitti'}</h2><p class="puan">${d}/${s.q.length}</p><p>${d>=.8*s.q.length?'Çok iyi. Yanlış yaptığınız rotasyona bir vaka daha ekleyin.':'Yanlışlarınızın geçtiği vakaları baştan çözün:'}</p>${sinavDokum(s)}${vakaListe([...new Set(s.q.filter((_,i)=>!s.y[i].ok).map(q=>q[0]))].map(i=>VAKA.find(v=>v.id===i)))}<div class="sira">${s.banka?'<button class="ana" data-e="banka">Yeni sorular seç</button><button data-e="defter">Gelişim defteri</button>':'<button class="ana" data-e="sinav">Yeni sınav</button>'}</div>`}
 const[id,ki]=s.q[s.n],v=VAKA.find(x=>x.id===id),y=s.y[s.n];return`<div class="ust">${anaD}<b>Soru ${s.n+1}/${s.q.length}</b></div><p class="kucuk">${rotAd(v.rot)}. ${v.yas} yaş, ${v.cins==='K'?'kadın':'erkek'}. ${v.tani}.</p>${soruHtml(v.k[ki],y,'s')}<div class="sira">${y?'<button class="ana" data-e="sinavileri">Devam</button>':''}${s.banka&&s.y.length?'<button data-e="sinavbitir">Bitir ve sonucu gör</button>':''}</div>`},
vaka(){const v=vk(),ai=ADIM.findIndex(a=>a[0]===S.adim);
 const bas=`<div class="ust"><button data-e="ev">Vakadan çık</button><span class="kucuk">${rotAd(v.rot)}</span></div><div class="adim">${ADIM.map((a,i)=>`<span class="${i<=ai?'on':''}" ${i===ai?'aria-current="step"':''}>${a[1]}</span>`).join('')}</div>`;
 const ileri=(t)=>`<div><button class="ana" data-e="ileri">${t}</button></div>`;
 if(S.adim==='h')return bas+`<h2>${v.ad}, ${v.yas}</h2><p>Sorularınızı seçin. Kilit soruları atlamak puan kaybettirir, ilgisiz her soru 1 puan götürür.</p><div class="liste">${v.h.map((x,i)=>S.ac.h.includes(i)?`<button class="acik" disabled><b>${x[0]}</b><span>${x[1]}</span></button>`:`<button data-e="ac" data-i="${i}">${x[0]}</button>`).join('')}</div>${ileri('Muayeneye geç')}`;
 if(S.adim==='m'){const L=MUAYENE.plan(v).L,n=S.on.length,kalan=L.filter(l=>!S.ac.m.includes(l.k)).length;
  if(!S.mo)return bas+`<h2>Önce nereyi muayene edersiniz?</h2><p>Tam sistemik muayene yapacaksınız. Bu hastada öncelik vereceğiniz sistemleri seçin (en çok ${MUAYENE.EN}). Kalan sistemlere sonra bakarsınız; fazladan muayene puan götürmez.</p><div class="liste">${L.map(l=>{const i=S.on.indexOf(l.k);return`<button class="mu ${i>=0?'sec':''}" aria-pressed="${i>=0}" data-e="oncelik" data-i="${l.k}" ${i<0&&n>=MUAYENE.EN?'disabled':''}><span><b>${l.ad}</b><small>${l.ne}</small></span>${i>=0?`<em>${i+1}</em>`:''}</button>`}).join('')}</div><div><button class="ana" data-e="mbasla" ${n?'':'disabled'}>Öncelikli muayeneye başla (${n}/${MUAYENE.EN})</button></div>`;
  const acik=l=>`<div class="mbul${S.on.includes(l.k)?' on':''}" data-k="${l.k}"><b>${l.ad}</b>${S.on.includes(l.k)?`<small class="etiket">Öncelik ${S.on.indexOf(l.k)+1}</small>`:''}<ul>${l.bul.map(x=>`<li>${x}</li>`).join('')}</ul></div>`,al=S.ac.m.map(k=>L.find(l=>l.k===k));
  return bas+`<h2>${kalan?'Muayeneyi tamamlayın':'Tam sistemik muayene'}</h2><p>${kalan?`Öncelikli bulgular aşağıda. Kalan ${kalan} sisteme tek tek ya da birlikte bakabilirsiniz; hiçbiri puan götürmez, beklenmedik bir bulgu yakalatabilir.`:'Bütün sistemler muayene edildi.'}</p><div class="liste">${al.map(acik).join('')}</div>${kalan?`<h3>Kalan sistemler</h3><div class="liste">${L.filter(l=>!S.ac.m.includes(l.k)).map(l=>`<button class="mu" data-e="mac" data-i="${l.k}"><span><b>${l.ad}</b><small>${l.ne}</small></span></button>`).join('')}</div>`:''}<div class="sira">${kalan?'<button data-e="mhepsi">Kalan muayenenin tümünü yap</button>':''}<button class="ana" data-e="ileri">Tetkiklere geç</button></div>`}
 if(S.adim==='t')return bas+`<h2>Hangi tetkikler?</h2><p>Gerekli olanları işaretleyip birlikte isteyin. Gereksiz her istem 3, hastaya zarar verebilecek her istem 7 puan götürür.</p><div class="liste">${v.t.map((x,i)=>S.ac.t.includes(i)?`<button class="acik${x[2]<0?' tuz '+(x[3]||'g'):''}" disabled><b>${x[0]}</b><span>${x[1]}</span>${x[2]<0?`<small class="etiket ${x[3]||'g'}">${x[3]==='z'?'Zararlı istem: bu hastada istenmemeli':'Gereksiz istem'}</small>`:''}</button>`:`<button class="${S.sec.includes(i)?'sec':''}" aria-pressed="${S.sec.includes(i)}" data-e="sec" data-i="${i}">${x[0]}</button>`).join('')}</div><div class="sira"><button data-e="iste" ${S.sec.length?'':'disabled'}>Seçilenleri iste (${S.sec.length})</button><button class="ana" data-e="ileri" ${S.ac.t.length?'':'disabled'}>Kararlara geç</button></div>`;
 if(S.adim==='k'){const y=S.yan[S.kn];return bas+`<p class="kucuk">Karar ${S.kn+1}/${v.k.length}. Şıklar arasında gereksiz ve bu hastada zararlı olanlar da var.</p>${soruHtml(v.k[S.kn],y,v.id)}${y?`<div><button class="ana" data-e="karileri">${S.kn+1<v.k.length?'Sonraki karar':'Sonucu gör'}</button></div>`:''}`}
 const p=puanla(v);
 const soru=`Gastroenteroloji asistanıyım. Kurgusal eğitim vakası: ${v.yas} yaşında ${v.cins==='K'?'kadın':'erkek'}, tanı: ${v.tani}. Bu konunun yönetimini güncel kılavuzlarla, kaynak ve yıl belirterek kısaca anlat.`;
 return bas+`<h2>${v.tani}</h2><div class="sira" style="align-items:center;gap:24px"><p class="puan">${p.top}</p><p>100 üzerinden<br><b>${p.top>=85?'Çok iyi':p.top>=65?'Yeterli':'Yeniden çözün'}</b></p></div><div class="cub">${[['Öykü',p.h,15],['Muayene',p.m,15],['Tetkik',p.t,25],['Karar',p.k,45]].map(x=>`<span>${x[0]}</span><div class="olc"><i style="width:${100*x[1]/x[2]}%"></i></div><em>${x[1]}/${x[2]}</em>`).join('')}</div>
 ${dokumHtml(v,p)}${rastHtml(v)}${PROF?.rol==='uzman'?incKutu(v):''}<div><h3>Bu vakadan kalanlar</h3><ul>${v.ders.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h3>Kaynaklar</h3>${kayListe(v.kay)}</div>
 <div class="sira"><button class="ana" data-e="karma">Sıradaki hasta</button><button data-e="basla" data-i="${v.id}">Yeniden çöz</button><a class="dugme" style="text-decoration:none" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(soru)}">Uzmana danış (Claude)</a></div>`}
};
function sinavDokum(s){const pay=100/s.q.length,l=s.q.map(([id,ki],n)=>{const v=VAKA.find(x=>x.id===id),k=v.k[ki],y=s.y[n];if(!y||y.ok)return'';
 const sec=k.o?k.o[y.i][0]:`${y.d} ${k.birim}`,ned=k.o?`${k.o[y.i][2]} Doğrusu: ${k.o.find(x=>x[1])[0]}. ${k.o.find(x=>x[1])[2]}`:k.no,tu=k.o?k.o[y.i][3]||'yanlis':'yanlis';
 return`<li class="k-${tu}"><b class="eksi">−${sayi(pay)}</b> <span class="etk">Soru ${n+1}, ${KTUR[tu]}</span> ${k.s}<br><span class="kucuk">Seçiminiz: ${esc(sec)}</span><br><span class="kucuk">${ned}</span></li>`}).join('');
 const d=s.y.filter(y=>y&&y.ok).length;return`<div class="dokum"><h3>Puan dökümü</h3>${l?`<ul>${l}</ul>`:'<p>Hiç puan kesilmedi.</p>'}<p class="toplam">100 üzerinden <b>${Math.round(d*pay)}</b>: her soru ${sayi(pay)} puan.</p></div>`}
const incKutu=v=>{const o=oku(INC,[]).filter(x=>x.vakaId===v.id);return`<div class="incele-kutu"><h3>Uzman incelemesi</h3><p class="kucuk">Bu vaka için notunuz bu cihazda saklanır; İncelemelerim ekranından dosya olarak gönderilir.${o.length?` Bu vakaya ${o.length} notunuz var.`:''}</p>
 <div class="tema" role="radiogroup" aria-label="İnceleme türü">${Object.entries(INTUR).map(([k,a])=>`<button data-e="intur" data-i="${k}" aria-pressed="${S.intur===k}">${a}</button>`).join('')}</div>
 <textarea id="inMetin" rows="3" maxlength="2000" placeholder="Hangi adımda ne düzeltilmeli? Kaynak ya da öneri yazın.">${esc(S.inmetin||'')}</textarea><div class="sira"><button class="ana" data-e="inkaydet" ${S.intur?'':'disabled'}>Notu kaydet</button></div><p class="kucuk" role="status">${S.inok?'Not kaydedildi.':''}</p></div>`};
const kayListe=l=>`<ul>${l.map(k=>k.startsWith('s:')?`<li>Sleisenger ve Fordtran, 12. baskı (2026), ${k.slice(2)}. bölüm</li>`:(KAYNAK[k][1]?`<li>${KAYNAK[k][0]} (<a rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/${KAYNAK[k][1]}/">PubMed</a>)</li>`:`<li>${KAYNAK[k][0]}</li>`)).join('')}</ul>`;
const KKUL=(()=>{const m={};for(const v of VAKA)for(const k of new Set(v.kay))(m[k]=m[k]||[]).push(v);return m})();
function kitapListe(q,rot){q=q.toLocaleLowerCase('tr').trim();const l=Object.keys(KKUL).map(k=>{const b=k.startsWith('s:');return{k,b,ad:b?`Sleisenger ve Fordtran, ${k.slice(2)}. bölüm`:KAYNAK[k][0],pm:b?'':KAYNAK[k][1],v:rot?KKUL[k].filter(v=>v.rot===rot):KKUL[k]}}).filter(x=>x.v.length&&x.ad.toLocaleLowerCase('tr').includes(q)).sort((a,b)=>a.b-b.b||a.ad.localeCompare(b.ad,'tr',{numeric:true}));
 return`<p class="kucuk">${l.length} kaynak</p><div class="yanl">${l.map(x=>`<details><summary>${x.ad}<small>${x.v.length} hasta</small></summary>${x.pm?`<p><a rel="noopener" target="_blank" href="https://pubmed.ncbi.nlm.nih.gov/${x.pm}/">PubMed’de aç</a></p>`:''}${vakaListe(x.v)}</details>`).join('')||'<p>Eşleşen kaynak yok.</p>'}</div>`}
const vakaListe=l=>`<div class="liste">${l.map(v=>`<button class="sat" data-e="basla" data-i="${v.id}"><span><b>${v.ad}, ${v.yas}</b><small>${v.sik}</small></span><em>${v.id in kayit?kayit[v.id]+' puan':''}</em></button>`).join('')||'<p>Eşleşen vaka yok.</p>'}</div>`;

function ciz(tepe){
 document.body.classList.toggle('giris',S.g==='giris');document.body.classList.toggle('tanitim',S.g==='tanitim');pano.innerHTML=G[S.g]();
 if(S.g==='tanitim'&&!ciz.z)ciz.z=setTimeout(()=>{if(S.g==='tanitim')git('giris')},matchMedia('(prefers-reduced-motion:reduce)').matches?900:2600);
 const h=$('#hud');h.hidden=S.g!=='vaka';
 if(S.g==='vaka'){const v=vk(),[a,r]=hal(S.denge);h.innerHTML=`<div class="vit">${[['KB',v.v[0]],['Nabız',v.v[1]],['SpO₂',v.v[2]+'%'],['Ateş',String(v.v[3]).replace('.',',')],['Solunum',v.v[4]]].map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div><div><span class="kucuk" style="color:#fff">Hastanın durumu: <b>${a}</b></span><div class="olc"><i style="width:${S.denge}%;background:${r}"></i></div></div>`}else soyle('');
 self.GV={g:S.g,v:S.g==='vaka'?vk():null,denge:S.denge,adim:S.adim};dispatchEvent(new Event('gv'));
 if(tepe){scrollTo(0,0);const b=pano.querySelector('h1,h2,h3');if(b){b.tabIndex=-1;b.style.outline='none';b.focus({preventScroll:true})}}
}
const git=(g,ek)=>{S={...BOS(),g,...ek};ciz(1)};
function yanitla(y){
 if(S.g==='sinav'){const[a,b]=S.sinav.q[S.sinav.n];S.sinav.y[S.sinav.n]=y;soruYaz(a,b,y.ok)}
 else{S.yan[S.kn]=y;soruYaz(S.id,S.kn,y.ok);const tu=y.ok?'':(vk().k[S.kn].o?.[y.i]?.[3]||'');dengeOynat(y.ok?10:DENGE[tu]);soyle(y.ok?(S.denge>=75?'Kendimi daha iyi hissediyorum.':''):(S.denge<30||tu==='z'?'Yakını sesleniyor: “Durumu kötüleşiyor!”':'Kendimi daha kötü hissediyorum.'))}
 ciz();pano.querySelector('.geri')?.scrollIntoView({block:'nearest'});
}
const BF=()=>({rot:'',lvl:'',dur:'yeni',say:10});
const bankaAc=f=>{const q=karistir(suz(f)).slice(0,f.say).map(x=>[x.id,x.i]);if(q.length)git('sinav',{bf:f,sinav:{q,n:0,y:[],banka:1}})};
const E={
 ev:()=>git('ev'),rot:i=>git('rot',{rot:i}),arsiv:()=>git('arsiv'),karne:()=>git('karne'),kural:()=>git('kural'),kitap:()=>git('kitap'),defter:()=>git('defter'),
 banka:()=>git('banka',{bf:S.bf||BF()}),bsuz(i){const[k,d]=i.split(':');S.bf={...S.bf,[k]:k==='say'?+d:d};ciz();pano.querySelector(`[data-i="${i}"]`)?.focus({preventScroll:true})},
 bbasla(){bankaAc(S.bf)},bzayif:i=>git('banka',{bf:{...BF(),rot:i,dur:'hepsi'}}),btekrar(){bankaAc({...BF(),dur:'yanlis',say:20})},
 sinavbitir(){const s=S.sinav;s.q=s.q.slice(0,s.y.length);s.n=s.q.length-1;E.sinavileri()},
 ses(){ses=!ses;ciz()},
 kapi:()=>git('giris'),misafir(){PROF={rol:'misafir'};yazK('gastrocase-profil',PROF);git('ev')},devam:()=>git(PROF?.rol==='yonetici'&&localStorage.getItem('gastrocase-pin')?'giris':'ev',PROF?.rol==='yonetici'&&localStorage.getItem('gastrocase-pin')?{form:'yonetici'}:{}),
 rol(i){S.form=S.form===i?null:i;ciz();pano.querySelector('.rolform input')?.focus()},formkapat(){S.form=null;ciz()},cikis:()=>git('giris'),
 tema(i){TEMA=i;yazK('gastrocase-tema',i);temaUygula(i);ciz()},
 muzik(){Muzik.acik?Muzik.durdur():Muzik.baslat();ciz()},
 yukle(){const b=document.querySelector('[data-yukle="ac"]');if(b){b.click();return}const p=$('#yukleIpucu');p.hidden=false;p.textContent=self.GVUygulama?.ios?'Safari’de Paylaş simgesine, sonra “Ana Ekrana Ekle”ye dokunun.':'Tarayıcı menüsünde “Uygulamayı yükle” ya da “Ana ekrana ekle”yi seçin.'},
 incele:()=>git('incele'),yonetim:()=>git('yonetim'),
 intur(i){S.intur=i;S.inmetin=$('#inMetin')?.value||'';S.inok=0;ciz();$('.incele-kutu')?.scrollIntoView({block:'nearest'})},
 inkaydet(){const v=vk(),l=oku(INC,[]);l.push({vakaId:v.id,vakaAd:v.tani,rot:v.rot,tur:S.intur,metin:($('#inMetin')?.value||'').trim(),tarih:new Date().toISOString(),ad:PROF?.ad||''});yazK(INC,l.slice(-3000));S.intur=null;S.inmetin='';S.inok=1;ciz();$('.incele-kutu')?.scrollIntoView({block:'nearest'})},
 incsil(i){const l=oku(INC,[]);l.splice(+i,1);yazK(INC,l);ciz()},
 incindir(){const l=oku(INC,[]),t=new Date();indir(`gastrocase-inceleme-${dosyaAdi(PROF?.ad)}-${t.toISOString().slice(0,10)}.csv`,csv([['GastroCase uzman incelemesi'],['Uzman',PROF?.ad||''],['Oluşturulma',t.toLocaleString('tr-TR')],[],['Tarih','Tür','Vaka kimliği','Vaka','Rotasyon','Not'],...l.map(x=>[new Date(x.tarih).toLocaleString('tr-TR',{dateStyle:'short',timeStyle:'short'}),INTUR[x.tur],x.vakaId,x.vakaAd,rotAd(x.rot),x.metin])]))},
 ysil(i){const y=oku(YON,{k:[],i:[]});y[i[0]].splice(+i.slice(1),1);yazK(YON,y);ciz()},
 ytemizle(){if(!S.sil){S.sil=1;return ciz()}yazK(YON,{k:[],i:[]});S.sil=0;ciz()},
 yindir(){const y=oku(YON,{k:[],i:[]}),rs=ROT.map(r=>r[1]);indir(`gastrocase-sinif-ozeti-${new Date().toISOString().slice(0,10)}.csv`,csv([['GastroCase sınıf özeti'],[],['Ad soyad','No','Karne tarihi','Çözülen','Ortalama',...rs],...y.k.map(k=>[k.ad,k.no,k.tarih,k.cozulen,k.ort,...rs.map(r=>k.rot?.[r]??'')]),[],['Uzman','Tür','Vaka','Rotasyon','Not','Tarih'],...y.i.map(x=>[x.ad,x.tur,x.vaka,x.rot,x.metin,x.tarih])]))},
 sil(){if(!S.sil){S.sil=1;return ciz()}kayit={};for(const k of[S_K,B_K])try{localStorage.removeItem(k)}catch{}sakla();self.GVKarne?.sil?.();S.sil=0;ciz()},
 basla(i){const v=VAKA.find(x=>x.id===i);git('vaka',{id:i,denge:v.denge});soyle(v.sik)},
 karma(){const o=S.id,k=VAKA.filter(v=>!(v.id in kayit)&&v.id!==o),h=k.length?k:VAKA.filter(v=>v.id!==o);E.basla(h[Math.random()*h.length|0].id)},
 sinav:()=>git('sinav',{sinav:{q:karistir(VAKA.flatMap(v=>v.k.map((_,i)=>[v.id,i]))).slice(0,10),n:0,y:[]}}),
 sinavileri(){S.sinav.n++;if(S.sinav.n>=S.sinav.q.length)self.GVBulut?.denemeKaydet(sinavOzet());ciz(1)},
 ac(i){S.ac[S.adim].push(+i);const x=vk()[S.adim][i];soyle(S.adim==='h'?x[1]:'');ciz();pano.querySelectorAll('.liste button')[i].scrollIntoView({block:'nearest'})},
 oncelik(i){S.on=S.on.includes(i)?S.on.filter(x=>x!==i):S.on.length<MUAYENE.EN?[...S.on,i]:S.on;ciz();pano.querySelector(`[data-e=oncelik][data-i=${i}]`)?.focus({preventScroll:true})},
 mbasla(){if(!S.on.length)return;S.mo=1;S.ac.m=[...S.on];ciz(1)},
 mac(i){if(!S.ac.m.includes(i))S.ac.m.push(i);ciz();pano.querySelector(`.mbul[data-k=${i}]`)?.scrollIntoView({block:'nearest'})},
 mhepsi(){const ilk=MUAYENE.S.find(x=>!S.ac.m.includes(x[0]))?.[0];for(const x of MUAYENE.S)if(!S.ac.m.includes(x[0]))S.ac.m.push(x[0]);ciz();pano.querySelector(`.mbul[data-k=${ilk}]`)?.scrollIntoView({block:'start'})},
 sec(i){i=+i;S.sec=S.sec.includes(i)?S.sec.filter(x=>x!==i):[...S.sec,i];ciz();pano.querySelectorAll('.liste button')[i].focus({preventScroll:true})},
 iste(){const v=vk();for(const i of S.sec)if(v.t[i][2]<0)dengeOynat(v.t[i][3]==='z'?-12:-4);S.ac.t.push(...S.sec);S.sec=[];ciz()},
 ileri(){S.adim={h:'m',m:'t',t:'k'}[S.adim];S.sec=[];soyle('');ciz(1)},
 yanit(i){i=+i;const k=S.g==='sinav'?aktifSinav():vk().k[S.kn];yanitla({i,ok:!!k.o[i][1]})},
 karileri(){const v=vk();soyle('');if(S.kn+1<v.k.length)S.kn++;else{S.adim='s';kayit[v.id]=Math.max(kayit[v.id]||0,puanla(v).top);bolumYaz(v.id,puanla(v));sakla();self.GVBulut?.denemeKaydet(denemeOzet(v))}ciz(1)}
};
const aktifSinav=()=>{const[a,b]=S.sinav.q[S.sinav.n];return VAKA.find(v=>v.id===a).k[b]};
pano.addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b&&!b.disabled)E[b.dataset.e](b.dataset.i)});
pano.addEventListener('submit',async e=>{const fo=e.target.closest('.rolform');if(fo){e.preventDefault();const f=fo.dataset.f,ad=($('#fAd')?.value||'').trim();
 if(f==='asistan'){PROF={rol:'asistan',ad,no:($('#fNo')?.value||'').trim()};yazK('gastrovaka-ogrenci',{ad:PROF.ad,no:PROF.no})}
 else if(f==='uzman')PROF={rol:'uzman',ad};
 else{const pin=$('#fPin').value.trim(),kay=localStorage.getItem('gastrocase-pin');if(kay){if(await ozet(pin)!==kay){$('#fUyari').textContent='PIN tutmadı.';return}}else if(pin)localStorage.setItem('gastrocase-pin',await ozet(pin));PROF={rol:'yonetici',ad:'Yönetici'}}
 yazK('gastrocase-profil',PROF);return git(f==='yonetici'?'yonetim':'ev')}}, true);
pano.addEventListener('submit',e=>{if(e.target.closest('.rolform'))return;e.preventDefault();const d=$('#doz').value.trim();
 // Türkçe yazım: "9.000" bin ayırıcı, "0,5" ondalık
 const n=/^\d{1,3}(\.\d{3})+$/.test(d)?+d.replace(/\./g,''):/^\d+([.,]\d+)?$/.test(d)?+d.replace(',','.'):NaN;
 if(!isFinite(n)){$('#dozuyari').textContent='Yalnızca sayı yazın, örneğin 0,5 ya da 100.';return}
 const k=S.g==='sinav'?aktifSinav():vk().k[S.kn];yanitla({d,ok:n>=k.doz[0]-1e-9&&n<=k.doz[1]+1e-9})});
pano.addEventListener('input',e=>{if(e.target.id==='kara'||e.target.id==='krot'){$('#kliste').innerHTML=kitapListe($('#kara').value,$('#krot').value);return}if(e.target.id==='dNot'){yazK(N_K,e.target.value);$('#dNotDurum').textContent='Kaydedildi.';return}if(e.target.id==='ses'){Muzik.ayarla(+e.target.value);return}if(e.target.id==='inMetin'){S.inmetin=e.target.value;return}if(e.target.id!=='ara')return;const q=e.target.value.toLocaleLowerCase('tr');$('#sonuc').innerHTML=vakaListe(VAKA.filter(v=>[v.ad,v.sik,rotAd(v.rot)].join(' ').toLocaleLowerCase('tr').includes(q)))});
pano.addEventListener('change',async e=>{if(e.target.id!=='yDosya')return;const y=oku(YON,{k:[],i:[]});let nk=0,ni=0,hata=0;
 for(const f of e.target.files){try{const R=csvOku(await f.text()),bas=(R[0]||[])[0]||'',kv=k=>(R.find(r=>r[0]===k)||[])[1]||'';
  if(bas==='GastroCase karnesi'){const ri=R.findIndex(r=>r[0]==='Rotasyon'),rot={};if(ri>=0)for(let j=ri+1;j<R.length&&R[j][0];j++)rot[R[j][0]]=R[j][3]||'';
   const k={ad:kv('Ad soyad'),no:kv('Öğrenci no'),tarih:kv('Oluşturulma'),cozulen:kv('Çözülen vaka'),ort:kv('Ortalama en iyi puan'),rot};const es=y.k.findIndex(x=>x.ad===k.ad&&x.no===k.no&&x.tarih===k.tarih);if(es>=0)y.k[es]=k;else y.k.push(k);nk++}
  else if(bas==='GastroCase uzman incelemesi'){const ad=kv('Uzman'),hi=R.findIndex(r=>r[0]==='Tarih'&&r[1]==='Tür');if(hi>=0)for(const r of R.slice(hi+1))if(r[0]&&!y.i.some(x=>x.ad===ad&&x.tarih===r[0]&&x.vaka===r[3]&&x.metin===r[5])){y.i.push({ad,tarih:r[0],tur:r[1],vaka:r[3],rot:r[4],metin:r[5]});ni++}}
  else hata++}catch{hata++}}
 y.k.sort((a,b)=>String(a.ad).localeCompare(String(b.ad),'tr'));yazK(YON,y);ciz();$('#yDurum').textContent=`${nk} karne, ${ni} uzman notu eklendi.${hata?` ${hata} dosya tanınmadı (yalnız GastroCase karne ve inceleme dosyaları).`:''}`});
self.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(S.g==='ev')ciz()});
const hot=self.claude?.hot;hot?.snapshot?.(()=>S);
// Açılış ekranı beklemeden çizilir; kayıtlı durum gelirse ve kullanıcı henüz ilerlemediyse geri yüklenir.
const ac=d=>{if(d?.g&&d.g!=='tanitim'&&(S.g==='tanitim'||S.g==='giris')){S={...BOS(),...d};ciz()}};
ciz();if(hot?.ready)hot.ready(ac);else ac(hot?.data);
}
