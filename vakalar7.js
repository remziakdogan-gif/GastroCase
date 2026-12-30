// Yedinci vaka paketi: Acil servis nöbeti rotasyonu için GİS acilleri. Hastalar özgün ve kurgusaldır.
// Nöbet rotasyonunun adı ve açıklaması burada güncellenir. Alan düzeni vakalar.js ile aynıdır.
(r=>{r[1]='Acil servis nöbeti';r[2]='GİS acilleri: kanama, akut karın, yabancı cisim, ilk saat kararları'})(ROT.find(r=>r[0]==='nobet'));
Object.assign(KAYNAK,{
 perfulser:['WSES 2020, perfore ve kanayan peptik ülser. World J Emerg Surg 2020;15:3','31921329'],
 chs:['AGA 2024, kannabinoid hiperemezis sendromu. Gastroenterology 2024;166:930','38456869']
});
VAKA.push(
{id:'perfulser',rot:'nobet',lvl:3,ad:'Rasim Bey',yas:66,cins:'E',sik:'Dört saat önce karnıma bıçak saplanmış gibi bir ağrı girdi.',v:['100/62',116,96,37.9,24],denge:38,
 h:[['Ağrı nasıl başladı?','Dört saat önce birden, midemin üstünde. Şimdi bütün karnım ağrıyor, kımıldayamıyorum.',1],
 ['Hangi ilaçları kullanıyorsunuz?','Dizim için iki haftadır günde üç kez diklofenak.',1],
 ['Daha önce mide ağrınız olur muydu?','Arada aç karnına ağrırdı.',1],
 ['Kan kustunuz mu, dışkınız siyah mı?','Hayır.',1],
 ['Sigara içer misiniz?','Günde bir paket.',0]],
 m:[['Karın','Tahta gibi sert; yaygın defans ve rebound.',1],['Karaciğer matitesi','Kaybolmuş.',1],['Bağırsak sesleri','Alınmıyor.',0],['Akciğer','Doğal.',0]],
 t:[['Ayakta akciğer grafisi','Sağ diyafram altında serbest hava',1],['Kontrastlı karın BT','Duodenum bulbusu ön duvarı çevresinde serbest hava ve sıvı',1],['Hemogram, laktat, lipaz, kreatinin','Lökosit 17.900/µL; laktat 2,9 mmol/L; lipaz hafif yüksek; kreatinin 1,1 mg/dL',1],['Kan grubu ve koagülasyon','Hazır',1],['Acil üst endoskopi','Perforasyonda hava vermek pnömoperitonu artırır; tanı için yapılmaz.',-1],['Baryumlu mide grafisi','Peritona kaçan baryum ağır peritonit yapar.',-1]],
 k:[{s:'Ani başlayan ağrı ve tahta karın. Tanı için?',o:[['Ayakta akciğer grafisi ve kontrastlı BT',1,'Serbest hava grafide her zaman görülmez; BT perforasyonu ve yerini daha duyarlı gösterir.'],['Acil üst endoskopi',0,'Perforasyonda kontrendikedir.'],['Lipaz yüksek olduğu için pankreatit kabul edip izlemek',0,'Lipaz perforasyonda da hafif yükselebilir; serbest hava aranmalı.']]},
 {s:'Perfore duodenal ülser ve yaygın peritonit. Tedavi?',o:[['IV sıvı, geniş spektrumlu antibiyotik, IV PPI, nazogastrik dekompresyon ve acil cerrahi onarım (omentum yaması)',1,'Peritonitli perforasyonda kaynak kontrolü gecikmeden yapılır; laparoskopik ya da açık onarım standarttır.'],['Ameliyatsız izlem',0,'Yalnız stabil, sızıntısı kapanmış ve peritoniti olmayan seçilmiş hastalarda düşünülür.'],['Endoskopik klip',0,'Yaygın peritonitte yeri yoktur.']]},
 {s:'Ameliyatta alınan biyopside H. pylori pozitif. Ne yaparsınız?',o:[['Eradikasyon tedavisi ve NSAİİ’nin kesilmesi; sonra eradikasyonun doğrulanması',1,'H. pylori eradikasyonu perforasyonun ve ülserin yinelemesini azaltır.'],['Yalnız PPI',0,'Ülser yineleme riski sürer.'],['Tedavi gerekmez, ameliyat yapıldı',0,'Altta yatan neden tedavi edilmezse ülser yineler.']]},
 {s:'Diz ağrısı için sonrasında ne önerirsiniz?',o:[['Parasetamol ya da topikal NSAİİ; sistemik NSAİİ zorunluysa PPI ile en kısa süre',1,'Ülser komplikasyonu geçirmiş hastada sistemik NSAİİ’den kaçınılır.'],['Diklofenaka devam etmek',0,'Yeniden perforasyon ya da kanama riski yüksektir.'],['Oral steroid',0,'NSAİİ ile birlikte ülser riskini artırır ve diz ağrısında ilk seçenek değildir.']]}],
 tani:'NSAİİ ilişkili perfore duodenal ülser, yaygın peritonit',ders:['Ani tahta karında serbest hava arayın; perforasyonda endoskopi yapılmaz.','Peritonitli perforasyon acil cerrahidir.','H. pylori’yi arayın, NSAİİ’yi kesin.'],kay:['perfulser','hp']},

{id:'megakolon',rot:'nobet',lvl:3,ad:'Tuğba Hanım',yas:34,cins:'K',sik:'Kanlı ishalim azaldı ama karnım davul gibi şişti, ateşim var.',v:['94/58',124,96,38.8,24],denge:32,
 h:[['Alevlenme ne zamandır sürüyor?','On gündür günde 10-12 kanlı dışkı. Dünden beri azaldı ama karnım şişti.',1],
 ['Hangi ilaçları kullanıyorsunuz?','Ağızdan prednizolon. İshal için iki gündür loperamid içiyorum.',1],
 ['Son zamanda antibiyotik kullandınız mı?','Geçen ay sinüzit için kullandım.',1],
 ['Ülseratif kolit ne zamandır var?','Beş yıldır.',0],
 ['Seyahat ettiniz mi?','Hayır.',0]],
 m:[['Karın','Distandü, yaygın hassas; bağırsak sesleri azalmış. Rebound yok.',1],['Genel durum','Toksik görünümlü, terli.',1],['Bilinç','Hafif konfüzyon.',1],['Rektal tuşe','Kanlı mukus.',0]],
 t:[['Direkt karın grafisi','Transvers kolon 7,5 cm, haustra kaybı; serbest hava yok',1],['Hemogram, CRP, albümin, elektrolit','Lökosit 16.000/µL; Hb 9,8 g/dL; CRP 180 mg/L; albümin 2,4 g/dL; K 2,9 mmol/L',1],['C. difficile testi','Negatif',1],['Kan kültürü','Alındı, sonuç bekleniyor',0],['Karın BT','Kolon dilatasyonu; perforasyon yok',0],['Hazırlıklı tam kolonoskopi','Toksik megakolonda perforasyon riski çok yüksek.',-1]],
 k:[{s:'Toksik megakolon düşünüyorsunuz. İlk adımlar?',o:[['Loperamid, opioid ve antikolinerjikleri kesmek; IV sıvı, potasyum, IV steroid ve geniş spektrumlu antibiyotik; cerrahiyle birlikte izlem',1,'Antimotilite ilaçları dilatasyonu tetikler; hipokalemi düzeltilir. Kolorektal cerrahi ilk günden ekibe katılır.'],['Loperamid dozunu artırmak',0,'Dilatasyonu ve perforasyon riskini artırır.'],['Tam kolonoskopiyle değerlendirmek',0,'Perforasyon riski çok yüksektir.']]},
 {s:'Toksik megakolon tanısında kolon çapı eşiği kaç cm’dir?',doz:[6,6],birim:'cm',ok:'Doğru: 6 cm’yi aşan kolon dilatasyonuyla birlikte sistemik toksisite (ateş, taşikardi, lökositoz, anemi, hipotansiyon ya da bilinç değişikliği).',no:'Eşik 6 cm’dir ve sistemik toksisite eşlik etmelidir.'},
 {s:'Hangi durumda acil kolektomi gerekir?',o:[['Perforasyon, kontrolsüz kanama ya da 24-72 saatte düzelmeyen toksik tablo',1,'Gecikmiş kolektomi ölümü artırır.'],['Çap 6 cm’yi geçtiği anda, klinik ne olursa olsun',0,'Kararı çap tek başına değil, klinik gidiş belirler.'],['Steroid başladıktan iki hafta sonra',0,'Bu kadar beklemek perforasyon riskini artırır.']]},
 {s:'Dışkı sayısının azalması neden kötü işarettir?',o:[['Kolon atonisi ve dilatasyonun işareti olabilir; düzelme sanılmamalıdır',1,'Karın şişliği ve sistemik toksisite eşliğinde dışkı sayısının azalması toksik megakolonu düşündürür.'],['Steroidin işe yaradığını gösterir',0,'Sistemik toksisite artarken iyileşme olarak yorumlanamaz.'],['Loperamidin etkili olduğunu gösterir, sürdürülmelidir',0,'Loperamid toksik megakolonu tetikler.']]}],
 tani:'Ülseratif kolit alevlenmesinde loperamidle tetiklenen toksik megakolon',ders:['Ağır kolitte loperamid ve opioid vermeyin.','Kolon 6 cm’yi aşıyor ve hasta toksikse toksik megakolondur.','Dışkı sayısının azalması iyileşme değil, atoni olabilir.'],kay:['uk','cdi']},

{id:'chs',rot:'nobet',lvl:2,ad:'Ozan Bey',yas:26,cins:'E',sik:'Üç gündür durmadan kusuyorum, yine aynısı oldu.',v:['118/72',104,99,36.8,18],denge:58,
 h:[['Kusmalar nasıl seyrediyor?','Üç gündür durmadan kusuyorum. Bir yılda dört kez aynısı oldu, aralarda iyiyim.',1],
 ['Ne iyi geliyor?','Sıcak duş. Saatlerce duşta kalıyorum.',1],
 ['Esrar ya da başka madde kullanıyor musunuz?','Üç yıldır neredeyse her gün esrar içiyorum.',1],
 ['Karın ağrısı ya da kan var mı?','Yaygın karın ağrısı var, kan yok.',1],
 ['Ailede migren var mı?','Annemde var.',0]],
 m:[['Mukozalar','Kuru.',1],['Karın','Yaygın hafif hassas, peritoneal bulgu yok.',1],['Nörolojik','Doğal.',0],['Deri','Kollarda sıcak su kızarıklığı.',0]],
 t:[['Elektrolit ve kreatinin','K 3,1 mmol/L; kreatinin 1,3 mg/dL; HCO₃ 31 mmol/L',1],['Lipaz ve karaciğer testleri','Normal',1],['İdrarda madde taraması','THC pozitif',1],['Önceki üst endoskopi','Normal',0],['Yeniden karın BT','Önceki üç BT normaldi; ek radyasyon, katkı yok.',-1],['Gastrik boşalma sintigrafisi','Akut atakta yanıltıcıdır; gereksiz.',-1]],
 k:[{s:'En olası tanı?',o:[['Kannabinoid hiperemezis sendromu',1,'Uzun süreli düzenli kannabis kullanımı, ataklar halinde kusma ve sıcak suyla rahatlama tipiktir.'],['Gastroparezi',0,'Ataklar arasında tamamen iyi olması ve sıcak duşla rahatlama uymuyor.'],['Madde dışı siklik kusma sendromu',0,'Düzenli kannabis kullanan hastada önce kannabinoid hiperemezis düşünülür.']]},
 {s:'Akut atakta ne verirsiniz?',o:[['IV sıvı ve elektrolit; haloperidol gibi bir dopamin antagonisti ya da topikal kapsaisin',1,'Standart antiemetiklere yanıt çoğu zaman sınırlıdır; bu seçenekler atakta daha etkilidir.'],['Opioid analjezik',0,'Bulantı ve kusmayı artırabilir, bağımlılık riski taşır.'],['Yalnız ondansetron',0,'Çoğu hastada yetersiz kalır.']]},
 {s:'Tanının doğrulanması için kannabis en az kaç ay bırakılmalı ve ataklar geçmelidir?',doz:[6,6],birim:'ay',ok:'Doğru: en az 6 ay ya da üç atak süresi kadar bırakmayla atakların geçmesi tanıyı doğrular.',no:'Gereken süre en az 6 aydır (ya da üç tipik atak süresi).'},
 {s:'Uzun dönem tedavi?',o:[['Kannabisi bırakması için bağımlılık desteği; önleyici olarak trisiklik antidepresan düşünülebilir',1,'Kalıcı çözüm kannabisi bırakmaktır.'],['Kullanımı azaltıp sıcak duşla idare etmek',0,'Sıcak duş geçici rahatlatır; yanık ve dehidratasyon riski taşır.'],['Kolesistektomi',0,'Safra kesesiyle ilişkisi yoktur.']]}],
 tani:'Kannabinoid hiperemezis sendromu, dehidratasyon ve hipokalemi',ders:['Tekrarlayan kusmada kannabis kullanımını açıkça sorun.','Sıcak duşla rahatlama tanıya yönlendirir.','Tekrarlayan BT yerine kannabisi bırakmayı hedefleyin.'],kay:['chs']}
);
KURAL.nobet.push('Ağır kolitte loperamid ve opioid vermeyin.');
KURAL.nobet.push('Tekrarlayan kusmada kannabis kullanımını açıkça sorun.');
