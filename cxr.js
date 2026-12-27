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
    '.cx-f{display:flex;flex-direction:column;gap:8px;margin:10px 0}.cx-f>div:not(.cx-per){display:flex;flex-wrap:nowrap;gap:6px;align-items:center;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}.cx-f>div:not(.cx-per)>*{flex:0 0 auto;white-space:nowrap}',
    '@media (max-width:759px){.mkt{display:flex!important;overflow-x:auto;scrollbar-width:none}.mkt::-webkit-scrollbar{display:none}.mkt button{flex:0 0 auto;white-space:nowrap}}',
    '.cx-t td.cx-nm .cx-nmt{display:inline-block;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:bottom}.cx-t td.cx-nm div.cx-nmt{display:block}.cx-t td.cx-nm .cx-nmt.full{white-space:normal;overflow:visible;max-width:none}',
    '.cx-ch{min-height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}.cx-ch.on{background:var(--primary);color:var(--primary-ink);border-color:var(--primary)}.cx-ch[disabled]{opacity:.45;cursor:not-allowed}',
    '.cx-stale{border:1px solid var(--red);background:var(--red-soft);color:var(--ink);padding:10px 12px;border-radius:10px;font-size:14px}',
    '.cx-sep{width:1px;height:22px;background:var(--line);margin:0 4px}.cx-sel{font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center}.cx-sel select,.cx-sel input{min-height:36px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;padding:0 8px}.cx-sel input{color-scheme:light dark}.cx-per{margin:-2px 0 12px;line-height:1.7}.cx-g3.cx-g4{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:1100px){.cx-g3.cx-g4{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:640px){.cx-g3.cx-g4{grid-template-columns:1fr}}.cx-rec{border:1px solid var(--line);border-inline-start:4px solid var(--red);border-radius:10px;padding:10px 12px;margin:8px 0;display:grid;gap:4px;line-height:1.7}.cx-rec.g{border-inline-start-color:var(--teal)}.cx-rh{display:flex;flex-wrap:wrap;gap:6px;align-items:baseline}',
    '.cx-ks{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;margin:10px 0}.cx-ks4{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.cx-k{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;border-top:3px solid var(--line)}.cx-k .l{font-size:12.5px;color:var(--muted)}.cx-k .v{font-size:24px;font-weight:700;margin:2px 0}.cx-k .n{font-size:11.5px;color:var(--muted)}.cx-k .vv{font-size:13.5px;font-weight:600;margin:0 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cx-k.gold{border-top-color:var(--gold)}.cx-k.pr{border-top-color:var(--cx-open)}.cx-k.teal{border-top-color:var(--teal)}.cx-k.teal .v{color:var(--teal)}.cx-k.red{border-top-color:var(--red)}.cx-k.red .v{color:var(--red)}.cx-k.amb{border-top-color:var(--cx-ret)}.cx-k.amb .v{color:var(--cx-ret)}',
    '.cx-h{font-size:16px;margin:18px 0 8px}.cx-h small{font-weight:400;color:var(--muted);font-size:12px;margin-inline-start:8px}',
    '.cx-tw{overflow-x:auto;border:1px solid var(--line);border-radius:14px;background:var(--surface)}',
    '.cx-t{width:100%;border-collapse:collapse;font-size:13px}.cx-t th{background:var(--sunken);color:var(--muted);font-weight:600;font-size:12px;padding:9px 8px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--line)}',
    '.cx-t td.cx-nm{white-space:nowrap;min-width:170px;max-width:240px}.cx-t{font-size:12.5px}.cx-t td{padding:7px 6px;border-bottom:1px solid var(--line);white-space:nowrap;vertical-align:middle}.cx-t .a{text-align:left}.cx-c{cursor:pointer}.cx-c:hover td{background:var(--sunken)}',
    '.cx-as td{background:color-mix(in srgb,var(--sunken) 55%,transparent);cursor:pointer;font-size:12.5px}.cx-ad td{font-size:12px;color:var(--muted)}.cx-in{padding-inline-start:22px!important}.cx-in2{padding-inline-start:40px!important}.cx-t td.cx-nm.cx-in .cx-nmt:not(.full){max-width:150px}.cx-t td.cx-nm.cx-in2 .cx-nmt:not(.full){max-width:140px}',
    '.cx-tot td{background:var(--sunken);font-weight:700}.cx-tg{color:var(--muted);font-size:11px}',
    '.cx-bar{display:flex;width:96px;height:8px;border-radius:5px;overflow:hidden;background:var(--sunken)}.cx-bar i{display:block;height:100%}.cx-dot{display:inline-block;width:9px;height:9px;border-radius:3px;margin:0 3px}',
    '.cx-g{color:var(--teal);font-weight:700}.cx-b{color:var(--red);font-weight:700}.cx-m{color:var(--cx-ret);font-weight:700}',
    '.cx-chip{display:inline-block;font-size:11.5px;font-weight:600;padding:2px 9px;border-radius:20px}.cx-chip.on{background:var(--teal-soft);color:var(--teal)}.cx-chip.off{background:var(--sunken);color:var(--muted)}',
    '.cx-cf{font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:8px;cursor:help}.cx-cf-h{background:var(--teal-soft);color:var(--teal)}.cx-cf-m{background:var(--gold-soft);color:var(--gold-text)}.cx-cf-l{background:var(--sunken);color:var(--muted)}',
    '.cx-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cx-g2{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.cx-box{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 16px}.cx-box h4{margin:0 0 6px;font-size:14.5px}.cx-box ul{margin:0;padding-inline-start:18px;font-size:13px}.cx-box li{margin:5px 0;line-height:1.55}',
    '.cx-rc{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 16px;font-size:13.5px}.cx-rcl>div{margin:4px 0;line-height:1.7}.cx-un td{background:var(--sunken);font-size:12.5px}',
    '.cx-box.g h4{color:var(--teal)}.cx-box.r h4{color:var(--red)}.cx-box.a h4{color:var(--cx-ret)}.cx-cand{margin-top:10px}.cx-cand td{white-space:normal;min-width:110px}',
    '@media (max-width:900px){.cx-ks{grid-template-columns:repeat(2,minmax(0,1fr))}.cx-ks4{grid-template-columns:repeat(2,minmax(0,1fr))}.cx-g3,.cx-g2{grid-template-columns:1fr}.cx-k .v{font-size:20px}}',
    '@media print{.cx-tw{overflow:visible}.cx-t{font-size:10px}.cx-t td,.cx-t th{padding:4px}.cx-bar{width:80px}}'
  ].join('\n'); (document.head || document.documentElement).appendChild(st);
  var S = { per: 'mtd', mk: 'all', run: 'all', prod: 'all', sort: 'sp', open: {}, openAs: {} };
  var PER = [['today', 'النهارده'], ['yd', 'أمس'], ['d3', 'آخر 3 أيام'], ['wk', 'الأسبوع الحالي (من السبت)'], ['d7', 'آخر 7 أيام'], ['d14', 'آخر 14 يوم'], ['d30', 'آخر 30 يوم'], ['mtd', 'الشهر الحالي'], ['pm', 'الشهر السابق'], ['cu', 'فترة مخصصة']];
  var NEED_DAYS = { d3: 1, d14: 1, cu: 1 }; // 14/12 (PKG_PERIODS): محتاجة بيانات البنّاء الجديدة (meta.days) — لو مش موجودة بتتقفل ومعاها السبب
  var SORT = [['sp', 'الصرف'], ['reg', 'الطلبات'], ['cReg', 'تكلفة الطلب الحقيقي'], ['cDl', 'تكلفة المسلّم'], ['dl', 'المسلّم'], ['cxr', 'نسبة الإلغاء']];
  var MIN_CONF = 10; // أقل عينة للتصنيف (أفضل/أسوأ) — أقل من كده «عينة صغيرة» مش «سيئة»
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var num = function (v) { return v == null || !isFinite(v) ? null : Number(v); };
  var f0 = function (v) { return v == null ? '<span class="cx-na">غير متاح</span>' : '<span class="num">' + Math.round(v).toLocaleString('en-US') + '</span>'; };
  var pc = function (a, b) { return b ? Math.round(a / b * 1000) / 10 : null; };
  var VK = ['vr', 'vc', 'vd', 'vx', 'vt', 'vo']; // 16/12: قيمة الطلبات حقيقي/مؤكد/مسلّم/ملغي/مرتجع/مفتوح
  var div = function (a, b) { return a == null || !b ? null : a / b; };
  var perL = function (k) { if (k === 'cu') return 'فترة مخصصة ' + (S.cf || '') + ' → ' + (S.ct || ''); var p = PER.filter(function (x) { return x[0] === k; })[0]; return p ? p[1] : k; };
  // ===== الفترة المخصصة (14/12 PKG_PERIODS): جمع الأيام الحقيقية من البنّاء — كل يوم محسوب مرة واحدة، الصرف من صفوف Meta اليومية، والطلبات بتاريخ إنشائها
  var DCOL = ['d', 'sp', 'ss', 'reg', 'conf', 'dl', 'cx', 'ret', 'op', 'av', 'co', 'inf', 'mp'];
  var DAYS = function () { var d = CMPV.data && CMPV.data.meta && CMPV.data.meta.days; return d && d.from && d.to && Array.isArray(d.cols) && d.cols.slice(0, DCOL.length).join() === DCOL.join() ? d : null; }; // 16/12: أعمدة القيمة vr..vo متضافة في الآخر — الأعمدة القديمة زي ما هي
  var cuBad = function () { var d = DAYS(); if (!d) return 'بيانات الأيام لسه مش متاحة في اللقطة الحالية (البنّاء الجديد لسه ماتنشرش)'; if (!S.cf || !S.ct) return 'اختار تاريخ البداية والنهاية';
    if (S.cf > S.ct) return 'تاريخ البداية بعد تاريخ النهاية'; if (S.cf < d.from) return 'أقدم يوم متاح ' + d.from + ' — قبله مفيش بيانات متسجلة'; if (S.ct > d.to) return 'آخر يوم متاح ' + d.to + ' (تاريخ اللقطة)'; return ''; };
  var CU = { k: '', m: typeof WeakMap === 'function' ? new WeakMap() : null };
  function sumDays(x) { var rows = x && x.days; if (!Array.isArray(rows) || cuBad()) return null; var key = S.cf + '|' + S.ct;
    if (CU.k !== key) { CU.k = key; CU.m = typeof WeakMap === 'function' ? new WeakMap() : null; } if (CU.m && CU.m.has(x)) return CU.m.get(x);
    var o = { sp: 0, ss: 'no_rows', reg: 0, conf: 0, dl: 0, cx: 0, ret: 0, op: 0, av: 0, co: 0, inf: 0, mp: 0, vr: 0, vc: 0, vd: 0, vx: 0, vt: 0, vo: 0, pr: 0 }, avNa = false, vNa = false, any = false;
    rows.forEach(function (r) { if (r[0] < S.cf || r[0] > S.ct) return; any = true; if (r[2] === 1 && r[1] != null) { o.sp += r[1]; o.ss = 'reported'; }
      o.reg += r[3] || 0; o.conf += r[4] || 0; o.dl += r[5] || 0; o.cx += r[6] || 0; o.ret += r[7] || 0; o.op += r[8] || 0; if (r[9] == null) avNa = true; else { o.av += r[9]; o.co += r[10] || 0; o.inf += r[11] || 0; } o.mp += r[12] || 0;
      if (r[13] == null) vNa = true; else VK.forEach(function (k, i) { o[k] += r[13 + i] || 0; }); o.pr += r[19] || 0; }); // 16/12: قيمة الطلبات (أعمدة vr..vo) • 17/12: pr = المرجّح (عمود 19)
    if (o.ss !== 'reported') o.sp = null; else o.sp = Math.round(o.sp); if (avNa) { o.av = null; o.co = null; o.inf = null; } if (vNa) VK.forEach(function (k) { o[k] = null; }); var res = any ? o : null; if (CU.m) CU.m.set(x, res); return res; }
  function perInfo() { // نطاق الفترة بالتاريخ + هل النهارده جواها + أقدم تاريخ مكتمل + تحذير الحالة
    var M = CMPV.data && CMPV.data.meta || {}, d = DAYS(), w = S.per === 'cu' ? { from: S.cf, to: S.ct } : M.win && M.win[S.per], today = M.today, bad = S.per === 'cu' ? cuBad() : (NEED_DAYS[S.per] && !(M.win && M.win[S.per]) ? 'الفترة دي محتاجة البنّاء الجديد — لسه مش في اللقطة الحالية' : '');
    var t = bad ? '<b class="cx-b">⚠ ' + esc(bad) + '</b>' : w && w.from ? 'من <b class="num">' + esc(w.from) + '</b> إلى <b class="num">' + esc(w.to) + '</b> (بتوقيت القاهرة)' + (w.to === today ? ' • <b>بتشمل النهارده</b> وهو لسه مكتملش' : ' • مابتشملش النهارده') : '';
    return '<div class="cx-sub cx-per">' + t + ' • أقدم يوم متاح ' + esc(d ? d.from : (M.from || '—')) + ' • الطلبات بحالتها الحالية دلوقتي (مش حالتها التاريخية في آخر الفترة)</div>'; }

  // 17/12 (المالك 00:19): الطلب الحقيقي بتعريف Torath CO — التصحيح محسوب مرة واحدة في بناء الحملات (meta.dedupe) والتقرير بيعرض بس
  function DD() { var d = CMPV.data && CMPV.data.meta && CMPV.data.meta.dedupe; return d && d.ok ? d : null; }
  function ddU(cid) { var d = DD(), M = CMPV.data && CMPV.data.meta || {}, w = S.per === 'cu' ? { from: S.cf, to: S.ct } : M.win && M.win[S.per]; if (!d || !w || !w.from) return [];
    return (d.U || []).filter(function (u) { return u.d >= w.from && u.d <= w.to && (S.mk === 'all' || !u.mks || u.mks.indexOf(S.mk) >= 0) && (!cid || (u.t === 'a' && (u.cids || []).indexOf(cid) >= 0)); }); }
  function ddRange(sp, reg, n, why) { return n && sp != null ? '<div class="cx-sub" title="' + esc(why) + '">ممكن لحد +' + n + ' طلب ← <span class="num">' + Math.round(sp / (reg + n)).toLocaleString('en-US') + '</span> (غير مؤكد)</div>' : ''; }
  function W(x, per) { // مؤشرات نافذة واحدة بنفس تعريفات المالك
    var w = per === 'cu' ? sumDays(x) : x && (x[per] || (x.w && x.w[per])) || null; if (!w) return null;
    var sp = w.ss === 'reported' || w.sp != null ? num(w.sp) : null, reg = w.reg || 0, conf = w.conf || 0, dl = w.dl || 0, cx = w.cx || 0, ret = w.ret || 0, op = w.op || 0;
    var proven = w.av != null ? (w.av || 0) + (w.co || 0) : null;
    return { sp: sp, ss: w.ss, reg: reg, conf: conf, dl: dl, cx: cx, ret: ret, op: op, av: w.av, co: w.co, inf: w.inf, pr: w.pr || 0, mp: w.mp == null ? null : w.mp, vr: w.vr, vc: w.vc, vd: w.vd, vx: w.vx, vt: w.vt, vo: w.vo,
      cReg: div(sp, reg), cConf: div(sp, conf), cProv: proven ? div(sp, proven) : null, proven: proven, cNc: div(sp, reg - cx), cDl: div(sp, dl), prov: op > 0, // تكلفة المسلّم مبدئية طول ما فيه مفتوح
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
    var T = { sp: 0, spNa: 0, reg: 0, conf: 0, dl: 0, cx: 0, ret: 0, op: 0, av: 0, co: 0, inf: 0, vr: 0, vc: 0, vd: 0, vx: 0, vt: 0, vo: 0, vNa: 0 };
    pool.forEach(function (r) { var w = r.w; if (!w) return; if (w.sp == null) T.spNa++; else T.sp += w.sp; ['reg', 'conf', 'dl', 'cx', 'ret', 'op'].forEach(function (k) { T[k] += w[k]; }); T.av += w.av || 0; T.co += w.co || 0; T.inf += w.inf || 0; if (w.vr == null) T.vNa++; else VK.forEach(function (k) { T[k] += w[k] || 0; }); });
    if (T.vNa) VK.forEach(function (k) { T[k] = null; }); // أي حملة من غير قيمة = القيم «غير متاحة» (مش رقم ناقص)
    var elig = pool.filter(function (r) { return r.w && r.w.conf >= MIN_CONF && r.w.sp != null; });
    var med = { cReg: median(elig.map(function (r) { return r.w.cReg; })), cConf: median(elig.map(function (r) { return r.w.cConf; })), cNc: median(elig.map(function (r) { return r.w.cNc; })), cDl: median(elig.map(function (r) { return r.w.cDl; })), cxr: median(elig.map(function (r) { return r.w.cxr; })) };
    var accSt = function (a) { return a.spendState || (a.spendSync ? 'ok' : 'unknown'); }; // 15/12: الحالة الفعلية من البنّاء (مفيش صرف ≠ فشل مزامنة ≠ مش متاح)
    var accMiss = (M.accounts || []).filter(function (a) { var st = accSt(a); return st !== 'ok' && st !== 'no_spend'; }), accZero = (M.accounts || []).filter(function (a) { return accSt(a) === 'no_spend'; });
    return { M: M, pool: pool, T: T, elig: elig, med: med, accMiss: accMiss, accZero: accZero };
  }


  // ===== مطابقة الطلبات الفريدة (14/12 08:01): من «إسناد الطلبات» نفسه (trackq) — نفس اللقطة ونفس الفترة، من غير جمع فئات متداخلة
  var TQ = { mtd: 'mtd', d7: '7d' };
  function tq() { var t = (DD() && CMPV.data.meta.tq) || (RAW && RAW.trackq), k = TQ[S.per]; return t && t.windows && k ? t.windows[k] : null; }
  function recon(m) {
    var w = tq(); if (!w) return '<h3 class="cx-h">مطابقة الطلبات <small>متاحة لـ«آخر 7 أيام» و«الشهر الحالي» بس — مصدر الإسناد (إسناد الطلبات) بيطلع النافذتين دول بس، ومش هنركّبها من أرقام متداخلة</small></h3>';
    var t = w.tiers || {}, ad = (t.verified || 0) + (t.probable || 0) + (t.campaign || 0) + (t.marketer || 0) + (t.unknownAd || 0), camp = (t.verified || 0) + (t.probable || 0) + (t.campaign || 0);
    var ex = w.excluded || {}, exN = Object.keys(ex).reduce(function (a, k) { return a + ex[k]; }, 0), n = function (v) { return '<b class="num">' + (v == null ? '—' : v) + '</b>'; };
    var mk = (w.byMarketer || []).filter(function (x) { return x.mk !== 'غير منسوب'; }).map(function (x) { return esc(x.mk) + ' ' + n(x.reg - (x.regDirect || 0) - (x.regInferred || 0)); }).join(' • ');
    var diff = camp - m.T.reg;
    return '<h3 class="cx-h">مطابقة الطلبات الفريدة <small>' + esc(w.from) + ' → ' + esc(w.to) + ' • نفس لقطة «إسناد الطلبات» (' + esc(RAW.trackq.asOf && RAW.trackq.asOf.orders || '') + ') • كل طلب في فئة واحدة بس</small></h3>'
      + '<div class="cx-rc"><div class="cx-rcl">'
      + '<div>كل الطلبات الحقيقية ' + n(w.real) + ' <span class="cx-sub">(من غير ' + exN + ' مكرر/استبدال)</span> = إعلانية ' + n(ad) + ' + مصدرها مجهول ' + n(t.noUtm) + ' + عضوي ' + n(t.organic) + ' + قناة تانية ' + n(t.otherChannel) + '</div>'
      + '<div>الإعلانية ' + n(ad) + ' = مربوطة بحملة ' + n(camp) + ' + منسوبة للمسوق بس ' + n(t.marketer) + ' <span class="cx-sub">(' + mk + ')</span> + إعلانية من غير إسناد ' + n(t.unknownAd) + '</div>'
      + '<div>المربوطة بحملة ' + n(camp) + ' = مثبتة على مستوى الإعلان (رقم إعلان مطابق) ' + n(t.verified) + ' + مثبتة على مستوى الحملة بس ' + n(t.campaign) + ' + مستنتجة من اسم إعلان فريد (مش مثبتة) ' + n(t.probable) + '</div>'
      + '<div>المثبتة على مستوى المجموعة: <span class="cx-na">غير متاح</span> — رقم المجموعة (utm_term) مش في الروابط القديمة، فمفيش طلب مثبت على مستوى المجموعة لوحده</div>'
      + '<div>الحملات القديمة جوه المربوطة بحملة (مش فئة لوحدها) — بتظهر في الجدول بحالتها «موقوفة»</div>'
      + (S.mk !== 'all' || S.run !== 'all' || S.prod !== 'all' ? '<div class="cx-sub">المطابقة على كل المسوقين والحملات — الجدول دلوقتي متفلتر، فإجماليه مش هيساوي المربوطة بحملة</div>' : diff ? '<div class="cx-warn">فرق ' + diff + ' طلب بين المطابقة والجدول — لقطة الحملات اتبنت في وقت مختلف شوية</div>' : '<div class="cx-sub">الجدول (' + m.T.reg + ') = المربوطة بحملة بالظبط</div>')
      + '</div></div>';
  }
  function unRow(m) {
    var w = tq(); if (!w) return '<tr class="cx-un"><td></td><td class="cx-nm">طلبات مش منسوبة لحملة<div class="cx-sub">متاحة لآخر 7 أيام والشهر الحالي بس</div></td><td colspan="20"></td></tr>';
    var t = w.tiers || {}, rows = '';
    (w.byMarketer || []).forEach(function (x) { if (x.mk === 'غير منسوب' || (S.mk !== 'all' && x.mk !== S.mk)) return; var k = x.reg - (x.regDirect || 0) - (x.regInferred || 0); if (k > 0) rows += '<tr class="cx-un"><td class="cx-sub">' + esc(x.mk) + '</td><td class="cx-nm">منسوبة للمسوق بس (من غير حملة)<div class="cx-sub">مش بتتنسب لحملة بالتخمين</div></td><td></td><td></td><td class="a cx-na">—</td><td class="a num">' + k + '</td><td colspan="15" class="cx-sub">الحالات مش متفصلة على المستوى ده في البيانات الحالية</td></tr>'; });
    if (t.unknownAd && S.mk === 'all') rows += '<tr class="cx-un"><td></td><td class="cx-nm">إعلانية من غير إسناد خالص</td><td></td><td></td><td class="a cx-na">—</td><td class="a num">' + t.unknownAd + '</td><td colspan="15"></td></tr>';
    return rows;
  }
  // ===== الخلاصة التنفيذية (14/12 08:01): مقارنة جوه نفس المنتج • عمر الحملة ونضج الطلبات ونسبة الإسناد وحجم الصرف • فصل ضعف الأداء عن ضعف الإسناد
  var MAIN_PX = '1059892562662979';
  function ageD(c) { return Math.floor((Date.now() - Date.parse((c.first || c.created || '1970-01-01') + 'T00:00:00+02:00')) / 864e5); }
  function issues(r) { var a = [], c = r.c, L = RAW && RAW.trackq && RAW.trackq.links && RAW.trackq.links.report || [];
    var ln = L.filter(function (x) { return x.cid === c.id; }); if (ln.length) a.push('UTM: ' + ln.map(function (x) { return x.cls.replace(/ \(.*\)/, ''); }).filter(function (v, i, z) { return z.indexOf(v) === i; }).join('، ') + ' (' + ln.length + ' إعلان)');
    var px = (c.AS || []).map(function (s) { return s.m && s.m.px; }).filter(function (v) { return v && v !== MAIN_PX; }); if (px.length) a.push('بكسل غير «Torath - Main» في ' + px.length + ' مجموعة — مش محسوم');
    if (c.accOk === false) a.push('الحساب مش متقري'); if (r.w && r.w.sp == null) a.push('الصرف غير متاح'); return a; }
  var REVIEW_CPA = 332; // مؤشر مراجعة مالي مساعد بس (CLAUDE.md) — مش وقف ولا شرط للتوسع
  function gate(r) { // 14/12 08:08: إرشادات مراجعة مبدئية — مش شروط مانعة؛ اللي مش متحقق بيتكتب ويقلل الثقة
    var w = r.w, g = []; if (ageD(r.c) < 7) g.push('عمرها ' + ageD(r.c) + ' يوم (أقل من 7)'); if (w.conf < MIN_CONF) g.push(w.conf + ' مؤكد بس');
    var mat = w.reg ? Math.round((1 - w.op / w.reg) * 100) : 0; if (mat < 60) g.push('النضج ' + mat + '% (المقفول من الطلبات)');
    if (w.provenPct == null || w.provenPct < 50) g.push('الإسناد المثبت ' + (w.provenPct == null ? '—' : w.provenPct + '%')); return g; }
  function insights(m) {
    var f = function (v) { return v == null ? 'غير متاح' : Math.round(v).toLocaleString('en-US'); }, P = {}, best = [], worst = [], cand = [], perf = [], attr = [], data = [];
    m.pool.forEach(function (r) { var k = r.c.prod && r.c.prodConf !== 'منخفضة' && !/متعددة|غير محدد/.test(r.c.prod) ? r.c.prod : null; (P[k || '—'] = P[k || '—'] || []).push(r); });
    var prodCmp = Object.keys(P).filter(function (k) { return k !== '—'; }).map(function (k) {
      var E = P[k].filter(function (r) { return r.w && r.w.conf >= MIN_CONF && r.w.sp != null; }), med = median(E.map(function (r) { return r.w.cConf; }));
      return { p: k, E: E, med: med, all: P[k] }; });
    prodCmp.forEach(function (g) { if (g.E.length < 2) return; var o = g.E.slice().sort(function (a, b) { return a.w.cConf - b.w.cConf; });
      best.push([g.p, o[0], 'أرخص مؤكد ' + f(o[0].w.cConf) + ' مقابل وسيط المنتج ' + f(g.med) + ' (' + g.E.length + ' حملات مؤهلة)']);
      var wv = o[o.length - 1]; if (wv.w.cConf >= g.med * 1.3) worst.push([g.p, wv, 'تكلفة المؤكد ' + f(wv.w.cConf) + ' = ' + (wv.w.cConf / g.med).toFixed(1) + '× وسيط المنتج']); });
    var vol = m.pool.slice().sort(function (a, b) { return (b.w ? b.w.reg : 0) - (a.w ? a.w.reg : 0); })[0]; if (vol && vol.w && vol.w.reg) best.push(['أكبر حجم', vol, vol.w.reg + ' طلب • ' + vol.w.conf + ' مؤكد']);
    var trend = function (r) { return r.d7 && r.p && r.d7.cConf != null && r.p.cConf != null && r.d7.conf >= 5 && r.p.conf >= 5 ? Math.round((r.d7.cConf / r.p.cConf - 1) * 100) : null; };
    m.pool.forEach(function (r) { var t = trend(r); if (t != null && t <= -20) best.push(['بتتحسن', r, 'تكلفة المؤكد ' + f(r.d7.cConf) + ' آخر 7 أيام مقابل ' + f(r.p.cConf) + ' قبلها (' + t + '%)']); if (t != null && t >= 25) worst.push(['بتتراجع', r, 'تكلفة المؤكد ' + f(r.d7.cConf) + ' مقابل ' + f(r.p.cConf) + ' (+' + t + '%)']); });
    m.pool.forEach(function (r) { var w = r.w; if (!w || w.sp == null || w.sp <= 0) return; var g = (prodCmp.filter(function (x) { return x.p === r.c.prod; })[0] || {}).med;
      var ref = g || REVIEW_CPA; // 14/12 08:08: تنبيه دايماً على صرف عالي من غير نتائج — حتى تحت 10 مؤكد ومهما كان عمرها
      if (w.reg === 0) perf.push([r, 'صرف ' + f(w.sp) + ' و0 طلب' + (ageD(r.c) < 3 ? ' (حملة جديدة عمرها ' + ageD(r.c) + ' يوم)' : '') + (g ? ' • وسيط مؤكد المنتج ' + f(g) : '')]);
      else if (w.conf === 0 && w.sp >= ref) perf.push([r, 'صرف ' + f(w.sp) + ' و' + w.reg + ' طلب من غير ولا مؤكد — الصرف ≥ ' + (g ? 'وسيط مؤكد المنتج ' + f(g) : 'مؤشر المراجعة ' + REVIEW_CPA)]);
      else if (w.conf > 0 && (w.proven || 0) === 0) attr.push([r, 'صرف ' + f(w.sp) + ' و' + w.conf + ' مؤكد كلهم مستنتجين أو مش مثبتين — ضعف إسناد، مش بالضرورة ضعف أداء']);
      var is = issues(r); if (is.length && r.c.st === 'ACTIVE') data.push([r, is.join(' • ')]); });
    m.pool.forEach(function (r) { var w = r.w; if (!w || r.c.st !== 'ACTIVE' || !(w.sp > 0)) return; var g = gate(r), pm = (prodCmp.filter(function (x) { return x.p === r.c.prod; })[0] || {}).med, cf = conf_(r.c, w);
      var act = 'متابعة — مفيش حكم', why = '', grp = (prodCmp.filter(function (x) { return x.p === r.c.prod; })[0] || {}).E || [], evs = {};
      grp.forEach(function (x) { if (x.c.optEv) evs[x.c.optEv] = (evs[x.c.optEv] || 0) + 1; }); var evMain = Object.keys(evs).sort(function (a, b) { return evs[b] - evs[a]; })[0];
      var evNote = evMain && r.c.optEv && r.c.optEv !== evMain ? ' • حدث التحسين مختلف (' + evL(r.c.optEv) + ' مقابل ' + evL(evMain) + ') — المقارنة تقريبية' : '';
      if (!pm) why = 'مفيش حملات تانية فيها ' + MIN_CONF + ' مؤكد أو أكتر لنفس المنتج للمقارنة';
      else if (w.conf === 0) why = 'مفيش مؤكد لسه — شوف التنبيهات';
      else if (w.cConf >= pm * 1.5) { act = 'مراجعة (مرشحة للإيقاف)'; why = 'تكلفة المؤكد ' + (w.cConf / pm).toFixed(1) + '× وسيط المنتج'; }
      else if (w.cConf <= pm * 0.8) { act = 'مراجعة (مرشحة للتوسع)'; why = 'تكلفة المؤكد أقل من وسيط المنتج بـ' + Math.round((1 - w.cConf / pm) * 100) + '%'; }
      else { act = 'استمرار'; why = 'قريبة من وسيط المنتج'; }
      // 14/12 08:37: مؤشرات حجم العينة تجريبية (مش قواعد معتمدة من المالك) — بتتكتب وبتقلل الثقة بس، ومابتغيرش التوصية
      var smallS = /للإيقاف/.test(act) && w.sp < pm * 4, smallE = /للتوسع/.test(act) && w.conf < 5;
      if (smallS) why += ' • مؤشر تجريبي للعينة: الصرف ' + f(w.sp) + ' أقل من تمن 4 مؤكد بوسيط المنتج (' + f(pm * 4) + ')';
      if (smallE) why += ' • مؤشر تجريبي للعينة: ' + w.conf + ' مؤكد بس (أقل من 5)';
      why += evNote + (g.length ? ' • إرشادات مش متحققة (مش مانعة): ' + g.join('، ') : '');
      var tr = trend(r), cfx = smallS || smallE ? 'منخفضة' : g.length >= 2 && cf[0] === 'عالية' ? 'متوسطة' : cf[0];
      cand.push({ r: r, act: act, why: why, nums: 'صرف ' + f(w.sp) + ' • ' + w.reg + ' حقيقي / ' + w.conf + ' مؤكد (' + (w.proven || 0) + ' مثبت) / ' + w.dl + ' مسلّم • تكلفة الحقيقي ' + f(w.cReg) + ' • المؤكد ' + f(w.cConf) + (w.cProv != null ? ' • المثبت ' + f(w.cProv) : '') + ' • المسلّم ' + f(w.cDl) + (w.prov ? ' (مبدئي)' : '')
        + (tr != null ? ' • الاتجاه ' + (tr > 0 ? '+' : '') + tr + '%' : '') + ' • عمرها ' + ageD(r.c) + ' يوم' + ' • مؤشر المراجعة المالي ' + REVIEW_CPA + ' (مساعد بس)', conf: cfx, miss: missing(r), pm: pm, small: smallS || smallE }); });
    // كريم مقابل عساف: على المنتجات المشتركة بس — المنتجات متوزعة بينهم (عساف = الحوامل، كريم = الباقي)
    var mkCmp = prodCmp.map(function (g) { var a = {}; g.E.forEach(function (r) { var x = a[r.c.mk] = a[r.c.mk] || { sp: 0, conf: 0 }; x.sp += r.w.sp; x.conf += r.w.conf; }); return { p: g.p, a: a }; }).filter(function (x) { return Object.keys(x.a).length > 1; });
    var mkTot = {}; m.pool.forEach(function (r) { if (!r.w || r.w.sp == null) return; var x = mkTot[r.c.mk] = mkTot[r.c.mk] || { sp: 0, conf: 0, prods: {} }; x.sp += r.w.sp; x.conf += r.w.conf; if (r.c.prod) x.prods[r.c.prod] = 1; });
    return { best: best, worst: worst, cand: cand, perf: perf, attr: attr, data: data, mkCmp: mkCmp, mkTot: mkTot };
  }
  function isNew(c) { var t = Date.now() - Date.parse((c.first || c.created || '1970-01-01') + 'T00:00:00+02:00'); return t < 3 * 864e5; }
  function missing(r) { var a = []; if (r.w && r.w.op) a.push(r.w.op + ' طلب مفتوح'); if (r.w && r.w.provenPct != null && r.w.provenPct < 50) a.push('الإسناد المثبت ' + r.w.provenPct + '%'); if (r.c.accOk === false) a.push('الحساب مش متقري'); if (r.w && r.w.sp == null) a.push('الصرف غير متاح'); return a.join(' • ') || '—'; }

  // 17/12 (المالك 06:57): المجموعة والإعلان = المثبت بس في الأرقام والحالات؛ المرجّح سطر منفصل (عمره ما بيتجمع عليه)؛ مشتريات ميتا سطر منفصل تحت الصرف
  var UNK_T = 'مفيش طلب مثبت ولا مرجّح هنا، بس فيه طلبات منسوبة للمستوى اللي فوق ومش محسومة — الصفر هنا مش دليل إن مفيش نتايج';
  function metaL(w) { return w && w.mp != null ? '<div class="cx-sub" title="مشتريات مسجلة في Meta (البيكسل) — مش طلبات Torath CO ومش بتتحسب في أي تقييم">ميتا: <span class="num">' + w.mp + '</span> شراء' + (w.mp && w.sp != null ? ' • <span class="num">' + Math.round(w.sp / w.mp).toLocaleString('en-US') + '</span>/شراء' : '') + '</div>' : ''; }
  function rowCells(x, w, med, kind, unk) {
    var cf = kind === 'c' ? conf_(x, w) : null, lv = kind !== 'c', blank = lv && unk && w && !w.reg && !w.pr; // صفر مثبت ومرجّح وفيه غير محسوم فوقه = «—» مش 0
    return '<td class="a">' + (w ? f0(w.sp) : '<span class="cx-na">—</span>') + metaL(w) + '</td>' + ['reg', 'conf', 'dl', 'cx', 'ret', 'op'].map(function (k) { return '<td class="a num">' + (!w ? '—' : blank ? '<span class="cx-na" title="' + UNK_T + '">—</span>' : w[k]) + (k === 'reg' && lv && w && w.pr ? '<div class="cx-sub" title="مرجّح: الإعلان متعرف من اسمه الوحيد في الحملة — مش مثبت ومش متجمع على الرقم اللي فوقه">+<span class="num">' + w.pr + '</span> مرجّح</div>' : '') + '</td>'; }).join('')
      + '<td>' + bar(w) + '</td>' + ['cReg', 'cConf', 'cNc', 'cDl'].map(function (k) { return '<td class="a">' + (w ? (blank && k === 'cReg' ? '<span class="cx-na" title="' + UNK_T + '">—</span>' : cost(w[k], w, k, med)) : '—') + (k === 'cReg' && kind === 'c' && w ? ddRange(w.sp, w.reg, ddU(x.id).length, 'طلبات مكررة لنفس المسوق على أكتر من حملة — اتحسبت للمسوق مرة واحدة ومش متنسبة لأي حملة (من غير توزيع تقديري)') : '')
        + (k === 'cReg' && lv && w && w.pr && w.sp != null ? '<div class="cx-sub" title="تقديري: الصرف ÷ (المثبت + المرجّح) — مش بيدخل في تقييم المسوقين ولا المخالفات">بالمرجّح ≈ <span class="num">' + Math.round(w.sp / (w.reg + w.pr)).toLocaleString('en-US') + '</span> (تقديري)</div>' : '') + '</td>'; }).join('')
      + '<td class="a">' + (kind === 'c' ? (w && w.cProv != null ? '<span class="num" title="الصرف ÷ المؤكد المثبت على مستوى الحملة (رقم إعلان مطابق + الحملة من الـUTM)">' + Math.round(w.cProv).toLocaleString('en-US') + '</span>' : '<span class="cx-na" title="مفيش مؤكد مثبت">—</span>') : '') + '</td>'
      + '<td class="a">' + (kind === 'c' ? (w && w.provenPct != null ? '<span class="num">' + w.provenPct + '%</span>' : '<span class="cx-na">—</span>') : '<span class="cx-sub">—</span>') + '</td>'
      + '<td>' + (cf ? '<span class="cx-cf cx-cf-' + (cf[0] === 'عالية' ? 'h' : cf[0] === 'متوسطة' ? 'm' : 'l') + '" title="' + esc(cf[1]) + '">' + cf[0] + '</span>' : '') + '</td>';
  }
  // غير المحسوم = طلبات المستوى الأعلى − (المثبت + المرجّح) على اللي تحته. من غير أي توزيع؛ الإجمالي = المثبت + المرجّح + غير المحسوم بالظبط
  function unres(top, subs) { if (!top) return 0; var s = subs.reduce(function (t, w) { return t + (w ? (w.reg || 0) + (w.pr || 0) : 0); }, 0); return Math.max(0, (top.reg || 0) - s); }
  function unrRow(n, ind, label) { return '<tr class="cx-ad cx-unr"><td></td><td class="' + ind + ' cx-nm"><span class="cx-nmt" title="' + esc(label) + ': طلبات منسوبة للمستوى اللي فوق بس — الرابط مافيهوش رقم إعلان أو اسم الإعلان متكرر، فمش بتتوزع بالتخمين ولا بنسبة الصرف">' + esc(label) + '</span></td><td></td><td></td><td></td><td class="a num">' + n + '</td>' + new Array(14).join('<td></td>') + '</tr>'; }
  function table(m) {
    var key = S.sort, L = m.pool.slice().sort(function (a, b) { var va = a.w ? (key === 'sp' ? a.w.sp : a.w[key]) : null, vb = b.w ? (key === 'sp' ? b.w.sp : b.w[key]) : null;
      var asc = key === 'cReg' || key === 'cDl'; if (va == null && vb == null) return 0; if (va == null) return 1; if (vb == null) return -1; return asc ? va - vb : vb - va; });
    var h = '<div class="cx-tw"><table class="cx-t"><thead><tr><th>المسوق</th><th>الحملة</th><th>الحالة</th><th class="a">الميزانية</th><th class="a">الصرف</th><th class="a">طلبات</th><th class="a">مؤكد</th><th class="a">مسلّم</th><th class="a">ملغي</th><th class="a">مرتجع</th><th class="a">مفتوح</th><th>توزيع الحالات</th><th class="a">تكلفة<br>الحقيقي</th><th class="a">تكلفة<br>المؤكد</th><th class="a">تكلفة<br>غير الملغي</th><th class="a">تكلفة<br>المسلّم</th><th class="a">تكلفة المؤكد<br>المثبت</th><th class="a">مثبت</th><th>الثقة</th></tr></thead><tbody>';
    L.forEach(function (r) { var c = r.c, op = !!S.open[c.id];
      h += '<tr class="cx-c" data-cx="c:' + esc(c.id) + '"><td class="cx-sub">' + esc(c.mk) + '</td><td class="cx-nm"><span class="cx-tg">' + (op ? '▾' : '▸') + '</span> <bdi class="cx-nmt" title="' + esc(c.n) + '">' + esc(c.n) + '</bdi>' + '<div class="cx-sub cx-nmt" title="' + (c.prod ? esc(c.prod) + ' • ' : '') + 'التحسين: ' + esc(evL(c.optEv)) + '">' + (c.prod ? esc(c.prod) + ' • ' : '') + 'التحسين: ' + esc(evL(c.optEv)) + '</div></td><td>' + stL(c.st) + '</td><td class="a">' + budL(c.bud) + '</td>' + rowCells(c, r.w, m.med, 'c') + '</tr>';
      var unrC = op ? unres(r.w, (c.AS || []).map(function (a) { return W(a, S.per); })) : 0;
      if (op) (c.AS || []).forEach(function (a) { var w = W(a, S.per); if (!w || !(w.sp || w.reg || w.pr)) return; var oa = !!S.openAs[a.id], ev = a.m && a.m.ev, unrA = oa ? unres(w, (a.ads || []).map(function (d) { return W(d, S.per); })) : 0;
        h += '<tr class="cx-as" data-cx="a:' + esc(a.id) + '"><td></td><td class="cx-in cx-nm"><span class="cx-tg">' + (oa ? '▾' : '▸') + '</span> مجموعة: <bdi class="cx-nmt" title="' + esc(a.n) + '">' + esc(a.n) + '</bdi><div class="cx-sub cx-nmt" title="' + esc(ev && ev.src || '') + '">التحسين: ' + esc(ev ? ev.l : 'غير متاح من Meta') + '</div></td><td>' + stL(a.st) + '</td><td class="a">' + budL(a.bud) + '</td>' + rowCells(a, w, m.med, 'a', unrC > 0) + '</tr>'; // 17/12: نفس عدد أعمدة الحملة (19) — حدث التحسين تحت الاسم زي الحملة
        if (oa) (a.ads || []).forEach(function (d) { var wd = W(d, S.per); if (!wd || !(wd.sp || wd.reg || wd.pr)) return;
          h += '<tr class="cx-ad"><td></td><td class="cx-in2 cx-nm">إعلان: <bdi class="cx-nmt" title="' + esc(d.n) + '">' + esc(d.n) + '</bdi></td><td>' + stL(d.st) + '</td><td></td>' + rowCells(d, wd, m.med, 'd', unrA > 0 || unrC > 0) + '</tr>'; });
        if (oa && unrA > 0) h += unrRow(unrA, 'cx-in2', 'غير محسوم على إعلان'); });
      if (op && unrC > 0) h += unrRow(unrC, 'cx-in', 'غير محسوم على مجموعة'); });
    var T = m.T; h += unRow(m);
    h += '<tr class="cx-tot"><td></td><td>الإجمالي (' + L.length + ' حملة)</td><td></td><td></td><td class="a">' + f0(T.sp) + (T.spNa ? '<div class="cx-sub">+ ' + T.spNa + ' حملة صرفها غير متاح</div>' : '') + '</td>' + ['reg', 'conf', 'dl', 'cx', 'ret', 'op'].map(function (k) { return '<td class="a num">' + T[k] + '</td>'; }).join('') + '<td></td>'
      + [[T.reg], [T.conf], [T.reg - T.cx], [T.dl], [T.av + T.co]].map(function (d) { return '<td class="a">' + f0(div(T.sp, d[0])) + '</td>'; }).join('') + '<td class="a">' + (T.conf ? '<span class="num">' + pc(T.av + T.co, T.conf) + '%</span>' : '—') + '</td><td></td></tr>';
    return h + '</tbody></table></div>';
  }
  function kpis(m) {
    var T = m.T, k = function (l, v, n, cls, vv) { return '<div class="cx-k ' + (cls || '') + '"><div class="l">' + l + '</div><div class="v">' + v + '</div>' + (vv == null ? '' : '<div class="vv">' + vv + '</div>') + '<div class="n">' + (n || '') + '</div></div>'; };
    // 16/12 (المالك 13:04): تحت العدد قيمة الطلبات، والنسبة = قيمة الحالة ÷ قيمة الطلبات الحقيقية (بدل نسبة العدد)
    var vv = function (x) { return x == null ? '<span class="cx-na">القيمة غير متاحة</span>' : '<bdi dir="ltr">' + f0(x) + ' EGP</bdi>'; };
    var p = function (x) { return x == null || !T.vr ? '' : '<span class="num">' + pc(x, T.vr) + '%</span> من قيمة الطلبات'; };
    return '<div class="cx-ks">' + k('الصرف الإعلاني', f0(T.sp), m.accMiss.length ? 'حد أدنى — ' + m.accMiss.length + ' حساب صرفه مش مؤكد' : 'جنيه', 'gold')
      + k('الطلبات الحقيقية', f0(T.reg), p(T.vr), 'pr', vv(T.vr)) + k('المؤكدة', f0(T.conf), p(T.vc), 'pr', vv(T.vc))
      + k('المسلّمة', f0(T.dl), p(T.vd), 'teal', vv(T.vd)) + k('الملغاة', f0(T.cx), p(T.vx), 'red', vv(T.vx)) + k('المرتجعة', f0(T.ret), p(T.vt), 'amb', vv(T.vt)) + k('لسه مفتوحة', f0(T.op), p(T.vo), 'pr', vv(T.vo)) + '</div>'
      + '<div class="cx-ks cx-ks4">' + k('تكلفة الطلب الحقيقي', f0(div(T.sp, T.reg)), 'الصرف ÷ الطلبات' + (function () { if (S.mk === 'all') return ''; var n = ddU().filter(function (u) { return u.t === 'b'; }).length; return n && T.sp != null ? ' • ممكن لحد +' + n + ' طلب بين مسوقين ← ' + Math.round(T.sp / (T.reg + n)).toLocaleString('en-US') + ' (غير مؤكد)' : ''; })()) + k('تكلفة الطلب المؤكد', f0(div(T.sp, T.conf)), 'الصرف ÷ المؤكد')
      + k('تكلفة الطلب غير الملغي', f0(div(T.sp, T.reg - T.cx)), 'الصرف ÷ (الطلبات − الملغي)') + k('تكلفة الطلب المسلّم', f0(div(T.sp, T.dl)), T.op ? 'مبدئي — ' + T.op + ' طلب مفتوح' : 'الصرف ÷ المسلّم') + '</div>'
      + '<p class="cx-note">نطاق التكاليف فوق: صرف كل الحملات المعروضة ÷ طلباتها المربوطة بحملة (شامل المستنتج من اسم الإعلان). <b>تكلفة المؤكد المثبت على مستوى الحملات: ' + f0(div(T.sp, T.av + T.co)) + '</b> = الصرف ÷ ' + (T.av + T.co) + ' مؤكد مثبت (رقم إعلان مطابق ' + T.av + ' + الحملة من الـUTM ' + T.co + ') — حد أقصى لأن فيه طلبات صحيحة مش مثبتة.</p>';
  }
  function filters(m, data) {
    var chip = function (g, k, l, on, dis, title) { return '<button type="button" class="cx-ch' + (on ? ' on' : '') + '"' + (dis ? ' disabled title="' + esc(title) + '"' : ' data-cx="' + g + ':' + esc(k) + '"') + '>' + esc(l) + '</button>'; };
    var prods = {}; (data.C || []).forEach(function (c) { if (c.prod) prods[c.prod] = 1; });
    return '<div class="cx-f noprint"><div>' + PER.map(function (p) { var na = NEED_DAYS[p[0]] && !DAYS(); return na ? chip('', p[0], p[1], false, true, 'بيانات الأيام لسه مش في اللقطة الحالية (البنّاء الجديد لسه ماتنشرش)') : chip('per', p[0], p[1], S.per === p[0]); }).join('')
      + (S.per === 'cu' && DAYS() ? '<label class="cx-sel">من <input type="date" data-cxs="cf" min="' + esc(DAYS().from) + '" max="' + esc(DAYS().to) + '" value="' + esc(S.cf || '') + '"></label><label class="cx-sel">إلى <input type="date" data-cxs="ct" min="' + esc(DAYS().from) + '" max="' + esc(DAYS().to) + '" value="' + esc(S.ct || '') + '"></label>' : '') + '</div>' + perInfo()
      + '<div>' + (cxSolo() ? [] : [['all', 'جميع المسوقين'], ['كريم', 'كريم'], ['عساف', 'عساف'], ['حامد', 'حامد']]).map(function (x) { return chip('mk', x[0], x[1], S.mk === x[0]); }).join('') + '<span class="cx-sep"></span>'
      + [['all', 'جميع الحملات'], ['ACTIVE', 'الشغالة'], ['PAUSED', 'الموقوفة']].map(function (x) { return chip('run', x[0], x[1], S.run === x[0]); }).join('') + '<span class="cx-sep"></span>'
      + '<label class="cx-sel">المنتج <select data-cxs="prod"><option value="all">كل المنتجات</option>' + Object.keys(prods).sort().map(function (p) { return '<option' + (S.prod === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select></label>'
      + '<label class="cx-sel">ترتيب <select data-cxs="sort">' + SORT.map(function (x) { return '<option value="' + x[0] + '"' + (S.sort === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label></div></div>';
  }
  function fresh(m, data) {
    var M = m.M, t = function (v) { if (!v) return 'غير متاح'; var d = new Date(v); return isNaN(d) ? esc(v) : d.toLocaleString('en-GB', { timeZone: 'Africa/Cairo', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }); };
    var TA = RAW && RAW.trackq && RAW.trackq.asOf || {}, cai = function (v) { return v ? String(v).replace(' ', 'T') + ':00+02:00' : null; }; // 14/12 08:59: وقت مزامنة الصرف نفسها (مش وقت قراية النتايج أو الاكتشاف)
    var spAt = cai(TA.ads), ordAt = cai(TA.orders) || M.snapBuilt, builtAt = M.built, spAge = spAt ? (Date.now() - Date.parse(spAt)) / 36e5 : null;
    var age = builtAt ? (Date.now() - Date.parse(builtAt)) / 36e5 : null, stale = M.stale || age == null || age > 3;
    return '<div class="cx-fr">' + '<span>آخر بناء ناجح للتقرير: <b class="num">' + t(builtAt) + '</b></span><span>آخر مزامنة صرف من Meta: <b class="num">' + t(spAt) + '</b></span><span>آخر تحديث للطلبات: <b class="num">' + t(ordAt) + '</b></span>'
      + '<button type="button" class="cx-ch noprint" data-cx="act:refresh">تحديث العرض</button>' + (cxCanExp() ? '<button type="button" class="cx-ch noprint" data-cx="act:xls">تصدير Excel</button><button type="button" class="cx-ch noprint" data-cx="act:pdf">PDF / طباعة</button>' : '') + '</div>'
      + (lastErr ? '<p class="cx-warn">⚠ ' + esc(lastErr) + '</p>' : '') + (stale ? '<p class="cx-warn cx-stale" role="alert">⚠ <b>البيانات قديمة — مش أرقام دلوقتي.</b> آخر بناء ناجح للتقرير: <b class="num">' + t(builtAt) + '</b> (من ' + (age == null ? '؟' : Math.round(age)) + ' ساعة). بناء البيانات الآلي متأخر أو واقف، وكل الأرقام والخلاصة والتوصيات تحت محسوبة على بيانات التاريخ ده لحد ما المزامنة الطبيعية ترجع.' + (M.stale && M.staleWhy ? ' السبب المسجل: ' + esc(M.staleWhy) : '') + '</p>' : '')
      + (spAge != null && spAge > 2 ? '<p class="cx-warn cx-stale" role="alert">⚠ <b>بيانات الصرف من Meta قديمة:</b> آخر مزامنة صرف ناجحة <b class="num">' + t(spAt) + '</b> (من ' + Math.round(spAge) + ' ساعة)، أقدم من بيانات الطلبات. تكلفة الطلب والخلاصة والتوصيات محسوبة على صرف لحد الوقت ده بس — مش حديثة.</p>' : spAt ? '' : '<p class="cx-warn">وقت مزامنة الصرف مش متاح في البيانات — تكلفة الطلب ممكن تكون مبنية على صرف قديم</p>')
      + (m.accMiss.length ? '<p class="cx-warn">الصرف الكلي حد أدنى: ' + m.accMiss.map(function (a) { return esc(a.name) + ' (' + esc(a.mk) + ') — ' + esc(a.spendWhy || a.why || 'حالة المزامنة غير معروفة'); }).join(' • ') + '</p>' : '')
      + (m.accZero.length ? '<p class="cx-note">مفيش صرف الشهر ده (مش نقص بيانات): ' + m.accZero.map(function (a) { return esc(a.name) + ' (' + esc(a.mk) + ')'; }).join(' • ') + ' — المزامنة شغالة وقراية ميتا المستقلة صفر</p>' : '')
      + (function () { var d = CMPV.data && CMPV.data.meta && CMPV.data.meta.dedupe; if (!d) return ''; if (!d.ok) return '<p class="cx-warn" role="alert">⚠ <b>التعريف المستخدم دلوقتي: الإسناد القديم (المكرر محسوب أكتر من مرة)</b> — مش «الطلب الحقيقي بتعريف Torath CO»: ' + esc(d.why || '') + ' • آخر تصحيح ناجح: <b class="num">' + esc(d.lastOkAt || 'مفيش') + '</b>' + (d.retry ? ' • ' + esc(d.retry) : '') + ' • الأرقام دي مش صالحة لتقييم المسوقين بالتعريف المصحح.</p>';
        var U = ddU(), a = U.filter(function (u) { return u.t === 'a'; }).length, b = U.length - a;
        return '<p class="cx-note">الطلب الحقيقي بتعريف Torath CO: المكرر (نفس العميل ونفس المنتجات خلال 72 ساعة) طلب واحد بتاريخ وقيمة أول طلب وأحسن حالة • الاستبدال والاسترجاع برّه' + (U.length ? ' • في الفترة: ' + (a ? a + ' مجموعة حملتها مش محسومة (للمسوق بس)' : '') + (a && b ? ' و' : '') + (b ? b + ' مجموعة بين مسوقين (في الإجمالي بس)' : '') + ' — مش متوزعة تقديرياً' : '') + ' • التصحيح: <b class="num">' + esc(d.at || '') + '</b></p>'; })()
      + '<p class="cx-note">طلبات الفترة الأخيرة أغلبها لسه مفتوح، فتكلفة المسلّم «مبدئية» لحد ما تتقفل • الطلبات المنسوبة للمسوق بس (من غير حملة) مش جوه الجدول — موجودة في «ملخص المسوقين» • المؤكد مؤشر لوحده ومش جوه شريط الحالات</p>';
  }
  function summary(m) {
    var I = insights(m), nm = function (r) { return '<b><bdi>' + esc(r.c.n) + '</bdi></b> <span class="cx-sub">(' + esc(r.c.mk) + ')</span>'; };
    var li = function (x) { return '<li>' + esc(x[0]) + ': ' + nm(x[1]) + ' — ' + esc(x[2]) + '</li>'; }, li2 = function (x) { return '<li>' + nm(x[0]) + ' — ' + esc(x[1]) + '</li>'; };
    var box = function (cls, t, arr, fn, empty) { return '<div class="cx-box ' + cls + '"><h4>' + t + '</h4>' + (arr.length ? '<ul>' + arr.map(fn).join('') + '</ul>' : '<p class="cx-sub">' + empty + '</p>') + '</div>'; };
    var mk = Object.keys(I.mkTot).map(function (k) { var x = I.mkTot[k]; return '<li><b>' + esc(k) + '</b>: صرف ' + Math.round(x.sp).toLocaleString('en-US') + ' • ' + x.conf + ' مؤكد • تكلفة المؤكد ' + (x.conf ? Math.round(x.sp / x.conf).toLocaleString('en-US') : '—') + ' <span class="cx-sub">• منتجاته: ' + esc(Object.keys(x.prods).join('، ') || '—') + '</span></li>'; }).join('');
    var shared = I.mkCmp.map(function (g) { return '<li>' + esc(g.p) + ': ' + Object.keys(g.a).map(function (k) { var x = g.a[k]; return esc(k) + ' ' + (x.conf ? Math.round(x.sp / x.conf).toLocaleString('en-US') : '—'); }).join(' مقابل ') + ' للمؤكد</li>'; }).join('');
    var cand = I.cand.map(function (c) { return '<tr><td><bdi>' + esc(c.r.c.n) + '</bdi><div class="cx-sub">' + esc(c.r.c.mk) + (c.r.c.prod ? ' • ' + esc(c.r.c.prod) : '') + '</div></td><td><b>' + esc(c.act) + '</b></td><td>' + esc(c.why) + '</td><td>' + esc(c.nums) + '</td><td>' + esc(c.conf) + '</td><td class="cx-sub">' + esc(c.miss) + '</td></tr>'; }).join('');
    return '<h3 class="cx-h">الخلاصة التنفيذية <small>«' + esc(perL(S.per)) + '» — المقارنة جوه نفس المنتج بس (وسيط حملات المنتج اللي فيها ' + MIN_CONF + ' مؤكد أو أكتر)، مش بوسيط عام ولا بحدود ثابتة</small></h3>'
      + '<div class="cx-g3">' + box('g', 'الأفضل (جوه نفس المنتج)', I.best, li, 'مفيش منتج فيه حملتين مؤهلتين للمقارنة في الفترة دي')
      + box('r', 'الأسوأ (جوه نفس المنتج)', I.worst, li, 'مفيش حملة أسوأ بوضوح من وسيط منتجها')
      + (cxSolo() ? '' : '<div class="cx-box"><h4>كريم وعساف وحامد</h4><ul>' + mk + '</ul><p class="cx-sub">' + (shared ? 'مقارنة عادلة على المنتجات المشتركة:</p><ul>' + shared + '</ul>' : 'مفيش منتج مشترك بينهم في الفترة دي — المنتجات متوزعة (عساف الحوامل، كريم الباقي)، فالإجمالي مش مقارنة عادلة</p>') + '</div>') + '</div>'
      + '<div class="cx-g3" style="margin-top:12px">' + box('r', 'تنبيهات: صرف من غير نتائج (تنبيه مش توصية)', I.perf, li2, 'مفيش حملة صرفت من غير طلبات أو من غير مؤكد')
      + box('a', 'طلبات من غير إثبات (ضعف إسناد)', I.attr, li2, 'مفيش') + box('a', 'بيانات ناقصة أو بكسل/UTM مش محسوم', I.data, li2, 'مفيش ملاحظات على الحملات الشغالة') + '</div>'
      + '<h3 class="cx-h">التوصية الحسابية التلقائية لكل حملة شغالة <small>إرشادات مراجعة مبدئية (مش شروط مانعة): عمر 7 أيام • ' + MIN_CONF + ' مؤكد • نضج 60% • إسناد مثبت 50% — اللي مش متحقق مكتوب جنب الحملة وبيقلل الثقة • مؤشرات حجم العينة (تمن 4 مؤكد قبل الإيقاف، و5 مؤكد قبل التوسع) تجريبية مش معتمدة — بتتكتب وبتقلل الثقة بس • الربحية مش شرط للتوسع • كله للمراجعة بس ومفيش أي تنفيذ</small></h3>'
      + (cand ? '<div class="cx-tw"><table class="cx-t cx-cand"><thead><tr><th>الحملة</th><th>التوصية الحسابية</th><th>السبب</th><th>الأرقام</th><th>الثقة</th><th>بيانات ناقصة ممكن تأثر</th></tr></thead><tbody>' + cand + '</tbody></table></div>' : '<p class="cx-sub">مفيش حملات شغالة بصرف في الفترة دي</p>');
  }
  function agents(raw) { // 14/12 PKG_AGENT_RECS: خمس طبقات منفصلة — تحليل تلقائي • توصيات الوكلاء • عدّت R&Q • معتمدة من المالك • اتنفذت فعلاً
    var core = raw && raw.core || {}, AR = core.agentRecs, de = core.decisions || [], C = CMPV.data && CMPV.data.C || [], where = {};
    C.forEach(function (c) { where[c.id] = { c: c, lv: 'الحملة', n: c.n }; (c.AS || []).forEach(function (a) { where[a.id] = { c: c, lv: 'المجموعة', n: a.n }; (a.ads || []).forEach(function (d) { where[d.id] = { c: c, lv: 'الإعلان', n: d.n, as: a.n }; }); }); });
    var mkOk = function (mk) { return S.mk === 'all' || !mk || mk === S.mk; };
    var dl = function (d) { return '<li><span class="num">' + esc(d.id) + '</span> — ' + esc(String(d.proposed || d.action).slice(0, 140)) + ' <span class="cx-sub">• ' + esc(d.status) + ' • <span class="num">' + esc(d.at) + '</span></span></li>'; };
    var ids = {}; C.forEach(function (c) { ids[c.id] = 1; });
    var rel = de.filter(function (d) { var t = JSON.stringify(d); return Object.keys(ids).some(function (i) { return t.indexOf(i) >= 0; }); });
    var exe = rel.filter(function (d) { return /^منفذ|اتنفذ/.test(d.status || ''); }), apr = rel.filter(function (d) { return /معتمد/.test(d.status || '') && !/^منفذ|اتنفذ/.test(d.status || ''); });
    var head = '<h3 class="cx-h">الوكلاء والقرارات <small>خمس طبقات منفصلة — عدّى R&Q ≠ موافقة • مفيش أي تنفيذ من الصفحة دي</small></h3>';
    var L1 = '<div class="cx-box"><h4>1 • التحليل التلقائي</h4><p class="cx-sub">«الخلاصة التنفيذية» فوق — حسابية من نفس الأرقام، مش رأي وكيل، وبتتحسب تاني مع كل فلتر.</p></div>';
    if (!AR) return head + '<div class="cx-g3">' + L1 + '<div class="cx-box a"><h4>2 • توصيات الوكلاء</h4><p class="cx-sub">بيانات التوصيات لسه مش في اللقطة الحالية (خطوة اللوحة الجديدة لسه ماتنشرتش).</p></div></div>';
    if (AR.error) return head + '<div class="cx-g3">' + L1 + '<div class="cx-box b"><h4>2 • توصيات الوكلاء</h4><p class="cx-sub">تعذّر بناء التوصيات في آخر تحديث: ' + esc(AR.error) + '</p></div></div>';
    var R = (AR.recs || []).filter(function (o) { return mkOk(o.mk); }), live = R.filter(function (o) { return o.status !== 'منتهية'; }), ended = R.filter(function (o) { return o.status === 'منتهية'; });
    var rqOf = function (o) { var v = o.last && o.last.rq || {}, p = o.rqLast; return v.v === 'مستني' && p ? { v: v.v, txt: 'دورة ' + o.last.cycle + ' مستنية R&Q • آخر حكم ' + p.v + ' (' + p.cycle + ')', ok: /^PASS/.test(p.v) } : { v: v.v, txt: (v.v || '—') + (v.note ? ' — ' + v.note : ''), ok: /^PASS/.test(v.v || '') }; };
    var card = function (o) { var w = where[o.eid] || {}, l = o.last || {}, q = rqOf(o);
      return '<div class="cx-rec ' + (o.kind === 'فرصة' ? 'g' : 'b') + '"><div class="cx-rh"><b>' + esc(o.kind) + ' • ' + esc(o.action) + '</b><span class="cx-sub"> ' + esc(o.agent) + ' • <span class="num">' + esc(String(l.at || '').slice(0, 16).replace('T', ' ')) + '</span> • ' + esc(o.status) + '</span></div>'
        + '<div class="cx-sub">' + esc(o.mk || '—') + ' • المنتج: ' + esc(w.c ? w.c.prod || 'غير محدد' : 'غير معروف') + ' • ' + esc(w.lv || o.level) + ': ' + esc(w.n || o.ename) + (w.lv && w.lv !== 'الحملة' ? ' (حملة ' + esc(w.c.n) + ')' : '') + ' • <span class="num">' + esc(o.eid) + '</span></div>'
        + '<div>المقترح: ' + esc(l.proposed) + (l.current ? ' <span class="cx-sub">(الحالي: ' + esc(l.current) + ')</span>' : '') + '</div>'
        + '<div class="cx-sub">الأسباب والأرقام: ' + esc(l.reason) + '</div>'
        + '<div class="cx-sub">الفترة اللي اتبنت عليها: ' + esc(l.period || '—') + ' • الثقة: ' + esc(l.conf || '—') + ' • المخاطر: ' + esc(l.risks || '—') + '</div>'
        + '<div class="cx-sub">R&Q: <b class="' + (q.ok ? 'cx-g' : /FAIL/.test(q.v) ? 'cx-b' : 'cx-m') + '">' + esc(q.txt) + '</b></div>'
        + '<div class="cx-sub">' + (o.repeats > 1 ? 'متكررة ' + o.repeats + ' دورات من أول ظهور ' + esc(o.first) + ' • ' : 'أول ظهور ' + esc(o.first) + ' • ') + 'آخر مراجعة ' + esc(l.cycle)
        + (o.decision ? ' • القرار المرتبط <span class="num">' + esc(o.decision.id) + '</span>: ' + esc(o.decision.status) : ' • مفيش قرار مربوط')
        + (o.related ? ' • قرار تاني على نفس الكيان (مش موافقة على التوصية) <span class="num">' + esc(o.related.id) + '</span>: ' + esc(o.related.status) : '') + (o.stale ? ' • ' + esc(o.stale) : '') + '</div></div>'; };
    var passed = live.filter(function (o) { return rqOf(o).ok; });
    var L2 = '<div class="cx-box"><h4>2 • توصيات الوكلاء (' + live.length + ')</h4>' + (live.length ? live.map(card).join('') : '<p class="cx-sub">مفيش توصية مفتوحة' + (S.mk !== 'all' ? ' لـ' + esc(S.mk) : '') + ' في آخر ' + esc(AR.since ? 'دورات من ' + AR.since : 'دورات') + '</p>') + '</div>';
    var L3 = '<div class="cx-box a"><h4>3 • عدّت مراجعة R&Q (' + passed.length + ')</h4><p class="cx-sub">مراجعة جودة الأدلة بس — مش موافقة، ومحتاجة قرارك.</p>' + (passed.length ? '<ul>' + passed.map(function (o) { return '<li>' + esc(o.agent) + ': ' + esc(o.action) + ' — ' + esc(o.ename) + ' <span class="cx-sub">• ' + esc(rqOf(o).txt.slice(0, 120)) + '</span></li>'; }).join('') + '</ul>' : '<p class="cx-sub">مفيش</p>') + '</div>';
    var L4 = '<div class="cx-box g"><h4>4 • معتمدة من المالك (' + apr.length + ')</h4>' + (apr.length ? '<ul>' + apr.slice(0, 8).map(dl).join('') + '</ul>' : '<p class="cx-sub">مفيش قرار معتمد مستني تنفيذ على الحملات المعروضة</p>') + '</div>';
    var L5 = '<div class="cx-box g"><h4>5 • اتنفذت فعلاً (' + exe.length + ')</h4>' + (exe.length ? '<ul>' + exe.slice(0, 8).map(dl).join('') + '</ul>' : '<p class="cx-sub">مفيش</p>') + '</div>';
    var dis = (AR.disagree || []), asks = (AR.asks || []), vio = AR.violations || [];
    var X = (dis.length ? '<div class="cx-box b"><h4>خلافات بين الوكلاء أو مع R&Q (' + dis.length + ')</h4><ul>' + dis.map(function (d) { return '<li>' + esc(d.ename) + ': ' + esc(d.a) + ' ⟷ ' + esc(d.b) + '</li>'; }).join('') + '</ul></div>' : '')
      + (asks.length ? '<div class="cx-box"><h4>طلبات قرار من الوكلاء — آخر دورة (' + asks.length + ')</h4><ul>' + asks.map(function (a) { return '<li><b>' + esc(a.agent) + '</b> <span class="cx-sub num">' + esc(String(a.at || '').slice(0, 16).replace('T', ' ')) + '</span>' + (a.seen > 1 ? ' <span class="cx-sub">(متكرر ' + a.seen + ' دورات من ' + esc(a.first) + ')</span>' : '') + ' — ' + esc(a.text) + '</li>'; }).join('') + '</ul></div>' : '')
      + (ended.length ? '<div class="cx-box"><h4>منتهية (' + ended.length + ')</h4><ul>' + ended.map(function (o) { return '<li>' + esc(o.agent) + ': ' + esc(o.action) + ' — ' + esc(o.ename) + ' <span class="cx-sub">• ' + esc(o.stale) + '</span></li>'; }).join('') + '</ul></div>' : '')
      + (vio.length ? '<div class="cx-box a"><h4>اقتراحات مكتوبة مش متوافقة مع السياسة — اتفصلت عن التوصيات، ومش تنفيذ (' + vio.length + ')</h4><ul>' + vio.map(function (v) { return '<li>' + esc(v.agent) + ' • ' + esc(v.cycle) + ' — ' + esc(v.why) + '</li>'; }).join('') + '</ul></div>' : '');
    var lc = AR.lastCycles || {};
    return head + '<p class="cx-sub">آخر دورة سليمة لكل وكيل: ' + Object.keys(lc).map(function (k) { return esc(k) + ' ' + esc(lc[k]); }).join(' • ') + ' • اتبنت ' + esc(String(AR.built || '').slice(0, 16).replace('T', ' ')) + '</p>'
      + '<div class="cx-g3 cx-g4">' + L1 + L3 + L4 + L5 + '</div>' + L2 + X;
  }
  var RAW = null;
  function html() {
    if (!CMPV.data) return '<section id="cxr" class="pn"><p class="sub">' + (CMPV.err ? esc(CMPV.err) : 'جاري تحميل بيانات الحملات…') + '</p></section>';
    var m = model(CMPV.data);
    return '<section class="cx" id="cxr"><div class="cx-hd"><div><h2>التقرير التنفيذي للحملات</h2><div class="cx-sub">الصرف من Meta • الطلبات من الإسناد الحقيقي للسيستم • ' + esc(perL(S.per)) + '</div></div></div>'
      + fresh(m, CMPV.data) + filters(m, CMPV.data) + kpis(m)
      + '<h3 class="cx-h">الحملات بالتفصيل <small>اضغط على الحملة لعرض المجموعات، وعلى المجموعة لعرض الإعلانات • تكاليف ملونة مقارنة بوسيط الحملات المؤهلة</small></h3>' + table(m)
      + '<p class="cx-note">الشريط: <i class="cx-dot" style="background:var(--teal)"></i> مسلّم <i class="cx-dot" style="background:var(--cx-open)"></i> مفتوح <i class="cx-dot" style="background:var(--red)"></i> ملغي <i class="cx-dot" style="background:var(--cx-ret)"></i> مرتجع • حدث التحسين من Meta مباشرة، مش من اسم المجموعة</p>'
      + recon(m) + summary(m) + agents(RAW) + '</section>';
  }
  var KV = [['الطلبات الحقيقية', 'reg', 'vr'], ['المؤكدة', 'conf', 'vc'], ['المسلّمة', 'dl', 'vd'], ['الملغاة', 'cx', 'vx'], ['المرتجعة', 'ret', 'vt'], ['لسه مفتوحة', 'op', 'vo']];
  function cxSolo() { return typeof mkSolo === 'function' && mkSolo(); } // 18/12: مسوق بنطاق = من غير مقارنة بمسوق تاني ولا فلتر مسوقين
  function cxCanExp() { return typeof ACT === 'function' && ACT('export'); } // 18/12: التصدير والطباعة لصاحب صلاحية «تصدير / PDF» بس (حامد مشاهدة بس) — نفس شرط زرار PDF الرئيسي
  function xls() { // جدول الحملات بالفترة والفلاتر المختارة — من غير أي بيانات عملاء
    var m = model(CMPV.data), H = ['المسوق', 'الحملة', 'المنتج', 'الحالة', 'حدث التحسين', 'الميزانية اليومية', 'الصرف', 'طلبات', 'مؤكد', 'مسلّم', 'ملغي', 'مرتجع', 'مفتوح', 'تكلفة الحقيقي', 'تكلفة المؤكد', 'تكلفة غير الملغي', 'تكلفة المسلّم', 'الإسناد المثبت %', 'الثقة', 'ممكن لحد (غير مؤكد)'];
    var R = m.pool.map(function (r) { var w = r.w || {}, c = r.c, n = function (v) { return v == null ? 'غير متاح' : Math.round(v); };
      return [c.mk, c.n, c.prod || '', c.st, evL(c.optEv), c.bud && c.bud.d || '', n(w.sp), w.reg, w.conf, w.dl, w.cx, w.ret, w.op, n(w.cReg), n(w.cConf), n(w.cNc), n(w.cDl), w.provenPct == null ? '' : w.provenPct, conf_(c, w)[0], ddU(c.id).length || '']; });
    var t = '<html><head><meta charset="utf-8"></head><body><table border="1"><tr><td colspan="20">التقرير التنفيذي للحملات — ' + esc(perL(S.per)) + ' • المسوق: ' + esc(S.mk === 'all' ? 'الكل' : S.mk) + ' • الحالة: ' + esc(S.run) + ' • المنتج: ' + esc(S.prod) + '</td></tr>' + (DD() ? '<tr><td colspan="20">الطلب الحقيقي بتعريف Torath CO (المكرر طلب واحد، والاستبدال والاسترجاع برّه) • «ممكن لحد» = طلبات مكررة متوزعة على أكتر من حملة لنفس المسوق، مش متنسبة لأي حملة — غير مؤكد ومش متوزع تقديرياً • التصحيح ' + esc(DD().at || '') + '</td></tr>' : (CMPV.data.meta.dedupe ? '<tr><td colspan="20">تنبيه: الأرقام بتعريف الإسناد القديم — ' + esc(CMPV.data.meta.dedupe.why || '') + '</td></tr>' : '')) + '<tr>' + H.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>'
      + R.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'
      + '<br><table border="1"><tr><th>الكارت</th><th>عدد الطلبات</th><th>القيمة (EGP)</th><th>% من قيمة الطلبات الحقيقية</th></tr>' + KV.map(function (x) { var T = m.T, v = T[x[2]]; return '<tr><td>' + esc(x[0]) + '</td><td>' + T[x[1]] + '</td><td>' + (v == null ? 'غير متاح' : Math.round(v)) + '</td><td>' + (v == null || !T.vr ? '' : pc(v, T.vr) + '%') + '</td></tr>'; }).join('') + '</table></body></html>'; // 16/12: قيم الكروت بنفس الفترة والفلاتر
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + t], { type: 'application/vnd.ms-excel' })); a.download = 'التقرير_التنفيذي_للحملات_' + S.per + '.xls'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  // تحديث جوه التبويب من غير إعادة تحميل الصفحة: مفيش تفريغ للبيانات، الفلاتر والمفتوح ومكان القراءة زي ما هم، ومفيش إعادة رسم لو اللقطة نفسها
  var lastErr = '', failures = 0, lastCheck = 0, nextTry = 0;
  function active() {
    return typeof CMPV !== 'undefined' && CMPV.tab === 'cxr' && document.getElementById('cxr');
  }
  function refreshDue() {
    if (active() && document.visibilityState === 'visible' &&
        Date.now() >= nextTry && Date.now() - lastCheck >= 15 * 60000) reload(false);
  }
  function ensure() {
    if (!CMPV.data && Date.now() >= nextTry) reload(false);
    else if (CMPV.tab === 'cxr' && Date.now() - lastCheck >= 15 * 60000 && Date.now() >= nextTry)
      setTimeout(refreshDue, 0);
  }
  function reload(manual) {
    if (CMPV.loading) return;
    CMPV.loading = true;
    // The portal keeps the pending read until sign-in or network recovery.
    // Do not queue another read while it waits. Keep a full timeout after resume.
    var settled = false, waiting = false, timer = setTimeout(deadline, 90000);
    function deadline() {
      if (settled) return;
      var box = document.getElementById('__signin');
      if ((box && box.style.display !== 'none') ||
          (typeof navigator !== 'undefined' && navigator.onLine === false)) {
        waiting = true;
        timer = setTimeout(deadline, 5000);
      } else if (waiting) {
        waiting = false;
        timer = setTimeout(deadline, 90000);
      } else finish(null);
    }
    function finish(d, raw) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      CMPV.loading = false;
      var prev = CMPV.data, built = Date.parse(d && d.meta && d.meta.built);
      if (d && d.meta && Array.isArray(d.C) && d.C.every(function (c) { return c && typeof c === 'object'; }) && isFinite(built) &&
          (!prev || built >= Date.parse(prev.meta.built))) {
        d.C.forEach(function (c) { if (c && c.st === 'UNKNOWN' && c.metaStatus === 'WITH_ISSUES') c.st = 'WITH_ISSUES'; });
        if (raw) RAW = raw;
        CMPV.data = d;
        CMPV.err = lastErr = '';
        failures = 0;
        lastCheck = Date.now();
        nextTry = 0;
      } else {
        var retry = Math.min(15, Math.pow(2, Math.min(failures++, 4))) * 60000;
        nextTry = Date.now() + retry;
        lastCheck = 0;
        if (prev) lastErr = 'تعذّر التحديث — المعروض آخر نسخة صحيحة';
        else CMPV.err = 'تعذّر تحميل بيانات الحملات. إعادة المحاولة تلقائيًا عند توفر البيانات.';
        setTimeout(refreshDue, retry);
      }
      if (typeof P !== 'undefined' && P !== 'mkr') return;
      if (CMPV.tab === 'camp' && (!prev || prev !== CMPV.data)) draw();
      if (active()) {
        if (prev) keep(draw); else draw();
      }
    }
    try { (window.__CMP_SOURCE || window.cmpSourcePortal_)(finish, function () { finish(null); }); }
    catch (e) { finish(null); }
  }
  function keep(fn) { if (!document.getElementById('cxr')) return; var y = window.scrollY, tw = document.querySelector('#cxr .cx-tw'), x = tw ? tw.scrollLeft : 0; fn(); window.scrollTo(0, y); var t2 = document.querySelector('#cxr .cx-tw'); if (t2) t2.scrollLeft = x; }
  // مصدر خام اللوحة (للوكلاء والقرارات): نفس نداء portalMos اللي cmpLoad_ بيعمله — بنحتفظ بالرد كامل بدل ما نعيد النداء
  if (!window.__CMP_SOURCE) window.__CMP_SOURCE = function (ok, ko) { google.script.run.withSuccessHandler(function (d) { var c = d && d.ext && d.ext.campaigns; if (c && c.meta) c.__dashAt = d.builtAt || ''; ok(c, d); }).withFailureHandler(ko).portalMos(typeof PV === 'string' ? PV : ''); };
  // تحديث تلقائي: كل 15 دقيقة طول ما التبويب مفتوح والصفحة ظاهرة (البيانات نفسها بتتبني كل ساعة)
  setInterval(refreshDue, 60000);
  document.addEventListener('visibilitychange', refreshDue);
  window.addEventListener('pageshow', refreshDue);
  window.addEventListener('online', refreshDue);
  window.addEventListener('focus', refreshDue);
  document.addEventListener('click', function (e) { var nm = e.target.closest && e.target.closest('#cxr .cx-nmt'); if (nm && window.matchMedia && window.matchMedia('(hover: none)').matches && nm.scrollWidth > nm.clientWidth + 1 && !nm.classList.contains('full')) { nm.classList.add('full'); e.stopPropagation(); return; } var t = e.target.closest && e.target.closest('[data-cx]'); if (!t || !document.getElementById('cxr')) return; var v = t.getAttribute('data-cx'), i = v.indexOf(':'), g = v.slice(0, i), k = v.slice(i + 1);
    if (g === 'per' && k === 'cu' && !S.cf && DAYS()) { var dt = DAYS().to, z = new Date(dt + 'T00:00:00Z'); z.setUTCDate(z.getUTCDate() - 6); S.ct = dt; S.cf = z.toISOString().slice(0, 10) < DAYS().from ? DAYS().from : z.toISOString().slice(0, 10); }
    if (g === 'per' || g === 'mk' || g === 'run') S[g] = k; else if (g === 'c') S.open[k] = !S.open[k]; else if (g === 'a') S.openAs[k] = !S.openAs[k];
    else if (g === 'act') { if (k === 'refresh') return reload(true); if ((k === 'xls' || k === 'pdf') && !cxCanExp()) return; if (k === 'xls') return xls(); if (k === 'pdf') { var b = document.getElementById('pdf'); return b ? b.click() : window.print(); } }
    draw(); });
  document.addEventListener('change', function (e) { var t = e.target; if (!t.getAttribute || !t.getAttribute('data-cxs') || !document.getElementById('cxr')) return; S[t.getAttribute('data-cxs')] = t.value; draw(); });
  window.__CXR = { ensure: ensure, html: html, _reload: reload, _setRaw: function (r) { RAW = r; }, _model: model, _insights: insights, _W: W, _S: S, _perInfo: perInfo, _cuBad: cuBad, _xlsRows: function () { return model(CMPV.data).pool; } };
})();
