// Uygulama olarak yükleme: service worker kaydı ve "Uygulamayı yükle" düğmesi.
// Android ve bilgisayarda (Chrome, Edge) tarayıcının yükleme penceresi açılır; iPhone/iPad'de (Safari) adımlar gösterilir.
(() => {
  const ayrik = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  self.GVUygulama = { ayrik, ios };
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
    let yenilendi = false, ilk = !navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (ilk) { ilk = false; return; } // ilk kurulum, yenilemeye gerek yok
      if (yenilendi) return;
      // Vaka ya da sınav sürerken sayfa yenilenmez; ilerleme kaybolmasın.
      if (['vaka', 'sinav'].includes(self.GV?.g)) { duyur('GastroCase güncellendi. Vaka bitince sayfayı yenileyin.'); return; }
      yenilendi = true; location.reload();
    });
  }
  function duyur(t) {
    let p = document.getElementById('bildirim');
    if (!p) { p = document.createElement('p'); p.id = 'bildirim'; p.setAttribute('role', 'status'); document.body.append(p); }
    p.textContent = t; p.className = ''; p.hidden = false; setTimeout(() => p.hidden = true, 8000);
  }
  if (ayrik || localStorage.getItem('gv-yukle-gizle') === '1') return;
  let istem = null;
  const dugme = () => {
    if (document.getElementById('yukle')) return;
    const k = document.createElement('div'); k.id = 'yukle';
    k.innerHTML = '<button type="button" class="ana" data-yukle="ac">Uygulamayı yükle</button><button type="button" data-yukle="kapat" aria-label="Kapat">×</button><p hidden></p>';
    document.body.append(k);
    k.addEventListener('click', async e => {
      const b = e.target.closest('[data-yukle]'); if (!b) return;
      if (b.dataset.yukle === 'kapat') { localStorage.setItem('gv-yukle-gizle', '1'); k.remove(); return; }
      if (istem) { istem.prompt(); const s = await istem.userChoice; istem = null; if (s.outcome === 'accepted') k.remove(); return; }
      const p = k.querySelector('p'); p.hidden = !p.hidden;
      p.textContent = ios ? 'Safari\'de alttaki Paylaş simgesine (kare ve yukarı ok), sonra "Ana Ekrana Ekle"ye dokunun.'
        : 'Tarayıcı menüsünde "Uygulamayı yükle" ya da "Ana ekrana ekle" seçeneğini kullanın.';
    });
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); istem = e; dugme(); });
  addEventListener('appinstalled', () => document.getElementById('yukle')?.remove());
  if (ios) addEventListener('DOMContentLoaded', dugme);
})();
