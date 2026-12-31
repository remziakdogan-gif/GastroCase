// Vakada hasta, tanıtımda hekim ve hasta çizimi. Görünüm yaşa, cinsiyete ve klinik duruma göre seçilir; aynı vaka hep aynı kişidir.
(()=>{
const yer=document.getElementById('sahne'),kat=document.createElement('div');kat.id='kisiler';kat.setAttribute('aria-hidden','true');yer.append(kat);
const hs=t=>{let h=7;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0},sec=(l,h)=>l[h%l.length];
const E_G=['ButtonShirt','Shirt','Hoodie','ShirtFilled','StripedShirt','PoloSweater','Sweater','SportyShirt'],K_G=['ShirtCoat','DotJacket','StripedShirt','Sweater','Turtleneck','SweaterDots','SportyShirt','Shirt'],
 E_H=['ShortVolumed','ShortMessy','ShortCurly','Pomp','Short','FlatTop'],K_H=['Medium','Long','Bun','MediumBangsFilled','MediumShort','MediumLong','LongCurly','Hijab'];
const SARI=new Set(['sbp','aih','kolanjit','pankreas','alf','hrs']);
const sariMi=v=>v.sari||SARI.has(v.id)||v.m.some(x=>/sklera|cilt|deri|genel|göz/i.test(x[0])&&/ikter|sarı/i.test(x[1])&&!/yok|değil/i.test(x[1]));
function kimlik(v){const h=hs(v.id),k=v.cins==='K',yasli=v.yas>=62,sari=sariMi(v);
 let sac=k?(yasli?sec(sari?['Hijab']:['GrayMedium','GrayBun','Hijab'],h>>>3):sec(K_H,h>>>3)):yasli?sec(sari?['BaldTop','Bald']:['GrayShort','BaldTop','GrayShort','Bald'],h>>>3):sec(v.yas>=45?[...E_H,'BaldTop']:E_H,h>>>3);
 // sarılıkta dolgu tene ait olsun diye koyu renkli giysi
 const g=sac==='Hijab'?sec(['Turtleneck','SweaterDots'],h>>>7):sari?sec(k?['Turtleneck','SportyShirt','SweaterDots']:['ShirtFilled','PoloSweater','SportyShirt'],h>>>7):sec(k?K_G:E_G,h>>>7);
 const s=!k&&v.yas>=28&&(h>>>11)%5<2?(yasli&&!sari?'GrayFull':sec(['Chin','FullMedium','MoustacheThin'],h>>>13)):null,a=v.yas>=50&&(h>>>16)%3===0?sec(['GlassRound','GlassAviator'],h>>>18):null;
 const t=(v.sik+' '+v.tani).toLocaleLowerCase('tr');
 return{g,sac,s,a,sari,hafif:v.m.some(x=>/hafif ikter|hafif sarı/i.test(x[1])),dert:/ağrı|sancı|kıvran|kus|bulantı|öğür|kanam|kan geldi|yanıyor|ateş|nefes|şiş|halsiz|ishal|kaşın|çıkamad|sarar|kork|yorul/.test(t),uyku:/entübe|bilinci kapalı|koma|uyandıramı/.test(t)}}
const ter='<g class="ter" fill="#8fd8ff" stroke="var(--cz)" stroke-width="5"><path d="M545 150c-14 24-20 34-20 45a20 20 0 0 0 40 0c0-11-6-21-20-45z"/><path d="M590 215c-10 17-15 25-15 33a15 15 0 0 0 30 0c0-8-5-16-15-33z"/></g>';
const ciz=(k,yuz,sin,ek='')=>`<svg class="kisi ${sin}" viewBox="-90 0 1010 1150" style="--cz:#33091f;--tn:${k.sari?(k.hafif?'#f8e5a4':'#f3d774'):'#fff7f4'}"><g class="nefes"><g>${CIZIM.g[k.g]}</g><g class="bas"><g transform="translate(225 0)">${CIZIM.h[k.sac]}${CIZIM.f[yuz]}${k.s?CIZIM.s[k.s]:''}${k.a?CIZIM.a[k.a]:''}</g>${ek}</g></g></svg>`;
let son='',onceki=null,gecici='',zaman=0;
function yuzSec(k,v,d){if(k.uyku||d<12)return'EyesClosed';if(gecici)return gecici;if(d<45)return'Tired';if(k.dert&&d<92)return d<70?'Tired':'Solemn';return d>=70?'Smile':'Tired'}
function guncelle(){const G=self.GV||{g:'tanitim'};let h='';
 if(G.g==='tanitim')h=ciz({g:'DocStethoscope',sac:'Medium'},'Smile','hekim')+ciz({g:'ShirtFilled',sac:'GrayShort',a:'GlassRound'},'Tired','misafir');
 else if(G.v){const v=G.v,d=G.denge,k=kimlik(v);
  if(onceki&&onceki.id===v.id&&onceki.d!==d){gecici=d<onceki.d?'ConcernedFear':'Calm';clearTimeout(zaman);zaman=setTimeout(()=>{gecici='';guncelle()},4000)}
  else if(!onceki||onceki.id!==v.id){gecici='';clearTimeout(zaman)}
  onceki={id:v.id,d};h=ciz(k,yuzSec(k,v,d),'hasta',d<45||v.v[3]>=38.3||v.v[1]>=115?ter:'')}
 else{onceki=null;gecici='';clearTimeout(zaman)}
 if(h!==son){son=h;kat.innerHTML=h}}
addEventListener('gv',guncelle);guncelle();
// Konuşurken baş hafifçe oynar
const soz=document.getElementById('soz');let kz=0;if(soz)new MutationObserver(()=>{if(soz.hidden||!soz.textContent)return kat.classList.remove('konus');kat.classList.add('konus');clearTimeout(kz);kz=setTimeout(()=>kat.classList.remove('konus'),Math.min(6000,soz.textContent.length*55))}).observe(soz,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']});
})();
