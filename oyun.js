// GastroCase oyun akışı. Durum S içindedir; ciz() ekranı S'den üretir.
{
const $=q=>document.querySelector(q), pano=$('#pano');
const BOS=()=>({g:'giris',id:null,ac:{h:[],m:[],t:[]},sec:[],adim:'h',kn:0,yan:[],denge:0,sinav:null,rot:null});
let S=BOS(), kayit={}, ses=false;
try{kayit=JSON.parse(localStorage.getItem('gastrovaka1')||'{}')||{}}catch{}
const sakla=()=>{try{localStorage.setItem('gastrovaka1',JSON.stringify(kayit))}catch{}};
// Karne (js/karne.js): her deneme bu cihazda ayrıca saklanır, öğrenci karne dosyasını indirip hocasına gönderir.
const duz=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,160);
function denemeOzet(v){const p=puanla(v);return{tur:'vaka',vakaId:v.id,vakaAd:duz(v.tani),rot:v.rot,puan:p,
 kararlar:v.k.map((k,i)=>{const y=S.yan[i];return{s:duz(k.s),y:y?duz(k.o?k.o[y.i][0]:y.d+' '+k.birim):'',ok:!!(y&&y.ok)}}),
 atlanan:['h','m','t'].flatMap(b=>v[b].filter((x,i)=>x[2]>0&&!S.ac[b].includes(i)).map(x=>duz(x[0]))).slice(0,30),
 gereksiz:v.t.filter((x,i)=>x[2]<0&&S.ac.t.includes(i)).map(x=>duz(x[0])).slice(0,30)}}
function sinavOzet(){const s=S.sinav,d=s.y.filter(y=>y&&y.ok).length;return{tur:'sinav',vakaId:'sinav',vakaAd:s.q.length+' soruluk sınav',rot:'karma',
 puan:{top:Math.round(100*d/s.q.length),dogru:d,soru:s.q.length},
 kararlar:s.q.map(([id,ki],i)=>{const k=VAKA.find(v=>v.id===id).k[ki],y=s.y[i];return{v:id,s:duz(k.s),y:y?duz(k.o?k.o[y.i][0]:y.d+' '+k.birim):'',ok:!!(y&&y.ok)}})}}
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
const alt=`<footer class="kucuk"><p>Eğitim amaçlıdır. Hastalar kurgudur; içerik uzman denetiminden geçmemiştir ve klinik kararın yerini tutmaz.</p><p>Tür olarak <a href="https://karadr79.github.io/NephCase/" rel="noopener">NephCase</a>’ten (Prof. Dr. Ekrem Kara) esinlenen bağımsız bir çalışmadır; ondan kod, vaka, ses veya görsel içermez.</p></footer>`;
const anaD='<button data-e="ev">Ana ekran</button>';

// Şık türü: z zararlı (seçilmemeli), g gereksiz, boş düz yanlış. Ceza puanı ve hastanın durumuna etkisi türe göre.
const TUR={z:['Zararlı seçim.','Bu hastada seçilmemeli.','Seçilmemeli'],g:['Gereksiz seçim.','Bu hastada katkısı yok.','Gereksiz']};
const KCEZA={z:5,g:2,'':0},TCEZA={z:7,g:3,'':5},DENGE={z:-22,g:-8,'':-14};
function puanla(v){
 const oran=(l,a)=>{const k=l.map((x,i)=>[x[2],i]).filter(x=>x[0]>0);return k.filter(x=>a.includes(x[1])).length/k.length};
 const bos=(l,a)=>a.filter(i=>l[i][2]===0).length, zarar=S.ac.t.filter(i=>v.t[i][2]<0).reduce((a,i)=>a+TCEZA[v.t[i][3]||''],0);
 const kc=S.yan.reduce((a,y,n)=>a+(y&&!y.ok&&v.k[n].o?KCEZA[v.k[n].o[y.i][3]||'']:0),0);
 const h=Math.max(0,Math.round(15*oran(v.h,S.ac.h))-bos(v.h,S.ac.h)),m=Math.max(0,Math.round(15*oran(v.m,S.ac.m))-bos(v.m,S.ac.m));
 const t=Math.max(0,Math.round(25*oran(v.t,S.ac.t))-zarar),k=Math.max(0,Math.round(45*S.yan.filter(y=>y.ok).length/v.k.length)-kc);
 return{h,m,t,k,top:h+m+t+k};
}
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
giris:()=>`<h1>GastroCase</h1><p>${VAKA.length} sanal hasta, ${ROT.length} rotasyon. Hastayla konuşun, muayene edin, tetkik isteyin, dozu hesaplayın, kararınızı verin.</p><button class="ana" data-e="ev">Kliniğe girin</button><p class="kucuk">Asistan hekimler için gastroenteroloji ve hepatoloji simülatörü. Hastalar kurgudur.</p>`,
ev(){const p=toplam(),i=RUTBE.findLastIndex(r=>p>=r[0]),n=RUTBE[i+1];
 return`<div class="ust"><h2>${RUTBE[i][1]}</h2><b>${p} puan</b></div><div class="rutbe"><div class="olc"><i style="width:${n?100*(p-RUTBE[i][0])/(n[0]-RUTBE[i][0]):100}%"></i></div><p class="kucuk">${n?`${n[1]} düzeyine ${n[0]-p} puan kaldı. `:''}${cozulen(VAKA)}/${VAKA.length} vaka çözüldü. İlerleme yalnız bu tarayıcıda saklanır.</p></div>
 <h3>Rotasyonunuzu seçin</h3><div class="rot">${ROT.map(r=>{const l=VAKA.filter(v=>v.rot===r[0]);return`<button data-e="rot" data-i="${r[0]}"><span><b>${r[1]}</b><small>${r[2]}</small></span><em>${cozulen(l)}/${l.length}</em></button>`}).join('')}</div>
 <div class="sira"><button class="ana" data-e="karma">Karma tur</button><button data-e="sinav">10 soruluk sınav</button><button data-e="arsiv">Vaka arşivi</button><button data-e="karne">Karnem</button><button data-e="kural">Altın kurallar</button><button data-e="kaynak">Kaynaklar</button>${trSes()?`<button data-e="ses" aria-pressed="${ses}">Hasta sesi: ${ses?'açık':'kapalı'}</button>`:''}</div>${alt}`},
rot(){const l=VAKA.filter(v=>v.rot===S.rot),r=ROT.find(x=>x[0]===S.rot);return`<div>${anaD}</div><h2>${r[1]}</h2><p>${r[2]}</p>${vakaListe(l)}<h3>Altın kurallar</h3><ul>${KURAL[S.rot].map(x=>`<li>${x}</li>`).join('')}</ul>${alt}`},
arsiv:()=>`<div>${anaD}</div><h2>Vaka arşivi</h2><input id="ara" type="search" placeholder="Yakınma, rotasyon veya hasta adı" aria-label="Vaka ara"><div id="sonuc">${vakaListe(VAKA)}</div>`,
karne(){const l=ROT.map(r=>{const v=VAKA.filter(x=>x.rot===r[0]),c=v.filter(x=>x.id in kayit);return[r[1],c.length?Math.round(c.reduce((a,x)=>a+kayit[x.id],0)/c.length):null]});
 const z=l.filter(x=>x[1]!==null).sort((a,b)=>a[1]-b[1])[0];
 return`<div>${anaD}</div><h2>Karnem</h2><p>${z?`En çok çalışmanız gereken rotasyon: <b>${z[0]}</b> (ortalama ${z[1]}).`:'Henüz vaka çözmediniz. İlk vakadan sonra rotasyon ortalamalarınız burada görünür.'}</p><div class="cub" style="grid-template-columns:minmax(0,150px) minmax(0,1fr) 40px">${l.map(x=>`<span>${x[0]}</span><div class="olc"><i style="width:${x[1]||0}%"></i></div><em>${x[1]??'–'}</em>`).join('')}</div>${self.GVKarne?.html?.()??''}<div><button data-e="sil">${S.sil?'Emin misiniz? Tüm ilerleme silinir':'İlerlemeyi sıfırla'}</button></div>`},
kural:()=>`<div>${anaD}</div><h2>Altın kurallar</h2>${ROT.map(r=>`<div><h3>${r[1]}</h3><ul>${KURAL[r[0]].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}`,
kaynak:()=>`<div>${anaD}</div><h2>Kaynaklar</h2><p>Vakalar bu yayınların önerilerine göre kurgulandı. Uygulamadan önce güncel sürümü ve ülke ruhsatını kontrol edin.</p>${kayListe(Object.keys(KAYNAK))}<p>Ders kitabı: Sleisenger ve Fordtran’s Gastrointestinal and Liver Disease, 12. baskı, Elsevier, 2026. İlgili bölüm numarası her vakanın sonundadır.</p><p>İlaç ve tedavi için Kayaalp, Tıbbi Farmakoloji (13. baskı, 2012); tanısal yaklaşım için Stern, Cifu ve Altkorn, Semptomdan Tanıya İç Hastalıkları (4. baskı, 2022) kullanıldı. Kitaplar güncel kılavuzla çeliştiğinde kılavuz esas alındı.</p>`,
sinav(){const s=S.sinav;if(s.n>=s.q.length){const d=s.y.filter(y=>y.ok).length;return`<div>${anaD}</div><h2>Sınav bitti</h2><p class="puan">${d}/${s.q.length}</p><p>${d>=8?'Çok iyi. Yanlış yaptığınız rotasyona bir vaka daha ekleyin.':'Yanlışlarınızın geçtiği vakaları baştan çözün:'}</p>${vakaListe([...new Set(s.q.filter((_,i)=>!s.y[i].ok).map(q=>q[0]))].map(i=>VAKA.find(v=>v.id===i)))}<div><button class="ana" data-e="sinav">Yeni sınav</button></div>`}
 const[id,ki]=s.q[s.n],v=VAKA.find(x=>x.id===id),y=s.y[s.n];return`<div class="ust">${anaD}<b>Soru ${s.n+1}/${s.q.length}</b></div><p class="kucuk">${rotAd(v.rot)}. ${v.yas} yaş, ${v.cins==='K'?'kadın':'erkek'}. ${v.tani}.</p>${soruHtml(v.k[ki],y,'s')}${y?'<div><button class="ana" data-e="sinavileri">Devam</button></div>':''}`},
vaka(){const v=vk(),ai=ADIM.findIndex(a=>a[0]===S.adim);
 const bas=`<div class="ust"><button data-e="ev">Vakadan çık</button><span class="kucuk">${rotAd(v.rot)}</span></div><div class="adim">${ADIM.map((a,i)=>`<span class="${i<=ai?'on':''}" ${i===ai?'aria-current="step"':''}>${a[1]}</span>`).join('')}</div>`;
 const ileri=(t)=>`<div><button class="ana" data-e="ileri">${t}</button></div>`;
 if(S.adim==='h'||S.adim==='m'){const h=S.adim==='h';return bas+`<h2>${h?`${v.ad}, ${v.yas}`:'Neyi muayene edersiniz?'}</h2><p>${h?'Sorularınızı seçin. Kilit soruları atlamak puan kaybettirir, ilgisiz her soru 1 puan götürür.':'Kararınızı değiştirecek bölgeleri seçin.'}</p><div class="liste">${v[S.adim].map((x,i)=>S.ac[S.adim].includes(i)?`<button class="acik" disabled><b>${x[0]}</b><span>${x[1]}</span></button>`:`<button data-e="ac" data-i="${i}">${x[0]}</button>`).join('')}</div>${ileri(h?'Muayeneye geç':'Tetkiklere geç')}`}
 if(S.adim==='t')return bas+`<h2>Hangi tetkikler?</h2><p>Gerekli olanları işaretleyip birlikte isteyin. Gereksiz her istem 3, hastaya zarar verebilecek her istem 7 puan götürür.</p><div class="liste">${v.t.map((x,i)=>S.ac.t.includes(i)?`<button class="acik${x[2]<0?' tuz '+(x[3]||'g'):''}" disabled><b>${x[0]}</b><span>${x[1]}</span>${x[2]<0?`<small class="etiket ${x[3]||'g'}">${x[3]==='z'?'Zararlı istem: bu hastada istenmemeli':'Gereksiz istem'}</small>`:''}</button>`:`<button class="${S.sec.includes(i)?'sec':''}" aria-pressed="${S.sec.includes(i)}" data-e="sec" data-i="${i}">${x[0]}</button>`).join('')}</div><div class="sira"><button data-e="iste" ${S.sec.length?'':'disabled'}>Seçilenleri iste (${S.sec.length})</button><button class="ana" data-e="ileri" ${S.ac.t.length?'':'disabled'}>Kararlara geç</button></div>`;
 if(S.adim==='k'){const y=S.yan[S.kn];return bas+`<p class="kucuk">Karar ${S.kn+1}/${v.k.length}. Şıklar arasında gereksiz ve bu hastada zararlı olanlar da var.</p>${soruHtml(v.k[S.kn],y,v.id)}${y?`<div><button class="ana" data-e="karileri">${S.kn+1<v.k.length?'Sonraki karar':'Sonucu gör'}</button></div>`:''}`}
 const p=puanla(v),kac=['h','m','t'].flatMap(b=>v[b].filter((x,i)=>x[2]>0&&!S.ac[b].includes(i)).map(x=>x[0])),zt=v.t.filter((x,i)=>x[2]<0&&S.ac.t.includes(i)),zk=S.yan.map((y,n)=>y&&!y.ok&&v.k[n].o?v.k[n].o[y.i]:null).filter(o=>o&&o[3]);
 const za=[...zt.filter(x=>x[3]==='z').map(x=>`${x[0]} (tetkik)`),...zk.filter(o=>o[3]==='z').map(o=>`${o[0]}: ${o[2]}`)],ge=[...zt.filter(x=>x[3]!=='z').map(x=>`${x[0]} (tetkik)`),...zk.filter(o=>o[3]==='g').map(o=>`${o[0]}: ${o[2]}`)];
 const soru=`Gastroenteroloji asistanıyım. Kurgusal eğitim vakası: ${v.yas} yaşında ${v.cins==='K'?'kadın':'erkek'}, tanı: ${v.tani}. Bu konunun yönetimini güncel kılavuzlarla, kaynak ve yıl belirterek kısaca anlat.`;
 return bas+`<h2>${v.tani}</h2><div class="sira" style="align-items:center;gap:24px"><p class="puan">${p.top}</p><p>100 üzerinden<br><b>${p.top>=85?'Çok iyi':p.top>=65?'Yeterli':'Yeniden çözün'}</b></p></div><div class="cub">${[['Öykü',p.h,15],['Muayene',p.m,15],['Tetkik',p.t,25],['Karar',p.k,45]].map(x=>`<span>${x[0]}</span><div class="olc"><i style="width:${100*x[1]/x[2]}%"></i></div><em>${x[1]}/${x[2]}</em>`).join('')}</div>
 ${kac.length?`<div><h3>Atladığınız kilit noktalar</h3><ul>${kac.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}${za.length?`<div class="ozet z"><h3>Zararlı seçimleriniz</h3><ul>${za.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}${ge.length?`<div class="ozet g"><h3>Gereksiz seçimleriniz</h3><ul>${ge.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}<div><h3>Bu vakadan kalanlar</h3><ul>${v.ders.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h3>Kaynaklar</h3>${kayListe(v.kay)}</div>
 <div class="sira"><button class="ana" data-e="karma">Sıradaki hasta</button><button data-e="basla" data-i="${v.id}">Yeniden çöz</button><a class="dugme" style="text-decoration:none" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(soru)}">Uzmana danış (Claude)</a></div>`}
};
const kayListe=l=>`<ul>${l.map(k=>k.startsWith('s:')?`<li>Sleisenger ve Fordtran, 12. baskı (2026), ${k.slice(2)}. bölüm</li>`:(KAYNAK[k][1]?`<li>${KAYNAK[k][0]} (<a rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/${KAYNAK[k][1]}/">PubMed</a>)</li>`:`<li>${KAYNAK[k][0]}</li>`)).join('')}</ul>`;
const vakaListe=l=>`<div class="liste">${l.map(v=>`<button class="sat" data-e="basla" data-i="${v.id}"><span><b>${v.ad}, ${v.yas}</b><small>${v.sik}</small></span><em>${v.id in kayit?kayit[v.id]+' puan':''}</em></button>`).join('')||'<p>Eşleşen vaka yok.</p>'}</div>`;

function ciz(tepe){
 document.body.classList.toggle('giris',S.g==='giris');pano.innerHTML=G[S.g]();
 const h=$('#hud');h.hidden=S.g!=='vaka';
 if(S.g==='vaka'){const v=vk(),[a,r]=hal(S.denge);h.innerHTML=`<div class="vit">${[['KB',v.v[0]],['Nabız',v.v[1]],['SpO₂',v.v[2]+'%'],['Ateş',String(v.v[3]).replace('.',',')],['Solunum',v.v[4]]].map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div><div><span class="kucuk" style="color:#fff">Hastanın durumu: <b>${a}</b></span><div class="olc"><i style="width:${S.denge}%;background:${r}"></i></div></div>`}else soyle('');
 self.GV={g:S.g,v:S.g==='vaka'?vk():null,denge:S.denge,adim:S.adim};dispatchEvent(new Event('gv'));
 if(tepe){scrollTo(0,0);const b=pano.querySelector('h1,h2,h3');if(b){b.tabIndex=-1;b.style.outline='none';b.focus({preventScroll:true})}}
}
const git=(g,ek)=>{S={...BOS(),g,...ek};ciz(1)};
function yanitla(y){
 if(S.g==='sinav'){S.sinav.y[S.sinav.n]=y}
 else{S.yan[S.kn]=y;const tu=y.ok?'':(vk().k[S.kn].o?.[y.i]?.[3]||'');dengeOynat(y.ok?10:DENGE[tu]);soyle(y.ok?(S.denge>=75?'Kendimi daha iyi hissediyorum.':''):(S.denge<30||tu==='z'?'Yakını sesleniyor: “Durumu kötüleşiyor!”':'Kendimi daha kötü hissediyorum.'))}
 ciz();pano.querySelector('.geri')?.scrollIntoView({block:'nearest'});
}
const E={
 ev:()=>git('ev'),rot:i=>git('rot',{rot:i}),arsiv:()=>git('arsiv'),karne:()=>git('karne'),kural:()=>git('kural'),kaynak:()=>git('kaynak'),
 ses(){ses=!ses;ciz()},
 sil(){if(!S.sil){S.sil=1;return ciz()}kayit={};sakla();self.GVKarne?.sil?.();S.sil=0;ciz()},
 basla(i){const v=VAKA.find(x=>x.id===i);git('vaka',{id:i,denge:v.denge});soyle(v.sik)},
 karma(){const o=S.id,k=VAKA.filter(v=>!(v.id in kayit)&&v.id!==o),h=k.length?k:VAKA.filter(v=>v.id!==o);E.basla(h[Math.random()*h.length|0].id)},
 sinav:()=>git('sinav',{sinav:{q:karistir(VAKA.flatMap(v=>v.k.map((_,i)=>[v.id,i]))).slice(0,10),n:0,y:[]}}),
 sinavileri(){S.sinav.n++;if(S.sinav.n>=S.sinav.q.length)self.GVBulut?.denemeKaydet(sinavOzet());ciz(1)},
 ac(i){S.ac[S.adim].push(+i);const x=vk()[S.adim][i];soyle(S.adim==='h'?x[1]:'');ciz();pano.querySelectorAll('.liste button')[i].scrollIntoView({block:'nearest'})},
 sec(i){i=+i;S.sec=S.sec.includes(i)?S.sec.filter(x=>x!==i):[...S.sec,i];ciz();pano.querySelectorAll('.liste button')[i].focus({preventScroll:true})},
 iste(){const v=vk();for(const i of S.sec)if(v.t[i][2]<0)dengeOynat(v.t[i][3]==='z'?-12:-4);S.ac.t.push(...S.sec);S.sec=[];ciz()},
 ileri(){S.adim={h:'m',m:'t',t:'k'}[S.adim];S.sec=[];soyle('');ciz(1)},
 yanit(i){i=+i;const k=S.g==='sinav'?aktifSinav():vk().k[S.kn];yanitla({i,ok:!!k.o[i][1]})},
 karileri(){const v=vk();soyle('');if(S.kn+1<v.k.length)S.kn++;else{S.adim='s';kayit[v.id]=Math.max(kayit[v.id]||0,puanla(v).top);sakla();self.GVBulut?.denemeKaydet(denemeOzet(v))}ciz(1)}
};
const aktifSinav=()=>{const[a,b]=S.sinav.q[S.sinav.n];return VAKA.find(v=>v.id===a).k[b]};
pano.addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b&&!b.disabled)E[b.dataset.e](b.dataset.i)});
pano.addEventListener('submit',e=>{e.preventDefault();const d=$('#doz').value.trim();
 // Türkçe yazım: "9.000" bin ayırıcı, "0,5" ondalık
 const n=/^\d{1,3}(\.\d{3})+$/.test(d)?+d.replace(/\./g,''):/^\d+([.,]\d+)?$/.test(d)?+d.replace(',','.'):NaN;
 if(!isFinite(n)){$('#dozuyari').textContent='Yalnızca sayı yazın, örneğin 0,5 ya da 100.';return}
 const k=S.g==='sinav'?aktifSinav():vk().k[S.kn];yanitla({d,ok:n>=k.doz[0]-1e-9&&n<=k.doz[1]+1e-9})});
pano.addEventListener('input',e=>{if(e.target.id!=='ara')return;const q=e.target.value.toLocaleLowerCase('tr');$('#sonuc').innerHTML=vakaListe(VAKA.filter(v=>[v.ad,v.sik,rotAd(v.rot)].join(' ').toLocaleLowerCase('tr').includes(q)))});
self.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(S.g==='ev')ciz()});
const hot=self.claude?.hot;hot?.snapshot?.(()=>S);
// Açılış ekranı beklemeden çizilir; kayıtlı durum gelirse ve kullanıcı henüz ilerlemediyse geri yüklenir.
const ac=d=>{if(d?.g&&S.g==='giris'){S={...BOS(),...d};ciz()}};
ciz();if(hot?.ready)hot.ready(ac);else ac(hot?.data);
}
