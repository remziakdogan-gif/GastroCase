// GastroVaka: Kayaalp (ilaç ve tedavi) ve Stern (tanısal yaklaşım) kitaplarına göre düzenlemeler, 29 Ara 2026.
// Kural: kitap güncel kılavuzla çeliştiğinde vaka kılavuza göre kalır. Kitap kaynaklarının PubMed numarası yoktur ('' bırakılır).
(()=>{
const KY='Kayaalp SO. Tıbbi Farmakoloji, 13. baskı. Pelikan Tıp ve Teknik Kitapçılık, 2012';
const ST='Stern SDC, Cifu AS, Altkorn D. Semptomdan Tanıya İç Hastalıkları: Kanıta Dayalı Yaklaşım, 4. baskı (çeviri ed. T. Tükek). İstanbul Medikal Yayıncılık, 2022';
Object.assign(KAYNAK,{
 ky16:[KY+', Konu 16: Kemoterapötiklere giriş, s. 170',''],
 ky19:[KY+', Konu 19: Makrolidler, ilaç etkileşmeleri, s. 221',''],
 ky24:[KY+', Konu 24: Fluorokinolonlar, s. 250',''],
 ky34:[KY+', Konu 34: Antiviral ilaçlar, s. 315-321',''],
 ky37:[KY+', Konu 37: İmmünosüpresif ve immünomodülatör ilaçlar, s. 368-371',''],
 ky43:[KY+', Konu 43: Beta-adrenerjik reseptör blokörleri, s. 486',''],
 ky45:[KY+', Konu 45: Antitrombotik ilaçlar, heparin uygulama şekilleri, s. 515',''],
 ky46:[KY+', Konu 46: Hemostatik ilaçlar, vazopresin ve terlipresin, s. 547',''],
 ky48:[KY+', Konu 48: Diüretik ilaçlar, karaciğer sirozu ve assit, s. 579-580',''],
 ky49:[KY+', Konu 49: Su ve elektrolit dengesi, hipokalemi tedavisi, s. 593',''],
 stapand:[ST+', Bölüm 3: Karın ağrısı, apandisit, s. 30-32',''],
 stsafra:[ST+', Bölüm 3: Karın ağrısı, biliyer kolik, koledokolitiazis, kolanjit ve kolesistit, s. 33-38',''],
 stpank:[ST+', Bölüm 3: Karın ağrısı, akut pankreatit, s. 37-40',''],
 stibo:[ST+', Bölüm 3: Karın ağrısı, ince bağırsak tıkanıklığı, s. 42-44',''],
 stmez:[ST+', Bölüm 3: Karın ağrısı, akut mezenterik iskemi, s. 44-45',''],
 stdiv:[ST+', Bölüm 3: Karın ağrısı, divertikülit, s. 51-52',''],
 stalk:[ST+', Bölüm 4: Asit-baz düzensizlikleri, metabolik alkaloz, s. 69-70',''],
 stdemir:[ST+', Bölüm 6: Anemi, demir eksikliği, s. 106-107',''],
 stishal:[ST+', Bölüm 13: Akut diyare, Salmonella gastroenteriti, s. 231-232',''],
 stasit:[ST+', Bölüm 17: Ödem, siroz, asit ve SBP, s. 303-307',''],
 stgisk:[ST+', Bölüm 19: Gastrointestinal kanama, s. 329-338',''],
 stsar:[ST+', Bölüm 26: Sarılık ve karaciğer enzim anormallikleri, s. 431-434',''],
 stpuh:[ST+', Bölüm 32: İstenmeyen kilo kaybı, peptik ülser hastalığı, s. 557-558',''],
 stkp:[ST+', Bölüm 32: İstenmeyen kilo kaybı, kronik pankreatit, s. 563',''],
 stcol:[ST+', Bölüm 32: İstenmeyen kilo kaybı, çölyak hastalığı, s. 569-570','']
});
const V=id=>{const v=VAKA.find(x=>x.id===id);if(!v)throw new Error('vaka yok: '+id);return v};
const kay=(id,...k)=>{const v=V(id);for(const x of k)if(!v.kay.includes(x))v.kay.push(x)};
const ders=(id,s)=>{const v=V(id);if(!v.ders.includes(s))v.ders.push(s)};
const doz=id=>V(id).k.find(q=>q.doz);

// Kayaalp: ilaç ve tedavi
doz('ami').ok='Doğru: 5.600 Ü bolus, ardından 18 Ü/kg/saat; aPTT ile ayarlanır. Kayaalp sabit 5.000 Ü yükleme (ağır olguda 10.000 Ü) ve 15-25 Ü/kg/saat sürekli infüzyon verir; ağırlığa göre doz bu aralıktadır.';
kay('ami','ky45');
Object.assign(doz('pilor'),{doz:[10,10],ok:'Doğru: 10 mmol/saat. Daha hızlı verilen potasyum geçici ama tehlikeli hiperkalemi, damarda ağrı ve flebit yapar. EKG ve serum potasyumu izlenir; hedef 3,8-4,0 mmol/L’dir.',no:'Periferik damar yolundan saatte 10 mmol aşılmaz.'});
kay('pilor','ky49');
ders('aclf','Asitte spironolakton 100 mg ve furosemid 40 mg ile başlanır, gerekirse aynı oranla 400/160 mg’a çıkılır. NSAİİ natriürezi bozar ve böbrek hasarı yapar; asitli hastada kullanılmaz.');
kay('aclf','ky48');
kay('hrs','ky48');
ders('masld','Portal hipertansiyonda selektif olmayan beta bloker kullanılır; kardiyoselektif beta blokerler portal basıncı yeterince düşürmez.');
kay('masld','ky43');
kay('varis','ky46');
{const q=doz('cmv');q.ok+=' İdamede ya da önlemede valgansiklovir günde bir kez 900 mg’dır.'}
kay('cmv','ky34');
{const q=doz('hbv');q.ok+=' Tedavi boyunca böbrek ve karaciğer işlevleri izlenir.'}
kay('hbv','ky34');
ders('aih','Allopurinol azatioprinin etkisini ve kemik iliği toksisitesini artırır; birlikte gerekiyorsa azatioprin dozu belirgin azaltılır. Azatioprin pankreatit ve hepatotoksisite de yapabilir.');
kay('aih','ky37');
kay('takro','ky19','ky37');
kay('rejeksiyon','ky37');
kay('crohn','ky37');
kay('ileocrohn','ky37');
kay('salmonella','ky16','ky24');

// Stern: tanısal yaklaşım
{const v=V('apandisit');v.ders[0]='Göçen ağrı tek başına zayıf bir ipucudur; defans ve rebound olasılığı daha çok artırır. Lökosit ve CRP tanıyı ne koydurur ne dışlar.'}
ders('apandisit','Normal ultrason apandisiti dışlamaz. Tanı belirsizse erişkinde BT, gebede ultrasondan sonra kontrastsız MR seçilir.');
kay('apandisit','stapand');
ders('kolesistit','Ultrason tanısal değilse ve şüphe yüksekse kolesintigrafi (HIDA) tanıyı netleştirir. BT safra taşını ultrasondan daha az gösterir.');
kay('kolesistit','stsafra');
ders('kolanjit','Charcot üçlüsü hastaların ancak yarısında tamdır. Hastaların yaklaşık dörtte üçünde bakteriyemi vardır; antibiyotik beklemeden başlanır.');
kay('kolanjit','stsafra');
ders('pankreatit','ALT 100 U/L’nin üstündeyse safra taşı kökeni olasıdır; her hastaya ultrason yapılır. Başvuruda hematokrit ≥%50 ağır seyri düşündürür.');
kay('pankreatit','stpank');
ders('ibt','BT nazogastrik boşaltmadan önce çekilir. BT’de iskemi bulgusu olmaması iskemiyi dışlamaz; muayene sık yinelenir.');
kay('ibt','stibo');
ders('ami','Standart BT akut mezenterik iskemide duyarsızdır; tanı BT anjiyografiyle konur. İlk 12 saatte yapılan girişim ölümü belirgin azaltır.');
kay('ami','stmez');
ders('divert','Sol alt kadran hassasiyeti divertikülit olasılığını artırır. Ateş ve lökositoz çoğu hastada yoktur; tanı BT ile doğrulanır.');
kay('divert','stdiv');
kay('pilor','stalk');
ders('colyak2','Kronik hastalığı olmayan hastada ferritin <15 ng/mL demir eksikliğini neredeyse kesinleştirir; inflamasyonda ferritin yanıltıcı olabilir.');
kay('colyak2','stdemir','stcol');
ders('salmonella','Antibiyotik dışkıda bakteri atılımını kısaltmaz; bulaşı önlemek için verilmez.');
kay('salmonella','stishal');
ders('sbp','Asit sıvısı kültürü yatak başında kan kültürü şişelerine ekilir. Birden çok bakteri ürerse ikincil peritonit düşünülür.');
kay('sbp','stasit');
ders('ulser','Endoskopik görünüme göre yeniden kanama: aktif sızma %55, kanamayan görünür damar %45, yapışık pıhtı %15-35, temiz tabanlı ülser %5.');
kay('ulser','stgisk');
ders('altgis','Akut kanamada başlangıç hemoglobini normal olabilir; düşüş sıvı resüsitasyonundan sonra görülür.');
kay('altgis','stgisk');
kay('varis','stgisk');
ders('gilbert','Konjuge olmayan hiperbilirubinemide en sık nedenler hemoliz, Gilbert sendromu, kalp yetmezliği, sepsis ve rifampisin gibi ilaçlardır.');
kay('gilbert','stsar');
ders('dispepsi','Epigastrik yakınması olanların üçte birinden azında ülser bulunur; ağrının niteliği ve antisekretuvar ilaca yanıt ülseri ayırt ettirmez.');
kay('dispepsi','stpuh');
ders('perfulser','Ciddi ülser komplikasyonu geçirenlerin yarısından fazlasında önceden belirti yoktur. NSAİİ ülserlerinin çoğu ağrısızdır.');
kay('perfulser','stpuh');
kay('kronikp','stkp');
})();
