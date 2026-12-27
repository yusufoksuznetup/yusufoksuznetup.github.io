{
const $ = i => document.getElementById(i);
const kacis = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const kucuk = s => s.toLocaleLowerCase('tr');
const bul = kod => MAKINELER.find(m => m.kod === kod);
const katAd = id => KATEGORILER.find(k => k.id === id)?.ad ?? '';
const resim = ad => `img/${ad}.jpg`, gorsel = m => resim(m.gorsel);

/* Teklif listesi bu tarayıcıda saklanır */
let secili = [];
try { secili = JSON.parse(localStorage.getItem('fm-teklif') || '[]').filter(bul); } catch {}
const kaydet = () => { try { localStorage.setItem('fm-teklif', JSON.stringify(secili)); } catch {} };
const dugme = m => { const v = secili.includes(m.kod); return `<button class="ekle" data-ekle="${m.kod}" aria-pressed="${v}">${v ? 'Listede, çıkar' : 'Teklif listesine ekle'}</button>`; };

const kart = m => `<article><a class="g" href="#${m.kod}" tabindex="-1" aria-hidden="true"><img src="${gorsel(m)}" alt="" width="1000" height="750" loading="lazy"></a>
  <h3><a href="#${m.kod}">${kacis(m.ad)}</a></h3><p>${m.durum}, ${m.yil} model</p><p class="o">${kacis(m.ozellik[0].join(': '))}<br>${kacis(m.ozellik[1].join(': '))}</p>${dugme(m)}</article>`;

$('kat').innerHTML = KATEGORILER.map(k => `<a href="#k-${k.id}"><b>${k.ad}</b><span>${MAKINELER.filter(m => m.kat === k.id).length} makine</span><img src="${resim(k.gorsel)}" alt="" loading="lazy"></a>`).join('');
$('altkat').innerHTML = KATEGORILER.map(k => `<a href="#k-${k.id}">${k.ad}</a>`).join('');
$('fkat').insertAdjacentHTML('beforeend', KATEGORILER.map(k => `<option value="${k.id}">${k.ad}</option>`).join(''));
$('bilgi').innerHTML = [['Telefon', 'telefon', 'tel:'], ['WhatsApp', 'whatsapp', 'https://wa.me/'], ['E-posta', 'eposta', 'mailto:'], ['Adres', 'adres'], ['Çalışma saatleri', 'saat']]
  .map(([ad, k, on]) => `<div><dt>${ad}</dt>${FIRMA[k] ? `<dd>${on ? `<a href="${on}${kacis(FIRMA[k].replace(/ /g, ''))}">${kacis(FIRMA[k])}</a>` : kacis(FIRMA[k])}</dd>` : '<dd class="yok">Eklenecek</dd>'}</div>`).join('');

function listele() {
  const q = kucuk($('ara').value.trim()).split(/\s+/), k = $('fkat').value, d = $('fdurum').value, s = $('fsira').value;
  const r = MAKINELER.filter(m => (!k || m.kat === k) && (!d || m.durum === d) && q.every(w => kucuk([m.ad, m.kod, katAd(m.kat), m.durum, m.yil, m.ozet, m.ozellik.flat().join(' ')].join(' ')).includes(w)));
  if (s === 'yeni') r.sort((a, b) => b.yil - a.yil);
  if (s === 'eski') r.sort((a, b) => a.yil - b.yil);
  if (s === 'ad') r.sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
  $('liste').innerHTML = r.map(kart).join('');
  $('adet').textContent = r.length ? `${r.length} makine` : '';
  $('bos').hidden = r.length > 0;
}
function detay(m) {
  $('detay').innerHTML = `<a class="geri" href="#k-${m.kat}">${katAd(m.kat)} makinelerine dön</a><div class="det"><img src="${gorsel(m)}" alt="${kacis(m.ad)} çizimi" width="1000" height="750"><div>
    <h1>${kacis(m.ad)}</h1><p>${kacis(m.ozet)}</p>
    <div class="etiket"><i></i><i></i><i></i><i></i><dl>${[['İlan no', m.kod.toUpperCase()], ['Durum', m.durum], ['Model yılı', m.yil], ...m.ozellik].map(([a, b]) => `<div><dt>${kacis(a)}</dt><dd>${kacis(b)}</dd></div>`).join('')}</dl></div>
    <p class="iki">${dugme(m)}<a class="dg" href="#teklif">Teklif iste</a></p>${m.ornek ? '<p class="ornek" style="margin-top:18px">Örnek ilandır. Değerler ve çizim gerçek bir makineye ait değildir.</p>' : ''}</div></div>`;
}
function tazele() {
  $('sayac').textContent = secili.length;
  $('one').innerHTML = ['fm-105', 'fm-103', 'fm-101', 'fm-112'].map(bul).filter(Boolean).map(kart).join('');
  $('secili').innerHTML = secili.length ? secili.map(bul).map(m => `<div class="sec"><img src="${gorsel(m)}" alt="" width="1000" height="750"><a href="#${m.kod}">${kacis(m.ad)}</a><button class="ekle" data-ekle="${m.kod}">Çıkar</button></div>`).join('')
    : '<p>Listeniz boş. Makinelerden ekleyebilir ya da aradığınızı forma yazabilirsiniz.</p><a class="dg cizgi" href="#makineler">Makinelere bak</a>';
  listele();
}
function git() {
  const h = location.hash.slice(1), m = bul(h);
  let s = m ? 'detay' : h.startsWith('k-') ? 'makineler' : h || 'ana';
  if (!document.querySelector(`[data-sayfa="${CSS.escape(s)}"]`)) s = 'ana';
  if (m) detay(m);
  if (h.startsWith('k-')) { for (const i of ['ara', 'fdurum']) $(i).value = ''; $('fkat').value = h.slice(2); listele(); }
  document.querySelectorAll('[data-sayfa]').forEach(e => e.hidden = e.dataset.sayfa !== s);
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + s ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = m ? `${m.ad}, ${FIRMA.ad}` : FIRMA.ad;
  menu(false); scrollTo(0, 0);
  dispatchEvent(new Event('sayfa'));
}
const menu = a => { $('nav').classList.toggle('acik', a); $('menu').setAttribute('aria-expanded', a); };
$('menu').onclick = () => menu(!$('nav').classList.contains('acik'));

document.addEventListener('click', e => {
  const b = e.target.closest('[data-ekle]'); if (!b) return;
  const k = b.dataset.ekle, m = bul(k);
  secili = secili.includes(k) ? secili.filter(x => x !== k) : [...secili, k];
  kaydet(); tazele();
  if (!document.querySelector('[data-sayfa=detay]').hidden) detay(m);
  [...document.querySelectorAll(`[data-ekle="${k}"]`)].find(x => x.offsetParent)?.focus({ preventScroll: true });
});
for (const i of ['ara', 'fkat', 'fdurum', 'fsira']) $(i).addEventListener('input', listele);
$('temizle').onclick = () => { for (const i of ['ara', 'fkat', 'fdurum', 'fsira']) $(i).value = ''; listele(); };

/* Formlar bir yere gönderilmez: mesaj metni hazırlanır, WhatsApp ya da e-postayla yollanır */
for (const f of document.forms) f.addEventListener('submit', e => {
  e.preventDefault();
  const satir = [...new FormData(f)].filter(([, v]) => v.trim()).map(([a, v]) => `${a}: ${v.trim()}`);
  if (f.id === 'fteklif' && secili.length) satir.unshift('Makineler: ' + secili.map(bul).map(m => `${m.ad} (${m.kod.toUpperCase()})`).join(', '));
  const metin = [f.dataset.baslik, ...satir].join('\n'), c = f.querySelector('.cikti'), u = encodeURIComponent(metin);
  c.innerHTML = `<pre></pre><p class="iki">${FIRMA.whatsapp ? `<a class="dg" href="https://wa.me/${kacis(FIRMA.whatsapp)}?text=${u}">WhatsApp ile gönder</a>` : ''}${FIRMA.eposta ? `<a class="dg cizgi" href="mailto:${kacis(FIRMA.eposta)}?subject=${encodeURIComponent(f.dataset.baslik)}&body=${u}">E-posta ile gönder</a>` : ''}<button type="button" class="ekle">Metni kopyala</button></p>${FIRMA.whatsapp || FIRMA.eposta ? '' : '<p class="ornek" style="margin-top:12px">Mesaj henüz gönderilmedi. Firma numarası eklenince buradan WhatsApp ile yollanacak.</p>'}`;
  c.querySelector('pre').textContent = metin;
  const k = c.querySelector('button');
  k.onclick = () => navigator.clipboard.writeText(metin).then(() => k.textContent = 'Kopyalandı', () => { getSelection().selectAllChildren(c.querySelector('pre')); k.textContent = 'Metin seçildi, kopyalayın'; });
  c.scrollIntoView({ block: 'nearest' });
});

/* Torna parçaları: üç boyut çalışmasa da notlar okunur */
$('cipler').innerHTML = $('etiketler').innerHTML = PARCALAR.map(p => `<button data-parca="${p.id}" aria-pressed="false">${p.ad}</button>`).join('');
const parca = id => {
  const p = PARCALAR.find(x => x.id === id);
  $('not').innerHTML = `<b>İkinci el alırken: ${kacis(kucuk(p.ad))}</b><span>${kacis(p.not)}</span>`;
  document.querySelectorAll('[data-parca]').forEach(b => b.setAttribute('aria-pressed', b.dataset.parca === id));
  dispatchEvent(new CustomEvent('parca', { detail: id }));
};
document.querySelector('.acilis').addEventListener('click', e => { const b = e.target.closest('[data-parca]'); if (b) parca(b.dataset.parca); });
parca('govde');
tazele(); git(); addEventListener('hashchange', git);
}
