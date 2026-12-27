/* Üniversal torna modeli ve ortak çizim parçaları (three.js r149). */
const Cizim = (() => {
  const T = THREE;
  T.ColorManagement.enabled = true;
  const boya = (renk, metal = 0.05, puruz = 0.42) => new T.MeshStandardMaterial({ color: renk, metalness: metal, roughness: puruz });
  const M = {
    krem: boya('#e6e5dc'), ana: boya('#2450b4'), gri: boya('#9aa5a6'), koyu: boya('#2a3134', .2, .55),
    celik: boya('#c9ced0', .92, .27), dokum: boya('#7d8688', .55, .5), siyah: boya('#15191b', .1, .6),
    vurgu: boya('#ffb400', .05, .38), pirinc: boya('#c79a4b', .9, .32), cam: boya('#22383f', .3, .12),
    mavi: boya('#3a6f9c'), ekran: boya('#0f2b33', .2, .2), beyaz: boya('#f5f5f1')
  };
  M.govde = boya('#20262b', .2, .55);
  const mesh = (g, m) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const koy = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
  const grup = (...c) => { const g = new T.Group(); g.add(...c); return g; };

  // Kenarları pahlı kutu
  const kutu = (w, h, d, m, x, y, z, r = 0.025) => {
    r = Math.min(r, w / 4, h / 4, d / 4);
    const a = w / 2 - r, b = h / 2 - r, s = new T.Shape();
    s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 2 });
    g.translate(0, 0, -d / 2 + r);
    return koy(mesh(g, m), x, y, z);
  };
  // Silindir; eksen 'x' | 'y' | 'z'
  const mil = (r, h, m, eksen, x, y, z, r2 = r, n = 48) => {
    const g = new T.CylinderGeometry(r2, r, h, n);
    if (eksen === 'x') g.rotateZ(-Math.PI / 2);
    if (eksen === 'z') g.rotateX(Math.PI / 2);
    return koy(mesh(g, m), x, y, z);
  };
  // Kesit (x,y noktaları) z boyunca uzatılır; eksen 'x' verilirse x boyunca
  const profil = (n, boy, m, eksen, x, y, z) => {
    const s = new T.Shape(n.map(p => new T.Vector2(...p)));
    const g = new T.ExtrudeGeometry(s, { depth: boy, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 1 });
    g.translate(0, 0, -boy / 2);
    if (eksen === 'x') g.rotateY(Math.PI / 2);
    return koy(mesh(g, m), x, y, z);
  };
  const disli = (r, dis, kal, m, eksen, x, y, z) => {
    const s = new T.Shape(), k = Math.min(.05, r * .2);
    for (let i = 0; i < dis; i++) [[0, r - k], [.28, r - k], [.4, r], [.68, r], [.8, r - k]].forEach(([f, q], j) => {
      const a = (i + f) / dis * Math.PI * 2;
      s[i || j ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
    });
    const d = new T.Path(); d.absarc(0, 0, r * .22, 0, Math.PI * 2, true); s.holes.push(d);
    const g = new T.ExtrudeGeometry(s, { depth: kal, bevelEnabled: false }); g.translate(0, 0, -kal / 2);
    if (eksen === 'x') g.rotateY(Math.PI / 2);
    return koy(mesh(g, m), x, y, z);
  };
  const volan = (r, m, x, y, z) => {
    const g = grup(mesh(new T.TorusGeometry(r, r * .11, 12, 40), m), mil(r * .2, r * .35, m, 'z', 0, 0, 0));
    for (let i = 0; i < 3; i++) { const k = kutu(r * 2, r * .13, r * .1, m, 0, 0, 0, .004); k.rotation.z = i * Math.PI / 3; g.add(k); }
    g.add(mil(r * .1, r * .55, M.siyah, 'z', r * .7, r * .7, r * .3));
    return koy(g, x, y, z);
  };
  const kol = (boy, aci, x, y, z) => {
    const g = grup(mil(.045, .1, M.dokum, 'z', 0, 0, 0), mil(.016, boy, M.celik, 'y', 0, boy / 2, .05), koy(mesh(new T.SphereGeometry(.042, 20, 14), M.vurgu), 0, boy, .05));
    g.rotation.z = aci; return koy(g, x, y, z);
  };

  // Stüdyo ışığı: parlak yüzeylere yansıyan panolar
  const isik = (r, sahne, golge = 2048) => {
    const o = new T.Scene(), p = (w, h, x, y, z, g) => {
      const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(g, g, g), side: T.DoubleSide }));
      q.position.set(x, y, z); q.lookAt(0, 0, 0); o.add(q);
    };
    o.background = new T.Color(.13, .15, .16);
    p(9, 4, 0, 8, 2, 2.6); p(3, 9, -9, 3, 3, 2.2); p(2, 8, 9, 2, 5, 1.6); p(12, 1.2, 0, 2, 10, 1.6);
    const pm = new T.PMREMGenerator(r);
    sahne.environment = pm.fromScene(o, .03).texture; pm.dispose();
    const g = new T.DirectionalLight('#fff3e2', .72);
    g.position.set(-4, 9, 6); g.castShadow = true; g.shadow.mapSize.set(golge, golge);
    Object.assign(g.shadow.camera, { left: -8, right: 8, top: 7, bottom: -5, near: 1, far: 30 });
    g.shadow.radius = 5; g.shadow.normalBias = .03; g.shadow.bias = -.0004;
    sahne.add(g);
    r.outputEncoding = T.sRGBEncoding; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  };

  /* Torna: her parça ayrı grup. `ac` parçanın dağılırken gittiği yön, `uc` etiketin bağlandığı nokta. */
  function torna(ana = M.ana) {
    const p = {}, kok = new T.Group(), ek = (ad, ac, uc, ...c) => { const g = grup(...c); g.userData = { ac: new T.Vector3(...ac), uc: new T.Vector3(...uc) }; p[ad] = g; kok.add(g); };
    const Y = 1.62; // iş mili ekseni
    const ray = z => profil([[-.09, 0], [.09, 0], [.09, .06], [0, .13], [-.09, .06]], 4.1, M.celik, 'x', .55, 1.08, z);
    ek('govde', [0, -.55, 0], [-.35, 1.2, .24],
      kutu(1.35, .82, .86, ana, -1.72, .43, 0), kutu(1.0, .82, .8, ana, 2.05, .43, 0),
      kutu(1.5, .07, 1.0, M.siyah, -1.72, .035, 0), kutu(1.12, .07, .92, M.siyah, 2.05, .035, 0),
      kutu(5.1, .09, 1.12, M.koyu, .2, .87, .04),
      kutu(.62, .5, .02, M.krem, -1.72, .45, .435), kutu(.5, .5, .02, M.krem, 2.05, .45, .405),
      kutu(5.0, .2, .62, M.krem, .15, 1.0, 0), ray(.24), ray(-.24),
      ...[-.3, .3, .9, 1.5, 2.1].map(x => kutu(.08, .1, .46, M.dokum, x, 1.09, 0)));
    ek('kutu', [-.62, .1, 0], [-1.75, 2.18, .3],
      kutu(1.28, 1.0, .92, M.krem, -1.72, 1.62, 0, .05), kutu(1.32, .1, .96, ana, -1.72, 2.14, 0, .03),
      kutu(.95, .34, .03, ana, -1.72, 1.86, .47), kol(.24, .5, -2.02, 1.86, .52), kol(.24, -.35, -1.45, 1.86, .52),
      mil(.09, .05, M.celik, 'z', -1.74, 1.86, .5), kutu(.42, .18, .02, M.pirinc, -1.98, 1.42, .47),
      mil(.045, .06, M.vurgu, 'z', -1.28, 1.42, .5), mil(.03, .05, M.celik, 'z', -1.44, 1.42, .49),
      kutu(1.2, .34, .3, M.krem, -1.72, 1.12, .42, .03), kol(.18, 2.7, -2.0, 1.16, .6), kol(.18, -2.6, -1.5, 1.16, .6),
      mil(.24, .05, M.dokum, 'x', -1.06, Y, 0));
    ek('mil', [-.14, .1, 0], [-1.35, 1.75, 0],
      mil(.13, 1.5, M.celik, 'x', -1.72, Y, 0), mil(.17, .22, M.celik, 'x', -1.12, Y, 0), mil(.2, .1, M.pirinc, 'x', -1.45, Y, 0), mil(.2, .1, M.pirinc, 'x', -2.12, Y, 0),
      disli(.3, 32, .12, M.dokum, 'x', -1.75, Y, 0));
    const cene = i => { const g = grup(kutu(.2, .24, .13, M.celik, .1, .24, 0, .01), kutu(.13, .12, .13, M.celik, .16, .13, 0, .01)); g.rotation.x = i * Math.PI * 2 / 3; return koy(g, -.8, Y, 0); };
    ek('ayna', [.18, .1, 0], [-.88, 2.04, 0],
      mil(.42, .2, M.celik, 'x', -.92, Y, 0, .42, 72), mil(.36, .06, M.dokum, 'x', -1.03, Y, 0), mil(.4, .03, M.dokum, 'x', -.81, Y, 0, .4, 72), cene(0), cene(1), cene(2));
    ek('araba', [.62, .02, .95], [.5, 1.05, .72],
      kutu(.95, .13, .98, M.dokum, .5, 1.27, .06), kutu(.85, .56, .16, M.krem, .5, .97, .62, .03), kutu(.36, .1, .9, M.celik, .5, 1.37, .08),
      volan(.17, M.celik, .28, .98, .76), kol(.2, -.6, .68, 1.08, .73), mil(.05, .06, M.siyah, 'z', .7, .86, .72),
      mil(.085, .12, M.celik, 'z', .5, 1.36, .66), mil(.02, .2, M.siyah, 'z', .57, 1.36, .76));
    ek('kater', [.62, .72, .35], [.5, 1.95, .1],
      mil(.2, .07, M.dokum, 'y', .5, 1.45, .08), kutu(.24, .1, .56, M.celik, .5, 1.52, .14), kutu(.27, .2, .27, M.dokum, .5, 1.67, .06, .015),
      kutu(.42, .06, .06, M.koyu, .3, 1.655, .06, .004), mil(.03, .13, M.celik, 'y', .5, 1.83, .06), kol(.24, -1.2, .5, 1.88, .04),
      ...[-.09, 0, .09].map(d => mil(.016, .07, M.siyah, 'y', .5 + d, 1.79, .16)), mil(.06, .08, M.celik, 'z', .5, 1.52, .46));
    ek('punta', [.72, .12, 0], [2.0, 1.95, 0],
      kutu(.66, .14, .62, M.dokum, 2.0, 1.27, 0), profil([[-.2, 0], [.2, 0], [.16, .3], [-.16, .3]], .54, M.krem, 'x', 2.0, 1.32, 0),
      mil(.17, .72, M.krem, 'x', 2.0, Y, 0), mil(.075, .36, M.celik, 'x', 1.52, Y, 0), mil(.0, .17, M.celik, 'x', 1.27, Y, 0, .062),
      (() => { const v = volan(.17, M.celik, 2.44, Y, 0); v.rotation.y = Math.PI / 2; return v; })(), kol(.2, .5, 1.86, 1.76, .1));
    ek('miller', [.42, -.12, 1.15], [1.6, 1.0, .5],
      mil(.035, 3.7, M.celik, 'x', .78, 1.0, .47), mil(.028, 3.7, M.celik, 'x', .78, .91, .47), kutu(.14, .3, .16, M.dokum, 2.62, .96, .45),
      ...Array.from({ length: 60 }, (_, i) => mil(.042, .02, M.dokum, 'x', -.95 + i * .058, 1.0, .47, .042, 16)));
    ek('disliler', [-1.25, .1, 0], [-2.44, 1.95, .1],
      disli(.27, 34, .08, M.celik, 'x', -2.44, Y, 0), disli(.19, 24, .08, M.pirinc, 'x', -2.44, 1.2, .1), disli(.13, 16, .08, M.dokum, 'x', -2.44, 1.36, -.2),
      mil(.05, .16, M.dokum, 'x', -2.44, Y, 0), mil(.04, .16, M.dokum, 'x', -2.44, 1.2, .1));
    ek('kapak', [-2.0, .02, 0], [-2.6, 1.6, .3], kutu(.24, 1.14, .84, ana, -2.5, 1.54, 0, .05), kutu(.02, .3, .4, M.krem, -2.625, 1.6, 0));
    ek('motor', [-1.1, -.42, .75], [-1.95, .72, .1],
      mil(.24, .56, M.vurgu, 'x', -1.72, .44, 0), ...Array.from({ length: 9 }, (_, i) => mil(.262, .022, M.vurgu, 'x', -1.94 + i * .055, .44, 0)),
      mil(.2, .1, M.koyu, 'x', -1.4, .44, 0), mil(.035, .3, M.celik, 'x', -2.1, .44, 0), mil(.13, .12, M.dokum, 'x', -2.18, .44, 0), kutu(.22, .12, .18, M.koyu, -1.72, .72, 0), kutu(.5, .06, .4, M.koyu, -1.72, .2, 0));
    const is = grup(mil(.11, 1.95, M.celik, 'x', .2, Y, 0), mil(.15, .5, M.celik, 'x', -.35, Y, 0));
    ek('is', [.42, .1, 0], [-.2, Y, 0], is);
    kok.position.x = -.1;
    return { kok, p, dagit(t) { for (const k in p) p[k].position.copy(p[k].userData.ac).multiplyScalar(t); } };
  }
  return { M, mesh, koy, grup, kutu, mil, profil, disli, volan, kol, isik, torna, boya };
})();
