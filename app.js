(function () {
  var L = window.MQS_LOGO, WA = '5527997486731';
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* logo em SVG (vetor traçado do PDF da identidade visual) */
  function simbolo(anim) {
    var m = '', i = 0;
    if (anim) {
      m = '<mask id="mk" maskUnits="userSpaceOnUse" x="1900" y="570" width="440" height="420">' + L.guias.map(function (d, k) { return '<path class="dr" pathLength="1" style="--i:' + k + '" d="' + d + '"/>'; }).join('') + '</mask>';
      return '<defs>' + m + '</defs><path fill="#FF9933" mask="url(#mk)" d="' + L.symO + '"/><path class="sq" fill="#E6E6E6" d="' + L.symN + '"/>';
    }
    return '<path fill="#FF9933" d="' + L.symO + '"/><path fill="#E6E6E6" d="' + L.symN + '"/>';
  }
  function logoCompleto(anim) {
    return '<svg viewBox="1650 590 980 880" role="img" aria-label="MQS Construtura e Soluções Imobiliárias">' + simbolo(anim) +
      '<path class="' + (anim ? 'wd' : '') + '" fill="#E6E6E6" d="' + L.word + '"/>' +
      '<path class="' + (anim ? 'tg' : '') + '" fill="#FF9933" d="' + L.tag + '"/></svg>';
  }
  // topo: símbolo + MQS na horizontal
  var top = $('#lg-top');
  top.innerHTML = '<g transform="translate(-1932,-600)">' + simbolo(false) + '</g>' +
    '<g transform="translate(430,132) scale(.38) translate(-1699,-1037)"><path fill="#E6E6E6" d="' + L.word + '"/></g>';
  top.setAttribute('viewBox', '0 0 780 358');

  /* WhatsApp: mensagem pronta */
  function wa(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });
  window.MQS_WA = wa;

  /* abertura */
  var ent = $('#ent'), lg = $('#ent-lg'), pula = location.hash === '#pular';
  var casaHero = null, aberto = false;
  function abrir() {
    if (aberto) return; aberto = true;
    ent.classList.add('vai');
    setTimeout(function () { ent.style.display = 'none'; }, 1100);
    if (casaHero) animaCasa();
  }
  function animaCasa() {
    var t0 = performance.now(), dur = 4200;
    (function f() {
      var p = Math.min(1, (performance.now() - t0) / dur);
      casaHero.estagio(5 * (1 - Math.pow(1 - p, 2.2)));
      if (p < 1) requestAnimationFrame(f);
    })();
  }
  if (pula) { document.body.classList.add('pula'); ent.style.display = 'none'; aberto = true; }
  else { lg.innerHTML = logoCompleto(true); setTimeout(abrir, 4300); ent.addEventListener('click', abrir); $('#ent-pular').addEventListener('click', abrir); }

  /* casa do herói */
  var cv = $('#casa-hero');
  if (window.THREE && cv) {
    casaHero = window.MQSCasa.criar(cv, { inicio: 0 });
    if (aberto) animaCasa();
  }


  /* simulador: do crédito às chaves (valores de EXEMPLO, a confirmar com a MQS) */
  var D = { pronta: 500000, custoM2: 3000, cota: 0.8 };
  var simCv = $('#casa-sim');
  if (window.THREE && simCv) {
    var casa = window.MQSCasa.criar(simCv, { inicio: 5 });
    var sCred = $('#s-cred'), sEnt = $('#s-ent');
    var ETAPAS = ['Terreno e projeto aprovado', 'Fundação', 'Paredes', 'Telhado', 'Portas, janelas e acabamento', 'Chaves na mão'];
    var DESC = [
      'O terreno é medido, o projeto é aprovado na prefeitura e o contrato com a Caixa é assinado.',
      'Sobe a fundação. A Caixa faz a vistoria e libera a primeira parcela da obra.',
      'Levantam as paredes. Nova vistoria e nova parcela liberada.',
      'Entra o telhado e a casa fica protegida da chuva.',
      'Portas, janelas, elétrica e hidráulica. Falta pouco.',
      'Habite-se, cartório e as chaves na sua mão.'];
    var money = function (n) { return n >= 1e6 ? 'R$ ' + (n / 1e6).toFixed(2).replace('.', ',') + ' mi' : 'R$ ' + Math.round(n / 1000) + ' mil'; };
    var pct = function (el) { el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); };
    var tot = 0, m2 = 0, cred = 0, ent = 0;
    function quartos(a) { return a < 50 ? '1 a 2 quartos' : a < 75 ? '2 quartos' : a < 100 ? '2 a 3 quartos' : a < 130 ? '3 quartos' : '3 quartos e suíte'; }
    function calc() {
      cred = +sCred.value;
      var min = Math.ceil(cred * (1 - D.cota) / D.cota / 5000) * 5000;
      sEnt.min = min;
      if (+sEnt.value < min) sEnt.value = min;
      ent = +sEnt.value;
      tot = cred + ent; m2 = Math.round(tot / D.custoM2 / 5) * 5;
      $('#v-cred').textContent = money(cred); $('#v-ent').textContent = money(ent);
      $('#r-total').textContent = money(tot); $('#r-m2').textContent = m2 + ' m²'; $('#r-q').textContent = quartos(m2);
      $('#selo-m2').innerHTML = '≈ ' + m2 + ' m²<small>casa de exemplo</small>';
      var mx = Math.max(D.pronta, tot);
      $('#b-pronta').style.width = D.pronta / mx * 100 + '%'; $('#t-pronta').textContent = money(D.pronta);
      $('#b-obra').style.width = tot / mx * 100 + '%'; $('#t-obra').textContent = money(tot);
      $('#dif').textContent = tot < D.pronta
        ? 'Cerca de ' + money(D.pronta - tot) + ' a menos que uma casa pronta de ' + money(D.pronta) + ' (exemplo), sem contar o terreno se você ainda não tem.'
        : 'Aqui a obra passa do valor de uma casa pronta de ' + money(D.pronta) + ' (exemplo). Dá pra construir maior ou com mais acabamento.';
      pct(sCred); pct(sEnt);
      casa.tamanho(Math.max(.62, Math.min(1.3, Math.sqrt(m2 / 105))));
      $('#cred-wa').href = window.MQS_WA('Oi! Vi o exemplo no site da MQS (crédito de ' + money(cred) + ', obra de uns ' + money(tot) + '). Quero que vocês simulem o meu caso.');
    }
    sCred.addEventListener('input', calc); sEnt.addEventListener('input', calc); calc();

    /* etapas da obra */
    var chips = $('#et-chips'), leg = $('#leg-etapa'), alvo = 5, cur = 5, tw = 0;
    ETAPAS.forEach(function (n, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = (i + 1) + '. ' + n.split(',')[0].split(' e ')[0]; b.addEventListener('click', function () { vai(i); }); chips.appendChild(b); });
    function legenda(i) { leg.innerHTML = '<span><b>' + (i + 1) + ' de 6 · ' + ETAPAS[i] + '</b><br>' + DESC[i] + '</span>'; [].forEach.call(chips.children, function (c, k) { c.classList.toggle('on', k === i); }); }
    function vai(i, dur) {
      cancelAnimationFrame(tw); var de = cur, a = performance.now(), d = dur || 900;
      (function f() { var p = Math.min(1, (performance.now() - a) / d), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; cur = de + (i - de) * e; casa.estagio(cur); legenda(Math.min(5, Math.round(cur))); if (p < 1) tw = requestAnimationFrame(f); })();
    }
    legenda(5);
    $('#et-play').addEventListener('click', function () { casa.estagio(0); cur = 0; vai(5, 7000); });
    if ('IntersectionObserver' in window) { var vi = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { vi.disconnect(); cur = 0; casa.estagio(0); vai(5, 5500); } }, { threshold: .35 }); vi.observe(simCv); }
  }

  /* passos */
  (function () {
    var P = [
      ['Conversa e simulação', 'Você conta sua renda, sua idade e se já tem terreno.', 'Faz a simulação e a análise de crédito com a Caixa.'],
      ['Projeto e orçamento', 'Você escolhe o tamanho e o jeito da casa.', 'Desenha o projeto e fecha o orçamento da obra.'],
      ['Papelada', 'Você separa seus documentos pessoais.', 'Cuida de cartório, prefeitura e alvará.'],
      ['Contrato com a Caixa', 'Você assina o financiamento.', 'Acompanha tudo até o crédito ser liberado.'],
      ['A obra', 'Você acompanha cada etapa subindo.', 'Constrói. A Caixa confere e libera o dinheiro por etapas.'],
      ['Chaves na mão', 'Você recebe a casa e se muda.', 'Resolve habite-se e averbação e entrega as chaves.']
    ];
    var box = $('#passos-l');
    P.forEach(function (p, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'passo' + (i === 0 ? ' on' : '');
      b.innerHTML = '<span class="n">PASSO ' + (i + 1) + '</span><h3>' + p[0] + '</h3><div class="dt"><div><p><b>Você faz</b>' + p[1] + '</p><p class="mqs"><b>A MQS faz</b>' + p[2] + '</p></div></div>';
      b.addEventListener('click', function () { [].forEach.call(box.children, function (c) { c.classList.toggle('on', c === b); }); });
      box.appendChild(b);
    });
  })();

  /* quiz */
  (function () {
    var Q = [
      { t: 'Qual a renda mensal da sua família?', o: [['Até R$ 3 mil', 3000], ['De R$ 3 a 6 mil', 5000], ['De R$ 6 a 10 mil', 8000], ['Mais de R$ 10 mil', 12000]] },
      { t: 'Você já tem terreno?', o: [['Já tenho', 'sim'], ['Ainda não', 'nao'], ['Estou procurando', 'procura']] },
      { t: 'Quantos anos você tem?', o: [['Até 35', 'a'], ['De 36 a 50', 'b'], ['Mais de 50', 'c']] }
    ];
    var c = $('#quiz-c'), r = [];
    function money(v) { return 'R$ ' + v.toLocaleString('pt-BR'); }
    function mostra(i) {
      if (i >= Q.length) return fim();
      c.innerHTML = '<div class="q-p">Pergunta ' + (i + 1) + ' de 3</div><div class="q-t">' + Q[i].t + '</div><div class="q-o"></div>';
      Q[i].o.forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.textContent = o[0]; b.addEventListener('click', function () { r[i] = o; mostra(i + 1); }); c.lastChild.appendChild(b); });
    }
    function fim() {
      var parc = Math.round(r[0][1] * .3 / 50) * 50, t = r[1][1], id = r[2][1];
      var ter = t === 'sim' ? 'O seu terreno já conta como parte da entrada, o que ajuda bastante.' : t === 'nao' ? 'Sem terreno, a MQS explica como incluir a compra dele no financiamento.' : 'Enquanto você procura, a MQS ajuda a avaliar se o terreno serve pra obra.';
      var idd = id === 'c' ? 'Pela idade, o prazo do financiamento pode ser menor, então a análise precisa olhar isso com cuidado.' : 'Pela idade, o prazo costuma ter bastante espaço.';
      c.innerHTML = '<div class="q-r"><h4>Seu caminho mais provável</h4><p>A Caixa costuma limitar a parcela a 30% da renda. Pra você, isso fica perto de <b>' + money(parc) + ' por mês</b> (só uma conta de exemplo).</p><p>' + ter + '</p><p>' + idd + '</p><p style="opacity:.6;font-size:12.5px">Isso não é aprovação de crédito. A análise real é feita pela MQS junto com a Caixa.</p><a class="btn btn-lj" id="q-wa" target="_blank" rel="noopener">Pedir a análise do meu caso</a><button class="rep" type="button">Refazer</button></div>';
      $('#q-wa').href = window.MQS_WA('Oi! Fiz o quiz no site da MQS. Renda: ' + r[0][0] + '. Terreno: ' + r[1][0] + '. Idade: ' + r[2][0] + '. Quero a análise do meu caso.');
      c.querySelector('.rep').addEventListener('click', function () { r = []; mostra(0); });
    }
    mostra(0);
  })();

  /* menu */
  var topo = $('#top'), hb = $('#hamb'), mn = $('#menu');
  hb.addEventListener('click', function () { hb.classList.toggle('on'); mn.classList.toggle('on'); });
  mn.addEventListener('click', function (e) { if (e.target.tagName === 'A') { hb.classList.remove('on'); mn.classList.remove('on'); } });
  addEventListener('scroll', function () { topo.classList.toggle('fund', scrollY > 30); }, { passive: true });
})();
