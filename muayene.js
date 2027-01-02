// GastroCase tam sistemik muayene. Vakanın kendi bulguları (v.m) sistemlere dağıtılır; vakada yazılmamış sistemler için
// yalnız vaka metninde o sistemi ilgilendiren hiçbir ipucu yoksa olağan bulgu gösterilir, varsa "kaydedilmemiş" denir (bulgu uydurulmaz).
const MUAYENE=(()=>{
const S=[
 ['genel','Genel durum ve vital bulgular','Görünüm, tansiyon, nabız, solunum, ateş, beslenme, hidrasyon'],
 ['cilt','Cilt, saç ve tırnaklar','Renk, döküntü, kanama, yara ve kateter yerleri'],
 ['goz','Gözler','Sklera, konjonktiva, pupiller'],
 ['agiz','Ağız, boğaz, kulak ve burun','Dudak, dil, mukoza, dişler, orofarenks'],
 ['boyun','Boyun ve lenf bezleri','Tiroid, lenf bezleri, boyun venleri'],
 ['solunum','Solunum sistemi','İnspeksiyon, palpasyon, perküsyon, oskültasyon'],
 ['kvs','Kalp ve damar sistemi','Kalp sesleri, ritim, periferik nabızlar, dolaşım'],
 ['karin','Karın','İnspeksiyon, oskültasyon, perküsyon, palpasyon; fıtık bölgeleri'],
 ['rektal','Perianal bölge ve rektal tuşe','İnspeksiyon ve tuşe'],
 ['uro','Ürogenital sistem','Kostovertebral açı, suprapubik bölge, genital muayene'],
 ['ekst','Kas-iskelet sistemi ve ekstremiteler','Eklemler, omurga, ödem, kas kitlesi'],
 ['noro','Nörolojik ve ruhsal durum','Bilinç, yönelim, flapping tremor, kas gücü, refleksler']
];
// Bulgu başlığı → sistem(ler). Bileşik başlıklar birden çok sistemde görünür.
const B=[
 ['genel',/genel (durum|görünüm)|^genel$|tansiyon|kan basıncı|ortostatik|vital|hidrasyon|hacim|volüm|beslenme|vücut|boy ve kilo|^kilo|antropometri|bel çevresi|performans|turgor|ateş$|pozisyonla değ|kas ve yağ/i],
 ['cilt',/deri(?!n)|cilt|tırnak|parmaklar|saçlı|avuç|^eller|stigma|karaciğer hastalığı bulgu|kronik hastalık|^yara$|ameliyat yarası|kalça yarası|kateter|^port|pompa|sternotomi|yüz|dövme|sol bacak ön|sol kol|palpasyon ve çevre|^palpasyon$/i],
 ['goz',/göz|sklera|konjonktiva|pupil|görme|kornea/i],
 ['agiz',/ağız|dil$|diş|dudak|mukoza|orofar|farenks|farinks|boğaz|yutak|burun|sinüs|kulak(?! kep)|laringo|nazogastrik/i],
 ['boyun',/boyun|tiroid|lenf|supraklavi|juguler/i],
 ['solunum',/akciğer|solunum|hava ?yolu|oksimetri|göğüs|interkostal/i],
 ['kvs',/kalp(?!ça)|kardiyo|nabız|nabız|dolaşım|ritim|kapiller|juguler/i],
 ['karin',/karın(?!sal)|bağırsak ses|karaciğer(?! hastalığı)|dalak|periton|psoas|carnett|çalkantı|fıtık|kesi|stoma|dren$|alt kadran|periumbil|epigast|interkostal/i],
 ['rektal',/rektal|perianal|anal b|anoskopi|perine|fissür/i],
 ['uro',/kostovertebral|uterus|fetal|obstetrik|pelvik|suprapubik|genital|^kasık/i],
 ['ekst',/eklem|bacak|bacağ|ekstremite|omurga|ödem|ayak|kas (kitle|güc|kütle)|kaslar|kas ve yağ|kilo ve kas|parmaklar|^eller|tendonlar|sağ kalça|kalça yarası|sol kol/i],
 ['noro',/nöro|bilinç|bilinc|refleks(ler)?|asteriksis|flapping|pupil|chvostek|sinir|yürüme|ruhsal|psikososyal|kas gücü/i]
];
const sis=ad=>{const l=B.filter(x=>x[1].test(ad)).map(x=>x[0]);return l.length?l:['genel']};
const sayi=s=>+String(s).replace(',','.');
// Vaka metni (şıklar hariç), olumsuz cümlecikler atılmış; laboratuvar değerleri ayrıca okunur.
function metin(v){
 const t=[v.sik,v.tani,...v.h.map(x=>x[1]),...v.m.map(x=>x[0]+': '+x[1]),...v.t.map(x=>x[0]+': '+x[1]),...v.k.map(k=>k.s)].join('. ').toLocaleLowerCase('tr');
 return t.split(/[.;,](?!\d)/).filter(c=>!/(^|\s)(yok|değil|normal|doğal|olağan|negatif)/.test(c)).join('; ');
}
const deger=(v,r)=>{const l=[];for(const x of[...v.t.map(x=>x[0]+' '+x[1]),...v.h.map(x=>x[1]),...v.k.map(k=>k.s),v.sik])for(const m of x.matchAll(r))l.push(sayi(m[1]));return l};
function olc(v){const[kb,n,s,a,r]=v.v,sis_=+String(kb).split('/')[0];
 const hb=deger(v,/(?:hb|hemoglobin)[^\d.;,]{0,12}(\d+(?:,\d+)?)/gi).some(x=>x<12.5),bil=deger(v,/bilirubin[^\d.;,]{0,14}(\d+(?:,\d+)?)/gi).some(x=>x>1.4);
 return{sok:sis_<100||n>100,n,s,a,r,sis:sis_,hb,bil}}
const KC=/siroz|karaciğer yetmez|hepatit|ikter|sarılık|sarar|kolestaz|kolanjit|portal hipert|varis|assit|asit(?!e| pep| bask| süpr| reflü| ferm)|ensefalopati|meld|nakil|transplant/;
const ASIT=/assit|asit(?!e| pep| bask| süpr| reflü| ferm|li)/;
// Sistem → [olağan cümle, metinde bunu şüpheli kılan sözcükler, ölçümden gelen şüphe]. Şüpheli cümle hiç gösterilmez.
const N={
 cilt:[['İkter yok.',KC,o=>o.bil],
  ['Peteşi, purpura ve ekimoz yok.',/trombosit|trombositopeni|pıhtı|morar|ekimoz|purpura|peteşi|vaskülit|varfarin|heparin|inr|apiksaban|rivaroksaban|siroz|karaciğer yetmez|sepsis|dik |kortizon|prednizolon|lösemi|kemoterapi|düşme|travma|amiloid|pankreatit|nötropeni/],
  ['Döküntü yok.',/döküntü|kaşın|deri|cilt|eritem|lezyon|lupus|dermat|crohn|kolit|alerji|anafilak|zona|psöri|çölyak|porfiri|ateş|ilaç reaks|hiv|behçet|nötropeni|kemoterapi|gvhd|graft/,o=>o.a>=38],
  ['Siyanoz ve çomak parmak yok.',/siyanoz|morar|akciğer|koah|kalp|siroz|crohn|kolit|çölyak|hepatopulmoner|hipoks|methemo|sedasyon|solunum/,o=>o.s<94||o.sok]],
 goz:[['Skleralar anikterik.',KC,o=>o.bil],
  ['Konjonktivalar soluk değil.',/anemi|kanama|kanlı|melena|siyah|katran|demir|ferritin|soluk|solgun|hemoliz|halsiz|transfüz|b12|kreatinin|diyaliz|kemoterapi/,o=>o.hb||o.sok],
  ['Pupiller eşit ve ışığa yanıtlı.',/opioid|fentanil|morfin|midazolam|propofol|sedasyon|zehir|intoks|bilin|inme|nöbet|çift gör|botul|göz|görme|konfüz|koma|entüb/],
  ['Gözlerde kızarıklık yok.',/göz|görme|üveit|crohn|kolit|behçet|sjögren|romat|spondil|kaşın|alerji/]],
 agiz:[['Mukozalar nemli.',/kuru|kus|ishal|susuz|dehidr|sıvı kayb|kanama|yiyem|içem|yutam|beslen|sjögren|ağız kuru|ağzı kuru|sepsis|diüretik|furosemid|ileus|tıkan|pankreatit/,o=>o.sok||o.a>=38],
  ['Aft ve pamukçuk yok.',/aft|ağız|ağzı|kandida|pamukçuk|odino|hiv|kemoterapi|nötropeni|immün|bağışıklık|kortizon|prednizolon|budesonid|flutikazon|antibiyotik|çölyak|crohn|behçet|nakil|takrolimus|kostik|koroziv|çamaşır|yutarken/],
  ['Orofarenks doğal.',/boğaz|yut|farenj|tonsil|reflü|kostik|koroziv|çamaşır|yabancı cisim|kılçık|takıl|ses kıs|öksür|endoskopi sonra|ateş|zenker|yanık|kus/],
  ['Diş eti kanaması yok.',/diş|trombosit|kanama|varfarin|inr|siroz|karaciğer yetmez|lösemi|pıhtı|skorbüt/]],
 boyun:[['Boyunda ve supraklaviküler bölgede ele gelen lenf bezi yok.',/kanser|karsinom|lenfom|metasta|malign|tümör|kitle|lenf|tüberküloz|hiv|mononükle|ebv|cmv|kilo ver|zayıfla|kilo kayb|sarkoid|nöroendokrin|gist/,o=>o.a>=38],
  ['Tiroid büyümemiş.',/tiroid|tirotoks|tsh|guatr|boyun|çarpıntı|otoimmün|graves|hashimoto/],
  ['Boyun venleri dolgun değil.',/kalp|perikard|budd|akciğer|emboli|nefes|ödem|hipervol|diyaliz|kateter|toraks|tamponad|hepatik ven|konjest/,o=>o.s<93]],
 solunum:[['İki akciğer solunuma eşit katılıyor.',/plevra|efüzyon|hidrotoraks|pnömon|aspirasyon|toraks|perfor|mediast|emboli|akciğer|batma|sedasyon|entüb|ventil|hipoks|ampiyem|atelekt|diyafram/,o=>o.s<94||o.r<10],
  ['Ral ve ronküs duyulmuyor.',/nefes|öksür|akciğer|plevra|efüzyon|hidrotoraks|pnömon|aspirasyon|koah|astım|kalp yetmez|toraks|emboli|perfor|mediast|entüb|ventil|hipoks|tüberküloz|alfa-1|sepsis|kistik fibroz|balgam|hırıltı|pankreatit|ödem/,o=>o.s<94||o.a>=38||o.r>22],
  ['Plevral sıvı düşündüren matite yok.',/plevra|efüzyon|hidrotoraks|siroz|pankreatit|kalp yetmez|albümin|albumin|perfor|akciğer|toraks|metasta|over|diyaliz|nakil|apse|ameliyat|nefes/,(o,T)=>o.s<94||o.r>22||ASIT.test(T)]],
 kvs:[['Kalp ritmik.',/fibrilasyon|ritim|aritmi|çarpıntı|düzensiz|varfarin|apiksaban|rivaroksaban|dabigatran|edoksaban|ekg|qt|emboli|kapak|blok|ekstrasist/],
  ['Üfürüm yok.',/kapak|aort|üfürüm|kalp yetmez|endokard|osler|rendu|heyde|anjiyodisplazi|septal|pacemaker|protez|romatizmal/,o=>o.hb||o.sok||o.a>=38],
  ['Periferik nabızlar iki taraflı alınıyor.',/iske|arteri|damar|emboli|tromb|klodikasyo|ayak|bacak|aort|şok|ateroskl|dolaşım|diyabet|anevriz/,o=>o.sok]],
 rektal:[['Perianal bölgede fissür, fistül ve dış hemoroid yok.',/hemoroid|basur|fissür|fistül|crohn|kolit|makat|anal|anüs|kabız|taze kan|kanlı|parlak kırmızı|rektum|rektal|ishal|tuvalet kağıd|kaşın|dışkılama|inkontinans|siroz|portal|gebe/],
  ['Rektumda ele gelen kitle yok.',/rektum|rektal|rektosigmoid|kolorektal|prostat|kabız|makat|tenesmus|kitle|kanser|karsinom|dışkı|pelvi|anemi|kanama|kanlı|kilo ver|kilo kayb/,o=>o.hb],
  ['Eldivene bulaşan dışkıda kan ya da melena yok.',/kan(ama|lı|dı)?(?=[\s,;:]|$)|kanama|kanlı|melena|siyah|katran|anemi|demir|hemoroid|fissür|kolit|crohn|kanser|karsinom|polip|varis|iskemi|gaita|dışkıda|ülser|şok|nsaii|varfarin/,o=>o.hb||o.sok]],
 uro:[['Kostovertebral açı hassasiyeti yok.',/böbrek|idrar|nefro|piyelo|hidronefroz|yan ağrı|bel ağrı|sırt|taş düş|üriner|pankreatit/,o=>o.a>=38],
  ['Suprapubik dolgunluk ve hassasiyet yok.',/mesane|globus|idrar|prostat|gebe|hamile|uterus|over|pelvik|adet|kasık|alt karın|karnın alt|kist|sol alt|sağ alt|sigmoid|divertikül|kolit/]],
 ekst:[['Eklemlerde şişlik ve kızarıklık yok.',/eklem|artrit|spondil|romat|crohn|kolit|hemokromat|gut |lupus|whipple|behçet|ferritin|düşme|kırık/],
  ['Bacaklarda ödem yok.',/ödem|şiş(?!kin|lik his)|siroz|albümin|albumin|kalp|nefro|diyaliz|böbrek|malnütr|protein|budd|portal|kortizon|amlodipin|gebe|kilo|çölyak|crohn|kolit|ishal|karaciğer yetmez|tromb/,(o,T)=>ASIT.test(T)],
  ['Baldırlarda hassasiyet ve çap farkı yok.',/tromb|emboli|bacak|baldır|ödem|kanser|karsinom|ameliyat|yatış|crohn|kolit/]],
 noro:[['Bilinç açık, kişi, yer ve zaman yönelimi tam.',/ensefalopati|bilin|uyku|uyuk|konfüz|şaşkın|dalgın|letarj|amonyak|sedasyon|midazolam|propofol|nöbet|inme|alkol|demans|alzheimer|unut|deliryum|entüb|hiponatremi|hipoglisemi|şok|koma|hemşire|kızı|oğlu|eşi|annesi|babası|yakını|refakatçi|bakıcı|yoğun bakım|sepsis|ajite/,o=>o.sis<95||o.a>=39||o.s<92],
  ['Flapping tremor yok.',/ensefalopati|siroz|karaciğer yetmez|amonyak|flapping|asteriksis|konfüz|titre|üremi|diyaliz|solunum yetmez|tips|portal|varis|dekompans|takrolimus|akut karaciğer|bilin|yoğun bakım/,o=>o.bil],
  ['Kas gücü tam, odaksal bulgu yok.',/nöro|inme|parkinson|uyuş|karıncalan|güçsüz|halsiz|b12|tiamin|çift gör|wilson|felç|als |miyasten|miyopati|yutma|yutam|yoğun bakım|entüb|sarkopeni|kilo kayb|zayıfla|malnütr|porfiri|multipl|bilin|diyabet|bakır|nöbet|kas /]]
};
// Rastlantısal bulgular: asıl vakayla ilgisiz, puana etkisiz. Muayenede işaretsiz görünür, sonuç ekranında açıklanır.
// Tür → [sistem, bulgu, anlamı ve sonraki adım, bu bulguyla çelişen olağan cümle]
const RT={
 melanom:['cilt','Sırtın sol üst bölümünde 9 mm, asimetrik, kenarı düzensiz, iki renkli pigmentli lezyon.','Melanom kuşkusu (ABCDE ölçütleri). Bekletmeden dermatolojiye yönlendirin; dermoskopi ve gerekirse eksizyonel biyopsi yapılır.'],
 bazal:['cilt','Burun kanadında 6 mm, inci parlaklığında, üzerinde telanjiektaziler olan, ortası hafif çökük papül.','Bazal hücreli karsinom kuşkusu. Dermatolojiye yönlendirin; tanı biyopsiyle konur.'],
 akantozis:['cilt','Ense ve koltuk altlarında kadifemsi, koyu renkli deri kalınlaşması.','Akantozis nigrikans; en sık insülin direncine eşlik eder. HbA1c ya da açlık glukozu ile metabolik risk değerlendirilir.'],
 tiroid:['boyun','Tiroid sağ lobunda yutkunmakla hareket eden, ağrısız, yaklaşık 2 cm nodül.','Tiroid nodülü. TSH ve tiroid-boyun ultrasonu istenir; ince iğne biyopsisi kararı ultrason riskine ve boyuta göre verilir.','Tiroid büyümemiş.'],
 ufurum:['kvs','Aort odağında karotislere yayılan 3/6 sistolik ejeksiyon üfürümü.','Aort darlığı kuşkusu. Eforla nefes darlığı, göğüs ağrısı ve bayılma sorgulanır; transtorasik ekokardiyografi istenir.','Üfürüm yok.'],
 lokoplaki:['agiz','Dilin sol yan kenarında kazımakla çıkmayan, 1,5 cm beyaz plak.','Lökoplaki; displazi ya da erken skuamöz hücreli karsinom olabilir. KBB ya da ağız cerrahisine yönlendirin, biyopsi gerekir; tütün kullanımı sorgulanır.'],
 prostat:['rektal','Prostat sağ lobunda 1 cm, sert, ağrısız nodül.','Prostat kanseri kuşkusu. PSA istenir ve hasta üroloji değerlendirmesine yönlendirilir; normal PSA kuşkulu nodülü dışlamaz.'],
 testis:['uro','Sağ testiste ağrısız, sert, 1,5 cm kitle; ışık geçirmiyor.','Aksi gösterilene dek testis tümörü. İvedi skrotal ultrason, AFP, β-hCG ve LDH istenir; hasta ürolojiye yönlendirilir.'],
 tremor:['noro','Sağ elde istirahatte belirginleşen kaba tremor; aynı kolda dişli çark rijiditesi.','Parkinsonizm kuşkusu. İlaç öyküsü gözden geçirilir, nörolojiye yönlendirilir; metoklopramid gibi dopamin antagonistlerinden kaçınılır.','Kas gücü tam, odaksal bulgu yok.'],
 ronkus:['solunum','Ekspiryum uzamış; iki akciğerde ekspiryum sonunda yaygın ronküs.','Obstrüktif akciğer hastalığı kuşkusu. Sigara, öksürük ve nefes darlığı sorgulanır; bronkodilatörlü spirometri istenir.','Ral ve ronküs duyulmuyor.'],
 ksantelazma:['goz','İki üst göz kapağının iç köşesinde sarı, yumuşak, hafif kabarık plaklar.','Ksantelazma. Lipid profili ve kardiyovasküler risk değerlendirilir; hastaların bir bölümünde lipidler normaldir.']
};
const RV={crctarama:'melanom',makrolipaz:'bazal',gerdtipik:'akantozis',mezalazintekdoz:'tiroid',divert:'tiroid',carnett:'tiroid',mikro:'ufurum',fekalinkontinans:'ufurum',kronikp:'lokoplaki',lipom:'lokoplaki',olgim:'prostat',hpylori:'testis',gilbert:'testis',kesepolip:'tremor',serozkist:'tremor',hcv:'ronkus',lpr:'ksantelazma',schatzki:'ksantelazma',yhkileus:'tiroid',yhkdemir:'lokoplaki'};
const rast=v=>{const x=RT[RV[v.id]];return x?{k:x[0],bulgu:x[1],anlam:x[2],cel:x[3]}:null};
const YOK='Bu vakada bu sistem için ayrı bir bulgu kaydedilmemiş.';
const bel=new Map();
function plan(v){ if(bel.has(v.id))return bel.get(v.id);
 const T=metin(v),o=olc(v),R=rast(v),es=v.m.map(x=>sis(x[0]));
 const L=S.map(([k,ad,ne])=>{
  const bul=v.m.map((x,i)=>i).filter(i=>es[i].includes(k)).map(i=>`<b>${v.m[i][0]}:</b> ${v.m[i][1]}`);
  if(k==='genel')bul.unshift(`<b>Ölçümler:</b> kan basıncı ${v.v[0]} mmHg, nabız ${v.v[1]}/dk, solunum ${v.v[4]}/dk, ateş ${String(v.v[3]).replace('.',',')} °C, SpO₂ %${v.v[2]}.`);
  let tur='vaka';
  if(!bul.length){const n=(N[k]||[]).filter(x=>!x[1].test(T)&&!(x[2]&&x[2](o,T))).map(x=>x[0]).filter(x=>!(R&&R.k===k&&R.cel===x));
   if(k==='kvs'&&(o.n>100||o.n<55))n.unshift(`Nabız ${o.n}/dk, ${o.n>100?'taşikardik':'bradikardik'}.`);
   if(k==='solunum'&&(o.r>20||o.s<92))n.unshift(`Solunum ${o.r}/dk, SpO₂ %${o.s}.`);
   if(R&&R.k===k)n.push(R.bulgu);
   if(n.length){tur='olagan';bul.push(n.join(' '))}else{tur='yok';bul.push(YOK)}}
  else if(R&&R.k===k)bul.push(R.bulgu);
  return{k,ad,ne,bul,tur,kilit:v.m.some((x,i)=>x[2]>0&&es[i].includes(k))}});
 const p={L,es};bel.set(v.id,p);return p}
return{EN:5,S,sis,plan,rast}
})();
