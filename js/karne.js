// Karne: her vaka ve sınav sonucu bu cihazda saklanır; öğrenci karne dosyasını indirip ya da paylaşıp hocasına gönderir.
// Hiçbir veri bir sunucuya gönderilmez. Ad ve numara isteğe bağlıdır ve yalnız indirilen dosyaya yazılır.
(() => {
  const DN = 'gastrovaka-denemeler', OG = 'gastrovaka-ogrenci', EN_IYI = 'gastrovaka1';
  const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const ort = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : '';
  function bildir(t) {
    let p = document.getElementById('bildirim');
    if (!p) { p = document.createElement('p'); p.id = 'bildirim'; p.setAttribute('role', 'status'); document.body.append(p); }
    p.textContent = t; p.hidden = false; clearTimeout(bildir.z); bildir.z = setTimeout(() => p.hidden = true, 4000);
  }

  // oyun.js vaka ve sınav sonunda bunu çağırır.
  self.GVBulut = { denemeKaydet(d) { const l = oku(DN, []); l.push({ ...d, tarih: new Date().toISOString() }); yaz(DN, l.slice(-2000)); } };

  self.GVKarne = {
    html() {
      const o = oku(OG, {}), n = oku(DN, []).length;
      return `<div class="karne-kutu"><h3>Karneni hocana gönder</h3>
       <p class="kucuk">Sonuçların yalnız bu cihazda saklanır. Hocana göndermek için karne dosyasını indir ya da paylaş. Ad ve numara isteğe bağlıdır; yalnız dosyaya yazılır, hiçbir yere gönderilmez.</p>
       <div class="iki"><label>Ad soyad (isteğe bağlı)<input id="kAd" maxlength="100" autocomplete="name" value="${esc(o.ad)}"></label>
       <label>Öğrenci no (isteğe bağlı)<input id="kNo" maxlength="30" autocomplete="off" inputmode="numeric" value="${esc(o.no)}"></label></div>
       <div class="sira"><button class="ana" data-k="indir" ${n ? '' : 'disabled'}>Karne dosyasını indir</button>${navigator.share ? `<button data-k="paylas" ${n ? '' : 'disabled'}>Paylaş</button>` : ''}</div>
       <p class="kucuk">${n ? `${n} deneme kayıtlı. Dosya Excel'de açılır.` : 'İlk vakayı bitirince karne dosyası hazır olur.'}</p></div>`;
    },
    sil() { localStorage.removeItem(DN); }
  };

  function karne() {
    const o = oku(OG, {}), den = oku(DN, []), enIyi = oku(EN_IYI, {}), simdi = new Date();
    const h = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const satir = r => r.map(h).join(';'), t = d => new Date(d).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' });
    const rotAd = r => (ROT.find(x => x[0] === r) || [r, r === 'karma' ? 'Karma sınav' : r])[1];
    const cozulen = VAKA.filter(v => v.id in enIyi);
    const L = [
      ['GastroCase karnesi'], ['Ad soyad', o.ad || ''], ['Öğrenci no', o.no || ''], ['Oluşturulma', t(simdi)],
      ['Çözülen vaka', `${cozulen.length}/${VAKA.length}`], ['Ortalama en iyi puan', ort(cozulen.map(v => enIyi[v.id]))], [],
      ['Rotasyon', 'Çözülen', 'Toplam', 'Ortalama en iyi puan'],
      ...ROT.map(r => { const l = VAKA.filter(v => v.rot === r[0]), c = l.filter(v => v.id in enIyi); return [r[1], c.length, l.length, ort(c.map(v => enIyi[v.id]))]; }), [],
      ['Tarih', 'Tür', 'Vaka', 'Rotasyon', 'Puan', 'Öykü', 'Muayene', 'Tetkik', 'Karar', 'Doğru karar', 'Karar sayısı', 'Atlanan kilit noktalar', 'Gereksiz istemler'],
      ...den.map(d => { const k = d.kararlar || []; return [t(d.tarih), d.tur === 'sinav' ? 'Sınav' : 'Vaka', d.vakaAd, rotAd(d.rot), d.puan?.top, d.puan?.h, d.puan?.m, d.puan?.t, d.puan?.k,
        k.filter(x => x.ok).length, k.length, (d.atlanan || []).join(' | '), (d.gereksiz || []).join(' | ')]; }), [],
      ['Puan dökümü: kesilen her puan ve nedeni'], ['Tarih', 'Tür', 'Vaka', 'Bölüm', 'Kesinti türü', 'Soru, tetkik ya da muayene', 'Seçim', 'Doğrusu', 'Kesilen puan', 'Neden'],
      ...den.flatMap(d => d.tur === 'sinav'
        ? (d.kararlar || []).filter(x => !x.ok).map(x => [t(d.tarih), 'Sınav', d.vakaAd, 'Soru', 'Yanlış', x.s, x.y, x.dogru || '', x.p ?? '', x.neden || ''])
        : (d.kesinti || []).map(x => [t(d.tarih), 'Vaka', d.vakaAd, x.b, ({ atla: 'Atlandı', gec: 'Öncelik verilmedi', g: 'Gereksiz', z: 'Zararlı', yanlis: 'Yanlış' })[x.tur] || '', x.ne, x.sec || '', '', x.p, x.neden]))
    ];
    const ad = ('gastrocase-karne-' + (o.no || o.ad || 'ogrenci') + '-' + simdi.toISOString().slice(0, 10)).toLocaleLowerCase('tr').replace(/[^a-z0-9ğüşıöç-]+/g, '-');
    return new File(['\ufeff' + L.map(satir).join('\r\n')], ad + '.csv', { type: 'text/csv' });
  }

  document.addEventListener('input', e => {
    if (e.target.id === 'kAd' || e.target.id === 'kNo') yaz(OG, { ad: document.getElementById('kAd').value.trim(), no: document.getElementById('kNo').value.trim() });
  });
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const f = karne();
    if (b.dataset.k === 'paylas' && navigator.canShare?.({ files: [f] })) {
      try { await navigator.share({ files: [f], title: 'GastroCase karnem', text: 'GastroCase karnem' }); return; } catch (er) { if (er.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000); bildir('Karne dosyası indirildi: ' + f.name);
  });
})();
