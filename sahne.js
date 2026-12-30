// 3B sahne: girişte hastanenin endoskopi ünitesi (işlemdeki hasta ve hekim), vakada aynı odada hasta başı.
const yer=document.getElementById('sahne');
try{
const T=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js');
// Hız: yüksek çözünürlüklü ekranlarda piksel oranı sınırlı, kenar yumuşatma yalnız 1x ekranda.
const dpr=Math.min(devicePixelRatio||1,1.5);
const R=new T.WebGLRenderer({antialias:dpr<1.25});R.setPixelRatio(dpr);R.domElement.style.opacity=0;yer.append(R.domElement);
const az=matchMedia('(prefers-reduced-motion:reduce)');
const kam=new T.PerspectiveCamera(44,1,.1,60);
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o});
const kap=(p,g,m,x=0,y=0,z=0)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);p.add(a);return a};
const kut=(p,w,h,d,m,x,y,z)=>kap(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const tuval=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return[c.getContext('2d'),t]};

// --- Endoskopi ünitesi ---
const oda=new T.Scene();oda.background=new T.Color('#4a1433');oda.add(new T.HemisphereLight('#ffe9df','#5a2040',1.9));
const lam=new T.DirectionalLight('#fff3e0',2.1);lam.position.set(-3,6,5);oda.add(lam);
kut(oda,14,.1,10,mat('#a85a6c'),0,-.05,0);kut(oda,14,6,.1,mat('#7a2850'),0,3,-2.4);kut(oda,14,1.1,.14,mat('#f4a59b'),0,.55,-2.36);
kut(oda,.1,6,10,mat('#6a2246'),-4.2,3,2.6);kut(oda,.14,1.1,10,mat('#f4a59b'),-4.13,.55,2.6);
// Pencere
kut(oda,1.9,1.5,.06,mat('#ffd9a0',{emissive:'#f2c744',emissiveIntensity:.35}),-1.9,2.75,-2.33);kut(oda,.06,1.5,.1,mat('#fff'),-1.9,2.75,-2.3);kut(oda,1.9,.06,.1,mat('#fff'),-1.9,2.75,-2.3);
// Duvardaki birim levhası
const[lv,lvT]=tuval(512,96);const levha=()=>{lv.fillStyle='#fff7f4';lv.fillRect(0,0,512,96);lv.fillStyle='#8c1d4f';lv.fillRect(0,0,14,96);lv.fillStyle='#33091f';lv.font='800 46px Gabarito,Figtree,sans-serif';lv.textBaseline='middle';lv.fillText('ENDOSKOPİ ÜNİTESİ',40,50);lvT.needsUpdate=true};
levha();document.fonts?.ready?.then(levha);
kap(oda,new T.PlaneGeometry(2.3,.43),new T.MeshBasicMaterial({map:lvT}),.4,3.4,-2.34);
// Tavan lambası
kut(oda,2.4,.06,1.2,mat('#fff',{emissive:'#fff4e0',emissiveIntensity:.9}),0,4.6,0);
const beyaz=mat('#fff4ef'),metal=mat('#cdb9c2',{metalness:.4,roughness:.4}),koyu=mat('#1d0813');
// Endoskop dolabı: cam kapak, asılı endoskoplar
{const d=new T.Group();d.position.set(-3.55,0,-1.6);oda.add(d);kut(d,1,2.4,.6,mat('#e9d3d6'),0,1.2,0);kut(d,.86,1.9,.05,mat('#bfe3e8',{transparent:true,opacity:.45,roughness:.1}),0,1.35,.31);
 const kab=mat('#2a1a22',{roughness:.4});for(const x of[-.27,-.09,.09,.27]){kap(d,new T.CylinderGeometry(.018,.018,1.6,6),kab,x,1.3,.12);kap(d,new T.SphereGeometry(.05,10,8),mat('#5a4a52'),x,2.12,.12)}}
// Perde
{const m=mat('#f4a59b',{side:T.DoubleSide});for(let i=0;i<9;i++){const p=kap(oda,new T.PlaneGeometry(.34,3),m,3.1+i*.2,1.75,.4-i*.03);p.rotation.y=(i%2?.6:-.6)-1.3}kut(oda,2.2,.04,.04,metal,3.9,3.27,.28)}
const yat=new T.Group();oda.add(yat);
kut(yat,2.7,.16,1.15,metal,0,.55,0);kut(yat,2.6,.22,1.05,beyaz,0,.74,0);for(const x of[-1.2,1.2])for(const z of[-.45,.45])kut(yat,.07,.55,.07,metal,x,.27,z);
const sirt=new T.Group();sirt.position.set(-.35,.84,0);sirt.rotation.z=-.62;yat.add(sirt);kut(sirt,1.05,.16,1.05,beyaz,-.5,0,0);kut(sirt,.42,.16,.7,mat('#f2c744'),-.78,.14,0);
const ten=mat('#e8b08e'),onluk=mat('#8fc7c4'),sac=mat('#3a2520');
const gov=kap(sirt,new T.CapsuleGeometry(.27,.42,8,20),onluk,-.16,.28,0);gov.rotation.z=Math.PI/2;
const bas=new T.Group();bas.position.set(-.8,.42,0);bas.rotation.z=.62;sirt.add(bas);
kap(bas,new T.SphereGeometry(.23,28,22),ten);const ust=kap(bas,new T.SphereGeometry(.245,28,18,0,7,0,1.35),sac,-.02,.02,0);ust.rotation.z=.55;
const uzun=kap(bas,new T.CapsuleGeometry(.17,.2,6,16),sac,-.13,-.1,0);
const akg=mat('#fff'),goz=[];for(const z of[-.085,.085]){const g=new T.Group();g.position.set(.195,.03,z);bas.add(g);kap(g,new T.SphereGeometry(.042,14,10),akg);kap(g,new T.SphereGeometry(.022,10,8),mat('#2a1212'),.03,0,0);goz.push(g)}
kap(bas,new T.SphereGeometry(.035,12,8),ten,.23,-.03,0);const agiz=kut(bas,.02,.016,.09,mat('#a34550'),.205,-.105,0);
const agizlik=kap(bas,new T.TorusGeometry(.04,.014,8,16),mat('#2a9a8f'),.215,-.1,0);agizlik.rotation.y=Math.PI/2;
const kollar=[];for(const z of[-.36,.36]){const k=kap(sirt,new T.CapsuleGeometry(.075,.5,6,12),ten,.05,.24,z);k.rotation.z=1.25;kollar.push(k)}
const ort=mat('#c23b63'),karin=kap(yat,new T.SphereGeometry(.42,28,18),ort,.12,.93,0);
const bac=kap(yat,new T.CapsuleGeometry(.33,1.05,8,20),ort,.72,.88,0);bac.rotation.z=Math.PI/2;bac.scale.set(.62,1,1.35);
const kisi=[gov,bas,...kollar,karin,bac];
// Serum askısı
kut(oda,.04,2.2,.04,metal,-1.75,1.1,-.75);kut(oda,.4,.04,.04,metal,-1.6,2.2,-.75);kut(oda,.2,.32,.09,mat('#fff1c2',{transparent:true,opacity:.85}),-1.45,1.98,-.75);
// Endoskopi kulesi: üstte monitör izi, altta endoskop görüntüsü
const kule=new T.Group();kule.position.set(1.3,0,-1.45);kule.rotation.y=-.25;oda.add(kule);
kut(kule,.95,.1,.6,metal,0,.12,0);kut(kule,.06,2.1,.5,metal,-.42,1.15,0);kut(kule,.06,2.1,.5,metal,.42,1.15,0);for(const y of[.5,.85])kut(kule,.8,.24,.48,beyaz,0,y,0);
kut(kule,.12,.05,.02,mat('#7fe0b8',{emissive:'#7fe0b8',emissiveIntensity:1}),-.25,.85,.25);
const[ek,ekT]=tuval(384,216);kut(kule,1.3,.78,.06,koyu,0,2.35,.3);kap(kule,new T.PlaneGeometry(1.2,.68),new T.MeshBasicMaterial({map:ekT}),0,2.35,.34);
const[lc,lcT]=tuval(288,198);kut(kule,1,.68,.06,koyu,0,1.5,.26);kap(kule,new T.PlaneGeometry(.9,.6),new T.MeshBasicMaterial({map:lcT}),0,1.5,.3);
// --- Hekim (yalnız giriş sahnesinde): hastanın başında, endoskopu tutuyor ---
const hekim=new T.Group();hekim.position.set(-.55,0,-.95);hekim.rotation.y=.35;oda.add(hekim);
const forma=mat('#2f6f78'),bone=mat('#8fc7c4'),eldiven=mat('#7fb6e0');
for(const z of[-.12,.12])kap(hekim,new T.CapsuleGeometry(.09,.7,6,12),forma,0,.45,z);
kap(hekim,new T.CapsuleGeometry(.22,.55,8,16),forma,0,1.22,0);
const hBas=new T.Group();hBas.position.set(0,1.78,0);hekim.add(hBas);kap(hBas,new T.SphereGeometry(.17,22,16),ten);kap(hBas,new T.SphereGeometry(.18,22,12,0,7,0,1.2),bone,0,.03,0);
kut(hBas,.08,.12,.2,mat('#e9f5f4'),.14,-.06,0);for(const z of[-.06,.06])kap(hBas,new T.SphereGeometry(.022,10,8),mat('#2a1212'),.155,.04,z);
const kolS=kap(hekim,new T.CapsuleGeometry(.065,.42,6,12),forma,.22,1.25,.2);kolS.rotation.set(.4,0,1.15);
const kolD=kap(hekim,new T.CapsuleGeometry(.065,.42,6,12),forma,.2,1.2,-.22);kolD.rotation.set(-.2,0,1.25);
kap(hekim,new T.SphereGeometry(.06,10,8),eldiven,.42,1.12,.32);const kumanda=kut(hekim,.09,.22,.07,koyu,.42,1.1,-.3);
const kab=mat('#241019',{roughness:.4});
const kablo=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-.32,1.1,-.62],[-.2,1.0,-.35],[-.4,1.35,-.1],[-.6,1.55,0]].map(p=>new T.Vector3(...p))),40,.016,6),kab);oda.add(kablo);
const kablo2=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-.2,1.06,-1.25],[.3,.55,-1.5],[.8,.4,-1.4],[1.1,.9,-1.3]].map(p=>new T.Vector3(...p))),40,.022,6),kab);oda.add(kablo2);
const yardim=[hekim,kablo,kablo2,agizlik];

// --- Ekran çizimleri (2B tuval: ucuz) ---
function iz(s){const n=G.v?.v[1]||76,w=384;ek.fillStyle='#1d0813';ek.fillRect(0,0,w,216);ek.strokeStyle='#7fe0b8';ek.lineWidth=4;ek.beginPath();
 for(let x=0;x<w;x+=3){const f=((s-(w-x)/120)*n/60%1+1)%1;let y=0;if(f<.03)y=f/.03*9;else if(f<.06)y=-60*(1-Math.abs(f-.045)/.015);else if(f<.09)y=12;else if(f>.22&&f<.36)y=-13*Math.sin((f-.22)/.14*Math.PI);ek.lineTo(x,92+y)}ek.stroke();
 ek.fillStyle='#f2c744';ek.font='bold 58px Figtree,sans-serif';ek.fillText(String(n),22,196);ek.fillStyle='#8fd8ff';ek.fillText('%'+(G.v?.v[2]||98),230,196);ekT.needsUpdate=true}
function lumen(s){const w=288,h=198,cx=w/2+Math.sin(s*.6)*14,cy=h/2+Math.cos(s*.45)*10;lc.fillStyle='#000';lc.fillRect(0,0,w,h);
 lc.save();lc.beginPath();lc.arc(w/2,h/2,h*.62,0,7);lc.clip();
 const g=lc.createRadialGradient(cx,cy,4,w/2,h/2,h*.7);g.addColorStop(0,'#2a0614');g.addColorStop(.25,'#7a2236');g.addColorStop(.6,'#d66f6c');g.addColorStop(1,'#f6b0a0');lc.fillStyle=g;lc.fillRect(0,0,w,h);
 const ad=(s*.35)%1;for(let k=6;k>=0;k--){const r=(k+ad)/7,R2=8+r*r*h*.9;lc.strokeStyle=`rgba(${120+r*120|0},${30+r*60|0},${50+r*50|0},${.25+r*.5})`;lc.lineWidth=2+r*9;
  lc.beginPath();lc.ellipse(cx+(w/2-cx)*r,cy+(h/2-cy)*r,R2*1.1,R2*(.82+.08*Math.sin(k+s)),Math.sin(k*1.7)*.3,0,7);lc.stroke()}
 lc.fillStyle='#ffffffaa';lc.beginPath();lc.ellipse(w*.32,h*.3,9,4,-.5,0,7);lc.fill();lc.restore();
 lc.fillStyle='#fff';lc.font='bold 13px Figtree,sans-serif';lc.fillText('GİS-1',10,18);lcT.needsUpdate=true}

const SARI=new Set(['sbp','aih','kolanjit','pankreas','alf','hrs']),ASIT=new Set(['sbp','hrs']);
let G=self.GV||{g:'giris'};const saglam=new T.Color('#e8b08e'),soluk=new T.Color('#e9d3c8'),sari=new T.Color('#e3bb4f');
function uygula(){G=self.GV||G;const v=G.v,giris=G.g==='giris',asitli=v&&(v.asit||ASIT.has(v.id));
 for(const p of kisi)p.visible=!!v||giris;for(const p of yardim)p.visible=giris;
 if(v){ten.color.copy(saglam).lerp(soluk,Math.max(0,1-G.denge/75)*.9);if((v.sari||SARI.has(v.id))){ten.color.lerp(sari,.6);akg.color.set('#f2d65a')}else akg.color.set('#fff');
  sac.color.set(v.yas>=62?'#d8cfd0':'#3a2520');uzun.visible=v.cins==='K';karin.scale.set(1,asitli?1.15:.6,asitli?1.15:.95);
  agiz.scale.z=G.denge>=75?1.25:.8;goz.forEach(g=>g.userData.k=G.denge<30?.45:1)}
 else{ten.color.copy(saglam);akg.color.set('#fff');sac.color.set('#3a2520');uzun.visible=false;karin.scale.set(1,.6,.95);goz.forEach(g=>g.userData.k=giris?.5:1)}
 boy()}
let W=1,H=1;
function boy(){W=Math.max(1,yer.clientWidth);H=Math.max(1,yer.clientHeight);R.setSize(W,H);kam.aspect=W/H;
 // Giriş ekranında yazıya yer aç: genişte sahne sağa, dikey ekranda yukarı kayar
 if(G.g==='giris'&&W/H>1.2)kam.setViewOffset(W,H,-W*.14,0,W,H);else if(G.g==='giris'&&W/H<.9)kam.setViewOffset(W,H,0,H*.2,W,H);else kam.clearViewOffset();kam.updateProjectionMatrix()}
// Kamera: hedef bölge görünür alana sığacak uzaklıkta durur (dar/dikey bölmede yarım görüntü kalmasın)
const hedef=new T.Vector3(),kx={x:.2,y:1.3,d:6,a:.45};
function kurgu(s){const giris=G.g==='giris',yak=G.v&&(G.adim==='h'||G.adim==='m');
 const gen=giris?4.6:yak?3.7:4.1,yuk=giris?3.2:2.7,cx=giris?.1:yak?0:.05,cy=giris?1.45:yak?1.25:1.35;
 const t=Math.tan(kam.fov*Math.PI/360),d=Math.max(gen/2/(t*kam.aspect),yuk/2/t)+.6;
 const a=giris?.42+Math.sin(s*.08)*.22:.14;
 const k=giris?.02:.06;kx.x+=(cx-kx.x)*k;kx.y+=(cy-kx.y)*k;kx.d+=(d-kx.d)*k;kx.a+=(a-kx.a)*k;
 kam.position.set(kx.x+Math.sin(kx.a)*kx.d,kx.y+.75+Math.sin(s*.3)*.03,Math.cos(kx.a)*kx.d);hedef.set(kx.x,kx.y,-.2);kam.lookAt(hedef)}
let sonEk=-1e9,ilk=true;
function kare(ms){const s=az.matches?6:ms/1000,giris=G.g==='giris';
 kurgu(s);if(az.matches){kx.x=giris?.1:.15;}
 const so=Math.sin(s*Math.PI*2*(G.v?.v[4]||14)/60);gov.scale.set(1+.03*so,1,1+.045*so);
 if(G.v){bas.rotation.y=Math.sin(s*.5)*.15-.75;const kir=(s%4.2)<.13?.1:1;goz.forEach(g=>g.scale.y=kir*(g.userData.k||1))}
 else{bas.rotation.y=-.4;goz.forEach(g=>g.scale.y=g.userData.k||1)}
 if(giris){hBas.rotation.z=-.25+Math.sin(s*.9)*.05;hBas.rotation.y=Math.sin(s*.4)*.25;kumanda.rotation.x=Math.sin(s*1.3)*.15}
 if(ms-sonEk>66||az.matches){sonEk=ms;iz(s);lumen(s)}
 R.render(oda,kam);if(ilk){ilk=false;R.domElement.style.transition='opacity .5s';R.domElement.style.opacity=1}}
addEventListener('gv',()=>{uygula();if(az.matches)kare(0)});addEventListener('resize',()=>{boy();if(az.matches)kare(0)});
uygula();{const t=Math.tan(kam.fov*Math.PI/360);kx.d=Math.max(4.6/2/(t*kam.aspect),3.2/2/t)+.6}
if(az.matches)kare(0);else R.setAnimationLoop(t=>{if(document.hidden)return;try{kare(t)}catch(e){R.setAnimationLoop(null);console.warn('3B sahne durdu.',e)}});
}catch(e){console.warn('3B sahne açılamadı, düz arka planla devam ediliyor.',e)}
