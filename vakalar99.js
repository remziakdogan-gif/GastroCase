// GastroCase: vaka listesi sırası (30 Ara 2026). Listeler zorluğa ya da eklenme sırasına göre dizilmesin diye
// vakalar kimliklerinden üretilen sabit bir sırayla karıştırılır. Bu dosya vaka dosyalarının en sonunda yüklenir.
(()=>{const h=s=>{let x=2166136261;for(const c of s)x=Math.imul(x^c.charCodeAt(0),16777619);x^=x>>>13;x=Math.imul(x,2246822507);return(x^x>>>16)>>>0};
VAKA.sort((a,b)=>h(a.id)-h(b.id));})();
