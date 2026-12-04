// PDF «Код спокойствия 2027» (Тревога 2027) по любой дате, 28.11.2026
// trevoga.html?d=1979-05-24&t=00:55&c=Саратов&sp=money&tar=full&name=Елена[&toc={...}]
// Расчёт и тексты периодов - движок и библиотека Кармы (метод Оксаны: соляр, транзиты с её орбисами, компенсаторика).
// Подача через тревогу и связанные сферы - тексты калькулятора «Тревога 2027» (tdata.js, tvy.js)
(function () {
  var Q = new URLSearchParams(location.search);
  var SP = Q.get('sp') || 'money', TAR = Q.get('tar') === 'full' ? 'full' : 'sfera', NAME = (Q.get('name') || '').trim(), TOC = {};
  try { TOC = JSON.parse(Q.get('toc') || '{}'); } catch (e) { TOC = {}; }
  var err = document.getElementById('err');
  function fail(m) { err.textContent = m; }
  var TS = TSPH.filter(function (s) { return s.id === SP; })[0], VS = V_SPH[SP];
  if (!TS) return fail('Неизвестная сфера');
  var dd = (Q.get('d') || '').split('-'), tt = (Q.get('t') || '').split(':'), cn = (Q.get('c') || '').trim().toLowerCase().replace(/ё/g, 'е');
  if (dd.length !== 3 || tt.length !== 2) return fail('Нужны дата и точное время рождения');
  var city = null; CITIES.forEach(function (c) { if (!city && c[0].toLowerCase().replace(/ё/g, 'е') === cn) city = c; });
  if (!city) { var bl = 0; CITIES.forEach(function (c) { var n = c[0].toLowerCase().replace(/ё/g, 'е'), b = n.split(' (')[0]; if ((n.indexOf(cn + ' (') === 0 || cn.indexOf(b + ' ') === 0 || cn.indexOf(b + ',') === 0) && b.length > bl) { city = c; bl = b.length; } }); }
  if (!city) return fail('Город не найден: ' + Q.get('c'));
  var LIBMAP = {money: 'money', work: 'work', love: 'love', home: 'home', rest: 'health', self: null};
  var HLIB = {1: 'health', 2: 'money', 3: 'travel', 4: 'home', 5: 'kids', 6: 'health', 7: 'love', 8: 'money', 9: 'travel', 10: 'work', 11: null, 12: null};
  var L = LIBMAP[SP] ? LIBS[LIBMAP[SP]] : null;

  // 1) натал и связанные сферы по алгоритму калькулятора «Тревога»
  SPH.length = 0;
  SPH.push({id: 'T', t: VS.t, h: TS.h, main: TS.main});
  var Y = +dd[0], M = +dd[1], D = +dd[2], hh = +tt[0], mi = +tt[1];
  var r0 = calc(Y, M, D, hh, mi, city), C = r0.C, P = r0.P, H = r0.H;
  function inS(h) { return TS.h.indexOf(h) >= 0; }
  var mainSign = sgn(C[TS.main - 1]), ruler = RULER[mainSign], rH = H(P[ruler]);
  var t1 = new Date(Date.UTC(2027, 1, 1)), t2 = new Date(Date.UTC(2027, 10, 1));
  var tr = {Saturn: [H(lonOf('Saturn', t1)), H(lonOf('Saturn', t2))], Jupiter: [H(lonOf('Jupiter', t1)), H(lonOf('Jupiter', t2))], Pluto: [H(lonOf('Pluto', t1)), H(lonOf('Pluto', t2))], NN: [H(meanNode(t1)), H(meanNode(t2))]};
  var cand = [[rH, 'ruler'], [tr.Saturn[0], 'Saturn'], [tr.NN[0], 'NN'], [tr.Pluto[0], 'Pluto'], [tr.Jupiter[1], 'Jupiter'], [tr.Jupiter[0], 'Jupiter']], links = [], why = {};
  cand.forEach(function (c) { var h = c[0]; if (!inS(h) && links.indexOf(h) < 0 && links.length < 3) { links.push(h); why[h] = c[1]; } });
  for (var k = 1; links.length < 3 && k <= 12; k++) { var h2 = ((TS.main - 1 + k * 4) % 12) + 1; if (!inS(h2) && links.indexOf(h2) < 0) { links.push(h2); why[h2] = 'tri'; } }
  // 2) периоды главной сферы и каждой связанной
  links.forEach(function (h) { SPH.push({id: 'H' + h, t: HN[h], h: [h], main: h}); });
  var r = calc(Y, M, D, hh, mi, city);
  var O = r.out.filter(function (o) { return o.s.id === 'T'; })[0];
  function per(h) { return r.out.filter(function (o) { return o.s.id === 'H' + h; })[0].per; }

  var META = dd[2] + '.' + dd[1] + '.' + dd[0] + ' · ' + Q.get('t') + ' · ' + city[0];
  var SPACED = (NAME ? NAME.toUpperCase().split('').join(' ') + '  ·  ' : '') + '2 0 2 7';
  function e(s) { return String(s).replace(/[.\s]+$/, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dmy(ms) { var d = new Date(ms); return pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1) + '.' + d.getUTCFullYear(); }
  function mk(k) { return '<div class="mk">§' + k + '§</div>'; }
  function pg(k) { return TOC[k] ? pad(TOC[k]) : '··'; }
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function plural(n, a, b, c) { var m = n % 100, l = n % 10; return n + ' ' + (m > 10 && m < 20 ? c : l === 1 ? a : l >= 2 && l <= 4 ? b : c); }
  var CAL = '<svg width="10" height="10" viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="#D9B48F" stroke-width="1.4"/><line x1="2" y1="6.5" x2="14" y2="6.5" stroke="#D9B48F" stroke-width="1.4"/></svg>';
  var SIGN_IN = ['в Овне', 'в Тельце', 'в Близнецах', 'в Раке', 'во Льве', 'в Деве', 'в Весах', 'в Скорпионе', 'в Стрельце', 'в Козероге', 'в Водолее', 'в Рыбах'];
  var CUSPN = {1: 'ASC', 4: 'IC', 7: 'DSC', 10: 'MC'};
  var PL10 = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  var SPHIN = 'в сфере «' + VS.t + '»';
  function tgName(k, w) {
    if (k.indexOf('CUSP') === 0) { var n = +k.slice(4); return CUSPN[n] || 'куспид ' + n + ' дома'; }
    return PNR[k] + (/^управитель/.test(w) ? ', ' + w : ' ' + w.replace(/^стоит /, ''));
  }
  function title(p) { return PNR[p.T] + ' ' + ASY[p.a] + ' ' + tgName(p.k, p.why); }
  function dates(ps) { var ws = []; ps.forEach(function (p) { p.ws.forEach(function (w) { ws.push(w); }); }); ws.sort(function (x, y) { return x[0] - y[0]; }); var out = []; ws.forEach(function (w) { var s = dmy(w[0]) + ' - ' + dmy(w[1]); if (out.indexOf(s) < 0) out.push(s); }); return out; }
  function libFor(T, tone) { if (L) return L.lib[T][tone]; if (SP === 'self') return V_PER_SELF[tone]; return null; }
  function groups(ps, tone) {
    var g = {}, order = [];
    ps.filter(function (p) { return p.tone === tone; }).forEach(function (p) { if (!g[p.T]) { g[p.T] = []; order.push(p.T); } g[p.T].push(p); });
    return order.map(function (T, i) { return {id: tone + i, T: T, ps: g[T], L: libFor(T, tone)}; });
  }
  var GOOD = groups(O.per, 'ok'), DUAL = groups(O.per, 'du'), HARD = groups(O.per, 'bad');
  function head(kick, t, num, cls) {
    return '<div class="head"><div><div class="kick">' + kick + ' <span class="kl"></span><span class="st">✦</span></div><h2>' + e(t) + '</h2><div class="gl"></div></div>' +
      '<div class="badge">' + (num ? '<i class="' + (cls || '') + '">' + num + '</i>' : '') + '<img src="img/pdf/p2_25.png"></div></div>';
  }
  // компенсаторика: «Сфера» - по 2 действия на каждый трудный период, полный - все
  var KOMP = L ? L.komp : V_KOMP_SELF;
  var kI = 0;
  function two() { var a = [KOMP[kI % KOMP.length], KOMP[(kI + 1) % KOMP.length]]; kI += 2; return a; }
  function kompList(list) { return '<div class="recs">' + list.map(function (k, i) { return '<div class="r"><span class="n">' + pad(i + 1) + '</span><div><b>' + e(k[0]) + '.</b> ' + e(k[1]) + '</div></div>'; }).join('') + '</div>'; }
  var KICK = {ok: 'ОКНА СПОКОЙСТВИЯ', du: 'ПЕРИОДЫ ПЕРЕМЕН', bad: 'КОГДА ТРЕВОГА ПОДНИМАЕТСЯ'};
  var PILL = {ok: '<div class="pill g">★ ТРЕВОГА ОТПУСКАЕТ</div>', du: '<div class="pill d">◐ И ШАНС, И ПРОВЕРКА</div>', bad: '<div class="pill h">▲ ТРЕВОГА ПОДНИМАЕТСЯ</div>'};
  function period(g, i, tone) {
    var h = tone === 'bad' ? 'h' : '';
    var ts = g.ps.map(title).filter(function (t, j, a) { return a.indexOf(t) === j; });
    var also = ts.length > 1 ? '<p class="also">Также в эти даты: ' + ts.slice(1).map(e).join('; ') + '</p>' : '';
    var lab = PHD[g.T + (tone === 'ok' ? '+' : '-')] || '';
    var body = g.L ? g.L.txt.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
      '<h3>Возможные события:</h3><ul class="st ' + h + '">' + g.L.ev.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' +
      '<h3>Рекомендации:</h3><ul class="st ' + h + '">' + g.L.rec.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' : '';
    var komp = (tone === 'bad' || (tone === 'du' && !HARD.length)) ? '<h3>Компенсаторика на этот период:</h3>' + kompList(two()) : '';
    return '<div class="per' + (i ? '' : ' first') + '">' + mk(g.id) + '<div class="top">' + head(KICK[tone], ts[0], pad(i + 1), h) + also +
      '<div class="card">' + PILL[tone] + (lab ? '<p style="margin:6pt 0 8pt">' + e(cap(lab)) + '</p>' : '') + dates(g.ps).map(function (d) { return '<div class="dp ' + h + '">' + CAL + d + '</div>'; }).join('') + '</div></div>' +
      body + komp + '</div>';
  }
  // пересечения окон: когда связанная сфера включается вместе с тревожной
  function overlaps(psA, psB) {
    var res = [];
    psA.filter(function (p) { return p.tone !== 'ok'; }).forEach(function (a) { a.ws.forEach(function (wa) {
      psB.forEach(function (b) { b.ws.forEach(function (wb) {
        var s = Math.max(wa[0], wb[0]), f = Math.min(wa[1], wb[1]);
        if (s <= f) { var k = dmy(s) + ' - ' + dmy(f); if (!res.some(function (x) { return x.k === k; })) res.push({k: k, s: s, tone: b.tone}); }
      }); });
    }); });
    return res.sort(function (x, y) { return x.s - y.s; }).slice(0, 5);
  }
  // тексты периодов для 11 и 12 домов (когда в HLIB null) + fallback по планетам
  var H_EXTRA = {
    11: {
      ok: {txt: ['В 2027 через друзей, сообщества и единомышленников приходят нужные люди и свежие идеи. Проще находить поддержку и выходить на общие проекты'], ev: ['новые полезные знакомства', 'поддержка от друзей или группы', 'удачная совместная цель'], rec: ['чаще бывайте среди своих людей', 'озвучьте планы тем, кому доверяете', 'принимайте приглашения на встречи']},
      du: {txt: ['Круг общения меняется: часть старых связей отходит, на их место приходят люди с общими ценностями и новыми масштабами'], ev: ['смена круга общения', 'новый коллектив или сообщество', 'переоценка планов на будущее'], rec: ['смотрите, кто рядом в трудный момент', 'не держитесь за случайных людей', 'стройте реальные планы без иллюзий']},
      bad: {txt: ['В эти даты легко почувствовать себя чужой среди людей или разочароваться в обещаниях окружения. Старые планы требуют проверки на прочность'], ev: ['разногласия с друзьями или командой', 'перенос общих планов', 'ощущение, что опоры снаружи мало'], rec: ['не верьте громким обещаниям на слово', 'сократите пустые чаты и сравнения', 'проверяйте договорённости в команде']}
    },
    12: {
      ok: {txt: ['Хорошее время для тишины, восстановления нервной системы и внутренней работы. Ответы приходят спокойно, без внешней суеты'], ev: ['глубокий отдых и выдох', 'ясность в запутанном вопросе', 'удачная поездка или уединение'], rec: ['выделите время на отдых и сон', 'отпустите то, что давно просит завершения', 'меньше делитесь планами раньше времени']},
      du: {txt: ['Меняется Ваш внутренний ритм: старые способы отдыхать и прятаться от нагрузки перестают работать, пора настраивать бережный режим'], ev: ['усталость от прежнего темпа', 'возврат старой незакрытой темы', 'желание побыть в тишине'], rec: ['не выжимайте себя на силе воли', 'закройте один старый хвост', 'уберите лишний шум вечером']},
      bad: {txt: ['Накрывает скрытая усталость и внутренний шум: кажется, что силы уходят в никуда. Важно не принимать решений на фоне недосыпа и не тащить всё в одиночку'], ev: ['эмоциональные качели и сбой сна', 'наплыв старых переживаний', 'желание всё бросить и исчезнуть'], rec: ['сократите лишние встречи и новости', 'оставьте 20 минут тишины каждый день', 'отложите резкие решения до спокойной недели']}
    }
  };
  function linkLib(h, T, tn) {
    if (h === 1 && typeof V_PER_SELF !== 'undefined' && V_PER_SELF[tn]) return V_PER_SELF[tn];
    var l = HLIB[h] ? LIBS[HLIB[h]] : null;
    if (l && l.lib && l.lib[T] && l.lib[T][tn]) return l.lib[T][tn];
    if (H_EXTRA[h] && H_EXTRA[h][tn]) return H_EXTRA[h][tn];
    return null;
  }
  function linkSec(h, idx, secret) {
    var ps = per(h), lib = HLIB[h] ? LIBS[HLIB[h]] : null, nm = cap(HN[h]);
    var wtxt = V_WHY[why[h]].replace('{in}', SPHIN);
    var ov = overlaps(O.per, ps);
    var gr = ['bad', 'du', 'ok'].map(function (tn) { return {tn: tn, ps: ps.filter(function (p) { return p.tone === tn; })}; }).filter(function (x) { return x.ps.length; });
    var key = secret ? 'sec' : 'l' + idx;
    var x = '<div class="newp">' + mk(key) + head(secret ? 'ТАЙНАЯ СФЕРА' : 'ОПОРНАЯ СФЕРА ' + (idx + 1), nm.toUpperCase(), secret ? '✦' : pad(idx + 1), secret ? 'h' : '');
    if (secret) x += '<div class="quote">Это сфера, на которую можете повлиять только Вы. Она держит и Вашу тревогу, и две опорные сферы, поэтому даёт результат даже в сложные периоды</div>';
    x += '<h3>Почему она связана с Вашей тревогой</h3><p>' + e(wtxt) + '</p>' +
      '<p>Тревога ' + e(VS.ab) + ' у Вас зависит ' + e(V_HL[h]) + '</p>';
    if (gr.length) {
      x += '<h3>Периоды 2027 года в этой сфере и что будет происходить</h3>';
      gr.forEach(function (g) {
        var byT = {}; g.ps.forEach(function (p) { (byT[p.T] = byT[p.T] || []).push(p); });
        Object.keys(byT).forEach(function (T) {
          var lab = PHD[T + (g.tn === 'ok' ? '+' : '-')] || '';
          var det = linkLib(h, T, g.tn);
          var hc = g.tn === 'bad' ? 'h' : '';
          x += '<div class="card">' + PILL[g.tn] + '<div class="t">' + e(PNR[T] + (lab ? ': ' + lab : '')) + '</div>' + dates(byT[T]).map(function (d) { return '<div class="dp ' + hc + '">' + CAL + d + '</div>'; }).join('') + '</div>';
          if (det) {
            if (det.txt && det.txt.length) x += det.txt.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('');
            if (det.ev && det.ev.length) x += '<h4>Возможные события</h4><ul class="st ' + hc + '">' + det.ev.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>';
            if (det.rec && det.rec.length) x += '<h4>Рекомендации на эти даты</h4><ul class="st ' + hc + '">' + det.rec.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>';
          }
        });
      });
    } else x += '<p>В 2027 году медленные планеты эту сферу почти не затрагивают. Тем важнее она как опора: здесь спокойно, и сюда можно уходить, когда тревожно в главной сфере</p>';
    if (ov.length) x += '<h3>Когда она включается вместе с тревогой</h3><p>В эти даты напряжение в сфере «' + e(VS.t) + '» совпадает с периодами в сфере «' + e(HN[h]) + '». Именно тогда тревога ощущается сильнее всего, и именно здесь помогает действие из этой сферы</p>' +
      ov.map(function (o) { return '<div class="dp ' + (o.tone === 'bad' ? 'h' : '') + '">' + CAL + o.k + '</div>'; }).join('');
    x += '<h3>Что сделать в этой сфере</h3><p>' + e(V_DO[h]) + '</p>';
    if ((HOUSE_ACT[h] || []).length) x += '<ul class="st">' + HOUSE_ACT[h].map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>';
    if (secret && lib && lib.komp && lib.komp.length) x += '<h4>Бытовые шаги компенсаторики для тайной сферы</h4>' + kompList(lib.komp.slice(0, 3));
    return x + '</div>';
  }
  // соляр по главной сфере (как в Карме)
  function calcSolar() {
    var utc = localToUtc(Y, M, D, hh, mi, city[3]), nat = new Date(utc), sunLon = lonOf('Sun', nat);
    var yr = M >= 7 ? 2026 : 2027;
    var sr = A.SearchSunLongitude(sunLon, new Date(Date.UTC(yr, M - 1, D) - 5 * 864e5), 15).date;
    var Cs = placidus(sr, city[1], city[2]), Ps = {};
    PL10.forEach(function (b) { Ps[b] = topoLon(b, sr, city[1], city[2]); });
    return {date: sr, C: Cs, P: Ps, H: function (l) { return houseOfCusps(Cs, l); }, asc: sgn(Cs[0])};
  }
  function fmtDT(d, zone) { return new Intl.DateTimeFormat('ru-RU', {timeZone: zone, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'}).format(d).replace(',', ' ·'); }
  var S = calcSolar();

  var nOk = GOOD.length, nBad = HARD.length, nDu = DUAL.length;
  var q1 = (NAME ? NAME + ', в' : 'В') + ' 2027 году в сфере «' + VS.t + '» у Вас ' + plural(nBad, 'период, когда тревога поднимается', 'периода, когда тревога поднимается', 'периодов, когда тревога поднимается') +
    (nDu ? ', ' + plural(nDu, 'период перемен', 'периода перемен', 'периодов перемен') : '') + ' и ' + plural(nOk, 'окно спокойствия', 'окна спокойствия', 'окон спокойствия');
  var best = GOOD.length ? GOOD.slice().sort(function (a, b) { return ['Jupiter', 'Neptune', 'Uranus', 'Saturn', 'Pluto'].indexOf(a.T) - ['Jupiter', 'Neptune', 'Uranus', 'Saturn', 'Pluto'].indexOf(b.T); })[0] : null;
  var q2 = best ? 'Самое спокойное время года в этой сфере: ' + dates(best.ps).join(' и ') : '';
  var natIn = PL.filter(function (b) { return TS.h.indexOf(H(P[b])) >= 0; });

  var TOCL = [['Почему Вам тревожно именно здесь', 'why'], ['Соляр: общий фон года', 'sol']];
  if (HARD.length) TOCL.push(['Когда тревога поднимается', 'hard']);
  if (DUAL.length) TOCL.push(['Периоды перемен', 'dual']);
  if (GOOD.length) TOCL.push(['Окна спокойствия', 'good']);
  TOCL.push(['Опорная сфера 1: ' + cap(HN[links[0]]), 'l0'], ['Опорная сфера 2: ' + cap(HN[links[1]]), 'l1']);
  if (TAR === 'full') TOCL.push(['Тайная сфера: ' + cap(HN[links[2]]), 'sec'], ['Полная компенсаторика', 'komp'], ['Аскеза на самый напряжённый период', 'ask']);
  else TOCL.push(['Компенсаторика: что делать', 'komp']);
  if (TAR === 'full') TOCL.push(['Как пользоваться планировщиком (с телефона и на бумаге)', 'guide'], ['Подарок: лист целей 2027', 'celi'], ['Подарок: дневник «21 день до первого большого изменения»', 'dnev'], ['Подарок: трекер новых привычек', 'trek']);
  TOCL.push(['Календарь 2027 на одном листе', 'cal']);

  function fp(inner) { return '<div class="fp"><img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' + inner + '<div class="handle">@oksmirnova.astrolog</div></div>'; }
  function divider(word, sub, photo, key) {
    return '<div class="fp">' + mk(key) + '<img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' +
      '<div class="sk" style="position:absolute;left:44pt;top:62pt">' + e(NAME ? NAME.toUpperCase() + ' · 2027' : '2027') + ' <span class="kl" style="width:200pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
      '<div class="big" style="position:absolute;left:44pt;top:96pt;font-size:40pt;width:470pt">' + word + '</div>' +
      '<div class="it" style="position:absolute;left:44pt;top:206pt;font-size:34pt">' + sub + '</div>' +
      '<div style="position:absolute;left:44pt;top:256pt;width:196pt;height:1px;background:#8E7A63"></div>' +
      '<div class="ring" style="left:177pt;top:318pt;width:394pt;height:394pt"></div><div class="archl" style="left:210pt;top:362pt;width:328pt;height:420pt"></div>' +
      '<div class="arch" style="left:220pt;top:372pt;width:308pt;height:400pt"><img src="img/pdf/' + photo + '"></div><div class="handle">@oksmirnova.astrolog</div></div>';
  }
  var h = '';
  // обложка
  h += '<div class="fp first"><img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' +
    '<div class="sk" style="position:absolute;left:44pt;top:62pt">КОД СПОКОЙСТВИЯ 2027 <span class="kl" style="width:200pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
    '<div class="big" style="position:absolute;left:40pt;top:100pt;font-size:' + (NAME.length > 9 ? 54 : 76) + 'pt">' + e(NAME.toUpperCase() || 'ВАШ 2027') + '</div>' +
    '<div class="it" style="position:absolute;left:44pt;top:196pt;font-size:32pt">тревога: ' + e(VS.t.toLowerCase()) + '</div>' +
    '<div style="position:absolute;left:44pt;top:256pt;width:196pt;height:1px;background:#8E7A63"></div>' +
    '<div style="position:absolute;left:44pt;top:272pt;font-size:13pt;color:#E7E0D4;font-weight:300">' + e(META) + '</div>' +
    '<div style="position:absolute;left:44pt;top:312pt"><span class="pillc">' + (TAR === 'full' ? 'Полный тариф' : 'Тариф «Сфера»') + '</span></div>' +
    '<div class="ring" style="left:205pt;top:330pt;width:380pt;height:380pt"></div><div class="archl" style="left:237pt;top:362pt;width:318pt;height:420pt"></div>' +
    '<div class="arch" style="left:247pt;top:372pt;width:298pt;height:400pt"><img src="img/pdf/p1_12.jpg"></div><div class="handle">@oksmirnova.astrolog</div></div>';
  // автор
  h += '<div class="fp"><img class="lv1" src="img/pdf/p1_4.png"><div class="ring" style="left:4pt;top:12pt;width:360pt;height:360pt"></div><div class="archl" style="left:36pt;top:52pt;width:298pt;height:432pt"></div>' +
    '<div class="arch" style="left:46pt;top:62pt;width:278pt;height:412pt"><img src="img/pdf/p2_24.jpg"></div>' +
    '<div class="sk" style="position:absolute;left:44pt;top:520pt">АВТОР РАСЧЁТА <span class="kl" style="width:200pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
    '<div class="big" style="position:absolute;left:42pt;top:550pt;font-size:52pt">ОКСАНА<br>СМИРНОВА</div><div class="it" style="position:absolute;left:44pt;top:672pt;font-size:40pt">астролог</div>' +
    '<div style="position:absolute;left:44pt;top:728pt;width:196pt;height:1px;background:#8E7A63"></div><img src="img/pdf/p2_25.png" style="position:absolute;left:44pt;top:740pt;width:168pt"><div class="handle">@oksmirnova.astrolog</div></div>';
  // содержание
  h += '<div><div class="kick">НАВИГАЦИЯ <span class="kl" style="width:200pt"></span></div><h2 style="font-size:40pt">СОДЕРЖАНИЕ</h2><img class="orn" src="img/pdf/p2_25.png">' +
    TOCL.map(function (x) { return '<div class="toc"><span>' + e(x[0]) + '</span><span class="pn">' + pg(x[1]) + '</span></div>'; }).join('') + '</div>';
  // почему тревожно здесь
  h += '<div class="newp">' + mk('why') + head('ВАША ТРЕВОГА', 'ПОЧЕМУ ВАМ ТРЕВОЖНО ИМЕННО ЗДЕСЬ') +
    '<p>Тревога ' + e(VS.ab) + ' звучит так: ' + e(VS.voice) + '</p>' +
    '<p>' + e(VS.layers) + '</p>' +
    '<h3>Что показывает Ваша карта</h3>' +
    '<p>Главный дом этой сферы у Вас ' + TS.main + ' дом, он начинается ' + SIGN_IN[mainSign] + '. Его управитель ' + PNR[ruler] + ' стоит ' + SIGN_IN[sgn(P[ruler])] + ' в ' + rH + ' доме. Поэтому тревога ' + e(VS.ab) + ' у Вас зависит ' + e(V_HL[rH]) + '</p>' +
    (natIn.length ? '<p>В домах этой сферы у Вас ' + (natIn.length > 1 ? 'стоят ' : 'стоит ') + natIn.map(function (b) { return PNR[b] + ' (' + H(P[b]) + ' дом)'; }).join(', ') + '. Когда медленные планеты 2027 года касаются ' + (natIn.length > 1 ? 'этих планет' : 'этой планеты') + ', тревога в этой сфере ощущается острее</p>' : '') +
    '<div class="quote">' + e(q1) + '</div>' + (q2 ? '<div class="quote">' + e(q2) + '</div>' : '') +
    '<p>Ваша тревога держится не только на этой сфере. По Вашей карте с ней связаны ещё ' + (TAR === 'full' ? 'три: «' + e(HN[links[0]]) + '», «' + e(HN[links[1]]) + '» и тайная сфера. Все три разобраны дальше' : 'две: «' + e(HN[links[0]]) + '» и «' + e(HN[links[1]]) + '». Обе разобраны дальше, вместе с датами, когда они включаются вместе с тревогой') + '</p></div>';
  // соляр
  var sunH = S.H(S.P.Sun), solIn = PL10.filter(function (b) { return TS.h.indexOf(S.H(S.P[b])) >= 0; });
  var scSign = sgn(S.C[TS.main - 1]), srul = RULER[scSign], srulH = S.H(S.P[srul]);
  h += '<div class="newp">' + mk('sol') + head('ДОПОЛНЕНИЕ · СОЛЯР', 'СОЛЯР: ОБЩИЙ ФОН ВАШЕГО ГОДА') +
    '<p class="also" style="margin:0 0 12pt">Ваш соляр включается <b>' + e(fmtDT(S.date, city[3])) + '</b> и действует 365 дней, до следующего дня рождения</p>' +
    '<h3>Общий фон года: Асцендент соляра ' + SIGN_IN[S.asc] + '</h3>' + (ASC_TXT[S.asc] || []).map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
    '<h3>Главный фокус года: Солнце соляра в ' + sunH + ' доме</h3>' + ((PL_SOL.Sun && PL_SOL.Sun[sunH]) ? PL_SOL.Sun[sunH].p.slice(0, 3).map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') : '');
  if (solIn.length) solIn.forEach(function (b) {
    var hs = S.H(S.P[b]), x = (PL_SOL[b] || {})[hs]; if (!x) return;
    h += '<h3>' + PNR[b] + ' в ' + hs + ' доме соляра</h3>' + x.p.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
      (x.r && x.r.length ? '<h3>Рекомендации по соляру</h3><ul class="st">' + x.r.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' : '');
  }); else {
    var xr = (PL_SOL[srul] || {})[srulH];
    h += '<h3>Главный дом Вашей тревожной сферы в соляре (' + TS.main + ' дом) ' + SIGN_IN[scSign] + '</h3>' +
      '<p>Планет соляра прямо в домах этой сферы в этом году нет. Главный акцент задаёт управитель ' + TS.main + ' дома соляра - ' + PNR[srul] + ', который стоит ' + SIGN_IN[sgn(S.P[srul])] + ' в ' + srulH + ' доме соляра</p>' +
      (xr ? xr.p.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') + (xr.r && xr.r.length ? '<h3>Рекомендации по соляру</h3><ul class="st">' + xr.r.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' : '') : '');
  }
  h += '<div class="quote">Соляр показывает общий фон Вашего личного года. Дальше точные даты: когда тревога поднимается, когда наступают перемены и когда наступает время спокойствия</div></div>';
  // периоды главной сферы
  if (HARD.length) h += divider('КОГДА ТРЕВОГА<br>ПОДНИМАЕТСЯ', 'и что делать', 'p135_926.jpg', 'hard') + HARD.map(function (g, i) { return period(g, i, 'bad'); }).join('');
  if (DUAL.length) h += '<div class="newp">' + mk('dual') + '<p style="font-size:12.5pt;color:#B9B2A6">Периоды перемен несут и шанс, и проверку: многое зависит от того, как Вы их используете</p>' + DUAL.map(function (g, i) { return period(g, i, 'du'); }).join('') + '</div>';
  if (GOOD.length) h += divider('ОКНА<br>СПОКОЙСТВИЯ', 'время действовать', 'p107_799.jpg', 'good') + GOOD.map(function (g, i) { return period(g, i, 'ok'); }).join('');
  if (!O.per.length) h += '<div class="newp"><p>В 2027 году медленные планеты эту сферу почти не затрагивают. Тревога здесь держится не на событиях года, а на привычке ждать плохого. Поэтому главное для Вас дальше: опорные сферы</p></div>';
  // опорные и тайная
  h += linkSec(links[0], 0, false) + linkSec(links[1], 1, false);
  if (TAR === 'full') h += linkSec(links[2], 2, true);
  // компенсаторика
  h += '<div class="newp">' + mk('komp') + head('ЧТО ДЕЛАТЬ', TAR === 'full' ? 'ПОЛНАЯ КОМПЕНСАТОРИКА' : 'КОМПЕНСАТОРИКА') +
    '<p>Компенсаторика смягчает напряжённые проявления планет через осознанные действия. Это не гарантия отсутствия сложностей, но регулярные шаги помогают пройти трудные периоды спокойнее и взять максимум из спокойных</p>' +
    (TAR === 'full' ? kompList(KOMP) : '<p>Для каждого трудного периода выше уже стоят по два действия. Вот с чего начать прямо сейчас:</p>' + kompList(KOMP.slice(0, 2))) +
    '<div class="quote" style="margin-top:18pt">Расчёт показывает тенденции и периоды, а не приговор. Спокойные периоды используйте для действий, напряжённые для подготовки и пересмотра</div></div>';
  // аскеза
  if (TAR === 'full') {
    var moonS = sgn(P.Moon), ask = V_ASKEZA[moonS], hardest = HARD[0] || DUAL[0];
    h += '<div class="newp">' + mk('ask') + head('АСКЕЗА', 'АСКЕЗА НА САМЫЙ НАПРЯЖЁННЫЙ ПЕРИОД') +
      '<p>Аскеза подобрана по Вашей Луне ' + SIGN_IN[moonS] + ': Луна показывает, как Вы успокаиваетесь и что делаете, когда тревожно</p>' +
      '<div class="card"><div class="t">' + e(ask[0]) + '</div><p style="margin:8pt 0 0">' + e(ask[1]) + '</p></div>' +
      (hardest ? '<h3>С какого дня начать</h3><p>Начните за 7 дней до самого напряжённого периода года в Вашей сфере, он начинается ' + dmy(hardest.ps[0].ws[0][0]) + '. Тогда к его началу у Вас уже будет новая привычка</p>' : '') + '</div>';
  }
  // подарки полного тарифа: лист целей, дневник 21 день, трекер привычек (светлые, под печать), 29.11.2026
  if (TAR === 'full') h += giftPages();
  function giftPages() {
    var Y0 = Date.UTC(2027, 0, 1), Y1 = Date.UTC(2028, 0, 1);
    var srcs = [{nm: 'тревога: ' + VS.t.toLowerCase(), ps: O.per}];
    links.forEach(function (lh) { srcs.push({nm: HN[lh], ps: per(lh)}); });
    function wins(tone) {
      var out = [], seen = {};
      srcs.forEach(function (sx) { sx.ps.forEach(function (p) { if (p.tone !== tone) return; p.ws.forEach(function (w) {
        var s = Math.max(w[0], Y0), f = Math.min(w[1], Y1 - 1); if (s > f) return;
        var k = s + '-' + f; if (seen[k]) { if (seen[k].nm.indexOf(sx.nm) < 0) seen[k].nm.push(sx.nm); return; }
        seen[k] = {s: s, f: f, nm: [sx.nm]}; out.push(seen[k]);
      }); }); });
      out.forEach(function (o) { o.nm = o.nm.join(', '); });
      return out.sort(function (a, b) { return a.s - b.s; });
    }
    function sheet(key, kick, title, sub, inner) {
      return '<div class="cal lp">' + mk(key) + '<div class="ck">КОД СПОКОЙСТВИЯ 2027 · ' + e(kick) + '</div><div class="ch">' + title + '</div><div class="cm">' + sub + '</div>' + inner + '<div class="chd">@oksmirnova.astrolog</div></div>';
    }
    var lines = function (n) { return new Array(n + 1).join('<div class="nl"></div>'); };
    var OKW = wins('ok'), BADW = wins('bad'), okMore = OKW.length > 3 ? OKW.length - 3 : 0, badMore = BADW.length > 3 ? BADW.length - 3 : 0;
    function dm2(ms) { var d = new Date(ms); return pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1); }
    var H_OK = {
      money: 'поднять цену, запустить новый источник дохода или закрыть старый вопрос с деньгами',
      work: 'показать результаты, просить рост или запускать рабочий проект',
      love: 'важный разговор, сближение или новый шаг в паре',
      home: 'обустройство жилья, семейная договорённость или переезд',
      self: 'выход на публику, смелый шаг и заявление о себе',
      rest: 'планирование отдыха, восстановление режима и разгрузка графика',
      default: 'смелый шаг вперёд и закрепление результата в этой сфере'
    };
    var H_BAD = {
      money: 'не брать кредиты на эмоциях, не подписывать без проверки и не вкладывать в «быстрый рост»',
      work: 'не увольняться сгоряча, фиксировать условия и сроки письменно',
      love: 'не ставить ультиматумов в моменте и не выяснять отношения на усталости',
      home: 'не принимать резких решений по жилью и не тянуть весь быт одной',
      self: 'не сравнивать себя с другими и не менять всё за один день',
      rest: 'не набирать лишних обязательств и не жить в долг у сна',
      default: 'не рубить сплеча и держать запас времени и сил'
    };
    function pickHint(nm, map) {
      var low = String(nm || '').toLowerCase();
      if (low.indexOf('тревога:') === 0) return map[SP] || map.default; // главная сфера важнее связанных
      if (/деньг|долг/.test(low)) return map.money;
      if (/работ|карьер/.test(low)) return map.work;
      if (/отнош/.test(low)) return map.love;
      if (/дом|семь/.test(low)) return map.home;
      if (/уверен|подач|общен|люд/.test(low)) return map.self;
      if (/сил|здоров|отдых/.test(low)) return map.rest;
      return map.default;
    }
    var HAB_H = {
      1: 'Одно действие, где Вас видно',
      2: 'Учёт денег 5 минут вечером',
      3: 'Отвечать на важные письма сразу',
      4: 'Порядок в одном месте дома',
      5: 'Час на дело для радости',
      6: 'Сон и режим без перегруза',
      7: 'Честная договорённость с людьми',
      8: 'Контроль долгов и общих трат',
      9: 'Шаг к обучению или росту',
      10: 'Показать свой рабочий результат',
      11: 'Разговор со «своим» человеком',
      12: '20 минут тишины без телефона'
    };
    var askNow = V_ASKEZA[sgn(P.Moon)];
    var secHab = HAB_H[links[2]] || 'Шаг в тайной сфере';
    var l0Hab = HAB_H[links[0]] || 'Шаг в опорной сфере';
    function cleanTitle(s) { return String(s || '').replace(/\.\s*$/, ''); }
    // страница-инструкция перед планировщиком: что делать на телефоне и на бумаге
    var x = '<div class="newp gd1">' + mk('guide') + head('ПЛАНИРОВЩИК 2027', 'КАК С ЭТИМ РАБОТАТЬ') +
      '<p>Дальше идут 4 инструмента под Вашу дату: <b>Лист целей</b>, <b>Дневник «21 день»</b>, <b>Трекер привычек</b> и <b>Календарь 2027</b>. Главные ориентиры и привычки уже вписаны туда из Вашего разбора</p>' +
      '<div class="card"><div class="pill g">ЕСЛИ ВЫ С ТЕЛЕФОНА (ПЕЧАТАТЬ НЕ ОБЯЗАТЕЛЬНО)</div><ul class="st" style="margin-top:10pt">' +
      '<li><b>Лист целей и Календарь 2027:</b> просто сохраните их скриншотом в альбом «Избранное» на телефоне и открывайте перед покупками, поездками и решениями</li>' +
      '<li><b>Дневник «21 день»:</b> не нужно писать внутри PDF - откройте обычную заметку в телефоне и каждый вечер за 2 минуты отвечайте на 3 вопроса со страницы (Что тревожило, Что сделала, Что сдвинулось)</li>' +
      '<li><b>Трекер привычек:</b> Ваши 5 шагов уже вписаны в таблицу. Перенесите их в чеклист Заметок в телефоне или сделайте скрин трекера и ставьте точки встроенным маркером раз в день</li>' +
      '</ul></div>' +
      '<div class="card"><div class="pill d">ЕСЛИ ХОТИТЕ НА БУМАГЕ</div><ul class="st" style="margin-top:10pt">' +
      '<li>Отправьте на печать только светлые страницы в конце файла (стр. ' + pg('celi') + '-' + pg('trek') + ' и ' + pg('cal') + ') на обычной бумаге А4</li>' +
      '<li>Календарь и трекер удобно повесить на холодильник или положить на стол: когда план перед глазами, о нём не забываете</li>' +
      '</ul></div></div>';
    // лист целей (крупный шрифт, топ-3 окна + топ-3 тревожных отрезка + главные цели)
    var g = '<div class="gs"><div class="gh ok">★ Окна возможностей: что начинать</div>' +
      (OKW.length ? OKW.slice(0, 3).map(function (w) { return '<div class="gw"><div class="gd"><b>' + dm2(w.s) + ' - ' + dm2(w.f) + '</b> · ' + e(w.nm) + '</div><div class="pfh">Ориентир: ' + e(pickHint(w.nm, H_OK)) + '</div><div class="nl"></div></div>'; }).join('') +
        (okMore ? '<div class="gx">и ещё ' + okMore + ' окон - в календаре на последней странице</div>' : '') : '<p class="gx">Явных окон в 2027 году нет: цели ставьте на спокойные месяцы из календаря на последней странице</p>') +
      '</div><div class="gs"><div class="gh bad">▲ Тревожные недели: что не трогать</div>' +
      (BADW.length ? BADW.slice(0, 3).map(function (w) { return '<div class="gw"><div class="gd"><b>' + dm2(w.s) + ' - ' + dm2(w.f) + '</b> · ' + e(w.nm) + '</div><div class="pfh">Стоп-правило: ' + e(pickHint(w.nm, H_BAD)) + '</div><div class="nl"></div></div>'; }).join('') +
        (badMore ? '<div class="gx">и ещё ' + badMore + ' - в календаре на последней странице</div>' : '') : '<p class="gx">Сильных тревожных периодов в 2027 году нет</p>') + '</div>';
    x += sheet('celi', 'ЛИСТ ЦЕЛЕЙ · НА ТЕЛЕФОН ИЛИ НА ПЕЧАТЬ', 'Лист целей 2027', 'Готовая шпаргалка: ориентиры уже вписаны по Вашей дате. На телефоне сохраните скрин в «Избранное», на бумаге допишите свои цели ниже', g +
      '<div class="gs"><div class="gh">Мои главные цели на 2027 год</div><div class="pfv">1. Опора в сфере «' + e(VS.t) + '»: ' + e(cleanTitle(KOMP[0][0])) + '</div><div class="pfv">2. Рычаг тайной сферы («' + e(HN[links[2]]) + '»): ' + e(secHab) + '</div>' + lines(2) + '</div>');
    // дневник 21 день: 3 просторные страницы по 7 дней (чтобы шрифт крупно читался с телефона)
    function days(a, b) {
      var r = '';
      for (var d = a; d <= b; d++) r += '<div class="dd"><div class="dn"><b>' + d + '</b><span>день</span><i>__.__</i></div><div class="dc"><div><small>Что тревожило</small></div><div><small>Что я сделала</small></div><div><small>Что сдвинулось</small></div></div></div>';
      return '<div class="dl">' + r + '</div>';
    }
    x += sheet('dnev', 'ДНЕВНИК · ДНИ 1-7', '21 день до сдвига', 'Можно НЕ печатать: просто откройте Заметки на телефоне и вечером за 2 минуты ответьте на 3 вопроса ниже по своему фокусу',
      '<div class="dh"><div><small>Моё изменение (уже выбрано по карте)</small><div class="pfv">' + e(askNow[0]) + ' + ' + e(secHab) + '</div></div><div class="ds"><small>Начала</small><div class="nl"></div></div></div>' + days(1, 7));
    x += sheet('dnev2', 'ДНЕВНИК · ДНИ 8-14', '21 день: вторая неделя', 'Продолжайте коротко отмечать в Заметках телефона или на распечатанном листе: к 14-му дню уже видна привычка', days(8, 14));
    x += sheet('dnev3', 'ДНЕВНИК · ДНИ 15-21', '21 день: финиш', 'Три недели позади - зафиксируйте внизу, что изменилось за это время', days(15, 21) +
      '<div class="gs"><div class="gh">Главный сдвиг за 21 день</div>' + lines(2) + '</div>');
    // трекер привычек: 7 крупных строк (5 уже вписаны + 2 для себя)
    var preH = [cleanTitle(KOMP[0][0]), cleanTitle(KOMP[1][0]), askNow[0], secHab, l0Hab];
    var th = '<div class="th"><div class="tn"></div>' + Array.apply(null, Array(31)).map(function (_, i) { return '<span>' + (i + 1) + '</span>'; }).join('') + '</div>';
    var tr = '', cells31 = new Array(32).join('<span></span>');
    for (var t = 0; t < 7; t++) {
      var lb = preH[t] ? e(preH[t]) : '';
      tr += '<div class="tr"><div class="tn' + (lb ? ' pf' : '') + '">' + lb + '</div>' + cells31 + '</div>';
    }
    x += sheet('trek', 'ТРЕКЕР · НА ТЕЛЕФОН ИЛИ НА ПЕЧАТЬ', 'Трекер привычек', '5 главных шагов уже вписаны слева. С телефона: перенесите их в чеклист Заметок или ставьте точки маркером на скриншоте. На бумаге: закрашивайте клетки',
      '<div class="tm"><small>Месяц</small><div class="nl"></div></div>' +
      '<div class="tt">' + th + tr + '</div>' + '<div class="gs"><div class="gh">Итог месяца</div>' + lines(3) + '</div>' +
      '<p class="gx">Подробное описание шагов компенсаторики - на странице ' + pg('komp') + '</p>');
    return x;
  }
  // задняя обложка
  h += '<div class="fp"><img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' +
    '<div class="sk" style="position:absolute;left:44pt;top:200pt">КОД СПОКОЙСТВИЯ 2027 <span class="kl" style="width:150pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
    '<div class="big" style="position:absolute;left:40pt;top:232pt;font-size:' + (NAME.length > 9 ? 46 : 62) + 'pt">' + e(NAME.toUpperCase() || '2027') + '</div><div class="it" style="position:absolute;left:44pt;top:312pt;font-size:30pt">тревога: ' + e(VS.t.toLowerCase()) + '</div>' +
    '<div style="position:absolute;left:44pt;top:364pt;width:196pt;height:1px;background:#8E7A63"></div><img src="img/pdf/p2_25.png" style="position:absolute;left:44pt;top:378pt;width:168pt">' +
    '<div class="sk" style="position:absolute;left:44pt;top:452pt">ОКСАНА · АСТРОЛОГ</div><div style="position:absolute;left:44pt;top:478pt"><span class="pillc">@oksmirnova.astrolog</span></div>' +
    '<img src="img/pdf/p170_1060.png" style="position:absolute;right:0;bottom:0;width:280pt"></div>';

  // календарь 2027 на одном листе: последняя страница, светлая, чтобы распечатать и повесить (29.11.2026)
  h += calSheet();
  function calSheet() {
    var Y0 = Date.UTC(2027, 0, 1), Y1 = Date.UTC(2028, 0, 1), SPAN = Y1 - Y0;
    var MN = ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'];
    var MF = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    var MARK = {bad: '▲', du: '◐', ok: '★'};
    function dm(ms) { var d = new Date(ms); return pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1); }
    var rows = [{nm: 'Тревога: ' + VS.t.toLowerCase(), sub: 'главная сфера', ps: O.per, main: true}];
    rows.push({nm: cap(HN[links[0]]), sub: 'опорная сфера 1', ps: per(links[0])}, {nm: cap(HN[links[1]]), sub: 'опорная сфера 2', ps: per(links[1])});
    if (TAR === 'full') rows.push({nm: cap(HN[links[2]]), sub: 'тайная сфера', ps: per(links[2])});
    // окна внутри 2027, без повторов, по каждой строке
    var ev = [];
    rows.forEach(function (rw, ri) {
      var seen = {}; rw.w = [];
      rw.ps.forEach(function (p) { p.ws.forEach(function (w) {
        var s = Math.max(w[0], Y0), f = Math.min(w[1], Y1 - 1); if (s > f) return;
        var key = p.tone + s + '-' + f; if (seen[key]) return; seen[key] = 1;
        var it = {s: s, f: f, tone: p.tone, ri: ri, cut: w[0] < Y0}; rw.w.push(it); ev.push(it);
      }); });
      rw.w.sort(function (a, b) { return a.s - b.s; });
      var lanes = []; rw.w.forEach(function (it) { for (var l = 0; l < lanes.length && lanes[l] >= it.s; l++); lanes[l] = it.f; it.l = l; });
      rw.n = Math.max(1, lanes.length);
    });
    var LW = 114, TW = 390, x = '<div class="cal">' + mk('cal') +
      '<div class="ck">КОД СПОКОЙСТВИЯ 2027 · ' + e(NAME ? NAME.toUpperCase() : 'ЛИЧНЫЙ КАЛЕНДАРЬ') + '</div>' +
      '<div class="ch">Ваш 2027 на одном листе</div>' +
      '<div class="cm">' + e(META) + ' · сохраните скрином в телефон или распечатайте на стену</div>' +
      '<div class="lg"><span><i class="b"></i>▲ тревога поднимается</span><span><i class="d"></i>◐ перемены: и шанс, и проверка</span><span><i class="g"></i>★ окно спокойствия, время действовать</span></div>' +
      '<div class="gt"><div class="gm" style="margin-left:' + LW + 'pt;width:' + TW + 'pt">' + MN.map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>';
    rows.forEach(function (rw) {
      var hgt = rw.n * 9 + 8;
      x += '<div class="gr' + (rw.main ? ' mn' : '') + '"><div class="gn" style="width:' + LW + 'pt"><b>' + e(rw.nm) + '</b><small>' + rw.sub + '</small></div>' +
        '<div class="gl2" style="width:' + TW + 'pt;height:' + hgt + 'pt">' + MN.map(function (m, i) { return '<em style="left:' + ((Date.UTC(2027, i, 1) - Y0) / SPAN * 100) + '%"></em>'; }).join('') +
        rw.w.map(function (it) {
          var l = (it.s - Y0) / SPAN * 100, wd = Math.max((it.f - it.s) / SPAN * 100, 0.8);
          return '<u class="' + (it.tone === 'bad' ? 'b' : it.tone === 'du' ? 'd' : 'g') + '" style="left:' + l + '%;width:' + wd + '%;top:' + (4 + it.l * 9) + 'pt"></u>';
        }).join('') + (rw.w.length ? '' : '<span class="calm">в 2027 году здесь спокойно</span>') + '</div></div>';
    });
    x += '</div><div class="mg">';
    for (var mi2 = 0; mi2 < 12; mi2++) {
      var a = Date.UTC(2027, mi2, 1), b = Date.UTC(2027, mi2 + 1, 1);
      var st2 = ev.filter(function (it) { return it.s >= a && it.s < b; }).sort(function (p, q) { return p.s - q.s || p.ri - q.ri; });
      var go = ev.filter(function (it) { return it.s < a && it.f >= a; });
      var lines = st2.slice(0, 5).map(function (it) {
        return '<div class="ln ' + it.tone + '"><span>' + MARK[it.tone] + '</span>' + (it.cut ? 'до ' + dm(it.f) : dm(it.s) + '-' + dm(it.f)) + ' <i>' + e(rows[it.ri].main ? 'тревога' : HN[links[it.ri - 1]]) + '</i></div>';
      });
      if (st2.length > 5) lines.push('<div class="ln more">и ещё ' + (st2.length - 5) + ', см. разбор</div>');
      var cont = go.length && st2.length <= 5 ? '<div class="cn">продолжается: ' + go.map(function (it) { return MARK[it.tone]; }).filter(function (v, j, arr) { return arr.indexOf(v) === j; }).join(' ') + '</div>' : '';
      var free = Math.max(1, 7 - lines.length);
      x += '<div class="mc"><div class="mt">' + MF[mi2] + '</div>' + lines.join('') + cont + new Array(free + 1).join('<div class="nl"></div>') + '</div>';
    }
    x += '</div><div class="cf">Даты рассчитаны по Вашей карте рождения. Что происходит в каждый период и что делать, написано на страницах разбора. Пустые строки для Ваших планов</div>' +
      '<div class="chd">@oksmirnova.astrolog</div></div>';
    return x;
  }

  var st = document.createElement('style');
  st.textContent = '@page{@top-left{content:"' + SPACED.replace(/"/g, '') + '";font-family:Arial,sans-serif;font-size:7pt;color:#D9B58F;vertical-align:bottom;padding-bottom:22pt}}@page full{@top-left{content:none}}@page cal{@top-left{content:none}}';
  document.head.appendChild(st);
  window.__T = {links: links, why: why, hard: HARD.length, dual: DUAL.length, good: GOOD.length};
  document.getElementById('res').innerHTML = h;
  // календарь: высота клеток месяцев по оставшемуся месту листа (растяжение сетки Chrome при печати не держит)
  var cl = document.querySelector('.cal:not(.lp)');
  if (cl) {
    var mg = cl.querySelector('.mg'), cb = cl.getBoundingClientRect(), tail = cl.querySelector('.cf').offsetHeight + cl.querySelector('.chd').offsetHeight + 30;
    var rh = Math.floor((cb.bottom - 20 * 4 / 3 - tail - mg.getBoundingClientRect().top - 3 * 8) / 4);
    mg.style.gridTemplateRows = 'repeat(4,' + rh + 'px)'; mg.style.flex = 'none';
  }
  document.body.classList.add('ready');
})();
