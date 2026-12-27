/* Açılış sahnesi: torna parçalarına ayrılır. Yalnızca bir şey değişince çizilir. */
{
const $ = i => document.getElementById(i), kap = $('sahne'), T = window.THREE;
const basla = () => {
  const r = new T.WebGLRenderer({ canvas: $('tuval'), antialias: true, alpha: true });
  const dar = innerWidth < 900;
  r.setPixelRatio(Math.min(devicePixelRatio, dar ? 1.75 : 2));
  const s = new T.Scene(); Cizim.isik(r, s, dar ? 1024 : 2048);
  const t = Cizim.torna(Cizim.M.govde); s.add(t.kok);
  const yer = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .3 }));
  yer.rotation.x = -Math.PI / 2; yer.receiveShadow = true; s.add(yer);
  const kam = new T.PerspectiveCamera(22, 2, .5, 90), v = new T.Vector3();
  // Her parçanın kendi kutusu: kadraj bunlara göre sıkı kurulur
  const kose = Object.values(t.p).map(g => { const b = new T.Box3().setFromObject(g); return { g, n: Array.from({ length: 8 }, (_, i) => new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z)) }; });
  let oran = 0, don = -.42, en = 1, boy = 1, bekle = 0, etiket = [...$('etiketler').children];

  function kadraj() {
    const yon = new T.Vector3(Math.sin(don), .36, Math.cos(don)).normalize(), h = new T.Vector3(0, 1, 0);
    // Etiketler için üstte ve yanlarda pay
    const px = innerWidth >= 900 ? 1 - 90 / en : .95, py = innerWidth >= 900 ? 1 - 78 / boy : .95;
    let d = 14;
    for (let k = 0; k < 7; k++) {
      kam.position.copy(h).addScaledVector(yon, d); kam.lookAt(h); kam.updateMatrixWorld();
      let a = 9, b = -9, c = 9, e = -9;
      for (const { g, n } of kose) for (const q of n) { v.copy(q).add(g.position).project(kam); a = Math.min(a, v.x); b = Math.max(b, v.x); c = Math.min(c, v.y); e = Math.max(e, v.y); }
      const yh = Math.tan(kam.fov * Math.PI / 360) * d;
      h.addScaledVector(new T.Vector3().setFromMatrixColumn(kam.matrixWorld, 0), (a + b) / 2 * yh * kam.aspect);
      h.addScaledVector(new T.Vector3().setFromMatrixColumn(kam.matrixWorld, 1), (c + e) / 2 * yh);
      d *= Math.max((b - a) / 2 / px, (e - c) / 2 / py);
    }
    kam.position.copy(h).addScaledVector(yon, d); kam.lookAt(h); kam.updateMatrixWorld();
  }
  function etiketle() {
    if (innerWidth < 900) return;
    const yerlesen = [];
    const say = etiket.map(b => {
      const g = t.p[b.dataset.parca]; v.copy(g.userData.uc).add(g.position).add(t.kok.position).project(kam);
      return { b, x: (v.x + 1) / 2 * en, y: (1 - v.y) / 2 * boy, w: b.offsetWidth };
    }).sort((a, b) => b.y - a.y);
    for (const e of say) { // çakışan etiket yukarı kayar, çizgisi uzar
      let y = e.y - 54; const x = Math.max(8, Math.min(en - e.w - 8, e.x - e.w / 2));
      for (let i = 0; i < 12; i++) { const c = yerlesen.find(q => Math.abs(q.y - y) < 36 && x < q.x + q.w + 8 && q.x < x + e.w + 8); if (!c) break; y = c.y - 37; }
      yerlesen.push({ x, y, w: e.w });
      e.b.style.transform = `translate(${x}px,${y}px)`; e.b.style.setProperty('--u', Math.max(6, e.y - y - 32) + 'px');
    }
    $('etiketler').style.opacity = Math.max(0, oran * 2 - 1); $('etiketler').style.visibility = oran > .5 ? '' : 'hidden';
  }
  const ciz = () => { bekle = 0; if (!en) return; t.dagit(oran); yer.position.y = -.55 * oran; kadraj(); r.render(s, kam); etiketle(); };
  const iste = () => bekle ||= requestAnimationFrame(ciz);
  const olc = () => { en = kap.clientWidth; boy = kap.clientHeight; if (!en) return; r.setSize(en, boy, false); kam.aspect = en / boy; kam.updateProjectionMatrix(); iste(); };
  const boyGoz = new ResizeObserver(olc); boyGoz.observe(kap);
  document.fonts?.ready.then(iste);

  // Seçilen parça hafifçe parlar
  addEventListener('parca', e => { for (const k in t.p) t.p[k].traverse(o => { if (!o.isMesh) return; o.userData.asil ??= o.material; o.material = k === e.detail && secimVar ? parlak(o.userData.asil) : o.userData.asil; }); iste(); });
  let secimVar = false; const hafiza = new Map();
  const parlak = m => { if (!hafiza.has(m)) { const c = m.clone(); c.emissive.copy(Cizim.M.vurgu.color); c.emissiveIntensity = .55; hafiza.set(m, c); } return hafiza.get(m); };
  document.querySelector('.acilis').addEventListener('click', e => { if (e.target.closest('[data-parca]')) secimVar = true; }, true);

  let bas = null;
  kap.addEventListener('pointerdown', e => { if (!e.target.closest('button')) { bas = [e.clientX, don]; kap.setPointerCapture(e.pointerId); } });
  kap.addEventListener('pointermove', e => { if (bas) { don = Math.max(-1.15, Math.min(.95, bas[1] - (e.clientX - bas[0]) * .005)); iste(); } });
  for (const o of ['pointerup', 'pointercancel']) kap.addEventListener(o, () => bas = null);

  let anim = true;
  $('acl').hidden = false;
  $('ac').addEventListener('input', () => { anim = false; oran = $('ac').value / 100; iste(); });
  olc(); ciz(); kap.classList.add('hazir');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { oran = 1; iste(); return; }
  $('ac').value = 0; let t0;
  const oynat = z => { if (!anim) return; t0 ??= z + 500; const x = Math.max(0, Math.min(1, (z - t0) / 2200)); oran = x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; $('ac').value = oran * 100; iste(); if (x < 1) requestAnimationFrame(oynat); };
  requestAnimationFrame(oynat);
};
try { basla(); } catch (e) { console.warn('Üç boyutlu sahne açılamadı', e); }
}
