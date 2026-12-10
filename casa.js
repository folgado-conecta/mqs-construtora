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
    var gr = new THREE.GridHelper(8, 16, LJ, LJ); gr.material.transparent = true; gr.material.opacity = .34; terreno.add(gr);
    var borda = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-4, 0, -4], [4, 0, -4], [4, 0, 4], [-4, 0, 4]].map(function (p) { return new THREE.Vector3(p[0], 0.001, p[2]); })), new THREE.LineBasicMaterial({ color: LJ, transparent: true, opacity: .9 }));
    terreno.add(borda);
    // estágio 1: laje
    var fund = caixa(6.8, .28, 4.8, 0, 0, 0, true);
    // estágio 2: paredes (bloco alto à esquerda, bloco baixo/garagem à direita)
    var par = new THREE.Group(); par.position.set(0, .28, 0);
    par.add(caixa(3.4, 3.4, 4.2, -1.5, 0, -.2, true));
    par.add(caixa(3.0, 2.2, 3.6, 1.7, 0, .3, true));
    // estágio 3: telhado (laje plana com beiral no bloco alto, duas águas no baixo)
    var tel = new THREE.Group(); tel.position.set(0, .28, 0);
    var l1 = caixa(3.9, .16, 4.7, -1.5, 3.4, -.2, true); tel.add(l1);
    var pl = caixa(3.9, .22, .1, -1.5, 3.56, 2.1, false); tel.add(pl);
    var sh = new THREE.Shape(); sh.moveTo(-1.8, 0); sh.lineTo(1.8, 0); sh.lineTo(0, .95); sh.lineTo(-1.8, 0);
    var tg = new THREE.ExtrudeGeometry(sh, { depth: 4.1, bevelEnabled: false }); tg.translate(0, 0, -2.05);
    var rf = new THREE.Group(); rf.position.set(1.7, 2.2, .3);
    rf.add(new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0x1c314c, transparent: true, opacity: .8, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
    rf.add(arestas(tg)); tel.add(rf);
    // estágio 4: porta, janelas, garagem, brise, marquise, degraus (frente em +z)
    var det = new THREE.Group();
    var B = .28;
    function vid(w, h, d, x, y, z) { var g = caixa(w, h, d, x, y, z, false); var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: 0x8fc2f0, transparent: true, opacity: .32 })); m.position.set(x, y + h / 2, z); g.add(m); g.children[g.children.length - 1].position.set(0, h / 2, 0); return g; }
    det.add(caixa(1.0, 2.1, .06, -2.3, B, 1.93, false));           // porta
    det.add(caixa(1.5, .1, 1.1, -2.3, B + 2.35, 2.4, true));       // marquise
    det.add(caixa(1.4, .12, .5, -2.3, B, 2.3, false));             // degrau
    det.add(vid(1.1, 1.0, .06, -.75, B + 1.0, 1.93));              // janela térreo
    det.add(vid(2.6, 1.0, .06, -1.5, B + 2.1, 1.93));              // janela grande
    for (var k = 0; k < 6; k++) det.add(caixa(.06, 1.3, .08, -2.5 + k * .4, B + 1.95, 2.08, false)); // brise
    det.add(caixa(2.2, 1.8, .06, 1.7, B, 2.13, false));            // portão garagem
    for (var k = 1; k < 4; k++) det.add(caixa(2.2, .03, .07, 1.7, B + k * .45, 2.14, false));
    det.add(vid(.06, .9, 1.1, 3.23, B + 1.0, .3));                 // janela lateral baixa
    det.add(vid(.06, 1.0, 1.2, -3.23, B + 1.1, -.2));              // janela lateral alta
    det.add(vid(.06, 1.0, 1.2, -3.23, B + 2.2, -.2));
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
        if (i === 3) { p.position.y = .28 + (1 - q) * 1.4; }
      });
    }
    estagio(opt.inicio == null ? 5 : opt.inicio);

    var fa = 1, fAlvo = 1;
    var rot = 0, alvoX = 0, x = 0, gira = opt.gira !== false, vivo = true, t0 = performance.now();
    function tam() {
      var w = canvas.clientWidth || 300, h = canvas.clientHeight || 300;
      r.setSize(w, h, false); cam.aspect = w / h;
      var d = w / h < .9 ? 22 : 18.5; cam.position.set(d * .78, d * .52, d * .9); cam.lookAt(0, 1.7, 0); cam.updateProjectionMatrix();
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
