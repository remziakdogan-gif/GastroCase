// Hasta sesi ve menü müziği. Replikler önceden kaydedildi (ses/<vaka>.mp3; konumlar ses/liste.js): cihazda Türkçe ses yüklü olması gerekmez.
// Kayıt açılamazsa cihazın Türkçe sesi denenir. <audio> kullanılır; iPhone sessiz anahtarı açıkken de duyulur.
const Muzik={a:null,acik:false,ses:.35,ister:true,kisik:false,
 duzey(){return Math.sqrt(this.ses)*(this.kisik?.3:1)},
 baslat(){this.ister=true;if(!this.a){this.a=new Audio('ses/muzik.mp3');this.a.loop=true;this.a.preload='auto'}this.a.volume=this.duzey();this.acik=true;this.a.play().catch(()=>{this.acik=false})},
 durdur(){this.acik=false;this.ister=false;this.a?.pause()},
 ayarla(v){this.ses=v;if(this.a)this.a.volume=this.duzey()},
 kis(k){this.kisik=k;if(this.a)this.a.volume=this.duzey()}};
const SES={a:null,acik:true,id:null,blob:{},son:null,z:0,
 el(){if(!this.a){this.a=new Audio();this.a.preload='auto'}return this.a},
 cihaz(t){const s=self.speechSynthesis,v=s?.getVoices().find(x=>x.lang.toLowerCase().startsWith('tr'));if(!s||!t)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(v)u.voice=v;s.speak(u)},
 sus(){clearInterval(this.z);this.a?.pause();self.speechSynthesis?.cancel();if(Muzik.kisik)Muzik.kis(false)},
 // dosya: ses/ altındaki ad; [b,s]: saniye olarak baş ve son
 cal(ad,b,s,t){this.sus();const a=this.el(),src=this.blob[ad]||`ses/${ad}.mp3`,bu=this.son={ad,b,s,t};
  const git=()=>{try{a.currentTime=b}catch{}},hata=()=>{if(this.son===bu&&!bu.y){bu.y=1;clearInterval(this.z);Muzik.kis(false);this.cihaz(t)}};
  a.onerror=hata;a.onloadedmetadata=()=>{if(this.son===bu&&b>.2)git()};
  if(a.dataset.src!==src){a.dataset.src=src;a.src=src}else git();
  Muzik.kis(true);a.play().catch(e=>{if(e.name!=='AbortError')e.name==='NotAllowedError'?Muzik.kis(false):hata()});
  this.z=setInterval(()=>{if(a.ended||(!a.seeking&&a.currentTime>=s&&a.currentTime<s+3))this.sus()},40);
  if(!this.blob[ad]&&!ad.startsWith('genel')){this.blob={};fetch(`ses/${ad}.mp3`).then(r=>r.ok?r.blob():null).then(x=>{if(x&&this.son?.ad===ad)this.blob[ad]=URL.createObjectURL(x)}).catch(()=>{})}},
 soyle(v,t){if(!t)return this.sus();if(!this.acik)return;
  const L=self.SESLER?.[v?.id];if(!L)return this.cihaz(t);
  const g=t.startsWith('Kendimi daha iyi')?0:t.startsWith('Kendimi daha kötü')?1:t.startsWith('Yakını sesleniyor')?2:-1;
  if(g>=0){const y=self.SESLER["genel"+L[0]],x=y[1][g];return this.cal(y[2]||"genel"+L[0],x[0],x[1],t)}
  const i=t===v.sik?0:v.h.findIndex(x=>x[1]===t)+1,x=L[1][i];if(!x||(i===0&&t!==v.sik))return this.cihaz(t);this.cal(L[2]||v.id,x[0],x[1],t)},
 tekrar(){if(this.acik&&this.son)this.cal(this.son.ad,this.son.b,this.son.s,this.son.t)}};
addEventListener('gv',()=>{if(!self.GV?.v&&SES.son){SES.sus();SES.son=null}});
// Tarayıcılar sesi ancak bir dokunuştan sonra açar: müzik ilk dokunuşta başlar.
addEventListener('click',e=>{if(Muzik.ister&&!Muzik.acik&&!e.target.closest?.('[data-e=muzik]'))Muzik.baslat()},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){SES.sus();Muzik.a?.pause()}else if(Muzik.acik)Muzik.a?.play().catch(()=>{})});
document.getElementById('soz')?.addEventListener('click',()=>SES.tekrar());
