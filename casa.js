/* Casa em linhas (three.js). MQSCasa.criar(canvas) devolve {estagio(n 0..5), girar(bool)}.
   Estágios: 0 terreno, 1 fundação, 2 paredes, 3 telhado, 4 portas e janelas. */
(function () {
  var LJ = 0xff9933, FILL = 0x27456b;
  function arestas(geo, cor, op) {
    var l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: cor || LJ, transparent: true, opacity: op == null ? 1 : op }));
    return l;
  }
  function caixa(w, h, d, x, y, z, preenche) {
    var g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0);
    var grp = new THREE.Group(); grp.position.set(x, y, z);
    if (preenche) grp.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: FILL, transparent: true, opacity: .45, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
    grp.add(arestas(g));
    return grp;
  }
  function criar(canvas, opt) {
    opt = opt || {};
    var r = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100);
    var raiz = new THREE.Group(); sc.add(raiz);

    // estágio 0: terreno (grade + cantos)
    var terreno = new THREE.Group();
    var gr = new THREE.GridHelper(8, 16, LJ, LJ); gr.material.transparent = true; gr.material.opacity = .22; terreno.add(gr);
    var borda = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-4, 0, -4], [4, 0, -4], [4, 0, 4], [-4, 0, 4]].map(function (p) { return new THREE.Vector3(p[0], 0.001, p[2]); })), new THREE.LineBasicMaterial({ color: LJ, transparent: true, opacity: .7 }));
    terreno.add(borda);
    // estágio 1: fundação
    var fund = caixa(5.6, .28, 4.6, 0, 0, 0, true);
    // estágio 2: paredes
    var par = caixa(5.2, 2.5, 4.2, 0, .28, 0, true);
    // estágio 3: telhado (prisma)
    var tel = new THREE.Group(); tel.position.set(0, .28 + 2.5, 0);
    var sh = new THREE.Shape(); sh.moveTo(-2.45, 0); sh.lineTo(2.45, 0); sh.lineTo(0, 1.6); sh.lineTo(-2.45, 0);
    var tg = new THREE.ExtrudeGeometry(sh, { depth: 5.8, bevelEnabled: false }); tg.translate(0, 0, -2.9); tg.rotateY(Math.PI / 2);
    tel.add(new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0x1c314c, transparent: true, opacity: .75, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
    tel.add(arestas(tg));
    // estágio 4: porta e janelas (frente em +z)
    var det = new THREE.Group();
    var porta = caixa(.9, 1.7, .06, -.9, .28, 2.12, false);
    var j1 = caixa(1.1, .9, .06, 1.1, 1.05, 2.12, false), j2 = caixa(1.1, .9, .06, 2.1 - 4.3, 1.05, 2.12, false);
    var j3 = caixa(.06, .9, 1.1, 2.62, 1.05, .2, false);
    [porta, j1, j3].forEach(function (g) { det.add(g); });
    var partes = [terreno, fund, par, tel, det];
    partes.forEach(function (p) { raiz.add(p); });

    function opac(o, v) {
      o.traverse(function (c) { if (c.material) { if (c.userData.o == null) c.userData.o = c.material.opacity; c.material.opacity = c.userData.o * v; } });
    }
    var est = 0;
    function estagio(n) {
      est = n;
      partes.forEach(function (p, i) {
        var q = Math.max(0, Math.min(1, n - i));
        p.visible = q > 0;
        opac(p, q);
        if (i === 1 || i === 2) p.scale.y = .02 + .98 * q;           // sobem do chão
        if (i === 3) { p.scale.y = .02 + .98 * q; p.position.y = .28 + 2.5 + (1 - q) * 1.2; }
      });
    }
    estagio(opt.inicio == null ? 5 : opt.inicio);

    var fa = 1, fAlvo = 1;
    var rot = 0, alvoX = 0, x = 0, gira = opt.gira !== false, vivo = true, t0 = performance.now();
    function tam() {
      var w = canvas.clientWidth || 300, h = canvas.clientHeight || 300;
      r.setSize(w, h, false); cam.aspect = w / h;
      var d = w / h < .9 ? 20 : 17; cam.position.set(d * .78, d * .52, d * .9); cam.lookAt(0, 1.5, 0); cam.updateProjectionMatrix();
    }
    tam(); addEventListener('resize', tam);
    canvas.parentNode.addEventListener('pointermove', function (e) { var b = canvas.getBoundingClientRect(); alvoX = ((e.clientX - b.left) / b.width - .5) * .7; });
    function quadro() {
      if (!vivo) return;
      var dt = (performance.now() - t0) / 1000;
      if (gira) rot += .0035;
      x += (alvoX - x) * .05;
      fa += (fAlvo - fa) * .09;
      for (var i = 1; i < 5; i++) { partes[i].scale.x = fa; partes[i].scale.z = fa; }
      raiz.rotation.y = -0.5 + rot + x;
      r.render(sc, cam);
      requestAnimationFrame(quadro);
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var v = es[0].isIntersecting; if (v && !vivo) { vivo = true; quadro(); } else if (!v) vivo = false;
    }).observe(canvas);
    quadro();
    return { estagio: estagio, tamanho: function (f) { fAlvo = f; }, girar: function (b) { gira = b; }, tam: tam, get est() { return est; } };
  }
  window.MQSCasa = { criar: criar };
})();
