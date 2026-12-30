// 3B sahne: tanıtımda hastanenin endoskopi ünitesi (işlemdeki hasta ve hekim), giriş ekranında hastanenin dışı
// (yamaçta kiremit renkli bloklar, önde çay bahçesi, arkada deniz ve dağlar), vakada endoskopi odasında hasta başı.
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

// --- Hastanenin dışı (giriş ekranı): stilize, ucuz geometri; pencere, çay ve araçlar tek çizimde (InstancedMesh) ---
let dis=null;const disH=new T.Vector3(-3,6,4);
function disKur(){
 const S=new T.Scene();S.background=new T.Color('#dce8ee');S.fog=new T.Fog('#dce8ee',70,190);dis=S;
 S.add(new T.HemisphereLight('#f6f9ff','#6c7d55',1.8));const gn=new T.DirectionalLight('#fff0d8',2.3);gn.position.set(-30,40,30);S.add(gn);
 kut(S,600,.1,260,mat('#86aecb',{roughness:.25,metalness:.1}),0,-3.2,-170);
 const dm=mat('#a9bcc2',{flatShading:true});for(const[x,z,r,h]of[[-95,-150,34,16],[-62,-160,26,11],[-128,-140,30,14],[-30,-175,22,7],[90,-185,36,9]]){const c=kap(S,new T.ConeGeometry(r,h,7),dm,x,h/2-3.2,z);c.scale.z=.45}
 kut(S,240,.4,62,mat('#79a35a'),0,-.2,-1);
 // yamaç ve çay bahçesi: önde aşağı inen sıralar
 kut(S,240,.4,40,mat('#6d9650'),0,-5,40).rotation.x=-.26;
 const ce=[];for(let r=0;r<12;r++)for(let x=-70;x<=70;x+=1.7){const z=20+r*2.15,y=-1.2-r*.58+Math.sin(x*.21+r)*.08;ce.push([x+(r%2)*.8,y,z,.95+Math.sin(x*3.1+r*7)*.12])}
 const cay=new T.InstancedMesh(new T.SphereGeometry(1,8,6),mat('#3e7135',{roughness:.95}),ce.length),m4=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(),po=new T.Vector3();
 ce.forEach(([x,y,z,k],i)=>{cay.setMatrixAt(i,m4.compose(po.set(x,y,z),q,sc.set(1.05*k,.62*k,.9*k)))});S.add(cay);
 // otopark, yollar, korkuluk
 kut(S,40,.06,9,mat('#a7a39f'),-18,.02,11);kut(S,110,.06,3,mat('#8f8b88'),5,.03,16.5);kut(S,110,.5,.12,mat('#e8e4e0'),5,.3,18.2);
 const tugla=mat('#b96f5e'),tugla2=mat('#c68373'),cati=mat('#a1443a'),gri=mat('#cdc6c0'),pen=[];
 function blok(x,z,w,d,kat,m,catiVar=true){const h=kat*1.15;kut(S,w,h,d,m,x,h/2,z);kut(S,w+.3,.25,d+.3,mat('#d9cfc8'),x,h,z);
  if(catiVar){const c=kap(S,new T.ConeGeometry(1,1,4),cati,x,h+Math.min(w,d)*.17+.12,z);c.rotation.y=Math.PI/4;c.scale.set((w+.6)/Math.SQRT2,Math.min(w,d)*.34,(d+.6)/Math.SQRT2)}
  for(let k=0;k<kat;k++){const y=.75+k*1.15;for(let u=-w/2+1;u<=w/2-.9;u+=1.45)pen.push([x+u,y,z+d/2+.02,0]);for(let u=-d/2+1;u<=d/2-.9;u+=1.6){pen.push([x-w/2-.02,y,z+u,1]);pen.push([x+w/2+.02,y,z+u,1])}}}
 blok(-30,3,16,10,3,tugla);blok(-17,4,10,11,4,gri,false);blok(-9,-2,9,9,8,tugla);blok(1.5,-7,12,10,9,tugla);blok(-1,5,11,8,3,tugla2);blok(11,-1,9,12,8,tugla);blok(18,-3,4,10,7,gri,false);blok(25.5,-1,11,10,6,tugla);
 kut(S,1.4,2.2,1.4,mat('#8a5246'),3,12.6,-9);
 const pg=new T.InstancedMesh(new T.BoxGeometry(.8,.85,.06),mat('#3a4652',{roughness:.3,metalness:.25}),pen.length);
 pen.forEach(([x,y,z,yan],i)=>{q.setFromAxisAngle(sc.set(0,1,0),yan?Math.PI/2:0);pg.setMatrixAt(i,m4.compose(po.set(x,y,z),q,sc.set(1,1,1)))});S.add(pg);
 // giriş saçağı (beyaz çerçeve) ve levha
 const by=mat('#f4f1ee');for(const x of[-21,-17,-13])kut(S,.25,3,.25,by,x,1.5,10.5);kut(S,9,.25,4.5,by,-17,3.1,8.7);for(let x=-21;x<=-13;x+=1)kut(S,.12,.4,4.5,by,x,3.35,8.7);
 const[lv,lvT]=tuval(512,64);const yaz=()=>{lv.fillStyle='#f7f3ef';lv.fillRect(0,0,512,64);lv.fillStyle='#8c1d4f';lv.font='800 34px Gabarito,Figtree,sans-serif';lv.textBaseline='middle';lv.fillText('GASTROCASE EĞİTİM HASTANESİ',18,34);lvT.needsUpdate=true};yaz();document.fonts?.ready?.then(yaz);
 kap(S,new T.PlaneGeometry(8,1),new T.MeshBasicMaterial({map:lvT}),-17,4.2,9.6+1.2);
 // araçlar: renkli gövdeler tek çizimde
 const ar=[];for(let i=0;i<9;i++)ar.push([-35+i*2.6,8.6,0]);for(let i=0;i<8;i++)ar.push([-33.7+i*2.6,13,0]);ar.push([-6,14.6,1]);
 const renk=['#e9e9ec','#c8323a','#2d4a8a','#f2c744','#59606b','#ffffff','#9aa3ad','#1f2a33'];
 const gv=new T.InstancedMesh(new T.BoxGeometry(1.4,.7,2.6),mat('#ffffff',{roughness:.45}),ar.length),ust=new T.InstancedMesh(new T.BoxGeometry(1.25,.5,1.4),mat('#2b3640',{roughness:.3}),ar.length);
 ar.forEach(([x,z,yon],i)=>{q.setFromAxisAngle(sc.set(0,1,0),yon?Math.PI/2:0);gv.setMatrixAt(i,m4.compose(po.set(x,.45,z),q,sc.set(1,1,1)));ust.setMatrixAt(i,m4.compose(po.set(x,1,z),q,sc.set(1,1,1)));gv.setColorAt(i,new T.Color(renk[i%renk.length]))});S.add(gv,ust);
 kut(S,2.4,2.4,8,mat('#f2c744'),-27,1.3,6.6);kut(S,2.45,.8,7.8,mat('#3a4652'),-27,1.9,6.6);
 // ağaçlar ve aydınlatma direkleri
 const yap=mat('#4f8a3f',{flatShading:true}),gvd=mat('#6b4a33');for(const[x,z,k]of[[33,6,1.3],[36,-4,1.6],[-40,-2,1.5],[-39,8,1.2],[8,12,1],[16,11,1.1],[30,12,1]]){kut(S,.3,1.6*k,.3,gvd,x,.8*k,z);kap(S,new T.IcosahedronGeometry(1.4*k,0),yap,x,2.2*k,z)}
 for(let x=-36;x<=-2;x+=8){kut(S,.12,4,.12,metal,x,2,10.8);kut(S,.8,.12,.25,metal,x+.3,4,10.8)}
}
function disKare(s){const t=Math.tan(kam.fov*Math.PI/360),d=Math.max((kam.aspect<1?50:84)/2/(t*kam.aspect),34/2/t);dis.fog.near=d*1.1;dis.fog.far=d+170;if(kam.far!==d+260){kam.far=d+260;kam.updateProjectionMatrix()}const a=az.matches?-.22:-.22+Math.sin(s*.07)*.12;
 kam.position.set(disH.x+Math.sin(a)*d*.95,disH.y+d*.24,disH.z+Math.cos(a)*d*.95);kam.lookAt(disH)}
const SARI=new Set(['sbp','aih','kolanjit','pankreas','alf','hrs']),ASIT=new Set(['sbp','hrs']);
let G=self.GV||{g:'giris'};const saglam=new T.Color('#e8b08e'),soluk=new T.Color('#e9d3c8'),sari=new T.Color('#e3bb4f');
function uygula(){G=self.GV||G;const v=G.v,giris=G.g==='tanitim',asitli=v&&(v.asit||ASIT.has(v.id));
 for(const p of kisi)p.visible=!!v||giris;for(const p of yardim)p.visible=giris;
 if(v){ten.color.copy(saglam).lerp(soluk,Math.max(0,1-G.denge/75)*.9);if((v.sari||SARI.has(v.id))){ten.color.lerp(sari,.6);akg.color.set('#f2d65a')}else akg.color.set('#fff');
  sac.color.set(v.yas>=62?'#d8cfd0':'#3a2520');uzun.visible=v.cins==='K';karin.scale.set(1,asitli?1.15:.6,asitli?1.15:.95);
  agiz.scale.z=G.denge>=75?1.25:.8;goz.forEach(g=>g.userData.k=G.denge<30?.45:1)}
 else{ten.color.copy(saglam);akg.color.set('#fff');sac.color.set('#3a2520');uzun.visible=false;karin.scale.set(1,.6,.95);goz.forEach(g=>g.userData.k=giris?.5:1)}
 boy()}
let W=1,H=1;
function boy(){W=Math.max(1,yer.clientWidth);H=Math.max(1,yer.clientHeight);R.setSize(W,H);kam.aspect=W/H;
 // Tanıtımda yazıya yer aç: genişte sahne sağa, dikey ekranda yukarı kayar. Giriş ekranında alttaki panele yer açmak için hastane yukarı kayar.
 if(G.g==='giris')kam.setViewOffset(W,H,0,H*(W/H<.9?.3:.25),W,H);
 else if(G.g==='tanitim'&&W/H>1.2)kam.setViewOffset(W,H,-W*.14,0,W,H);else if(G.g==='tanitim'&&W/H<.9)kam.setViewOffset(W,H,0,H*.2,W,H);else kam.clearViewOffset();kam.updateProjectionMatrix()}
// Kamera: hedef bölge görünür alana sığacak uzaklıkta durur (dar/dikey bölmede yarım görüntü kalmasın)
const hedef=new T.Vector3(),kx={x:.2,y:1.3,d:6,a:.45};
function kurgu(s){const giris=G.g==='tanitim',yak=G.v&&(G.adim==='h'||G.adim==='m');
 const gen=giris?4.6:yak?3.7:4.1,yuk=giris?3.2:2.7,cx=giris?.1:yak?0:.05,cy=giris?1.45:yak?1.25:1.35;
 const t=Math.tan(kam.fov*Math.PI/360),d=Math.max(gen/2/(t*kam.aspect),yuk/2/t)+.6;
 const a=giris?.42+Math.sin(s*.08)*.22:.14;
 const k=giris?.02:.06;kx.x+=(cx-kx.x)*k;kx.y+=(cy-kx.y)*k;kx.d+=(d-kx.d)*k;kx.a+=(a-kx.a)*k;
 kam.position.set(kx.x+Math.sin(kx.a)*kx.d,kx.y+.75+Math.sin(s*.3)*.03,Math.cos(kx.a)*kx.d);hedef.set(kx.x,kx.y,-.2);kam.lookAt(hedef)}
let sonEk=-1e9,ilk=true;
function kare(ms){const s=az.matches?6:ms/1000,giris=G.g==='tanitim';
 if(G.g==='giris'){if(!dis)disKur();disKare(s);R.render(dis,kam);if(ilk){ilk=false;R.domElement.style.transition='opacity .5s';R.domElement.style.opacity=1}return}
 if(kam.far!==60){kam.far=60;kam.updateProjectionMatrix()}
 kurgu(s);if(az.matches){kx.x=giris?.1:.15;}
 const so=Math.sin(s*Math.PI*2*(G.v?.v[4]||14)/60);gov.scale.set(1+.03*so,1,1+.045*so);
 if(G.v){bas.rotation.y=Math.sin(s*.5)*.15-.75;const kir=(s%4.2)<.13?.1:1;goz.forEach(g=>g.scale.y=kir*(g.userData.k||1))}
 else{bas.rotation.y=-.4;goz.forEach(g=>g.scale.y=g.userData.k||1)}
 if(giris){hBas.rotation.z=-.25+Math.sin(s*.9)*.05;hBas.rotation.y=Math.sin(s*.4)*.25;kumanda.rotation.x=Math.sin(s*1.3)*.15}
 if(ms-sonEk>66||az.matches){sonEk=ms;iz(s);lumen(s)}
 R.render(oda,kam);if(ilk){ilk=false;R.domElement.style.transition='opacity .5s';R.domElement.style.opacity=1}}
addEventListener('gv',()=>{uygula();if(az.matches)kare(0)});addEventListener('resize',()=>{boy();if(az.matches)kare(0)});
uygula();(self.requestIdleCallback||setTimeout)(()=>{try{if(!dis)disKur()}catch(e){console.warn(e)}},{timeout:2500});{const t=Math.tan(kam.fov*Math.PI/360);kx.d=Math.max(4.6/2/(t*kam.aspect),3.2/2/t)+.6}
if(az.matches)kare(0);else R.setAnimationLoop(t=>{if(document.hidden)return;try{kare(t)}catch(e){R.setAnimationLoop(null);console.warn('3B sahne durdu.',e)}});
}catch(e){console.warn('3B sahne açılamadı, düz arka planla devam ediliyor.',e)}
