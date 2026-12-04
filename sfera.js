// PDF «Прогноз 2027 по одной сфере» (450 ₽) по любой дате в оформлении образца «Работа» (obrazec-990), 22.11.2026
// sfera.html?d=1979-05-24&t=00:55&c=Саратов&sp=work&name=Елена[&toc={...}]
(function () {
  var Q = new URLSearchParams(location.search);
  var SP = Q.get('sp') || 'work', NAME = (Q.get('name') || '').trim(), TOC = {};
  try { TOC = JSON.parse(Q.get('toc') || '{}'); } catch (e) { TOC = {}; }
  var err = document.getElementById('err');
  function fail(m) { err.textContent = m; }
  if (!LIBS[SP]) return fail('Неизвестная сфера');
  var dd = (Q.get('d') || '').split('-'), tt = (Q.get('t') || '').split(':'), cn = (Q.get('c') || '').trim().toLowerCase().replace(/ё/g, 'е');
  if (dd.length !== 3 || tt.length !== 2) return fail('Нужны дата и точное время рождения');
  var city = null; CITIES.forEach(function (c) { if (!city && c[0].toLowerCase().replace(/ё/g, 'е') === cn) city = c; });
  if (!city) { var bl = 0; CITIES.forEach(function (c) { var n = c[0].toLowerCase().replace(/ё/g, 'е'), b = n.split(' (')[0]; if ((n.indexOf(cn + ' (') === 0 || cn.indexOf(b + ' ') === 0 || cn.indexOf(b + ',') === 0) && b.length > bl) { city = c; bl = b.length; } }); }
  if (!city) return fail('Город не найден: ' + Q.get('c'));
  var r = calc(+dd[0], +dd[1], +dd[2], +tt[0], +tt[1], city);
  var O = r.out.filter(function (o) { return o.s.id === SP; })[0], L = LIBS[SP];
  var META = dd[2] + '.' + dd[1] + '.' + dd[0] + ' · ' + Q.get('t') + ' · ' + city[0];
  var SPACED = (NAME ? NAME.toUpperCase().split('').join(' ') + '  ·  ' : '') + '2 0 2 7';

  function e(s) { return String(s).replace(/[.\s]+$/, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dmy(ms) { var d = new Date(ms); return pad(d.getUTCDate()) + '.' + pad(d.getUTCMonth() + 1) + '.' + d.getUTCFullYear(); }
  function mk(k) { return '<div class="mk">§' + k + '§</div>'; }
  function pg(k) { return TOC[k] ? pad(TOC[k]) : '··'; }
  function plural(n, a, b, c) { var m = n % 100, l = n % 10; return n + ' ' + (m > 10 && m < 20 ? c : l === 1 ? a : l >= 2 && l <= 4 ? b : c); }
  var CAL = '<svg width="10" height="10" viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="#D9B48F" stroke-width="1.4"/><line x1="2" y1="6.5" x2="14" y2="6.5" stroke="#D9B48F" stroke-width="1.4"/><line x1="5.5" y1="1.5" x2="5.5" y2="4" stroke="#D9B48F" stroke-width="1.4"/><line x1="10.5" y1="1.5" x2="10.5" y2="4" stroke="#D9B48F" stroke-width="1.4"/></svg>';
  var SIGN_IN = ['в Овне', 'в Тельце', 'в Близнецах', 'в Раке', 'во Льве', 'в Деве', 'в Весах', 'в Скорпионе', 'в Стрельце', 'в Козероге', 'в Водолее', 'в Рыбах'];
  var CUSPN = {1: 'ASC', 4: 'IC', 7: 'DSC', 10: 'MC'};
  var PL10 = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  function calcSolar(Y, M, D, hh, mi, city) {
    var utc = localToUtc(Y, M, D, hh, mi, city[3]), nat = new Date(utc), sunLon = lonOf('Sun', nat);
    var yr = M >= 7 ? 2026 : 2027;
    var sr = A.SearchSunLongitude(sunLon, new Date(Date.UTC(yr, M - 1, D) - 5 * 864e5), 15).date;
    var C = placidus(sr, city[1], city[2]), P = {};
    PL10.forEach(function (b) { P[b] = topoLon(b, sr, city[1], city[2]); });
    return {date: sr, C: C, P: P, H: function (l) { return houseOfCusps(C, l); }, asc: sgn(C[0])};
  }
  function fmtDT(d, zone) {
    return new Intl.DateTimeFormat('ru-RU', {timeZone: zone, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'}).format(d).replace(',', ' ·');
  }
  var S = calcSolar(+dd[0], +dd[1], +dd[2], +tt[0], +tt[1], city);

  // название цели транзита в стиле образца: «Нептун в 10 доме», «Юпитер, управитель 10 дома», «MC»
  function tgName(k, why) {
    if (k.indexOf('CUSP') === 0) { var n = +k.slice(4); return CUSPN[n] || 'куспид ' + n + ' дома'; }
    return PNR[k] + (/^управитель/.test(why) ? ', ' + why : ' ' + why.replace(/^стоит /, ''));
  }
  function title(p) { return PNR[p.T] + ' ' + ASY[p.a] + ' ' + tgName(p.k, p.why); }
  function dates(ps) { var out = []; ps.forEach(function (p) { p.ws.forEach(function (w) { var s = dmy(w[0]) + ' - ' + dmy(w[1]); if (out.indexOf(s) < 0) out.push(s); }); }); return out; }

  // периоды сферы: одна карточка на планету и характер влияния (тексты библиотеки зависят от них)
  function groups(tone) {
    var g = {}, order = [];
    O.per.filter(function (p) { return p.tone === tone; }).forEach(function (p) { if (!g[p.T]) { g[p.T] = []; order.push(p.T); } g[p.T].push(p); });
    return order.map(function (T, i) { return {id: tone + i, T: T, ps: g[T], L: L.lib[T][tone]}; });
  }
  var GOOD = groups('ok'), DUAL = groups('du'), HARD = groups('bad');

  function head(kick, t, num, cls) {
    return '<div class="head"><div><div class="kick">' + kick + ' <span class="kl"></span><span class="st">✦</span></div><h2>' + e(t) + '</h2><div class="gl"></div></div>' +
      '<div class="badge">' + (num ? '<i class="' + (cls || '') + '">' + num + '</i>' : '') + '<img src="img/pdf/p2_25.png"></div></div>';
  }
  function period(g, i, tone) {
    var h = tone === 'bad' ? 'h' : '', pill = tone === 'ok' ? '<div class="pill g">★ БЛАГОПРИЯТНОЕ ВЛИЯНИЕ</div>' : tone === 'bad' ? '<div class="pill h">▲ НАПРЯЖЁННОЕ ВЛИЯНИЕ</div>' : '<div class="pill d">◐ ДУАЛЬНОЕ ВЛИЯНИЕ</div>';
    var kick = tone === 'ok' ? 'БЛАГОПРИЯТНЫЕ ПЕРИОДЫ' : tone === 'bad' ? 'НАПРЯЖЁННЫЕ ПЕРИОДЫ' : 'ДУАЛЬНЫЕ ПЕРИОДЫ';
    var ts = g.ps.map(title).filter(function (t, j, a) { return a.indexOf(t) === j; });
    var also = ts.length > 1 ? '<p class="also">Также в эти даты: ' + ts.slice(1).map(e).join('; ') + '</p>' : '';
    return '<div class="per' + (i ? '' : ' first') + '">' + mk(g.id) + '<div class="top">' + head(kick, ts[0], pad(i + 1), h) + also +
      '<div class="card">' + pill + dates(g.ps).map(function (d) { return '<div class="dp ' + h + '">' + CAL + d + '</div>'; }).join('') + '</div></div>' +
      g.L.txt.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
      '<h3>Возможные события:</h3><ul class="st ' + h + '">' + g.L.ev.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' +
      '<h3>Рекомендации:</h3><ul class="st ' + h + '">' + g.L.rec.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul></div>';
  }

  // короткие дни Марса к тем же точкам карты (орбис 1°, к куспидам только соединение)
  function marsDays() {
    var res = [];
    O.targets.forEach(function (tg) {
      var isC = tg[0].indexOf('CUSP') === 0, tl = isC ? r.C[+tg[0].slice(4) - 1] : r.P[tg[0]], cur = null;
      for (var t = Date.UTC(2027, 0, 1); t <= Date.UTC(2027, 11, 31); t += 86400000) {
        var x = aspX(lonOf('Mars', new Date(t)), tl, 1), a = x && (!isC || x[0] === 'conj') ? x[0] : null;
        if (a && cur && cur.a === a && t - cur.e <= 2 * 86400000) cur.e = t;
        else if (a) { cur = {a: a, s: t, e: t, k: tg[0], why: tg[1]}; res.push(cur); }
      }
    });
    res.forEach(function (m) { m.tone = m.a === 'conj' ? 'du' : (m.a === 'sq' || m.a === 'opp') ? 'bad' : 'ok'; m.rank = {du: 0, bad: 1, ok: 2}[m.tone]; });
    res.sort(function (a, b) { return a.rank - b.rank || a.s - b.s; });
    return res.slice(0, 6).sort(function (a, b) { return a.s - b.s; });
  }
  var MTXT = {
    du: 'самые активные дни года в этой сфере: заявлять о себе, начинать, брать инициативу. Следите, чтобы напор не перешёл в спешку',
    ok: 'энергия действовать: хорошие дни, чтобы предложить себя, договориться и довести дело до конца',
    bad: 'резкость и спешка: легко поссориться или ошибиться. Важные разговоры и решения лучше перенести на день-два'
  };

  // обзор сферы по карте
  var s = O.s, main = s.main, cuspSign = sgn(r.C[main - 1]), ruler = RULER[cuspSign];
  var inH = PL.filter(function (b) { return s.h.indexOf(r.H(r.P[b])) >= 0; });
  var over = [];
  over.push('Главный дом этой сферы у Вас ' + main + ' дом, он начинается ' + SIGN_IN[cuspSign] + '. Его управитель ' + PNR[ruler] + ' стоит ' + SIGN_IN[sgn(r.P[ruler])] + ' в ' + r.H(r.P[ruler]) + ' доме');
  if (inH.length) over.push('В домах этой сферы у Вас ' + (inH.length > 1 ? 'стоят ' : 'стоит ') + inH.map(function (b) { return PNR[b] + ' (' + r.H(r.P[b]) + ' дом)'; }).join(', ') + '. Когда медленные планеты 2027 года касаются ' + (inH.length > 1 ? 'этих планет' : 'этой планеты') + ', события в сфере ощущаются сильнее всего');
  L.over.forEach(function (t) { over.push(t); });
  var nOk = GOOD.length + 0, nBad = HARD.length, nDu = DUAL.length;
  var mood = !O.per.length ? 'В 2027 году медленные планеты эту сферу почти не затрагивают: спокойный год без резких поворотов' :
    nOk > nBad ? 'Год в этой сфере больше поддерживает, чем проверяет' : nOk < nBad ? 'Год в этой сфере больше про проверку и перестройку, чем про лёгкий рост' : 'Год в этой сфере про баланс: есть и окна для роста, и периоды, когда важно подстраховаться';
  var q1 = (NAME ? NAME + ', в' : 'В') + ' 2027 году в сфере «' + L.title + '» у Вас ' + plural(nOk, 'благоприятный период', 'благоприятных периода', 'благоприятных периодов') +
    (nDu ? ', ' + plural(nDu, 'дуальный', 'дуальных', 'дуальных') : '') + ' и ' + plural(nBad, 'напряжённый', 'напряжённых', 'напряжённых') + '. ' + mood;
  var best = GOOD.length ? GOOD.slice().sort(function (a, b) { return ['Jupiter', 'Neptune', 'Uranus', 'Saturn', 'Pluto'].indexOf(a.T) - ['Jupiter', 'Neptune', 'Uranus', 'Saturn', 'Pluto'].indexOf(b.T); })[0] : null;
  var q2 = best ? 'Самое поддерживающее время года в этой сфере: ' + dates(best.ps).join(' и ') : '';
  var evs = [];
  [GOOD[0], DUAL[0], HARD[0], GOOD[1], HARD[1]].forEach(function (g) { if (g) g.L.ev.slice(0, 2).forEach(function (x) { if (evs.indexOf(x) < 0 && evs.length < 7) evs.push(x); }); });

  // вопросы клиенток по этой сфере (правки Оксаны 20.11)
  var qa = ANS[SP] ? ANS[SP](O.per) : [];
  var M = marsDays();
  var TT = L.title.toUpperCase() + ' В 2027 ГОДУ';
  var TOCL = [['Вопросы, которые могут Вас волновать', 'qa'], [L.title + ' в 2027 году', 'over'], ['Соляр: общий прогноз и сфера', 'sol']];
  if (GOOD.length) TOCL.push(['Самые благоприятные периоды', 'good']);
  if (DUAL.length) TOCL.push(['Дуальные периоды: и шанс, и проверка', 'dual']);
  if (HARD.length) TOCL.push(['Самые напряжённые периоды', 'hard']);
  if (M.length) TOCL.push(['Короткие активные дни', 'short']);
  TOCL.push(['Компенсаторика: что делать', 'komp']);

  function nav(list, cls) { return list.map(function (g, i) { var ts = g.ps.map(title); return '<div class="nrow"><span class="c ' + cls + '">' + (i + 1) + '</span><span class="tx">' + e(ts[0]) + '</span><span class="pn">' + pg(g.id) + '</span></div>'; }).join(''); }
  function divider(word, photo, key) {
    return '<div class="fp">' + mk(key) + '<img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' +
      '<div class="sk" style="position:absolute;left:44pt;top:62pt">' + e(NAME ? NAME.toUpperCase() + ' · 2027' : '2027') + ' <span class="kl" style="width:200pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
      '<div class="big" style="position:absolute;left:44pt;top:96pt;font-size:44pt;width:430pt">' + word + '</div>' +
      '<div class="it" style="position:absolute;left:44pt;top:196pt;font-size:40pt">периоды года</div>' +
      '<div style="position:absolute;left:44pt;top:250pt;width:196pt;height:1px;background:#8E7A63"></div>' +
      '<div class="ring" style="left:177pt;top:318pt;width:394pt;height:394pt"></div><div class="archl" style="left:210pt;top:362pt;width:328pt;height:420pt"></div>' +
      '<div class="arch" style="left:220pt;top:372pt;width:308pt;height:400pt"><img src="img/pdf/' + photo + '"></div><div class="handle">@oksmirnova.astrolog</div></div>';
  }

  var h = '';
  // обложка и автор
  h += '<div class="fp first"><img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' +
    '<div class="sk" style="position:absolute;left:44pt;top:62pt">ПЕРСОНАЛЬНЫЙ ПРОГНОЗ ПО СФЕРЕ <span class="kl" style="width:150pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
    '<div class="big" style="position:absolute;left:40pt;top:100pt;font-size:' + (NAME.length > 9 ? 54 : 76) + 'pt">' + e(NAME.toUpperCase() || 'ВАШ ГОД') + '</div>' +
    '<div class="it" style="position:absolute;left:44pt;top:196pt;font-size:36pt">' + e(L.title) + ' 2027</div>' +
    '<div style="position:absolute;left:44pt;top:256pt;width:196pt;height:1px;background:#8E7A63"></div>' +
    '<div style="position:absolute;left:44pt;top:272pt;font-size:13pt;color:#E7E0D4;font-weight:300">' + e(META) + '</div>' +
    '<div style="position:absolute;left:44pt;top:312pt"><span class="pillc">Оксана · астролог</span></div>' +
    '<div class="ring" style="left:205pt;top:330pt;width:380pt;height:380pt"></div><div class="archl" style="left:237pt;top:362pt;width:318pt;height:420pt"></div>' +
    '<div class="arch" style="left:247pt;top:372pt;width:298pt;height:400pt"><img src="img/pdf/p1_12.jpg"></div><div class="handle">@oksmirnova.astrolog</div></div>';
  h += '<div class="fp"><img class="lv1" src="img/pdf/p1_4.png"><div class="ring" style="left:4pt;top:12pt;width:360pt;height:360pt"></div><div class="archl" style="left:36pt;top:52pt;width:298pt;height:432pt"></div>' +
    '<div class="arch" style="left:46pt;top:62pt;width:278pt;height:412pt"><img src="img/pdf/p2_24.jpg"></div>' +
    '<div class="sk" style="position:absolute;left:44pt;top:520pt">АВТОР ПРОГНОЗА <span class="kl" style="width:200pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
    '<div class="big" style="position:absolute;left:42pt;top:550pt;font-size:52pt">ОКСАНА<br>СМИРНОВА</div><div class="it" style="position:absolute;left:44pt;top:672pt;font-size:40pt">астролог</div>' +
    '<div style="position:absolute;left:44pt;top:728pt;width:196pt;height:1px;background:#8E7A63"></div><img src="img/pdf/p2_25.png" style="position:absolute;left:44pt;top:740pt;width:168pt"><div class="handle">@oksmirnova.astrolog</div></div>';
  // содержание и навигация по периодам
  h += '<div><div class="kick">НАВИГАЦИЯ ПО ПРОГНОЗУ <span class="kl" style="width:200pt"></span></div><h2 style="font-size:40pt">СОДЕРЖАНИЕ</h2><img class="orn" src="img/pdf/p2_25.png">' +
    TOCL.map(function (x) { return '<div class="toc"><span>' + e(x[0]) + '</span><span class="pn">' + pg(x[1]) + '</span></div>'; }).join('') + '</div>';
  if (O.per.length) h += '<div class="newp"><div class="kick">НАВИГАЦИЯ ПО ПРОГНОЗУ <span class="kl" style="width:200pt"></span></div><h2 style="font-size:40pt">ПЕРИОДЫ ГОДА</h2><img class="orn" src="img/pdf/p2_25.png">' +
    (GOOD.length ? '<h3>Самые благоприятные периоды года</h3>' + nav(GOOD, '') : '') + (DUAL.length ? '<h3>Дуальные периоды года</h3>' + nav(DUAL, 'd') : '') + (HARD.length ? '<h3>Самые напряжённые периоды года</h3>' + nav(HARD, 'h') : '') + '</div>';
  // вопросы
  h += '<div class="newp">' + mk('qa') + head('ВАШИ ВОПРОСЫ', 'ВОПРОСЫ, КОТОРЫЕ МОГУТ ВАС ВОЛНОВАТЬ') + '<p>Выберите самый близкий Вам. <b>Почему так, Вы увидите дальше:</b> в разборе сферы и в периодах года ↓</p>' +
    qa.map(function (x) { return '<h3 class="q">«' + e(x[0]) + '»</h3><p>' + e(x[1]) + '</p>'; }).join('') + '</div>';
  // обзор сферы
  h += '<div class="newp">' + mk('over') + head('ПРОГНОЗ ПО СФЕРЕ', TT) + '<div class="quote">' + e(q1) + '</div>' + over.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
    (q2 ? '<div class="quote">' + e(q2) + '</div>' : '') + (evs.length ? '<h3>В целом в этой сфере возможны</h3><ul class="st">' + evs.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
  // соляр: общий прогноз на год и по выбранной сфере
  var sunH = S.H(S.P.Sun), solIn = PL10.filter(function (b) { return s.h.indexOf(S.H(S.P[b])) >= 0; });
  var scSign = sgn(S.C[main - 1]), srul = RULER[scSign], srulH = S.H(S.P[srul]);
  h += '<div class="newp">' + mk('sol') + head('ДОПОЛНЕНИЕ · СОЛЯР', 'СОЛЯР: ОБЩИЙ ФОН И ' + L.title.toUpperCase()) +
    '<p class="also" style="margin:0 0 12pt">Ваш соляр включается <b>' + e(fmtDT(S.date, city[3])) + '</b> и действует 365 дней, до следующего дня рождения</p>' +
    '<h3>Общий фон года: Асцендент соляра ' + SIGN_IN[S.asc] + '</h3>' +
    (ASC_TXT[S.asc] || []).map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
    '<h3>Главный фокус года: Солнце соляра в ' + sunH + ' доме</h3>' +
    ((PL_SOL.Sun && PL_SOL.Sun[sunH]) ? PL_SOL.Sun[sunH].p.slice(0, 3).map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') : '');
  if (solIn.length) {
    solIn.forEach(function (b) {
      var hh = S.H(S.P[b]), x = (PL_SOL[b] || {})[hh];
      if (!x) return;
      h += '<h3>' + PNR[b] + ' в ' + hh + ' доме соляра</h3>' +
        x.p.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
        (x.r && x.r.length ? '<h3>Рекомендации по соляру</h3><ul class="st">' + x.r.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' : '');
    });
  } else {
    var xr = (PL_SOL[srul] || {})[srulH];
    h += '<h3>Главный дом сферы в соляре (' + main + ' дом) ' + SIGN_IN[scSign] + '</h3>' +
      '<p>Планет соляра прямо в ' + s.h.join(' и ') + ' доме в этом году нет. Главный акцент сферы задаёт управитель ' + main + ' дома соляра - ' + PNR[srul] + ', который стоит ' + SIGN_IN[sgn(S.P[srul])] + ' в ' + srulH + ' доме соляра</p>' +
      (xr ? xr.p.map(function (t) { return '<p>' + e(t) + '</p>'; }).join('') +
        (xr.r && xr.r.length ? '<h3>Рекомендации по соляру</h3><ul class="st">' + xr.r.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>' : '') : '');
  }
  h += '<div class="quote">Соляр показывает общую картину и задачи вашего личного года. Дальше смотрите точные даты периодов (транзиты), когда действовать, а когда подстраховаться</div></div>';
  // периоды
  if (GOOD.length) h += divider('САМЫЕ<br>БЛАГОПРИЯТНЫЕ', 'p107_799.jpg', 'good') + GOOD.map(function (g, i) { return period(g, i, 'ok'); }).join('');
  if (DUAL.length) h += '<div class="newp">' + mk('dual') + '<p style="font-size:12.5pt;color:#B9B2A6">Дуальные периоды несут и шанс, и проверку: многое зависит от того, как Вы их используете</p>' + DUAL.map(function (g, i) { return period(g, i, 'du'); }).join('') + '</div>';
  if (HARD.length) h += divider('САМЫЕ<br>НАПРЯЖЁННЫЕ', 'p135_926.jpg', 'hard') + HARD.map(function (g, i) { return period(g, i, 'bad'); }).join('');
  // короткие дни Марса
  if (M.length) h += '<div class="newp">' + mk('short') + head('КОРОТКИЕ ПЕРИОДЫ', 'КОРОТКИЕ АКТИВНЫЕ ДНИ') + '<p>Марс проходит по важным точкам Вашей карты быстро, за несколько дней. Эти дни удобно использовать как ориентир: когда действовать, а когда переждать</p>' +
    M.map(function (m) { return '<div class="card"><div class="t">Марс ' + ASY[m.a] + ' ' + e(tgName(m.k, m.why)) + '</div><div class="dp ' + (m.tone === 'bad' ? 'h' : '') + '">' + CAL + (m.s === m.e ? dmy(m.s) : dmy(m.s).slice(0, 5) + ' - ' + dmy(m.e)) + '</div><p style="margin:10pt 0 0">' + e(MTXT[m.tone]) + '</p></div>'; }).join('') + '</div>';
  // компенсаторика
  h += '<div class="newp">' + mk('komp') + head('ЧТО ДЕЛАТЬ', 'КОМПЕНСАТОРИКА В ЭТОЙ СФЕРЕ') +
    '<p>Компенсаторика смягчает напряжённые проявления планет через осознанные действия. Это не гарантия отсутствия сложностей, но регулярные шаги помогают пройти трудные периоды спокойнее и взять максимум из благоприятных</p>' +
    '<div class="recs">' + L.komp.map(function (k, i) { return '<div class="r"><span class="n">' + pad(i + 1) + '</span><div><b>' + e(k[0]) + '.</b> ' + e(k[1]) + '</div></div>'; }).join('') + '</div>' +
    '<div class="quote" style="margin-top:18pt">Прогноз показывает тенденции и периоды, а не приговор. Благоприятные периоды используйте для действий, напряжённые для подготовки и пересмотра</div>' +
    '<div class="quote">Как все сферы связаны между собой именно у Вас, я разбираю лично в персональном прогнозе на 2027 год</div></div>';
  // задняя обложка
  h += '<div class="fp"><img class="lv1" src="img/pdf/p1_4.png"><img class="lv2" src="img/pdf/p1_7.png">' +
    '<div class="sk" style="position:absolute;left:44pt;top:200pt">ПЕРСОНАЛЬНЫЙ ПРОГНОЗ ПО СФЕРЕ <span class="kl" style="width:150pt"></span><span style="color:#F1EADF;font-size:14pt">✦</span></div>' +
    '<div class="big" style="position:absolute;left:40pt;top:232pt;font-size:' + (NAME.length > 9 ? 46 : 62) + 'pt">' + e(NAME.toUpperCase() || '2027') + '</div><div class="it" style="position:absolute;left:44pt;top:312pt;font-size:32pt">' + e(L.title) + ' 2027</div>' +
    '<div style="position:absolute;left:44pt;top:364pt;width:196pt;height:1px;background:#8E7A63"></div><img src="img/pdf/p2_25.png" style="position:absolute;left:44pt;top:378pt;width:168pt">' +
    '<div class="sk" style="position:absolute;left:44pt;top:452pt">ОКСАНА · АСТРОЛОГ</div><div style="position:absolute;left:44pt;top:478pt"><span class="pillc">@oksmirnova.astrolog</span></div>' +
    '<img src="img/pdf/p170_1060.png" style="position:absolute;right:0;bottom:0;width:280pt"></div>';

  var st = document.createElement('style');
  st.textContent = '@page{@top-left{content:"' + SPACED.replace(/"/g, '') + '";font-family:Arial,sans-serif;font-size:7pt;color:#D9B58F;vertical-align:bottom;padding-bottom:22pt}}@page full{@top-left{content:none}}';
  document.head.appendChild(st);
  document.getElementById('res').innerHTML = h;
  document.body.classList.add('ready');
})();
