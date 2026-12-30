// Beşinci vaka paketi: Ullah ve Khan "Common Cases in Gastroenterology" kitabındaki dokuz olgudan GastroVaka'da karşılığı
// olmayan üçü (olgu 3: üst karın rahatsızlığı, olgu 6: kilo kaybı ve bağırsak alışkanlığı değişikliği, olgu 9: kilo alımıyla kabızlık).
// Hastalar özgün ve kurgusaldır; kitabın metni kullanılmadı. Alan düzeni vakalar.js ile aynıdır.
Object.assign(KAYNAK,{
 disp:['ACG-CAG 2017, dispepsi. Am J Gastroenterol 2017;112:988','28631728'],
 dea:['BSG 2021, erişkinde demir eksikliği anemisi. Gut 2021;70:2030','34497146'],
 tiroid:['ATA 2014, hipotiroidi tedavisi. Thyroid 2014;24:1670','25266247']
});
VAKA.push(
{id:'dispepsi',rot:'pol',lvl:1,ad:'Sibel Hanım',yas:57,cins:'K',sik:'On bir aydır midem rahatsız, giderek artıyor; kanser olmaktan korkuyorum.',v:['124/78',74,99,36.6,14],denge:74,
 h:[['Yakınmanız tam olarak nasıl?','Yemekten sonra midemde dolgunluk, çabuk doyma, bazen yanma.',1],
 ['Kilo kaybı, kusma, yutma güçlüğü ya da kanama var mı?','Hiçbiri yok, kilom sabit.',1],
 ['Ağrı kesici kullanıyor musunuz?','Hayır.',1],
 ['Ailede mide kanseri var mı, çocukluğunuz nerede geçti?','Ailede yok. Hep bu şehirde yaşadım.',1],
 ['Hayatınızda stres var mı?','İşte yoğun bir dönemdeyim.',0]],
 m:[['Konjonktiva','Soluk değil.',1],['Supraklaviküler lenf nodu','Yok.',1],['Karın','Epigastriumda hafif hassasiyet; kitle, organomegali ve çalkantı sesi yok.',1],['Karın derisi','Sıcak su torbası izi yok.',0]],
 t:[['Üre nefes testi','Negatif',1],['Hemogram ve ferritin','Hb 13,4 g/dL; ferritin 64 ng/mL',1],['Karın ultrasonu','Safra taşı yok',0],['Üst endoskopi (PPI yanıtsızlığından sonra)','Mukoza normal; biyopsilerde H. pylori ve atrofi yok',0],['Karın BT','Bulgu yok; gereksiz radyasyon.',-1],['Gastrik boşalma sintigrafisi','Rutin önerilmez; kararı değiştirmedi.',-1]],
 k:[{s:'57 yaşında, alarm bulgusu ve risk etkeni yok. İlk adım?',o:[['H. pylori için invaziv olmayan test (üre nefes testi ya da dışkı antijeni), pozitifse tedavi',1,'60 yaş altında ilk basamak test et-tedavi et yaklaşımıdır. Mide kanserinin sık olduğu bir ülkede geçen çocukluk ya da aile öyküsü varsa endoskopi daha erken düşünülür.'],['Hemen üst endoskopi',0,'60 yaş altında endoskopi otomatik değildir; bu hastada risk etkeni de yok.'],['H. pylori serolojisi',0,'Seroloji aktif enfeksiyonu göstermez.']]},
 {s:'H. pylori negatif. Sonraki adım?',o:[['Sekiz hafta PPI denemesi',1,'H. pylori negatif ya da eradikasyona yanıtsız hastada ikinci basamaktır.'],['Prokinetikle başlamak',0,'Prokinetik, PPI ve trisiklikten sonra denenir.'],['Laktozu diyetten çıkarmak',0,'Dispepside kanıtı yoktur.']]},
 {s:'PPI’ye yanıt yok, endoskopi normal: fonksiyonel dispepsi. Amitriptilin gece kaç mg ile başlanır?',doz:[10,25],birim:'mg',ok:'Doğru: gece 10-25 mg. Düşük doz, ağrı algısını düzenleyerek etki eder; hastaya depresyon tedavisi olmadığı anlatılır.',no:'Başlangıç dozu gece 10-25 mg’dır.'},
 {s:'Kanserden korkan hastayla nasıl konuşursunuz?',o:[['Normal endoskopiyi açıklayıp fonksiyonel dispepsiyi beyin-bağırsak etkileşimi bozukluğu olarak adlandırmak ve izlem planı vermek',1,'Tanıyı adlandıran ve güven veren açıklama tedavinin parçasıdır.'],['Her 6 ayda endoskopiyi yinelemek',0,'Gereksiz işlem kaygıyı pekiştirir.'],['Yakınmaların hayali olduğunu söylemek',0,'Belirtiler gerçektir; hastayı küçümsemek uyumu bozar.']]}],
 tani:'Fonksiyonel dispepsi (postprandiyal distres tipi), H. pylori negatif',ders:['60 yaş altında, risk etkeni yoksa önce test et-tedavi et.','Sıra: H. pylori, PPI, trisiklik, prokinetik.','Normal endoskopiyi kaygılı hastaya iyi anlatın.'],kay:['disp','hp']},

{id:'colyak2',rot:'endo',lvl:2,ad:'Şevket Bey',yas:70,cins:'E',sik:'Aylardır ishal oluyorum, 10 kilo verdim, halsizim.',v:['122/72',86,98,36.6,16],denge:58,
 h:[['İshal nasıl?','Günde 3-4 kez, yumuşak, yağlı ve kötü kokulu. Gece de kalkıyorum.',1],
 ['Ne kadar kilo verdiniz?','Altı ayda 10 kilo.',1],
 ['Dışkıda kan gördünüz mü?','Görmedim.',1],
 ['Alkol kullanır mısınız, karın ağrınız var mı?','Kullanmam, ağrım yok.',1],
 ['Hangi ilaçları kullanıyorsunuz?','Tansiyon için amlodipin.',0]],
 m:[['Genel durum','Soluk, kas kitlesi azalmış.',1],['Karın','Hafif distansiyon, kitle yok.',1],['Rektal tuşe','Kitle yok; dışkı açık renkli, kan yok.',1],['Deri','Doğal.',0]],
 t:[['Hemogram, ferritin, folat, B12','Hb 10,2 g/dL; MCV 78 fL; ferritin 6 ng/mL; folat düşük; B12 normal',1],['Doku transglutaminaz IgA ve total IgA','tTG IgA üst sınırın 10 katından yüksek; total IgA normal',1],['Kolonoskopi','Normal; kitle ve polip yok',1],['Üst endoskopi ve duodenum biyopsileri','Villus atrofisi ve intraepitelyal lenfosit artışı (Marsh 3b)',1],['Kemik mineral yoğunluğu','Lomber T skoru −2,6 (osteoporoz)',1],['Dışkı elastazı','200 µg/g üzerinde; ekzokrin yetmezlik yok',0]],
 k:[{s:'70 yaşında erkekte demir eksikliği anemisi ve kilo kaybı. İlk inceleme?',o:[['Aynı seansta üst endoskopi (duodenum biyopsileriyle) ve kolonoskopi',1,'Erkekte ve menopoz sonrası kadında açıklanamayan demir eksikliği iki yönlü endoskopi gerektirir; gastrointestinal kanser birlikte dışlanır.'],['Yalnız oral demir ve izlem',0,'Nedeni aramadan demir vermek kanser tanısını geciktirebilir.'],['Yalnız dışkıda gizli kan testi',0,'Negatif sonuç demir eksikliğinde kanseri dışlamaz.']]},
 {s:'Distal duodenumdan en az kaç biyopsi alınır?',doz:[4,4],birim:'biyopsi',ok:'Doğru: distal duodenumdan en az 4, bulbustan 1-2 biyopsi. Atrofi yamalı olabilir; biyopsi gluten tüketilirken alınır.',no:'Distal duodenumdan en az 4 biyopsi alınır, bulbustan 1-2 eklenir.'},
 {s:'Tanı çölyak hastalığı. Diyete ek olarak ne gerekir?',o:[['Diyetisyenle ömür boyu glutensiz diyet; demir ve folat yerine koyma; osteoporoz tedavisi ve pnömokok aşısı',1,'Çölyakta hiposplenizm olabilir, aşı önerilir. Yaşlı hastada kemik kaybı kırık riskini artırır.'],['Yalnız laktozsuz diyet',0,'İkincil laktaz eksikliği olabilir ama asıl tedavi glutensiz diyettir.'],['Steroid başlamak',0,'Steroid yalnız refrakter çölyakta, uzman merkezde düşünülür.']]},
 {s:'On iki ay sonra diyete uyduğunu söylemesine rağmen ishal ve atrofi sürüyor. Ne yaparsınız?',o:[['Önce gizli gluten alımını ve başka nedenleri araştırmak, sonra refrakter çölyak ve enteropatiyle ilişkili T hücreli lenfoma açısından değerlendirmek',1,'Yanıtsızlığın en sık nedeni gizli glutendir. İleri yaşta tanı alan hastada refrakter çölyak ve lenfoma riski daha yüksektir.'],['Diyete uymadığını varsayıp inceleme yapmamak',0,'Diyetisyen değerlendirmesi ve ek inceleme gerekir.'],['Tanının yanlış olduğunu düşünüp diyeti bırakmak',0,'Seroloji ve histoloji tanıyı doğrulamıştı.']]}],
 tani:'İleri yaşta tanı alan çölyak hastalığı: demir eksikliği anemisi, malabsorpsiyon, osteoporoz',ders:['İleri yaşta kronik ishalde çölyağı düşünün ama önce kanseri dışlayın.','Erkekte demir eksikliğinde iki yönlü endoskopi.','Yanıtsız çölyakta önce gizli gluteni sorun.'],kay:['dea','colyak']},

{id:'hipotiroidi',rot:'pol',lvl:1,ad:'Emre Bey',yas:30,cins:'E',sik:'Aylardır kabızım, karnım şişiyor, kilo aldım.',v:['118/78',56,98,36.2,14],denge:72,
 h:[['Kaç günde bir, nasıl dışkılıyorsunuz?','Haftada iki kez, sert ve zorlanarak.',1],
 ['Kilonuz, üşüme ya da halsizlik oldu mu?','Dört ayda 6 kilo aldım. Herkes terlerken ben üşüyorum, sürekli uykum var.',1],
 ['Dışkıda kan, gece uyandıran ağrı ya da kilo kaybı var mı, ailede kolon kanseri var mı?','Hiçbiri yok, ailede de yok.',1],
 ['İlaç kullanıyor musunuz?','Hayır.',1],
 ['Spor yapar mısınız?','Eskiden yapardım.',0]],
 m:[['Deri ve saçlar','Deri kuru, saçlar seyrelmiş, yüzde hafif şişlik.',1],['Tiroid','Hafif büyük, ağrısız, nodül yok.',1],['Derin tendon refleksleri','Gevşeme fazı gecikmiş.',1],['Rektal tuşe','Rektumda sert dışkı; ıkınmada anal gevşeme normal.',1],['Karın','Hafif distansiyon, kitle yok.',0]],
 t:[['TSH ve serbest T4','TSH 38 mIU/L; serbest T4 0,4 ng/dL',1],['Anti-TPO','Yüksek',1],['Hemogram, kalsiyum, glukoz','Hb 12,9 g/dL; kalsiyum ve glukoz normal',1],['Lipid profili','LDL 182 mg/dL',0],['İdrarda beta hCG','Erkek hastada gereksiz.',-1],['Fleksibl sigmoidoskopi','Alarm bulgusu olmayan 30 yaşındaki hastada gereksiz.',-1]],
 k:[{s:'Kabızlığın en olası nedeni?',o:[['Hashimoto tiroiditine bağlı hipotiroidi',1,'Kilo alımı, üşüme, bradikardi, kuru deri ve gecikmiş refleksler hipotiroidiyi gösterir; kabızlık ikincildir.'],['Kabızlık baskın irritabl bağırsak sendromu',0,'Sistemik bulgular ikincil bir nedeni gösteriyor.'],['Dissinerjik defekasyon',0,'Ikınmada anal gevşeme normal.']]},
 {s:'Kolonoskopi gerekir mi?',o:[['Hayır; 30 yaşında, alarm bulgusu ve aile öyküsü yok',1,'Alarm bulgusu olmayan genç kabız hastada endoskopinin tanı verimi düşüktür.'],['Evet, her kronik kabızlıkta',0,'Kolonoskopi alarm bulgusu ya da tarama yaşı için ayrılır.'],['Evet, kilo değiştiği için',0,'Alarm bulgusu kilo kaybıdır; bu hastadaki kilo alımı hipotiroidiyle açıklanıyor.']]},
 {s:'Genç, kalp hastalığı olmayan erkekte tam levotiroksin replasman dozu kaç µg/kg/gün?',doz:[1.5,1.8],birim:'µg/kg/gün',ok:'Doğru: yaklaşık 1,6 µg/kg/gün, aç karnına. Yaşlıda ve koroner hastada düşük dozla başlanır; TSH 6-8 hafta sonra kontrol edilir.',no:'Tam replasman dozu yaklaşık 1,6 µg/kg/gündür.'},
 {s:'Tiroid tedavisi etki gösterene kadar kabızlık için?',o:[['Lif ve sıvıyı artırmak, gerekirse polietilen glikol',1,'PEG kronik kabızlıkta ilk basamak laksatiftir.'],['Metilnaltrekson',0,'Opioid kullanmayan hastada yeri yoktur.'],['Her gün lavman',0,'Sürekli lavman önerilmez.']]}],
 tani:'Hashimoto tiroiditine bağlı hipotiroidi ve ikincil kronik kabızlık',ders:['Kabızlıkta sistemik ipuçlarını arayın: kilo alma, üşüme, bradikardi.','Alarm bulgusu yoksa genç hastada endoskopi gerekmez.','İkincil nedeni tedavi etmeden laksatife dayanmayın.'],kay:['kabiz','tiroid']}
);
KURAL.pol.push('Dispepside sıra: H. pylori, PPI, trisiklik.');
KURAL.endo.push('Erkekte demir eksikliği anemisinde üst ve alt endoskopiyi birlikte planlayın.');
