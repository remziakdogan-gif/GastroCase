# GastroCase: GitHub'da yayınlama, paylaşma ve güncelleme

GastroCase yalnız GitHub'da durur. Siteyi GitHub Pages yayınlar, güncellemeler depodan yapılır, öğrencilere tek bir bağlantı verilir. Giriş, şifre ve sunucu yoktur; ücret çıkmaz.

## Nasıl çalışır

- **Bağlantı:** `https://remziakdogan-gif.github.io/GastroCase/`
- **İlerleme:** Her öğrencinin puanları ve denemeleri kendi cihazında, kendi tarayıcısında saklanır. Başka bir cihazdan girerse ya da tarayıcı verilerini silerse o cihazdaki ilerleme görünmez.
- **Takip:** Öğrenci **Karnem** ekranından karne dosyasını indirir ya da telefonda **Paylaş** ile WhatsApp veya e-postayla size gönderir. Dosya Excel'de açılır: ad ve numara (öğrenci yazarsa), rotasyonlara göre çözülen vaka ve ortalama, her vaka ve sınav denemesinin tarihi, puanı, doğru karar sayısı, atlanan kilit noktalar ve gereksiz istemler.
- **Sınırı:** Karne öğrencinin kendi cihazında üretilir; dosyayı elle değiştirmek mümkündür. Takip ve geri bildirim için uygundur, resmî not için değil.
- **Herkese açık olan:** Depo herkese açık olduğu için sitenin kodu ve vaka metinleri herkese açıktır. Site hiçbir kişisel veri toplamaz.

## 1. Dosyaları depoya koyun

Depo: `remziakdogan-gif/GastroCase`. Dosyalar deponun en üst düzeyinde durur; `index.html` en üstte olmalıdır.

**Benim yüklemem için:** Claude GitHub uygulaması depoya kurulu olmalıdır. Kurulu değilse https://github.com/apps/claude/installations/select_target adresinde kendi hesabınızı (`remziakdogan-gif`) seçin, **Only select repositories** ile `GastroCase` deposunu işaretleyip **Install**'a basın.

**Kendiniz yüklemek isterseniz:**

1. `gastrocase-github-yukle.zip` dosyasını bilgisayarınızda açın.
2. Depoda **Add file → Upload files**'a basın, açılan **bütün dosya ve klasörleri** (js ve simgeler dahil) sürükleyin.
3. **Commit changes**'e basın.

## 2. GitHub Pages'i açın

1. Depoda **Settings → Pages**'e gidin.
2. **Source:** `Deploy from a branch`, **Branch:** `main` ve `/ (root)` seçili olsun; değilse seçip **Save**'e basın.
3. Bir iki dakika sonra sayfanın üstünde `https://remziakdogan-gif.github.io/GastroCase/` adresi görünür.

## 3. Paylaşın

Bağlantıyı öğrencilere iletin. Telefon, tablet ve bilgisayarda aynı bağlantı çalışır.

## 4. Uygulama olarak yükleme (öğrencilere iletebilirsiniz)

Yüklenince kendi simgesiyle, tarayıcı çubukları olmadan açılır ve bir kez açıldıktan sonra internet olmadan da çalışır.

- **Android (Chrome):** Siteyi açın. Sol altta **Uygulamayı yükle** düğmesi çıkarsa ona basın; çıkmazsa sağ üstteki üç noktadan **Uygulamayı yükle** ya da **Ana ekrana ekle**'yi seçin.
- **iPhone ve iPad (Safari):** Siteyi Safari'de açın. **Paylaş** simgesine (kare ve yukarı ok), sonra **Ana Ekrana Ekle**'ye ve **Ekle**'ye dokunun.
- **Windows ve Mac (Chrome ya da Edge):** Adres çubuğunun sağındaki yükleme simgesine ya da **Uygulamayı yükle** düğmesine basın.
- **Mac (Safari):** **Dosya → Dock'a Ekle**.

## 5. Karne gönderme (öğrencilere iletebilirsiniz)

1. Ana ekranda **Karnem**'e basın.
2. İsterseniz ad soyad ve öğrenci numaranızı yazın. Bu bilgiler yalnız dosyaya yazılır, hiçbir yere gönderilmez.
3. **Karne dosyasını indir**'e basın ve dosyayı hocanıza e-postayla gönderin. Telefonda **Paylaş** ile doğrudan WhatsApp ya da e-postaya ekleyebilirsiniz.

## 6. Güncelleme

Vakalar ya da uygulama değiştiğinde yeni paketi ben hazırlarım. Claude GitHub uygulaması kuruluysa depoya ben gönderirim; değilse değişen dosyaları **Add file → Upload files** ile yükleyip aynı adlı eskilerin üzerine yazarsınız. GitHub Pages bir iki dakikada yeni sürümü yayınlar. Yüklü uygulamalar bir sonraki açılışta kendiliğinden güncellenir. Vaka çözülürken sayfa yenilenmez; güncelleme vaka bitince uygulanır. Öğrencilerin cihazlarındaki ilerleme güncellemeyle silinmez.
