// «التقرير التنفيذي للحملات» — تبويب تالت في تقرير المسوقين (موافقة المالك 14/12 07:50)
// مصدر واحد: نفس بيانات «أداء الحملات» (ext.campaigns من portalMos — مبنية كل ساعة من Meta + الإسناد). مفيش نداء جديد لـMeta ولا حسبة تانية للطلبات.
// القواعد: الناقص «غير متاح» مش صفر • مفيش نسبة طلبات بالتخمين • المؤكد مؤشر لوحده ومش جوه شريط الحالات • مفيش حدود تكلفة ثابتة: المقارنة بوسيط الحملات المؤهلة في نفس العرض.
(function () {
  'use strict';

  var st = document.createElement('style'); st.id = 'cxr-css'; st.textContent = [
    ':root{--cx-open:#6b68d9;--cx-ret:#c88a12}html.dark{--cx-open:#8f8cf0;--cx-ret:#f2b84b}',
    '.cx h2{font-family:inherit;margin:0;font-size:21px}.cx-hd{display:flex;align-items:center;gap:12px;margin:4px 0 10px}',
    '.cx-sub{color:var(--muted);font-size:12px}.cx-na{color:var(--muted);font-size:12px}',
    '.cx-fr{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;font-size:13px;color:var(--muted);margin:6px 0}.cx-fr b{color:var(--ink)}',
    '.cx-warn{background:var(--gold-soft);border:1px solid var(--line);color:var(--gold-text);border-radius:10px;padding:8px 12px;font-size:13px;margin:6px 0}',
    '.cx-note{color:var(--muted);font-size:12px;margin:6px 0}',
    '.cx-f{display:flex;flex-direction:column;gap:8px;margin:10px 0}.cx-f>div{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
    '.cx-ch{min-height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}.cx-ch.on{background:var(--primary);color:var(--primary-ink);border-color:var(--primary)}.cx-ch[disabled]{opacity:.45;cursor:not-allowed}',
    '.cx-sep{width:1px;height:22px;background:var(--line);margin:0 4px}.cx-sel{font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center}.cx-sel select{min-height:36px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;padding:0 8px}',
    '.cx-ks{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;margin:10px 0}.cx-ks4{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.cx-k{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;border-top:3px solid var(--line)}.cx-k .l{font-size:12.5px;color:var(--muted)}.cx-k .v{font-size:24px;font-weight:700;margin:2px 0}.cx-k .n{font-size:11.5px;color:var(--muted)}',
    '.cx-k.gold{border-top-color:var(--gold)}.cx-k.pr{border-top-color:var(--cx-open)}.cx-k.teal{border-top-color:var(--teal)}.cx-k.teal .v{color:var(--teal)}.cx-k.red{border-top-color:var(--red)}.cx-k.red .v{color:var(--red)}.cx-k.amb{border-top-color:var(--cx-ret)}.cx-k.amb .v{color:var(--cx-ret)}',
    '.cx-h{font-size:16px;margin:18px 0 8px}.cx-h small{font-weight:400;color:var(--muted);font-size:12px;margin-inline-start:8px}',
    '.cx-tw{overflow-x:auto;border:1px solid var(--line);border-radius:14px;background:var(--surface)}',
    '.cx-t{width:100%;border-collapse:collapse;font-size:13px}.cx-t th{background:var(--sunken);color:var(--muted);font-weight:600;font-size:12px;padding:9px 8px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--line)}',
    '.cx-t td.cx-nm{white-space:normal;min-width:170px;max-width:240px}.cx-t{font-size:12.5px}.cx-t td{padding:7px 6px;border-bottom:1px solid var(--line);white-space:nowrap;vertical-align:middle}.cx-t .a{text-align:left}.cx-c{cursor:pointer}.cx-c:hover td{background:var(--sunken)}',
    '.cx-as td{background:color-mix(in srgb,var(--sunken) 55%,transparent);cursor:pointer;font-size:12.5px}.cx-ad td{font-size:12px;color:var(--muted)}.cx-in{padding-inline-start:22px!important}.cx-in2{padding-inline-start:40px!important}',
    '.cx-tot td{background:var(--sunken);font-weight:700}.cx-tg{color:var(--muted);font-size:11px}',
    '.cx-bar{display:flex;width:96px;height:8px;border-radius:5px;overflow:hidden;background:var(--sunken)}.cx-bar i{display:block;height:100%}.cx-dot{display:inline-block;width:9px;height:9px;border-radius:3px;margin:0 3px}',
    '.cx-g{color:var(--teal);font-weight:700}.cx-b{color:var(--red);font-weight:700}.cx-m{color:var(--cx-ret);font-weight:700}',
    '.cx-chip{display:inline-block;font-size:11.5px;font-weight:600;padding:2px 9px;border-radius:20px}.cx-chip.on{background:var(--teal-soft);color:var(--teal)}.cx-chip.off{background:var(--sunken);color:var(--muted)}',
    '.cx-cf{font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:8px;cursor:help}.cx-cf-h{background:var(--teal-soft);color:var(--teal)}.cx-cf-m{background:var(--gold-soft);color:var(--gold-text)}.cx-cf-l{background:var(--sunken);color:var(--muted)}',
    '.cx-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cx-g2{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.cx-box{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 16px}.cx-box h4{margin:0 0 6px;font-size:14.5px}.cx-box ul{margin:0;padding-inline-start:18px;font-size:13px}.cx-box li{margin:5px 0;line-height:1.55}',
    '.cx-box.g h4{color:var(--teal)}.cx-box.r h4{color:var(--red)}.cx-box.a h4{color:var(--cx-ret)}.cx-cand{margin-top:10px}.cx-cand td{white-space:normal;min-width:110px}',
    '@media (max-width:900px){.cx-ks{grid-template-columns:repeat(2,minmax(0,1fr))}.cx-ks4{grid-template-columns:repeat(2,minmax(0,1fr))}.cx-g3,.cx-g2{grid-template-columns:1fr}.cx-k .v{font-size:20px}}',
    '@media print{.cx-tw{overflow:visible}.cx-t{font-size:10px}.cx-t td,.cx-t th{padding:4px}.cx-bar{width:80px}}'
  ].join('\n'); (document.head || document.documentElement).appendChild(st);
  var S = { per: 'mtd', mk: 'all', run: 'all', prod: 'all', sort: 'sp', open: {}, openAs: {} };
  var PER = [['today', 'النهارده'], ['yd', 'أمس'], ['wk', 'الأسبوع الحالي (من السبت)'], ['d7', 'آخر 7 أيام'], ['d30', 'آخر 30 يوم'], ['mtd', 'الشهر الحالي'], ['pm', 'الشهر السابق']];
  var NA_PER = [['d3', 'آخر 3 أيام'], ['d14', 'آخر 14 يوم'], ['cu', 'فترة مخصصة']];
  var SORT = [['sp', 'الصرف'], ['reg', 'الطلبات'], ['cReg', 'تكلفة الطلب الحقيقي'], ['cDl', 'تكلفة المسلّم'], ['dl', 'المسلّم'], ['cxr', 'نسبة الإلغاء']];
  var MIN_CONF = 10; // أقل عينة للتصنيف (أفضل/أسوأ) — أقل من كده «عينة صغيرة» مش «سيئة»
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var num = function (v) { return v == null || !isFinite(v) ? null : Number(v); };
  var f0 = function (v) { return v == null ? '<span class="cx-na">غير متاح</span>' : '<span class="num">' + Math.round(v).toLocaleString('en-US') + '</span>'; };
  var pc = function (a, b) { return b ? Math.round(a / b * 1000) / 10 : null; };
  var div = function (a, b) { return a == null || !b ? null : a / b; };
  var perL = function (k) { var p = PER.filter(function (x) { return x[0] === k; })[0]; return p ? p[1] : k; };

  function W(x, per) { // مؤشرات نافذة واحدة بنفس تعريفات المالك
    var w = x && (x[per] || (x.w && x.w[per])) || null; if (!w) return null;
    var sp = w.ss === 'reported' || w.sp != null ? num(w.sp) : null, reg = w.reg || 0, conf = w.conf || 0, dl = w.dl || 0, cx = w.cx || 0, ret = w.ret || 0, op = w.op || 0;
    var proven = w.av != null ? (w.av || 0) + (w.co || 0) : null;
    return { sp: sp, ss: w.ss, reg: reg, conf: conf, dl: dl, cx: cx, ret: ret, op: op, av: w.av, co: w.co, inf: w.inf,
      cReg: div(sp, reg), cConf: div(sp, conf), cNc: div(sp, reg - cx), cDl: div(sp, dl), prov: op > 0, // تكلفة المسلّم مبدئية طول ما فيه مفتوح
      provenPct: proven == null ? null : pc(proven, conf), cxr: pc(cx + ret, reg) };
  }
  function conf_(c, w) { // مستوى الثقة في البيانات
    if (!w) return ['منخفضة', 'مفيش بيانات للفترة'];
    var why = []; if (c.accOk === false) why.push('الحساب مش متقري'); if (w.sp == null) why.push('الصرف غير متاح');
    if (w.conf < 5) why.push('عينة صغيرة (' + w.conf + ' مؤكد)'); if (w.provenPct != null && w.provenPct < 20) why.push('الإسناد المثبت ' + w.provenPct + '% بس');
    if (w.op > 0 && w.op >= w.dl) why.push('المفتوح ' + w.op + ' ≥ المسلّم');
    if (!why.length && w.provenPct != null && w.provenPct >= 50 && w.conf >= MIN_CONF) return ['عالية', 'الصرف مقروء • الإسناد المثبت ' + w.provenPct + '% • ' + w.conf + ' مؤكد'];
    return [why.length >= 2 || c.accOk === false || w.sp == null || (w.provenPct != null && w.provenPct < 20) || w.conf < 5 ? 'منخفضة' : 'متوسطة', why.join(' • ') || 'الإسناد المثبت أقل من 50%'];
  }
  var EV = { PURCHASE: 'شراء (Purchase)', CONTACT: 'تواصل', LISTING_INTERACTION: 'تفاعل مع القائمة', ADD_TO_CART: 'إضافة للسلة' };
  var evL = function (s) { if (!s) return 'غير متاح من Meta'; return String(s).split('،').map(function (x) { return EV[x] || x; }).join(' + '); };
  var stL = function (s) { return s === 'ACTIVE' ? '<span class="cx-chip on">شغالة</span>' : s === 'PAUSED' ? '<span class="cx-chip off">موقوفة</span>' : '<span class="cx-chip off">' + esc(s === 'WITH_ISSUES' ? 'فيها مشكلة' : s || 'غير معروفة') + '</span>'; };
  var budL = function (b) { if (!b) return '<span class="cx-na">غير متاح</span>'; var d = num(b.d), l = num(b.l); if (!d && !l && b.t === 'ABO') return '<span class="cx-sub">على مستوى المجموعات</span>'; return (d ? '<span class="num">' + Math.round(d).toLocaleString('en-US') + '</span>/يوم' : l ? '<span class="num">' + Math.round(l).toLocaleString('en-US') + '</span> إجمالي' : '<span class="cx-na">غير متاح</span>') + (b.t ? ' <span class="cx-sub">' + esc(b.t) + '</span>' : ''); };
  function bar(w) { if (!w || !w.reg) return '<span class="cx-na">—</span>'; var t = w.reg, s = function (n, c) { return n ? '<i style="width:' + (n / t * 100).toFixed(2) + '%;background:' + c + '"></i>' : ''; };
    return '<span class="cx-bar" title="مسلّم ' + w.dl + ' • مفتوح ' + w.op + ' • ملغي ' + w.cx + ' • مرتجع ' + w.ret + '">' + s(w.dl, 'var(--teal)') + s(w.op, 'var(--cx-open)') + s(w.cx, 'var(--red)') + s(w.ret, 'var(--cx-ret)') + '</span>'; }
  function cost(v, w, key, med) { if (v == null) return '<span class="cx-na">—</span>'; var cls = med && med[key] ? (v <= med[key] * 0.8 ? 'cx-g' : v >= med[key] * 1.3 ? 'cx-b' : 'cx-m') : '';
    return '<span class="num ' + cls + '">' + Math.round(v).toLocaleString('en-US') + '</span>' + (key === 'cDl' && w.prov ? '<span class="cx-sub" title="فيه طلبات مفتوحة — الرقم هينزل"> مبدئي</span>' : ''); }
  function median(a) { a = a.filter(function (x) { return x != null; }).sort(function (x, y) { return x - y; }); if (!a.length) return null; var m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }

  function model(data) {
    var M = data.meta || {}, C = (data.C || []).slice();
    var pool = C.filter(function (c) { return (S.mk === 'all' || c.mk === S.mk) && (S.prod === 'all' || c.prod === S.prod) && (S.run === 'all' || c.st === S.run); })
      .map(function (c) { return { c: c, w: W(c, S.per), p: W(c, 'p7'), d7: W(c, 'd7') }; })
      .filter(function (r) { return r.w && (r.w.sp || r.w.reg) || (S.run !== 'all' && r.c.st === S.run && r.c.st === 'ACTIVE'); });
    var T = { sp: 0, spNa: 0, reg: 0, conf: 0, dl: 0, cx: 0, ret: 0, op: 0, av: 0, co: 0, inf: 0 };
    pool.forEach(function (r) { var w = r.w; if (!w) return; if (w.sp == null) T.spNa++; else T.sp += w.sp; ['reg', 'conf', 'dl', 'cx', 'ret', 'op'].forEach(function (k) { T[k] += w[k]; }); T.av += w.av || 0; T.co += w.co || 0; T.inf += w.inf || 0; });
    var elig = pool.filter(function (r) { return r.w && r.w.conf >= MIN_CONF && r.w.sp != null; });
    var med = { cReg: median(elig.map(function (r) { return r.w.cReg; })), cConf: median(elig.map(function (r) { return r.w.cConf; })), cNc: median(elig.map(function (r) { return r.w.cNc; })), cDl: median(elig.map(function (r) { return r.w.cDl; })), cxr: median(elig.map(function (r) { return r.w.cxr; })) };
    var accMiss = (M.accounts || []).filter(function (a) { return !a.spendSync; });
    return { M: M, pool: pool, T: T, elig: elig, med: med, accMiss: accMiss };
  }

  function insights(m) { // الخلاصة كلها بتتولد من البيانات — مفيش نص أو رقم ثابت
    var E = m.elig, med = m.med, best = [], worst = [], cand = [], f = function (v) { return v == null ? 'غير متاح' : Math.round(v).toLocaleString('en-US'); };
    var by = function (k, dir) { return E.filter(function (r) { return r.w[k] != null; }).slice().sort(function (a, b) { return dir * (a.w[k] - b.w[k]); }); };
    var b1 = by('cReg', 1)[0], b2 = by('cConf', 1)[0], b3 = by('cDl', 1)[0], vol = m.pool.slice().sort(function (a, b) { return (b.w ? b.w.reg : 0) - (a.w ? a.w.reg : 0); })[0];
    if (b1) best.push(['أرخص طلب حقيقي', b1, 'تكلفة ' + f(b1.w.cReg) + ' مقابل وسيط ' + f(med.cReg)]);
    if (b2 && b2 !== b1) best.push(['أرخص طلب مؤكد', b2, 'تكلفة ' + f(b2.w.cConf) + ' مقابل وسيط ' + f(med.cConf)]);
    if (b3) best.push(['أرخص مسلّم', b3, 'تكلفة ' + f(b3.w.cDl) + (b3.w.prov ? ' (مبدئي — ' + b3.w.op + ' مفتوح)' : '')]);
    if (vol && vol.w && vol.w.reg) best.push(['أكبر حجم طلبات', vol, vol.w.reg + ' طلب']);
    ['كريم', 'عساف'].forEach(function (mk) { var r = by('cConf', 1).filter(function (x) { return x.c.mk === mk; })[0]; if (r) best.push(['الأفضل عند ' + mk, r, 'تكلفة المؤكد ' + f(r.w.cConf)]); });
    var prods = {}; E.forEach(function (r) { if (r.c.prod && r.c.prodConf !== 'منخفضة') (prods[r.c.prod] = prods[r.c.prod] || []).push(r); });
    Object.keys(prods).forEach(function (p) { if (prods[p].length < 2) return; var r = prods[p].slice().sort(function (a, b) { return (a.w.cConf || 1e9) - (b.w.cConf || 1e9); })[0]; best.push(['الأفضل لمنتج ' + p, r, 'تكلفة المؤكد ' + f(r.w.cConf)]); });
    var trend = function (r) { return r.d7 && r.p && r.d7.cConf != null && r.p.cConf != null && r.d7.conf >= 5 && r.p.conf >= 5 ? Math.round((r.d7.cConf / r.p.cConf - 1) * 100) : null; };
    m.pool.forEach(function (r) { var t = trend(r); if (t != null && t <= -20) best.push(['أداؤها بيتحسن', r, 'تكلفة المؤكد آخر 7 أيام ' + f(r.d7.cConf) + ' مقابل ' + f(r.p.cConf) + ' الأسبوع اللي قبله (' + t + '%)']); if (t != null && t >= 25) worst.push(['أداؤها بيتراجع', r, 'تكلفة المؤكد آخر 7 أيام ' + f(r.d7.cConf) + ' مقابل ' + f(r.p.cConf) + ' (+' + t + '%)']); });
    E.forEach(function (r) { if (med.cConf && r.w.cConf >= med.cConf * 1.5) worst.push(['تكلفة عالية', r, 'تكلفة المؤكد ' + f(r.w.cConf) + ' = ' + (r.w.cConf / med.cConf).toFixed(1) + '× الوسيط']); });
    m.pool.forEach(function (r) { var w = r.w; if (w && w.sp != null && med.cConf && w.sp >= med.cConf * 2 && w.conf === 0 && !isNew(r.c)) worst.push(['صرف من غير نتيجة', r, 'صرف ' + f(w.sp) + ' (أكتر من ضعف وسيط تكلفة المؤكد) و0 مؤكد']); });
    E.forEach(function (r) { if (med.cxr != null && r.w.cxr != null && r.w.reg >= MIN_CONF && r.w.cxr >= Math.max(med.cxr * 1.5, med.cxr + 10)) worst.push(['إلغاء ومرتجع عالي', r, 'الملغي + المرتجع ' + r.w.cxr + '% مقابل وسيط ' + med.cxr + '%']); });
    // مرشحة: مراجعة/إيقاف للمراجعة/توسع — توصية بس، والقرار في نظام القرارات
    var seen = {};
    worst.forEach(function (x) { var r = x[1]; if (seen[r.c.id] || r.c.st !== 'ACTIVE') return; seen[r.c.id] = 1; var cf = conf_(r.c, r.w);
      cand.push({ r: r, act: x[0] === 'صرف من غير نتيجة' && cf[0] !== 'منخفضة' ? 'إيقاف للمراجعة' : 'مراجعة', why: x[0], nums: x[2], conf: cf[0], miss: missing(r) }); });
    E.forEach(function (r) { var t = trend(r); if (seen[r.c.id] || r.c.st !== 'ACTIVE' || !med.cConf || r.w.cConf > med.cConf * 0.8 || r.w.conf < MIN_CONF * 2) return; var cf = conf_(r.c, r.w); if (cf[0] === 'منخفضة') return; seen[r.c.id] = 1;
      cand.push({ r: r, act: 'توسع (للمراجعة)', why: 'تكلفة أقل من الوسيط بحجم كافي' + (t != null && t > 0 ? ' — بس بتتراجع' : ''), nums: 'تكلفة المؤكد ' + f(r.w.cConf) + ' • ' + r.w.conf + ' مؤكد', conf: cf[0], miss: missing(r) }); });
    m.pool.forEach(function (r) { if (r.w && r.c.st === 'ACTIVE' && (r.w.conf < MIN_CONF || isNew(r.c)) && !seen[r.c.id] && (r.w.sp || 0) > 0) { seen[r.c.id] = 1; cand.push({ r: r, act: 'متابعة — مفيش حكم', why: isNew(r.c) ? 'حملة جديدة' : 'عينة صغيرة', nums: (r.w.sp == null ? 'الصرف غير متاح' : 'صرف ' + f(r.w.sp)) + ' • ' + r.w.conf + ' مؤكد', conf: 'منخفضة', miss: missing(r) }); } });
    return { best: best, worst: worst, cand: cand };
  }
  function isNew(c) { var t = Date.now() - Date.parse((c.first || c.created || '1970-01-01') + 'T00:00:00+02:00'); return t < 3 * 864e5; }
  function missing(r) { var a = []; if (r.w && r.w.op) a.push(r.w.op + ' طلب مفتوح'); if (r.w && r.w.provenPct != null && r.w.provenPct < 50) a.push('الإسناد المثبت ' + r.w.provenPct + '%'); if (r.c.accOk === false) a.push('الحساب مش متقري'); if (r.w && r.w.sp == null) a.push('الصرف غير متاح'); return a.join(' • ') || '—'; }

  function rowCells(x, w, med, kind) {
    var cf = kind === 'c' ? conf_(x, w) : null;
    return '<td class="a">' + (w ? f0(w.sp) : '<span class="cx-na">—</span>') + '</td>' + ['reg', 'conf', 'dl', 'cx', 'ret', 'op'].map(function (k) { return '<td class="a num">' + (w ? w[k] : '—') + '</td>'; }).join('')
      + '<td>' + bar(w) + '</td>' + ['cReg', 'cConf', 'cNc', 'cDl'].map(function (k) { return '<td class="a">' + (w ? cost(w[k], w, k, med) : '—') + '</td>'; }).join('')
      + '<td class="a">' + (kind === 'c' ? (w && w.provenPct != null ? '<span class="num">' + w.provenPct + '%</span>' : '<span class="cx-na">—</span>') : '<span class="cx-sub">—</span>') + '</td>'
      + '<td>' + (cf ? '<span class="cx-cf cx-cf-' + (cf[0] === 'عالية' ? 'h' : cf[0] === 'متوسطة' ? 'm' : 'l') + '" title="' + esc(cf[1]) + '">' + cf[0] + '</span>' : '') + '</td>';
  }
  function table(m) {
    var key = S.sort, L = m.pool.slice().sort(function (a, b) { var va = a.w ? (key === 'sp' ? a.w.sp : a.w[key]) : null, vb = b.w ? (key === 'sp' ? b.w.sp : b.w[key]) : null;
      var asc = key === 'cReg' || key === 'cDl'; if (va == null && vb == null) return 0; if (va == null) return 1; if (vb == null) return -1; return asc ? va - vb : vb - va; });
    var h = '<div class="cx-tw"><table class="cx-t"><thead><tr><th>المسوق</th><th>الحملة</th><th>الحالة</th><th class="a">الميزانية</th><th class="a">الصرف</th><th class="a">طلبات</th><th class="a">مؤكد</th><th class="a">مسلّم</th><th class="a">ملغي</th><th class="a">مرتجع</th><th class="a">مفتوح</th><th>توزيع الحالات</th><th class="a">تكلفة<br>الحقيقي</th><th class="a">تكلفة<br>المؤكد</th><th class="a">تكلفة<br>غير الملغي</th><th class="a">تكلفة<br>المسلّم</th><th class="a">مثبت</th><th>الثقة</th></tr></thead><tbody>';
    L.forEach(function (r) { var c = r.c, op = !!S.open[c.id];
      h += '<tr class="cx-c" data-cx="c:' + esc(c.id) + '"><td class="cx-sub">' + esc(c.mk) + '</td><td class="cx-nm"><span class="cx-tg">' + (op ? '▾' : '▸') + '</span> <bdi>' + esc(c.n) + '</bdi>' + '<div class="cx-sub">' + (c.prod ? esc(c.prod) + ' • ' : '') + 'التحسين: ' + esc(evL(c.optEv)) + '</div></td><td>' + stL(c.st) + '</td><td class="a">' + budL(c.bud) + '</td>' + rowCells(c, r.w, m.med, 'c') + '</tr>';
      if (op) (c.AS || []).forEach(function (a) { var w = W(a, S.per); if (!w || !(w.sp || w.reg)) return; var oa = !!S.openAs[a.id], ev = a.m && a.m.ev;
        h += '<tr class="cx-as" data-cx="a:' + esc(a.id) + '"><td></td><td class="cx-in cx-nm"><span class="cx-tg">' + (oa ? '▾' : '▸') + '</span> مجموعة: <bdi>' + esc(a.n) + '</bdi></td><td>' + stL(a.st) + '</td><td class="cx-sub" title="' + esc(ev && ev.src || '') + '">' + esc(ev ? ev.l : 'غير متاح من Meta') + '</td><td class="a">' + budL(a.bud) + '</td>' + rowCells(a, w, m.med, 'a') + '</tr>';
        if (oa) (a.ads || []).forEach(function (d) { var wd = W(d, S.per); if (!wd || !(wd.sp || wd.reg)) return;
          h += '<tr class="cx-ad"><td></td><td class="cx-in2 cx-nm">إعلان: <bdi>' + esc(d.n) + '</bdi></td><td>' + stL(d.st) + '</td><td></td>' + rowCells(d, wd, m.med, 'd') + '</tr>'; }); }); });
    var T = m.T;
    h += '<tr class="cx-tot"><td></td><td>الإجمالي (' + L.length + ' حملة)</td><td></td><td></td><td class="a">' + f0(T.sp) + (T.spNa ? '<div class="cx-sub">+ ' + T.spNa + ' حملة صرفها غير متاح</div>' : '') + '</td>' + ['reg', 'conf', 'dl', 'cx', 'ret', 'op'].map(function (k) { return '<td class="a num">' + T[k] + '</td>'; }).join('') + '<td></td>'
      + [[T.reg], [T.conf], [T.reg - T.cx], [T.dl]].map(function (d) { return '<td class="a">' + f0(div(T.sp, d[0])) + '</td>'; }).join('') + '<td class="a">' + (T.conf ? '<span class="num">' + pc(T.av + T.co, T.conf) + '%</span>' : '—') + '</td><td></td></tr>';
    return h + '</tbody></table></div>';
  }
  function kpis(m) {
    var T = m.T, k = function (l, v, n, cls) { return '<div class="cx-k ' + (cls || '') + '"><div class="l">' + l + '</div><div class="v">' + v + '</div><div class="n">' + (n || '') + '</div></div>'; };
    var p = function (n) { return T.reg ? '<span class="num">' + pc(n, T.reg) + '%</span> من الطلبات' : ''; };
    return '<div class="cx-ks">' + k('الصرف الإعلاني', f0(T.sp), m.accMiss.length ? 'حد أدنى — ' + m.accMiss.length + ' حساب مش متقري صرفه' : 'جنيه', 'gold')
      + k('الطلبات الحقيقية', f0(T.reg), 'من الإسناد، مش من Meta', 'pr') + k('المؤكدة', f0(T.conf), p(T.conf) + ' (مؤشر لوحده)', 'pr')
      + k('المسلّمة', f0(T.dl), p(T.dl), 'teal') + k('الملغاة', f0(T.cx), p(T.cx), 'red') + k('المرتجعة', f0(T.ret), p(T.ret), 'amb') + k('لسه مفتوحة', f0(T.op), p(T.op), 'pr') + '</div>'
      + '<div class="cx-ks cx-ks4">' + k('تكلفة الطلب الحقيقي', f0(div(T.sp, T.reg)), 'الصرف ÷ الطلبات') + k('تكلفة الطلب المؤكد', f0(div(T.sp, T.conf)), 'الصرف ÷ المؤكد')
      + k('تكلفة الطلب غير الملغي', f0(div(T.sp, T.reg - T.cx)), 'الصرف ÷ (الطلبات − الملغي)') + k('تكلفة الطلب المسلّم', f0(div(T.sp, T.dl)), T.op ? 'مبدئي — ' + T.op + ' طلب مفتوح' : 'الصرف ÷ المسلّم') + '</div>';
  }
  function filters(m, data) {
    var chip = function (g, k, l, on, dis, title) { return '<button type="button" class="cx-ch' + (on ? ' on' : '') + '"' + (dis ? ' disabled title="' + esc(title) + '"' : ' data-cx="' + g + ':' + esc(k) + '"') + '>' + esc(l) + '</button>'; };
    var prods = {}; (data.C || []).forEach(function (c) { if (c.prod) prods[c.prod] = 1; });
    return '<div class="cx-f noprint"><div>' + PER.map(function (p) { return chip('per', p[0], p[1], S.per === p[0]); }).join('') + NA_PER.map(function (p) { return chip('', p[0], p[1], false, true, 'محتاج حزمة البنّاء المنفصلة (مستنية موافقة) — البيانات الحالية مبنية على الفترات دي بس'); }).join('') + '</div>'
      + '<div>' + [['all', 'جميع المسوقين'], ['كريم', 'كريم'], ['عساف', 'عساف']].map(function (x) { return chip('mk', x[0], x[1], S.mk === x[0]); }).join('') + '<span class="cx-sep"></span>'
      + [['all', 'جميع الحملات'], ['ACTIVE', 'الشغالة'], ['PAUSED', 'الموقوفة']].map(function (x) { return chip('run', x[0], x[1], S.run === x[0]); }).join('') + '<span class="cx-sep"></span>'
      + '<label class="cx-sel">المنتج <select data-cxs="prod"><option value="all">كل المنتجات</option>' + Object.keys(prods).sort().map(function (p) { return '<option' + (S.prod === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select></label>'
      + '<label class="cx-sel">ترتيب <select data-cxs="sort">' + SORT.map(function (x) { return '<option value="' + x[0] + '"' + (S.sort === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label></div></div>';
  }
  function fresh(m, data) {
    var M = m.M, t = function (v) { if (!v) return 'غير متاح'; var d = new Date(v); return isNaN(d) ? esc(v) : d.toLocaleString('en-GB', { timeZone: 'Africa/Cairo', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }); };
    var spAt = M.levels && M.levels.fresh && M.levels.fresh.raw && M.levels.fresh.raw.newest || (M.discovery && M.discovery.newest), ordAt = M.snapBuilt, builtAt = M.built;
    var age = builtAt ? (Date.now() - Date.parse(builtAt)) / 36e5 : null, stale = M.stale || age == null || age > 3;
    return '<div class="cx-fr">' + '<span>آخر تحديث ناجح للتقرير: <b class="num">' + t(builtAt) + '</b></span><span>بيانات الصرف من Meta: <b class="num">' + t(spAt) + '</b></span><span>بيانات الطلبات: <b class="num">' + t(ordAt) + '</b></span>'
      + '<button type="button" class="cx-ch noprint" data-cx="act:refresh">تحديث العرض</button><button type="button" class="cx-ch noprint" data-cx="act:xls">تصدير Excel</button><button type="button" class="cx-ch noprint" data-cx="act:pdf">PDF / طباعة</button></div>'
      + (stale ? '<p class="cx-warn">⚠ البيانات دي آخر نسخة صحيحة، وعدّى عليها ' + (age == null ? '؟' : Math.round(age)) + ' ساعة — المزامنة ممكن تكون متأخرة</p>' : '')
      + (m.accMiss.length ? '<p class="cx-warn">الصرف الكلي حد أدنى: ' + m.accMiss.map(function (a) { return esc(a.name) + ' (' + esc(a.mk) + ') — ' + esc(a.why || 'الصرف مش متزامن'); }).join(' • ') + '</p>' : '')
      + '<p class="cx-note">طلبات الفترة الأخيرة أغلبها لسه مفتوح، فتكلفة المسلّم «مبدئية» لحد ما تتقفل • الطلبات المنسوبة للمسوق بس (من غير حملة) مش جوه الجدول — موجودة في «ملخص المسوقين» • المؤكد مؤشر لوحده ومش جوه شريط الحالات</p>';
  }
  function summary(m) {
    var I = insights(m), li = function (x) { return '<li><b><bdi>' + esc(x[1].c.n) + '</bdi></b> <span class="cx-sub">(' + esc(x[1].c.mk) + ')</span> — ' + esc(x[0]) + ': ' + esc(x[2]) + '</li>'; };
    var cand = I.cand.map(function (c) { return '<tr><td><bdi>' + esc(c.r.c.n) + '</bdi><div class="cx-sub">' + esc(c.r.c.mk) + '</div></td><td>' + esc(c.why) + '</td><td>' + esc(c.nums) + '</td><td>' + esc(c.conf) + '</td><td><b>' + esc(c.act) + '</b></td><td class="cx-sub">' + esc(c.miss) + '</td></tr>'; }).join('');
    return '<h3 class="cx-h">الخلاصة التنفيذية <small>بتتولد من بيانات «' + esc(perL(S.per)) + '» — المقارنة بوسيط ' + m.elig.length + ' حملة مؤهلة (' + MIN_CONF + ' مؤكد أو أكتر)، مش بحدود ثابتة</small></h3><div class="cx-g3">'
      + '<div class="cx-box g"><h4>الأفضل</h4>' + (I.best.length ? '<ul>' + I.best.map(li).join('') + '</ul>' : '<p class="cx-sub">مفيش حملات مؤهلة كفاية في الفترة دي</p>') + '</div>'
      + '<div class="cx-box r"><h4>الأسوأ</h4>' + (I.worst.length ? '<ul>' + I.worst.map(li).join('') + '</ul>' : '<p class="cx-sub">مفيش حملة مؤهلة بأداء أسوأ بوضوح من الوسيط</p>') + '</div>'
      + '<div class="cx-box a"><h4>مرشحة للمراجعة أو الإيقاف أو التوسع</h4><p class="cx-sub">توصية للمراجعة بس — أي تنفيذ بيعدي على نظام القرارات وموافقة المالك</p></div></div>'
      + (cand ? '<div class="cx-tw"><table class="cx-t cx-cand"><thead><tr><th>الحملة</th><th>السبب</th><th>الأرقام</th><th>الثقة</th><th>الإجراء المقترح</th><th>بيانات ناقصة ممكن تأثر</th></tr></thead><tbody>' + cand + '</tbody></table></div>' : '');
  }
  function agents(raw) { // أحدث مخرجات معتمدة متاحة في بيانات اللوحة: حالة دورات الوكلاء + القرارات المسجلة على الحملات المعروضة
    var core = raw && raw.core || {}, aw = core.agentWatch, de = core.decisions || [], ids = {}, names = {};
    (CMPV.data && CMPV.data.C || []).forEach(function (c) { ids[c.id] = 1; names[c.n] = 1; });
    var rel = de.filter(function (d) { var t = JSON.stringify(d); return names[d.entity] || Object.keys(ids).some(function (i) { return t.indexOf(i) >= 0; }); }).slice(0, 8);
    var cyc = aw && aw.cycles && aw.cycles[0];
    return '<h3 class="cx-h">من نظام الوكلاء والقرارات <small>' + (aw ? 'آخر قراءة ' + esc(aw.at) : 'غير متاح') + '</small></h3><div class="cx-g2">'
      + '<div class="cx-box"><h4>آخر دورة: ' + (cyc ? esc(cyc.label) + ' — نجح ' + cyc.counts.ok + ' • مشاكل ' + cyc.counts.trouble : 'غير متاح') + '</h4>' + (cyc ? '<ul>' + cyc.rows.map(function (r) { return '<li>' + esc(r.agent) + ' — ' + esc(r.final) + ' <span class="cx-sub num">' + esc(r.lastOk || '') + '</span></li>'; }).join('') + '</ul>' : '') + '<p class="cx-sub">نص توصيات تقارير الوكلاء نفسها مش جوه بيانات اللوحة — محتاج حزمة منفصلة</p></div>'
      + '<div class="cx-box"><h4>قرارات مسجلة على الحملات</h4>' + (rel.length ? '<ul>' + rel.map(function (d) { return '<li><span class="num">' + esc(d.id) + '</span> — ' + esc(String(d.proposed || d.action).slice(0, 140)) + ' <span class="cx-sub">• ' + esc(d.status) + ' • <span class="num">' + esc(d.at) + '</span></span></li>'; }).join('') + '</ul>' : '<p class="cx-sub">مفيش قرارات مسجلة على الحملات دي</p>') + '</div></div>';
  }

  var RAW = null;
  function html() {
    if (!CMPV.data) return '<section class="pn"><p class="sub">' + (CMPV.err ? esc(CMPV.err) : 'جاري تحميل بيانات الحملات…') + '</p></section>';
    var m = model(CMPV.data);
    return '<section class="cx" id="cxr"><div class="cx-hd"><div><h2>التقرير التنفيذي للحملات</h2><div class="cx-sub">الصرف من Meta • الطلبات من الإسناد الحقيقي للسيستم • ' + esc(perL(S.per)) + '</div></div></div>'
      + fresh(m, CMPV.data) + filters(m, CMPV.data) + kpis(m)
      + '<h3 class="cx-h">الحملات بالتفصيل <small>اضغط على الحملة لعرض المجموعات، وعلى المجموعة لعرض الإعلانات • تكاليف ملونة مقارنة بوسيط الحملات المؤهلة</small></h3>' + table(m)
      + '<p class="cx-note">الشريط: <i class="cx-dot" style="background:var(--teal)"></i> مسلّم <i class="cx-dot" style="background:var(--cx-open)"></i> مفتوح <i class="cx-dot" style="background:var(--red)"></i> ملغي <i class="cx-dot" style="background:var(--cx-ret)"></i> مرتجع • حدث التحسين من Meta مباشرة، مش من اسم المجموعة</p>'
      + summary(m) + agents(RAW) + '</section>';
  }
  function xls() { // جدول الحملات بالفترة والفلاتر المختارة — من غير أي بيانات عملاء
    var m = model(CMPV.data), H = ['المسوق', 'الحملة', 'المنتج', 'الحالة', 'حدث التحسين', 'الميزانية اليومية', 'الصرف', 'طلبات', 'مؤكد', 'مسلّم', 'ملغي', 'مرتجع', 'مفتوح', 'تكلفة الحقيقي', 'تكلفة المؤكد', 'تكلفة غير الملغي', 'تكلفة المسلّم', 'الإسناد المثبت %', 'الثقة'];
    var R = m.pool.map(function (r) { var w = r.w || {}, c = r.c, n = function (v) { return v == null ? 'غير متاح' : Math.round(v); };
      return [c.mk, c.n, c.prod || '', c.st, evL(c.optEv), c.bud && c.bud.d || '', n(w.sp), w.reg, w.conf, w.dl, w.cx, w.ret, w.op, n(w.cReg), n(w.cConf), n(w.cNc), n(w.cDl), w.provenPct == null ? '' : w.provenPct, conf_(c, w)[0]]; });
    var t = '<html><head><meta charset="utf-8"></head><body><table border="1"><tr><td colspan="19">التقرير التنفيذي للحملات — ' + esc(perL(S.per)) + ' • المسوق: ' + esc(S.mk === 'all' ? 'الكل' : S.mk) + ' • الحالة: ' + esc(S.run) + ' • المنتج: ' + esc(S.prod) + '</td></tr><tr>' + H.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>'
      + R.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></body></html>';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + t], { type: 'application/vnd.ms-excel' })); a.download = 'التقرير_التنفيذي_للحملات_' + S.per + '.xls'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function reload() { CMPV.data = null; CMPV.err = ''; try { (window.__CMP_SOURCE || cmpSourcePortal_)(function (d) { if (d && d.meta && Array.isArray(d.C)) CMPV.data = d; else CMPV.err = 'البيانات مش متاحة دلوقتي — آخر نسخة صحيحة هتفضل لحد ما توصل الجديدة'; draw(); }, function () { CMPV.err = 'تعذّر التحديث'; draw(); }); } catch (e) {} draw(); }
  // مصدر خام اللوحة (للوكلاء والقرارات): نفس نداء portalMos اللي cmpLoad_ بيعمله — بنحتفظ بالرد كامل بدل ما نعيد النداء
  if (!window.__CMP_SOURCE) window.__CMP_SOURCE = function (ok, ko) { google.script.run.withSuccessHandler(function (d) { RAW = d; var c = d && d.ext && d.ext.campaigns; if (c && c.meta) c.__dashAt = d.builtAt || ''; ok(c); }).withFailureHandler(ko).portalMos(); };
  // تحديث تلقائي: كل 15 دقيقة طول ما التبويب مفتوح والصفحة ظاهرة (البيانات نفسها بتتبني كل ساعة)
  setInterval(function () { if (CMPV.tab === 'cxr' && document.visibilityState === 'visible' && !CMPV.loading) reload(); }, 15 * 60e3);
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-cx]'); if (!t || !document.getElementById('cxr')) return; var v = t.getAttribute('data-cx'), i = v.indexOf(':'), g = v.slice(0, i), k = v.slice(i + 1);
    if (g === 'per' || g === 'mk' || g === 'run') S[g] = k; else if (g === 'c') S.open[k] = !S.open[k]; else if (g === 'a') S.openAs[k] = !S.openAs[k];
    else if (g === 'act') { if (k === 'refresh') return reload(); if (k === 'xls') return xls(); if (k === 'pdf') { var b = document.getElementById('pdf'); return b ? b.click() : window.print(); } }
    draw(); });
  document.addEventListener('change', function (e) { var t = e.target; if (!t.getAttribute || !t.getAttribute('data-cxs') || !document.getElementById('cxr')) return; S[t.getAttribute('data-cxs')] = t.value; draw(); });
  window.__CXR = { html: html, _model: model, _insights: insights, _W: W, _S: S, _xlsRows: function () { return model(CMPV.data).pool; } };
})();
