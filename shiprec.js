// ===== مطابقة شحنات وحسابات بوسطة — تبويب جوه «شركات الشحن» (ملف جديد، موافقة المالك 13/12) =====
// 13/12 18:05 (قرار المالك النهائي): النطاق بوسطة بس — مفيش مصنع ولا مناديب ولا سجل التوريدات ولا أي حسابات عامة.
// بيستخدم أدوات الصفحة نفسها: n · pc · esc · kpi · grid · head · draw. مفيش أي تعديل على حسابات الصفحة القديمة.
// كل رقم ليه حساب واحد هنا (srAgg_) وكل التبويبات بتقرا منه.
(function () {
  'use strict';
  var S = { view: 'old', tab: 'sum', gran: 'm', pb: 'del', data: null, loading: false, err: '', q: '', f: { dt: 'day', from: '', to: '', move: '', stage: '', prod: '', gov: '', bsz: '' }, open: null, sort: null };
  window.__SR = S;
  var TABS = [['sum', 'الملخص العام'], ['all', 'جميع طلبات وشحنات بوسطة'], ['size', 'أنواع وأحجام الشحنات'], ['fees', 'الرسوم والمصروفات'], ['due', 'التحصيل والمستحقات'], ['bat', 'دفعات التحويل والتوريدات'], ['diff', 'المطابقة والفروق']];
  var LV = ['الطلب مربوط بالشحنة', 'الشحنة موجودة عند بوسطة', 'الحالة متسقة', 'التحصيل = الطلب + الرسوم المعتمدة والتقريب', 'المحصّل = المطلوب', 'الصافي = المحصّل − الرسوم', 'مدرجة في دفعة تحويل'];
  var GAPN = { G1: 'من غير رقم تحويل في الشيت القديم', G2: 'سطر ماليات من غير رقم طلب', G3: 'اتمسحت من بوسطة' };
  var FOCUS = ['كرسي صلاة', 'ترابيزة', 'حامل مصحف', 'مبخرة'];
  var MSTS = ['', 'مطابق تماماً', 'بعد الرسوم', 'بعد الرسوم والتقريب', 'فرق غير مبرر', 'بيانات غير كافية', 'مش منطبق'];
  function N0(v) { return v === null || v === undefined || v === '' ? '<span class="sub">غير متاح</span>' : n(v); }
  function money(v) { return v === null || v === undefined ? '<span class="sub">غير متاح</span>' : n(v) + '<small>ج.م</small>'; }
  function cairo(iso) { var t = Date.parse(iso); if (!isFinite(t)) return ''; return new Date(t + 2 * 3600e3).toISOString().slice(0, 16).replace('T', ' '); } // توقيت القاهرة
  function dshort(s) { return s ? '<span class="num">' + esc(String(s).slice(0, 10)) + '</span>' : '<span class="sub">—</span>'; }
  function sum(a, f) { var t = 0, any = false; a.forEach(function (r) { var v = f(r); if (v !== null && v !== undefined && isFinite(v)) { t += Number(v); any = true; } }); return any ? t : null; }
  function cnt(a, f) { return a.filter(f).length; }
  function byKey(a, k) { var o = {}; a.forEach(function (r) { var v = k(r) || '—'; (o[v] = o[v] || []).push(r); }); return o; }
  function rows() { var d = S.data; if (!d) return []; var F = d.F; return d._objs || (d._objs = d.rows.map(function (x) { var o = {}; F.forEach(function (k, i) { o[k] = x[i]; }); return o; })); }
  function dateOf(r) { return S.f.dt === 'sent' ? r.sent : S.f.dt === 'trd' ? String(r.trd || '').slice(0, 10) : r.day; }
  function filtered() {
    var q = S.q.trim(), f = S.f;
    return rows().filter(function (r) {
      if (q && String(r.t).indexOf(q) < 0 && String(r.ord).indexOf(q) < 0 && String(r.tid).indexOf(q.toUpperCase()) < 0) return false;
      var d = dateOf(r); if (f.from && (!d || d < f.from)) return false; if (f.to && (!d || d > f.to)) return false;
      if (f.move && r.move !== f.move) return false; if (f.stage && String(r.stage) !== f.stage) return false; if (f.prod && r.prod !== f.prod) return false;
      if (f.gov && r.gov !== f.gov) return false; if (f.bsz && (r.bsz || 'غير متاح') !== f.bsz) return false;
      return true;
    });
  }
  // ---------- الحساب الواحد لكل رقم ----------
  // 13/12: قيمة الطلب بتتعد مرة واحدة لكل طلب حتى لو ليه أكتر من شحنة أو محاولة
  function ordVal(R) { var seen = {}, t = 0, any = false; R.forEach(function (r) { if (r.move !== 'تسليم' || r.oval === null || r.oval === undefined) return; var k = r.ord || ('t:' + r.t); if (seen[k]) return; seen[k] = 1; t += r.oval; any = true; }); return any ? t : null; }
  function ordCount(R) { var seen = {}, c = 0; R.forEach(function (r) { if (r.ord && !seen[r.ord]) { seen[r.ord] = 1; c++; } }); return c; }
  function srAgg_(R) {
    var bosta = R.filter(function (r) { return r.src === 'بوسطة'; }), del = R.filter(function (r) { return r.code === 45; });
    var A = {
      n: R.length, nBosta: bosta.length, nDel: del.length, nRet: cnt(R, function (r) { return r.move === 'مرتجع'; }), nCrp: cnt(R, function (r) { return r.move === 'استرجاع'; }), nExc: cnt(R, function (r) { return r.move === 'استبدال'; }),
      nTransit: cnt(R, function (r) { return r.stage === 1; }),
      // مراحل الفلوس العشرة (التعريف الجديد)
      m1: ordVal(R), nOrd: ordCount(R),
      m2: sum(R, function (r) { return r.codReq; }),
      m3: sum(del, function (r) { return r.col; }),
      m4: sum(R, function (r) { return r.wal ? r.net : null; }),
      m5: sum(R, function (r) { return r.wal && !r.tid ? r.net : null; }),
      m6: sum(R, function (r) { return r.tid ? r.net : null; }),
      m7: sum(R, function (r) { return r.trd ? r.net : null; }),
      m8: null, m9: null,
      fees: sum(R, function (r) { return r.fees; }), net: sum(R, function (r) { return r.net; }),
      notWallet: sum(R, function (r) { return r.stage >= 2 && r.stage <= 5 ? r.net : null; }),
      unproven: sum(R, function (r) { return r.stage === 5 ? r.oldNet : null; }),
      negNet: sum(R, function (r) { return r.net !== null && r.net < 0 && r.stage < 8 ? r.net : null; }),
      stage: {}
    };
    for (var s = 1; s <= 10; s++) A.stage[s] = { c: 0, v: null };
    R.forEach(function (r) { var x = A.stage[r.stage]; if (!x) return; x.c++; if (r.net !== null) x.v = (x.v || 0) + r.net; });
    return A;
  }
  function batches(R) {
    var g = byKey(R.filter(function (r) { return r.tid; }), function (r) { return r.tid; }), out = [];
    Object.keys(g).forEach(function (k) {
      var a = g[k], bams = {}; a.forEach(function (r) { if (r.bam !== null) bams[String(r.bam)] = 1; });
      var bv = Object.keys(bams), raw = bv.length === 1 ? Number(bv[0]) : null; // 13/12: حقل cashout.amount من بوسطة — طلع مش بيساوي صافي الشحنات ولا التحويل المؤكد (دفعة 13/12: 208,337.94 قصاد تأكيد 74,769.35) فمش بيتعامل كمبلغ تحويل
      var bam = null, net = sum(a, function (r) { return r.net; }), diff = null;
      var first = String(a.map(function (r) { return r.wal; }).sort()[0] || '').slice(0, 10);
      var st = !a[0].trd ? 'لسه مفيش تاريخ تحويل من بوسطة' : first < (S.data.covFrom || '') ? 'تاريخ تحويل من بوسطة • نقص تغطية محتمل (قبل بداية البيانات)' : 'تاريخ تحويل من بوسطة • مبلغ التحويل الفعلي لم يثبت بعد';
      out.push({ id: k, date: String(a[0].trd || '').slice(0, 10), n: a.length, col: sum(a, function (r) { return r.col; }), fees: sum(a, function (r) { return r.fees; }), vat: sum(a, function (r) { return r.vat; }),
        disc: sum(a, function (r) { return r.disc; }), comp: sum(a, function (r) { return r.comp; }), net: net, bam: bam, raw: raw, diff: diff, rec: null, st: st, ok: false });
    });
    return out.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }
  // ---------- عناصر مشتركة ----------
  function seg(name, items, cur) { return '<div class="seg per noprint" role="group">' + items.map(function (x) { return '<button type="button" data-sr="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (cur === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  function table(h, body, foot) { return '<div class="tw cd"><table class="t"><thead><tr>' + h.map(function (x) { return '<th scope="col"' + (x[1] ? ' class="e"' : '') + '>' + x[0] + '</th>'; }).join('') + '</tr></thead><tbody>' + body + '</tbody>' + (foot || '') + '</table></div>'; }
  function sec(t, inner, sub) { return '<section class="sec"><div class="sh"><h2>' + t + '</h2>' + (sub ? '<span class="sub">' + sub + '</span>' : '') + '</div>' + inner + '</section>'; }
  function opt(name, list, cur, all) { return '<label>' + all + '<select data-srf="' + name + '"><option value="">الكل</option>' + list.map(function (v) { return '<option' + (String(cur) === String(v[0]) ? ' selected' : '') + ' value="' + esc(v[0]) + '">' + esc(v[1]) + '</option>'; }).join('') + '</select></label>'; }
  function uniq(f) { var o = {}; rows().forEach(function (r) { var v = f(r); if (v) o[v] = 1; }); return Object.keys(o).sort().map(function (v) { return [v, v]; }); }
  function freshness() {
    var s = S.data.sources, d = s.det || {}, lr = d.lastRun || {}, ok = d.lastOkRun || {};
    var STOP = { fin_sync_not_done: 'شرط انتظار المسار 13 (اتصلّح 14/12)', money_ran_recently: 'التشغيلة المالية اشتغلت من أقل من 50 دقيقة', retry_after_pending: 'بوسطة طالبة ننتظر', rate_429: 'بوسطة رفضت لكثرة الطلبات', auth_401: 'الصلاحية اترفضت', auth_403: 'الصلاحية اترفضت' };
    var it = function (t, at, note, dOnly) { return '<div><div class="t">' + t + '</div><div class="v" style="font-size:14px">' + (at ? '<span class="num">' + esc(dOnly ? cairo(at).slice(0, 10) : cairo(at)) + '</span>' + (dOnly ? ' <span class="sub">(تاريخ بس من غير ساعة)</span>' : '') : '<span class="sub">غير متاح</span>') + '</div><div class="s">' + (note || '') + '</div></div>'; };
    return '<section class="pn noprint"><div class="lgd" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">'
      + it('آخر بيانات مالية من بوسطة', d.lastOk, n(d.ok) + ' شحنة مقروءة' + (d.notFound ? ' • ' + n(d.notFound) + ' مش موجودة' : '') + (d.errors ? ' • ' + n(d.errors) + ' خطأ' : ''))
      + it('آخر محاولة مزامنة', lr.ended, lr.ended ? n(Number(lr.calls) || 0) + ' نداء' + (Number(lr.calls) ? '' : ' — مش مزامنة ناجحة') + (lr.stopped_reason ? ' • سبب الوقف: ' + esc(STOP[lr.stopped_reason] || lr.stopped_reason) : '') : '')
      + it('آخر مزامنة ناجحة فعلاً', ok.ended, ok.ended ? n(Number(ok.calls) || 0) + ' نداء • ' + n(Number(ok.ok) || 0) + ' قراية سليمة' : 'مفيش تشغيلة ناجحة متسجلة')
      + '<div><div class="t">شحنات مستنية / بياناتها قديمة</div><div class="v" style="font-size:14px"><span class="num">' + n(d.waitFirst || 0) + '</span> مستنية أول قراية • <span class="num">' + n(d.stale || 0) + '</span> قديمة</div><div class="s">القديمة = ميعاد فحصها عدّى أو آخر قراية فشلت' + (d.fin13 && d.fin13.status !== 'fin13_updated_today' ? ' • ⚠ المسار 13 ماحدّثش شحنات يوم التشغيلة (آخر تحديث ' + esc(d.fin13.day || 'غير متاح') + ') — اكتشاف الجديد ممكن يكون ناقص' : '') + '</div></div>'
      + it('ماليات الشحنات (التكامل الحالي)', s.fin && s.fin.lastUpdate, 'بيتحدث مرتين يومياً 04:20 و16:20', s.fin && s.fin.dateOnly)
      + it('الشحنات (الحالات)', s.ship && s.ship.lastUpdate, 'بيتحدث كل دقيقتين', s.ship && s.ship.dateOnly)
      + '<div><div class="t">وصول التحويل لحساب تراث</div><div class="v" style="font-size:14px"><span class="sub">غير متاح</span></div><div class="s">برا نطاق الصفحة — المعروض هو اللي بوسطة أعلنته بس</div></div>'
      + '</div>' + ((S.data.warn || []).length ? '<p class="msg">⚠ ' + S.data.warn.map(esc).join(' • ') + '</p>' : '') + '<p class="pgs" style="font-size:12px;margin:0">الصفحة اتجهزت <span class="num">' + esc(cairo(S.data.asOf)) + '</span> بتوقيت القاهرة • <button type="button" class="mggs" data-sr="reload">تحديث دلوقتي</button></p></section>';
  }
  function filters() {
    var f = S.f;
    return '<div class="mgtf noprint" style="flex-wrap:wrap">'
      + '<label>بحث<input type="search" data-srq placeholder="تتبع / طلب / تحويل" value="' + esc(S.q) + '" style="width:170px"></label>'
      + '<label>نوع التاريخ<select data-srf="dt"><option value="day"' + (f.dt === 'day' ? ' selected' : '') + '>التسليم/الإرجاع</option><option value="sent"' + (f.dt === 'sent' ? ' selected' : '') + '>الإرسال</option><option value="trd"' + (f.dt === 'trd' ? ' selected' : '') + '>التحويل</option></select></label>'
      + '<label>من<input type="date" data-srf="from" value="' + esc(f.from) + '"></label><label>لحد<input type="date" data-srf="to" value="' + esc(f.to) + '"></label>'
      + opt('move', [['تسليم', 'تسليم'], ['مرتجع', 'مرتجع'], ['استرجاع', 'استرجاع'], ['استبدال', 'استبدال']], f.move, 'الحركة')
      + opt('stage', S.data.stages.map(function (x, i) { return [String(i), x]; }).slice(1), f.stage, 'مرحلة الفلوس')
      + opt('prod', uniq(function (r) { return r.prod; }), f.prod, 'المنتج') + opt('gov', uniq(function (r) { return r.gov; }), f.gov, 'المحافظة')
      + opt('bsz', uniq(function (r) { return r.bsz || 'غير متاح'; }), f.bsz, 'الحجم المحاسَب')
      + '<button type="button" class="mggs" data-sr="clear">مسح الفلاتر</button><button type="button" class="mggs" data-sr="csv">تصدير CSV</button><button type="button" class="mggs" data-sr="print">طباعة</button></div>';
  }

  // آخر توريد من بوسطة + مؤشر إن الصفحة أقدم من المصادر
  function lastTransfers(R) {
    var all = rows(), g = {};
    all.forEach(function (r) { var id = r.tid || r.tidOld; if (!id) return; var x = g[id] || (g[id] = { id: id, n: 0, net: 0, trd: '', trdOld: '', bam: null, inDet: 0 }); x.n++; x.net += r.net || 0; if (r.trd) x.trd = String(r.trd).slice(0, 10); if (r.trdOld) x.trdOld = r.trdOld; if (r.bam !== null) x.bam = r.bam; if (r.tid) x.inDet++; });
    var L = Object.keys(g).map(function (k) { return g[k]; }).sort(function (a, b) { return (b.trd || b.trdOld) < (a.trd || a.trdOld) ? -1 : 1; }), b = L[0];
    var body = '';
    if (b) body += '<tr><td class="b">بوسطة</td><td class="num">' + esc(b.id) + '</td><td>' + dshort(b.trd || b.trdOld) + (b.trd ? '' : ' <span class="sub">(من الماليات القديمة — بوسطة لسه مسجّلتهوش على الشحنات)</span>') + '</td><td class="e">' + n(b.n) + '</td><td class="e">' + n(b.net) + '</td><td class="e"><span class="sub">لم يثبت بعد</span></td><td class="e"><span class="sub">برا النطاق</span></td></tr>';
    var stale = all.filter(function (r) { return (r.tidOld && r.tidOld !== r.tid) || (r.trdOld && !r.trd); });
    var warn = stale.length ? '<p class="msg" style="border-color:var(--amb,#c80)">⚠ بيانات بوسطة في الصفحة أقدم من «ماليات الشحنات»: ' + n(stale.length) + ' شحنة ليها تحويل في الماليات ومش متسجّل عندنا من بوسطة لسه (صافيهم ' + n(sum(stale, function (r) { return r.net; })) + ' ج). المزامنة المستقلة بتعيد قراءتهم أول ما تتشغل.</p>' : '';
    return warn + confBreak() + sec('آخر توريد من بوسطة', table([['الجهة'], ['رقم الدفعة'], ['تاريخ التحويل'], ['شحنات', 1], ['صافي الشحنات', 1], ['مبلغ التحويل الفعلي', 1], ['الوصول لحساب تراث', 1]], body), 'صافي الشحنات مش مبلغ التحويل الفعلي • حقل cashout.amount من بوسطة مش بيساوي صافي الشحنات فمش بيتعرض كمبلغ تحويل • من بيانات بوسطة بس');
  }
  // 13/12 (المالك): تفصيل التوريد — المتوقع / المعلن من بوسطة / المؤكد من المالك / المثبت بمستند — كل رقم لوحده
  function confBreak() {
    var C = S.data.ownerConf || [], all = rows();
    return C.map(function (c) {
      var inB = all.filter(function (r) { return r.tid === c.ref || r.tidOld === c.ref; });
      var cand = all.filter(function (r) { return r.tid === c.ref || r.tidOld === c.ref || (String(r.trdOld || '') === c.day) || (!r.trd && !r.tid && String(r.nxt || '').slice(0, 10) === c.day); });
      var netC = sum(cand, function (r) { return r.net; }), netB = sum(inB, function (r) { return r.net; }), bam = (inB.filter(function (r) { return r.bam !== null; })[0] || {}).bam;
      var L = [['صافي الشحنات المرشّحة للتوريد (دخلت المحفظة وميعادها أو تحويلها ' + c.day + ')', netC, n(cand.length) + ' شحنة — من الماليات والمسار المستقل'],
        ['صافي الشحنات اللي بوسطة سجّلتها في الدفعة', netB, n(inB.length) + ' شحنة لحد آخر قراءة'],
        ['حقل cashout.amount من بوسطة (مش مبلغ التحويل)', bam === undefined ? null : bam, bam === undefined || bam === null ? 'بوسطة لسه ماسجلتهوش على الشحنات' : 'معناه مش موثق ومش بيساوي صافي الشحنات — مش داخل في أي حساب'],
        ['مبلغ التوريد المؤكد من ' + c.by, c.amt, 'مرجع للتحقيق بس (تأكيد ' + c.at + ') — مش مستخرج من بوسطة ومش طريقة تشغيل'],
        ['الفرق الحالي: المؤكد − صافي الشحنات اللي بوسطة سجّلتها في الدفعة', netB === null ? null : Math.round((c.amt - netB) * 100) / 100, 'الفرق الأساسي — مش عجز ولا زيادة، ومش مطابقة نهائية حتى لو قرّب'],
        ['للمقارنة: المؤكد − صافي المرشّحة', netC === null ? null : Math.round((c.amt - netC) * 100) / 100, 'المرشّحة مش كلها تابعة للدفعة بالضرورة']];
      return sec('تفصيل التوريد ' + esc(c.ref) + ' — ' + esc(c.day), table([['البند'], ['المبلغ', 1], ['المصدر / الملاحظة']], L.map(function (x) { return '<tr><td class="b">' + x[0] + '</td><td class="e b">' + N0(x[1] === null ? null : Math.round(x[1] * 100) / 100) + '</td><td class="sub">' + x[2] + '</td></tr>'; }).join('')), 'كل بند منفصل — مفيش رقم بيتحسب مرتين');
    }).join('');
  }
  // مكان فلوس تراث — كل مبلغ في مرحلة واحدة بس (مفيش تكرار)
  function whereMoney(R) {
    var st = function (k) { var a = R.filter(function (r) { return r.stage === k; }); return { c: a.length, v: sum(a, function (r) { return k <= 4 ? (r.net !== null ? r.net : r.col) : r.net; }) }; };
    var s2 = st(2), s3 = st(3), s4 = st(4), s6 = st(6), s7 = st(7), s8 = st(8);
    var L = [['اتحصّلت ولسه مادخلتش محفظة بوسطة', s2.v === null && s3.v === null && s4.v === null ? null : (s2.v || 0) + (s3.v || 0) + (s4.v || 0), s2.c + s3.c + s4.c, 'بوسطة (المسار المستقل)', 'الصافي لو موجود، غير كده المحصّل قبل رسوم بوسطة'],
      ['في محفظة بوسطة', s6.v, s6.c, 'بوسطة', 'مثبت من بوسطة'], ['مدرجة في دفعة ولسه مفيش تحويل مسجّل', s7.v, s7.c, 'بوسطة', 'مثبت من بوسطة — التحويل لسه'],
      ['تحويلات صادرة ولسه الاستلام مش مثبت', s8.v, s8.c, 'بوسطة', 'تاريخ تحويل من بوسطة مش مستند بنك']];
    var tot = sum(L, function (x) { return x[1]; });
    return sec('مكان فلوس تراث عند بوسطة دلوقتي', table([['المكان'], ['المبلغ', 1], ['عدد', 1], ['المصدر'], ['حالة الإثبات']], L.map(function (x) { return '<tr><td class="b">' + x[0] + '</td><td class="e b">' + N0(x[1]) + '</td><td class="e">' + n(x[2]) + '</td><td class="sub">' + x[3] + '</td><td class="sub">' + x[4] + '</td></tr>'; }).join(''),
      '<tfoot><tr class="tot"><td>إجمالي فلوس بوسطة اللي لسه ماثبتش وصولها لحساب تراث</td><td class="e">' + N0(tot) + '</td><td></td><td></td><td></td></tr><tr><td>اللي ثبت وصوله لحساب تراث</td><td class="e"><span class="sub">غير متاح</span></td><td></td><td class="sub">برا نطاق الصفحة</td><td></td></tr>' + '</tfoot>'), 'كل شحنة في مكان واحد بس • غياب الإثبات هنا ≠ إن التوريد ماحصلش');
  }
  // جدول الرسوم الإضافية لصالح تراث بالفئات — شحنات بوسطة بس
  function torathFees(R) {
    var cats = [['5', '5 جنيهات'], ['10', '10 جنيهات'], ['15', '15 جنيهاً'], ['20', '20 جنيهاً'], ['0', 'دون رسوم'], ['r', 'فروق التقريب'], ['u', 'رسوم تاريخية غير محددة']], T = {};
    cats.forEach(function (c) { T[c[0]] = { n: 0, e: 0, c: 0, pn: 0 }; });
    var add = function (k, e, got) { var x = T[k]; x.n++; x.e += e; if (got) x.c += e; };
    // المحتملة: الشحنات «غير المؤكدة» اللي فرقها يساوي فئة — بتتعد في عمود لوحده ومش داخلة في أي إجمالي
    R.forEach(function (r) { if (r.mst !== 4 || !r.cand) return; String(r.cand).split(' أو ').forEach(function (x) { var f = parseInt(x, 10); if (T[String(f)]) T[String(f)].pn++; }); });
    R.forEach(function (r) { if (r.mst < 1 || r.mst > 4 || !(r.ecod > 0) && r.mst !== 4) return; var got = r.code === 45;
      if (r.mst === 1) add('0', 0, got); else if (r.mst === 2 || r.mst === 3) { add(String(r.efee), r.efee, got); if (r.ernd) add('r', r.ernd, got); } else if (r.mst === 4) add('u', r.cdiff || 0, got); });
    var tot = { n: 0, e: 0, c: 0 }; ['5', '10', '15', '20', 'r'].forEach(function (k) { tot.e += T[k].e; tot.c += T[k].c; });
    var body = cats.map(function (c) { var x = T[c[0]], u = c[0] === 'u'; return '<tr><td class="b">' + c[1] + '</td><td class="e">' + n(x.n) + '</td><td class="e">' + (u ? '<span class="sub">غير محدد</span>' : n(x.e)) + '</td><td class="e">' + (u ? '<span class="sub">غير محدد</span>' : n(x.c)) + '</td><td class="e">' + (u ? '—' : n(x.e - x.c)) + '</td><td class="e">' + (x.pn ? n(x.pn) : '—') + '</td></tr>'; }).join('');
    return sec('الرسوم الإضافية الخاصة بتراث على شحنات بوسطة', table([['فئة الرسوم'], ['عدد (مثبت)', 1], ['المتوقع تحصيله', 1], ['المحصّل فعلاً', 1], ['غير المحصّل', 1], ['احتمالات (مش إيراد)', 1]], body,
      '<tfoot><tr class="tot"><td>إجمالي المثبت (الرسوم + التقريب)</td><td></td><td class="e">' + n(tot.e) + '</td><td class="e">' + n(tot.c) + '</td><td class="e">' + n(tot.e - tot.c) + '</td><td></td></tr></tfoot>'),
      'رسوم تراث مش من مصروفات بوسطة — جوه التحصيل ومش بتتخصم كمصروف • «غير محدد تاريخياً» برا الإجمالي (الفرق اللي يساوي فئة من غير قاعدة مثبتة)');
  }
  // ===== 13/12 (المالك 18:11): إجماليات بالفترة + كشف حساب بوسطة — من بيانات بوسطة بس، كل رقم من حساب واحد =====
  function M0(v) { return v === null || v === undefined ? '<span class="sub">—</span>' : n(v); } // جوه الكشوف: «—» = مفيش حركة في اليوم/الفترة دي
  function wk(d) { var t = Date.parse(d + 'T00:00:00Z'); if (!isFinite(t)) return ''; var x = new Date(t), dw = (x.getUTCDay() + 1) % 7; return new Date(t - dw * 864e5).toISOString().slice(0, 10); } // الأسبوع من السبت
  function pkey(d, g) { d = String(d || '').slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return ''; return g === 'd' ? d : g === 'w' ? wk(d) : g === 'm' ? d.slice(0, 7) : 'كل الفترة'; }
  // 13/12 (المالك 18:24): أساس تاريخ واحد لكل تقرير — مفيش خلط بين التواريخ
  var BASES = [['odate', 'تاريخ الطلب'], ['sent', 'إنشاء الشحنة'], ['del', 'التسليم'], ['col', 'التحصيل (بديل: تاريخ التسليم)'], ['wal', 'دخول المحفظة'], ['trd', 'التحويل']];
  function bdate(r, b) { var v = b === 'odate' ? r.odate : b === 'sent' ? r.sent : b === 'wal' ? r.wal : b === 'trd' ? r.trd : (r.code === 45 ? r.day : ''); return String(v || '').slice(0, 10); } // التحصيل بيحصل يوم التسليم — بوسطة مش بتدّي وقت تحصيل منفصل
  // كل مؤشر ليه دالة واحدة — الملخص والفترات وكشف الحساب بيستخدموها
  var MET = [['ov', 'قيمة الطلبات', null], ['exp', 'التحصيل المتوقع', function (r) { return r.codReq; }], ['col', 'التحصيل الفعلي', function (r) { return r.code === 45 ? r.col : null; }],
    ['bf', 'مصروفات بوسطة', function (r) { return r.fees; }], ['t5', 'رسوم تراث 5', function (r) { return tf(r, 5); }], ['t10', 'رسوم تراث 10', function (r) { return tf(r, 10); }], ['t15', 'رسوم تراث 15', function (r) { return tf(r, 15); }], ['t20', 'رسوم تراث 20', function (r) { return tf(r, 20); }],
    ['rnd', 'فروق التقريب', function (r) { return r.code === 45 && r.ernd ? r.ernd : null; }], ['due', 'صافي المستحقات', function (r) { return r.stage >= 2 && r.stage <= 7 ? r.net : null; }],
    ['trf', 'صافي شحنات اتحولت', function (r) { return r.trd ? r.net : null; }], ['pend', 'أموال معلّقة', function (r) { return r.stage === 6 || r.stage === 7 ? r.net : null; }], ['un', 'فروق غير محسومة', function (r) { return r.mst === 5 ? r.unexp : null; }]];
  function tf(r, f) { return r.code === 45 && (r.mst === 2 || r.mst === 3) && r.efee === f ? f : null; } // المثبت بس — المحتملة برا
  function metTot(R, k) { if (k === 'ov') return ordVal(R); var f = MET.filter(function (m) { return m[0] === k; })[0][2]; return sum(R, f); }
  function periodAgg(R, g, b) {
    var P = {}, seen = {}, get = function (k) { if (!P[k]) { P[k] = { k: k, n: 0 }; MET.forEach(function (m) { P[k][m[0]] = null; }); } return P[k]; };
    R.forEach(function (r) { var o = get(pkey(bdate(r, b), g) || 'بدون تاريخ'); o.n++;
      MET.forEach(function (m) { var v; if (m[0] === 'ov') { if (r.move !== 'تسليم' || r.oval === null || r.oval === undefined) return; var ok = r.ord || ('t:' + r.t); if (seen[ok]) return; seen[ok] = 1; v = r.oval; } else v = m[2](r);
        if (v === null || v === undefined || !isFinite(v)) return; o[m[0]] = (o[m[0]] || 0) + v; }); });
    return Object.keys(P).sort().reverse().map(function (k) { return P[k]; });
  }
  function tPeriods(R) {
    var g = S.gran, b = S.pb, L = periodAgg(R, g, b), tot = {}; MET.forEach(function (m) { tot[m[0]] = sum(L, function (x) { return x[m[0]]; }); });
    var nd = (L.filter(function (x) { return x.k === 'بدون تاريخ'; })[0] || {}).n || 0;
    var cov = BASES.map(function (x) { var c = cnt(R, function (r) { return !!bdate(r, x[0]); }); return '<tr><td class="b">' + x[1] + '</td><td class="e">' + n(c) + '</td><td class="e">' + n(R.length - c) + '</td><td class="e">' + (R.length ? pc(c / R.length) : '—') + '</td></tr>'; }).join('');
    var body = L.slice(0, g === 'd' ? 60 : 200).map(function (x) { return '<tr><td class="b num">' + esc(x.k) + '</td><td class="e">' + n(x.n) + '</td>' + MET.map(function (m) { return '<td class="e">' + M0(x[m[0]]) + '</td>'; }).join('') + '</tr>'; }).join('');
    return '<div class="noprint" style="margin:6px 0;display:flex;gap:10px;flex-wrap:wrap">' + seg('gran', [['d', 'يومي'], ['w', 'أسبوعي'], ['m', 'شهري'], ['a', 'تاريخي']], g) + seg('pb', BASES, b) + '</div>'
      + sec('الإجماليات حسب الفترة — أساس التاريخ: ' + (BASES.filter(function (x) { return x[0] === b; })[0] || [0, ''])[1], table([['الفترة'], ['شحنات', 1]].concat(MET.map(function (m) { return [m[1], 1]; })), body, '<tfoot><tr class="tot"><td>الإجمالي</td><td class="e">' + n(R.length) + '</td>' + MET.map(function (m) { return '<td class="e">' + M0(tot[m[0]]) + '</td>'; }).join('') + '</tr></tfoot>'),
        '«—» = مفيش حركة • كل الأعمدة بنفس أساس التاريخ المختار — الشحنة في فترة واحدة بس • ' + (nd ? n(nd) + ' شحنة من غير التاريخ ده تحت «بدون تاريخ» • ' : '') + 'أساس «التحصيل» = تاريخ التسليم كبديل — مش توقيت التحصيل الفعلي (بوسطة مش بتدّي وقت تحصيل منفصل) • «صافي شحنات اتحولت» مش مبلغ مستلم • رسوم تراث المثبتة بس وبرا مصروفات بوسطة • الناقص فاضي مش صفر')
      + sec('تغطية التواريخ لكل أساس', table([['أساس التاريخ'], ['شحنات ليها التاريخ', 1], ['من غيره («بدون تاريخ»)', 1], ['التغطية', 1]], cov), 'الشحنات اللي مالهاش التاريخ مش بتختفي — بتظهر تحت «بدون تاريخ» ومحسوبة في الإجمالي');
  }
  // كشف حساب بوسطة اليومي — كل عمود بتاريخه المكتوب، ومن غير ما فلوس تتعد مرتين في نفس العمود
  function statement(R) {
    var D = {}, get = function (d) { return D[d] || (D[d] = { d: d, col: null, bf: null, tf: null, rnd: null, wal: null, adj: null, bat: null, trf: null, nb: 0 }); }, add = function (o, f, v) { if (v === null || v === undefined || !isFinite(v)) return; o[f] = (o[f] || 0) + v; };
    R.forEach(function (r) { var dd = bdate(r, 'del'); if (dd) { var o = get(dd); add(o, 'col', r.col); add(o, 'bf', r.fees); add(o, 'tf', tf(r, 5) || tf(r, 10) || tf(r, 15) || tf(r, 20)); add(o, 'rnd', r.code === 45 ? r.ernd || null : null); }
      var w = bdate(r, 'wal'); if (w) { var o2 = get(w); add(o2, 'wal', r.net); add(o2, 'adj', (r.disc || 0) + (r.comp || 0) || null); }
      if (r.tid && !r.trd) { var nx = String(r.nxt || '').slice(0, 10); if (nx) add(get(nx), 'bat', r.net); }
      var t = bdate(r, 'trd'); if (t) add(get(t), 'trf', r.net); });
    var nb = 0; batches(R).forEach(function (b) { if (!b.date) { nb++; return; } get(b.date).nb++; });
    var bal = 0, out = Object.keys(D).sort().map(function (d) { var o = D[d]; o.mv = (o.wal || 0) - (o.trf || 0); bal += o.mv; o.bal = bal; return o; });
    var C = [['col', 'التحصيل الفعلي'], ['bf', 'رسوم ومصروفات بوسطة'], ['tf', 'رسوم تراث (مثبتة)'], ['rnd', 'فروق التقريب'], ['wal', 'صافي الداخل للمحفظة'], ['adj', 'خصومات وتعويضات'], ['bat', 'مدرجة في دفعة ولسه ماتحولتش'], ['trf', 'صافي شحنات سجّلت بوسطة تاريخ تحويلها']];
    var body = out.slice().reverse().slice(0, 120).map(function (o) { return '<tr><td class="num">' + esc(o.d) + '</td>' + C.map(function (c) { return '<td class="e">' + M0(o[c[0]]) + '</td>'; }).join('') + '<td class="e">' + (o.nb ? n(o.nb) : '') + '</td><td class="e"><span class="sub">غير متاح</span></td><td class="e">' + n(o.mv) + '</td><td class="e b">' + n(o.bal) + '</td></tr>'; }).join('');
    var now6 = sum(R, function (r) { return r.stage === 6 ? r.net : null; }), now7 = sum(R, function (r) { return r.stage === 7 ? r.net : null; });
    var top = grid('حالة الفلوس عند بوسطة دلوقتي — كل رقم لوحده', [kpi('الرصيد الرسمي للمحفظة', '<span class="sub">غير متاح</span>', 'بوسطة مش بتدّيه في البيانات المتاحة'), kpi('الرصيد التراكمي المحسوب', n(bal), 'من أول التغطية — مش الرصيد الرسمي ومش المستحق الفعلي'),
      kpi('أموال معلّقة (في المحفظة ولسه مش في دفعة)', money(now6)), kpi('مدرجة في دفعات ولسه ماتحولتش', money(now7)), kpi('صافي شحنات سجّلت بوسطة تاريخ تحويلها', money(sum(R, function (r) { return r.trd ? r.net : null; }))), kpi('مبالغ التحويل الفعلية المثبتة', '<span class="sub">غير متاح</span>', 'لم يثبت بعد من بوسطة')]);
    return top + sec('كشف حساب بوسطة اليومي', table([['اليوم']].concat(C.map(function (c) { return [c[1], 1]; })).concat([['دفعات', 1], ['مبلغ التحويل الفعلي', 1], ['حركة الرصيد المحسوبة', 1], ['الرصيد التراكمي المحسوب', 1]]), body),
      '«—» = مفيش حركة في اليوم ده • التحصيل والرسوم والتقريب بتاريخ التسليم كتاريخ بديل — مش توقيت التحصيل الفعلي • الداخل للمحفظة والخصومات بتاريخ دخول المحفظة • المدرج في دفعة بميعاد التوريد • المتحوّل بتاريخ التحويل من بوسطة • الرصيد المحسوب = الداخل للمحفظة − المتحوّل، من أول يوم في التغطية — مش الرصيد الرسمي للمحفظة، والرصيد الافتتاحي غير متاح مش صفر • مبلغ التحويل الفعلي مش موجود في بيانات بوسطة المتاحة' + (nb ? ' • ' + n(nb) + ' دفعة لسه من غير تاريخ تحويل' : ''));
  }
  // ---------- التبويبات ----------
  // الملخص العام — كل رقم من حساب واحد (srAgg_ / feeAgg / batches)
  function bostaSummary(R, A) {
    var FA = feeAgg(R), cl = (A.nDel || 0) + (A.nRet || 0), nCan = cnt(R, function (r) { return r.code === 49; });
    var st = function (lo, hi) { return sum(R, function (r) { return r.stage >= lo && r.stage <= hi ? (r.net !== null ? r.net : null) : null; }); };
    var B = batches(R).filter(function (b) { return b.date; }), lb = B[0] || null, d = S.data.sources.det || {};
    var un = sum(R, function (r) { return r.mst === 5 ? r.unexp : null; }), bd = null; // فروق الدفعات مش قابلة للحساب لحد ما بوسطة تدّي مبلغ التحويل الفعلي
    return grid('بوسطة — الشحنات', [kpi('طلبات مرتبطة ببوسطة', n(A.nOrd + (S.data.matLinks || []).length), 'الطلب مرة واحدة' + ((S.data.matLinks || []).length ? ' • منهم ' + n(S.data.matLinks.length) + ' من شيت «مطابقة» من غير بيانات شحنة' : '')), kpi('شحنات', n(A.n), n(cnt(R, function (r) { return !r.ord; })) + ' منها غير مربوطة بطلب'), kpi('اتسلّمت', n(A.nDel)), kpi('قيد التوصيل', n(A.nTransit)), kpi('مرتجعة', n(A.nRet)), kpi('مستبدلة', n(A.nExc)), kpi('ملغاة', n(nCan)), kpi('اكتمال الربط بالطلبات', R.length ? pc(cnt(R, function (r) { return r.ord; }) / R.length) : '—', n(cnt(R, function (r) { return !r.ord; })) + ' شحنة من غير طلب — فلوسها داخلة في الإجماليات'), kpi('اكتمال البيانات المالية', R.length ? pc(cnt(R, function (r) { return r.net !== null && r.fees !== null; }) / R.length) : '—', n(cnt(R, function (r) { return r.net === null || r.fees === null; })) + ' شحنة صافيها أو رسومها ناقص'),
        kpi('نسبة التسليم', cl ? pc(A.nDel / cl) : '—', 'من المنتهية'), kpi('نسبة المرتجعات', cl ? pc(A.nRet / cl) : '—', 'من المنتهية')])
      + grid('بوسطة — الفلوس', [kpi('قيمة الطلبات', money(A.m1), 'طلبات التسليم — من غير تكرار'), kpi('التحصيل المطلوب', money(A.m2)), kpi('التحصيل الفعلي', money(A.m3), 'الشحنات المسلّمة'), kpi('رسوم بوسطة', money(A.fees)),
        kpi('رسوم تراث الإضافية (مثبتة)', money(sum(['t5', 't10', 't15', 't20'], function (k) { return metTot(R, k); })), 'مش من رسوم بوسطة'), kpi('فروق التقريب (مثبتة)', money(metTot(R, 'rnd'))), kpi('صافي مستحقات تراث عند بوسطة', money(metTot(R, 'due')), 'لسه ماتحوّلتش'),
        kpi('في المحفظة', money(st(6, 6)), 'حسب البيانات المتاحة — مش كشف محفظة'), kpi('دفعات معلّقة', money(st(7, 7)), 'في دفعة من غير تاريخ تحويل'), kpi('صافي شحنات اتحولت', money(A.m7), 'ليها تاريخ تحويل من بوسطة — مش مبلغ مستلم'),
        kpi('فروق غير محسومة', money(metTot(R, 'un')), 'فروق التحصيل المطلوب عن المتوقع في كل الشحنات (منها اللي لسه ماتسلّمتش) — فروق الدفعات غير قابلة للحساب لسه'), kpi('آخر توريد (صافي شحنات الدفعة)', lb ? money(lb.net) : '<span class="sub">غير متاح</span>', lb ? esc(lb.id) + ' — مبلغ التحويل الفعلي لم يثبت بعد من بوسطة' : ''),
        kpi('تاريخ آخر توريد', lb ? esc(lb.date) : '<span class="sub">غير متاح</span>'), kpi('آخر تحديث للبيانات', d.lastOk ? '<span class="num">' + esc(cairo(d.lastOk)) + '</span>' : '<span class="sub">غير متاح</span>')]);
  }
  function tSum(R) {
    var A = srAgg_(R), h = bostaSummary(R, A) + lastTransfers(R) + whereMoney(R) + tPeriods(R);
    h += grid('الشحنات', [kpi('كل الشحنات', n(A.n), n(A.nBosta) + ' مقروءة من بوسطة'), kpi('اتسلّمت', n(A.nDel)), kpi('مرتجع', n(A.nRet)), kpi('استرجاع', n(A.nCrp)), kpi('استبدال', n(A.nExc)), kpi('لسه في الطريق', n(A.nTransit))]);
    var M = [['1. قيمة الطلبات (تسليم)', A.m1, 'من شيت الطلبات'], ['2. المطلوب تحصيله', A.m2, 'cod من بوسطة'], ['3. المحصّل من العملاء', A.m3, 'الشحنات المسلّمة'], ['4. دخل محفظة بوسطة (صافي)', A.m4, 'deposited_at'],
      ['5. في المحفظة ولم يتحوّل', A.m5, ''], ['6. مدرج في دفعة تحويل', A.m6, 'رقم تحويل'], ['7. حوّلته بوسطة فعلاً', A.m7, 'تاريخ تحويل من بوسطة — مش دليل استلام'], ['8. وصل لحساب تراث', null, 'برا نطاق الصفحة'], ['9. اتطابق مالياً', null, 'محتاج المرحلة 8'], ['10. المتبقي والفروق', A.notWallet, 'انتهت ولم تدخل المحفظة + توريد غير مثبت']];
    h += sec('مراحل الفلوس — كل مرحلة منفصلة', table([['المرحلة'], ['المبلغ (ج.م)', 1], ['ملاحظة']], M.map(function (x) { return '<tr><td class="b">' + x[0] + '</td><td class="e b">' + (x[1] === null ? '<span class="sub">غير متاح</span>' : n(x[1])) + '</td><td class="sub">' + x[2] + '</td></tr>'; }).join('')), 'دخول المحفظة ≠ استلام تراث • مرور الموعد ≠ توريد');
    h += sec('الشحنات حسب مرحلة الفلوس', table([['المرحلة'], ['عدد', 1], ['الصافي (ج.م)', 1]], S.data.stages.slice(1).map(function (t, i) { var x = A.stage[i + 1]; return '<tr data-sr="stage" data-v="' + (i + 1) + '" style="cursor:pointer"><td class="b">' + (i + 1) + '. ' + t + '</td><td class="e">' + n(x.c) + '</td><td class="e">' + (x.c ? N0(x.v) : '—') + '</td></tr>'; }).join('')));
    h += oldImpact(R);
    return h;
  }
  function oldImpact(R) {
    var old = R.filter(function (r) { return r.oldDep; }), g = byKey(old, function (r) { return r.stage; });
    var body = Object.keys(g).sort().map(function (k) { var a = g[k]; return '<tr><td class="b">' + esc(S.data.stages[k] || k) + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + N0(sum(a, function (r) { return r.oldNet; })) + '</td></tr>'; }).join('');
    var dateOnly = old.filter(function (r) { return !r.oldTid; });
    return sec('أثر تعريف «اتورّد» القديم (قراءة بس)', table([['التصنيف الجديد للشحنات اللي الشيت القديم قال عليها «اتورّد»'], ['عدد', 1], ['صافي الشيت القديم', 1]], body,
      '<tfoot><tr class="tot"><td>الإجمالي «اتورّد» القديم</td><td class="e">' + n(old.length) + '</td><td class="e">' + N0(sum(old, function (r) { return r.oldNet; })) + '</td></tr><tr><td>منهم «اتورّد» من غير رقم تحويل (ممكن بسبب مرور الموعد بس)</td><td class="e">' + n(dateOnly.length) + '</td><td class="e">' + N0(sum(dateOnly, function (r) { return r.oldNet; })) + '</td></tr></tfoot>'), 'التقارير القديمة زي ما هي — مفيش تعديل');
  }
  function shipRow(r) {
    var st = S.data.stages[r.stage] || '', bad = r.m.indexOf('0') >= 0;
    return '<tr data-sr="open" data-v="' + esc(r.t) + '" style="cursor:pointer"><td class="b num">' + esc(r.t) + '</td><td class="num">' + (r.ord ? esc(r.ord) : '<span class="sub">غير مربوطة بطلب</span>') + '</td><td>' + esc(r.move) + '</td><td>' + esc(r.st) + '</td><td>' + esc(r.prod || '—') + '</td><td>' + esc(r.bsz || '—') + '</td><td class="e">' + N0(r.col) + '</td><td class="e">' + N0(r.fees) + '</td><td class="e">' + N0(r.net) + '</td><td>' + esc(st) + '</td><td>' + esc(MSTS[r.mst] || '—') + '</td><td>' + (bad ? '<span class="bad" style="padding:2px 8px;border-radius:8px">' + esc(r.m) + '</span>' : '<span class="num">' + esc(r.m) + '</span>') + '</td></tr>';
  }
  var SHIPH = [['تتبع'], ['طلب'], ['الحركة'], ['الحالة'], ['المنتج'], ['الحجم المحاسَب'], ['المحصّل', 1], ['الرسوم', 1], ['الصافي', 1], ['مرحلة الفلوس'], ['مطابقة التحصيل'], ['المطابقة 1–7']];
  function tAll(R) {
    var lim = 300, a = R.slice(0, lim), ML = S.data.matLinks || [];
    var mx = ML.length ? sec('طلبات مرتبطة ببوسطة من غير بيانات شحنة متاحة', table([['الطلب'], ['المنتج'], ['قيمة الطلب', 1], ['شحنات في «مطابقة»', 1], ['منها موجود في الصفحة', 1], ['اللي اتثبت']], ML.map(function (x) { return '<tr><td class="b num">' + esc(x.ord) + '</td><td>' + esc(x.prod || '—') + '</td><td class="e">' + N0(x.oval) + '</td><td class="e">' + n(x.nShip) + '</td><td class="e">' + n(x.shipInPage) + '</td><td class="sub">' + esc(x.proof) + '</td></tr>'; }).join('')),
      'المصدر: شيت «مطابقة» في ملف بوسطة • الطلبات دي برا إجماليات التحصيل والرسوم والتحويلات لأن مفيش بيانات مالية لشحناتها من بوسطة • قيمة الطلب مش فلوس ضايعة') : '';
    return mx + sec('كل الشحنات', table(SHIPH, a.map(shipRow).join('')), n(R.length) + ' شحنة' + (R.length > lim ? ' — ظاهر أول ' + lim + '، استخدم البحث أو التصدير للباقي' : '') + ' • المطابقة: 1 نجح، 0 فشل، - مش منطبق');
  }
  function tSize(R) {
    var B = R.filter(function (r) { return r.src === 'بوسطة'; }), h = '';
    var bs = byKey(B, function (r) { return r.bsz || 'غير متاح'; }), ds = byKey(B, function (r) { return r.dsz || 'غير متاح'; });
    var line = function (k, a) { var fe = a.map(function (r) { return r.ship; }).filter(function (v) { return v !== null; }); return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + (fe.length ? n(fe.reduce(function (s, v) { return s + v; }, 0) / fe.length) : '—') + '</td><td class="e">' + N0(sum(a, function (r) { return r.fees; })) + '</td><td class="e">' + (fe.length ? n(Math.min.apply(null, fe)) + ' – ' + n(Math.max.apply(null, fe)) : '—') + '</td></tr>'; };
    var H = [['التصنيف'], ['شحنات', 1], ['متوسط رسوم الشحن', 1], ['إجمالي رسوم بوسطة', 1], ['أقل – أعلى شحن', 1]];
    h += sec('الحجم المحاسَب عليه (wallet.cashCycle.size)', table(H, Object.keys(bs).sort().map(function (k) { return line(k, bs[k]); }).join('')), 'تصنيف المحاسبة عند بوسطة');
    h += sec('الحجم المعلن (specs.packageType)', table(H, Object.keys(ds).sort().map(function (k) { return line(k, ds[k]); }).join('')), 'نظامين تصنيف مختلفين — مش بنفترض إنهم نفس المقياس');
    var pr = byKey(B, function (r) { return r.prod || 'غير مربوط بمنتج'; });
    var pk = Object.keys(pr).sort(function (a, b) { return (FOCUS.indexOf(a) < 0) - (FOCUS.indexOf(b) < 0) || pr[b].length - pr[a].length; });
    var body = pk.map(function (p) {
      var a = pr[p], z = byKey(a, function (r) { return r.bsz || 'غير متاح'; }), dz = byKey(a, function (r) { return r.dsz || 'غير متاح'; });
      var gov = byKey(a, function (r) { return r.gov; }), topg = Object.keys(gov).sort(function (x, y) { return gov[y].length - gov[x].length; }).slice(0, 3).map(function (g) { return g + ' ' + gov[g].length; }).join('، ');
      var multi = a.filter(function (r) { return (r.items || 0) > 1; }), single = a.filter(function (r) { return (r.items || 0) === 1; });
      var av = function (x) { var v = x.map(function (r) { return r.ship; }).filter(function (q) { return q !== null; }); return v.length ? n(v.reduce(function (s, q) { return s + q; }, 0) / v.length) : '—'; };
      return '<tr><td class="b">' + esc(p) + (FOCUS.indexOf(p) >= 0 ? ' ★' : '') + '</td><td class="e">' + n(a.length) + '</td><td>' + Object.keys(dz).map(function (k) { return esc(k) + ' ' + dz[k].length; }).join(' • ') + '</td><td>' + Object.keys(z).map(function (k) { return esc(k) + ' ' + z[k].length; }).join(' • ') + '</td><td class="e">' + av(a) + '</td><td class="e">' + N0(sum(a, function (r) { return r.fees; })) + '</td><td class="e">' + av(single) + ' / ' + av(multi) + '</td><td>' + esc(topg) + '</td></tr>';
    }).join('');
    h += sec('لكل منتج', table([['المنتج'], ['شحنات', 1], ['المعلن'], ['المحاسَب'], ['متوسط الشحن', 1], ['إجمالي الرسوم', 1], ['قطعة واحدة / أكتر', 1], ['أكتر المحافظات']], body), '★ منتجات عليها تركيز • اختلاف الحجم لوحده مش دليل رسوم زيادة — محتاج التعريفة التعاقدية والأبعاد الفعلية للتغليف');
    var types = byKey(R, function (r) { return r.type || '—'; });
    h += sec('أنواع بوسطة', table([['النوع'], ['شحنات', 1], ['الرسوم', 1], ['الصافي', 1]], Object.keys(types).map(function (k) { var a = types[k]; return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + N0(sum(a, function (r) { return r.fees; })) + '</td><td class="e">' + N0(sum(a, function (r) { return r.net; })) + '</td></tr>'; }).join('')));
    // نفس المنتج + نفس المحافظة + نفس عدد القطع — مقارنة عادلة بين الأحجام
    var cg = byKey(B.filter(function (r) { return r.bsz && r.ship !== null && r.prod; }), function (r) { return r.prod + '|' + (r.gov || '—') + '|' + (r.items || '?'); }), rowsC = [];
    Object.keys(cg).forEach(function (k) { var z = byKey(cg[k], function (r) { return r.bsz; }), ks = Object.keys(z); if (ks.length < 2) return; var p = k.split('|');
      ks.forEach(function (b) { var v = z[b].map(function (r) { return r.ship; }); rowsC.push('<tr><td class="b">' + esc(p[0]) + '</td><td>' + esc(p[1]) + '</td><td class="e">' + esc(p[2]) + '</td><td>' + esc(b) + '</td><td class="e">' + n(v.length) + '</td><td class="e">' + n(v.reduce(function (s2, q) { return s2 + q; }, 0) / v.length) + '</td><td class="e">' + n(Math.min.apply(null, v)) + ' – ' + n(Math.max.apply(null, v)) + '</td></tr>'); }); });
    h += sec('مقارنة عادلة: نفس المنتج والمحافظة وعدد القطع', rowsC.length ? table([['المنتج'], ['المحافظة'], ['قطع', 1], ['الحجم المحاسَب'], ['شحنات', 1], ['متوسط الشحن', 1], ['أقل – أعلى', 1]], rowsC.join('')) : '<p class="msg">مفيش مجموعة فيها أكتر من حجم لنفس المنتج والمحافظة وعدد القطع</p>', 'المقارنة دي بس اللي تنفع للحكم — المتوسط العام بيتأثر بالمحافظات');
    h += '<p class="pgs" style="font-size:13px">«الحجم المعلن» مش قياس: تكامل الإرسال الحالي (n8n 09) بيبعت Parcel/SMALL ثابتين لكل شحنة. اللي بيحدد الحساب هو «الحجم المحاسَب» عند بوسطة. إثبات أي رسوم زيادة محتاج: جدول التعريفة التعاقدية لكل حجم ومحافظة + الأبعاد والوزن الفعلي للتغليف لكل منتج.</p>';
    return h + '<p class="pgs" style="font-size:13px">الوزن اللي بترجعه بوسطة = 1 في الشحنات المقروءة — قيمة افتراضية غير موثوقة، ومش بتتعرض كوزن. الأبعاد مش متاحة من بوسطة.</p>';
  }
  function tFees(R) {
    var B = R.filter(function (r) { return r.src === 'بوسطة'; });
    var L = [['رسوم الشحن', 'ship'], ['رسوم التحصيل و COD', 'cfee'], ['التأمين', 'ins'], ['فتح الشحنة', 'open'], ['الضريبة', 'vat'], ['رسوم إضافية (5 أنواع + تجربة)', 'extra'], ['الخصومات (مرتجع + باقة + عروض)', 'disc'], ['التعويضات', 'comp']];
    var tot = sum(B, function (r) { return r.fees; });
    var body = L.map(function (x) { var v = sum(B, function (r) { return r[x[1]]; }); return '<tr><td class="b">' + x[0] + '</td><td class="e b">' + N0(v) + '</td><td class="e">' + (v !== null && tot ? pc(v / tot) : '—') + '</td></tr>'; }).join('');
    var mv = byKey(B, function (r) { return r.move; });
    var h = sec('الرسوم بالتفصيل (من بوسطة)', table([['البند'], ['المبلغ (ج.م)', 1], ['من الإجمالي', 1]], body, '<tfoot><tr class="tot"><td>إجمالي رسوم بوسطة</td><td class="e">' + N0(tot) + '</td><td></td></tr></tfoot>'), 'تراث بتشحن مجاناً — الرسوم دي تكلفة على تراث');
    h += sec('الرسوم حسب الحركة', table([['الحركة'], ['شحنات', 1], ['الرسوم', 1], ['متوسط', 1]], Object.keys(mv).map(function (k) { var a = mv[k], v = sum(a, function (r) { return r.fees; }); return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + N0(v) + '</td><td class="e">' + (v !== null ? n(v / a.length) : '—') + '</td></tr>'; }).join('')), 'رسوم المرتجع والاستبدال من نفس الحقول — بوسطة مش بتفصلها في بند مستقل');
    return h + torathFees(R) + feeReport(R);
  }
  // الرسوم الإضافية اللي بيدفعها العميل (منفصلة عن رسوم بوسطة اللي تراث بتتحملها) — حساب واحد هنا
  function feeAgg(a) {
    var del = a.filter(function (r) { return r.code === 45 && r.mst >= 1 && r.mst <= 5; });
    return { n: del.length, fee: sum(del, function (r) { return r.efee; }), rnd: sum(del, function (r) { return r.ernd; }),
      un: sum(del, function (r) { return r.mst === 5 ? r.unexp : null; }), nUnc: cnt(del, function (r) { return r.mst === 4; }), nFee: cnt(del, function (r) { return r.efee > 0; }),
      nNo: cnt(del, function (r) { return r.mst === 1 && r.ecod > 0; }), nUp: cnt(del, function (r) { return r.mst === 5 && r.unexp > 0; }), nDn: cnt(del, function (r) { return r.mst === 5 && r.unexp < 0; }) };
  }
  function feeReport(R) {
    var A = feeAgg(R), del = R.filter(function (r) { return r.code === 45 && r.efee > 0; });
    var h = grid('الرسوم الإضافية من العميل (مش رسوم بوسطة)', [kpi('طلبات اتحصّل عليها الرسوم', n(A.nFee), 'من ' + n(A.n) + ' شحنة مسلّمة ليها بيانات'), kpi('إجمالي الرسوم الإضافية', money(A.fee), 'حسب القاعدة المثبتة لكل فترة'), kpi('إجمالي فروق التقريب', money(A.rnd), 'لأقرب ' + S.data.rule.step + ' لفوق'),
      kpi('إجمالي المبرَّر', money((A.fee || 0) + (A.rnd || 0))), kpi('غير المبرَّر — الشحنات المسلّمة بس', money(A.un), n(A.nUp) + ' أكبر • ' + n(A.nDn) + ' أقل من المتوقع • «فروق غير محسومة» في الملخص = كل الشحنات (منها اللي لسه ماتسلّمتش)'), kpi('كاش اتحصّل من غير الرسوم', n(A.nNo), 'مطابق لقيمة الطلب بالظبط'), kpi('قاعدة تاريخية غير مؤكدة', n(A.nUnc), 'مش مطابق ومش مخالفة')]);
    var dim = function (t, key) { var g = byKey(R.filter(function (r) { return r.code === 45 && r.mst >= 1 && r.mst <= 5; }), key); return sec(t, table([[t.split(' ').pop()], ['شحنات', 1], ['الرسوم', 1], ['التقريب', 1], ['غير مبرر', 1]], Object.keys(g).sort().map(function (k) { var x = feeAgg(g[k]); return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(x.n) + '</td><td class="e">' + N0(x.fee) + '</td><td class="e">' + N0(x.rnd) + '</td><td class="e">' + N0(x.un) + '</td></tr>'; }).join(''))); };
    h += dim('الفروق حسب المنتج', function (r) { return r.prod || 'غير مربوط'; }) + dim('الفروق حسب المحافظة', function (r) { return r.gov || '—'; }) + dim('الفروق حسب الشهر', function (r) { return String(r.day || '').slice(0, 7) || '—'; });
    var fate = byKey(del, function (r) { return S.data.stages[r.stage]; });
    h += sec('مصير الرسوم الإضافية في الفلوس (محسوبة مرة واحدة جوه التحصيل)', table([['مرحلة الفلوس'], ['شحنات', 1], ['الرسوم جوه المرحلة', 1]], Object.keys(fate).map(function (k) { return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(fate[k].length) + '</td><td class="e">' + N0(sum(fate[k], function (r) { return (r.efee || 0) + (r.ernd || 0); })) + '</td></tr>'; }).join('')), 'الرسوم جزء من المحصّل والصافي — مش مبلغ زيادة عليهم');
    return h;
  }
  function tDue(R) {
    var A = srAgg_(R), today = new Date().toISOString().slice(0, 10);
    var open = R.filter(function (r) { return r.code !== null && r.stage >= 2 && r.stage <= 7; });
    var bk = [['1–3', 1, 3], ['4–7', 4, 7], ['8–14', 8, 14], ['15–30', 15, 30], ['أكتر من 30', 31, 1e9]];
    var age = function (r) { return r.day ? Math.floor((Date.parse(today) - Date.parse(r.day)) / 864e5) : null; };
    var body = bk.map(function (b) { var a = open.filter(function (r) { var x = age(r); return x !== null && x >= b[1] && x <= b[2]; }); return '<tr><td class="b">' + b[0] + ' يوم</td><td class="e">' + n(a.length) + '</td><td class="e">' + N0(sum(a, function (r) { return r.net > 0 ? r.net : null; })) + '</td><td class="e">' + N0(sum(a, function (r) { return r.net < 0 ? r.net : null; })) + '</td></tr>'; }).join('');
    var noAge = open.filter(function (r) { return age(r) === null; });
    var h = grid('المستحقات', [kpi('في محفظة بوسطة ولم يتحوّل', money(A.m5)), kpi('انتهت ولم تدخل المحفظة', money(sum(R, function (r) { return r.stage === 2 || r.stage === 3 ? r.net : null; }))), kpi('تجاوز الموعد دون إثبات', money(A.stage[4].v), n(A.stage[4].c) + ' شحنة'), kpi('توريد غير مثبت (شيت قديم)', money(A.unproven), n(A.stage[5].c) + ' شحنة'), kpi('رسوم مرتجعات على تراث', money(A.negNet), 'صافي سالب لسه ما اتخصمش في تحويل')]);
    h += sec('أعمار المستحقات المفتوحة (من يوم التسليم/الإرجاع)', table([['العمر'], ['شحنات', 1], ['مستحق لتراث', 1], ['مستحق على تراث', 1]], body + (noAge.length ? '<tr><td class="b">تاريخ غير متاح</td><td class="e">' + n(noAge.length) + '</td><td class="e">' + N0(sum(noAge, function (r) { return r.net > 0 ? r.net : null; })) + '</td><td class="e">' + N0(sum(noAge, function (r) { return r.net < 0 ? r.net : null; })) + '</td></tr>' : '')), 'المراحل من 2 لـ 7');
    var W = R.filter(function (r) { return r.stage === 6 || r.stage === 7; }), w6 = W.filter(function (r) { return r.stage === 6; }), w7 = W.filter(function (r) { return r.stage === 7; });
    var WH = [['تتبع'], ['الحالة'], ['التحصيل (يوم الانتهاء)'], ['دخول المحفظة'], ['التوريد المتوقع'], ['أيام في المحفظة', 1], ['رقم الدفعة'], ['الصافي', 1], ['ملاحظة']];
    var wrow = function (r) { var note = r.stage === 7 ? 'في دفعة ولسه مفيش تاريخ تحويل من بوسطة' : (r.nxt ? 'مستنية دورة التحويل' : 'مفيش ميعاد توريد من بوسطة'); var late = r.wdays !== null && r.wdays > 7 ? ' • أقدم من النمط الملحوظ (التحويل بعد 2–4 أيام)' : ''; return '<tr data-sr="open" data-v="' + esc(r.t) + '" style="cursor:pointer"><td class="b num">' + esc(r.t) + '</td><td>' + esc(r.st) + '</td><td>' + dshort(r.day) + '</td><td>' + dshort(r.wal) + '</td><td>' + dshort(r.nxt) + '</td><td class="e">' + N0(r.wdays) + '</td><td class="num">' + esc(r.tid || '—') + '</td><td class="e">' + N0(r.net) + '</td><td class="sub">' + note + late + '</td></tr>'; };
    h += grid('فلوس في بوسطة ولسه ماتحوّلتش', [kpi('في المحفظة ولم يتحوّل', money(sum(w6, function (r) { return r.net; })), n(w6.length) + ' شحنة'), kpi('في دفعة من غير تاريخ تحويل', money(sum(w7, function (r) { return r.net; })), n(w7.length) + ' شحنة'), kpi('الإجمالي', money(sum(W, function (r) { return r.net; })), 'مش متأخرة ولا مفقودة تلقائياً — مفيش تعاقد متاح للحكم')]);
    h += sec('تفاصيل الفلوس المنتظرة', table(WH, W.sort(function (a, b) { return (a.wal || '') < (b.wal || '') ? -1 : 1; }).map(wrow).join('')), 'حالة التأخير حسب التعاقد: غير متاحة — المعروض مقارنة بالنمط الملحوظ بس');
    var lst = open.slice().sort(function (a, b) { return (a.day || '') < (b.day || '') ? -1 : 1; }).slice(0, 150);
    return h + sec('أقدم المستحقات المفتوحة', table(SHIPH, lst.map(shipRow).join('')));
  }
  // سجل تطور الدفعات — بيكتبه سير العمل 30 من نتايج المزامنة نفسها (من غير نداءات زيادة)، والقيم القديمة محفوظة
  function blog() {
    var L = S.data.batchLog || { ev: [], st: [] }; if (L.err && !L.ev.length) return sec('سجل تطور الدفعات', '<p class="msg">' + esc(L.err) + '</p>');
    var ev = L.ev.slice().reverse().slice(0, 150).map(function (e) { return '<tr><td class="num">' + esc(cairo(e.at) || e.at) + '</td><td class="b num">' + esc(e.batch) + '</td><td>' + esc(e.event) + '</td><td>' + esc(e.field) + '</td><td class="num">' + esc(e.old) + '</td><td class="num">' + esc(e.new) + '</td><td class="e">' + n(e.added) + '</td><td class="e">' + n(e.removed) + '</td></tr>'; }).join('');
    return sec('سجل تطور الدفعات', table([['الوقت'], ['الدفعة'], ['الحدث'], ['البند'], ['القيمة السابقة'], ['القيمة الجديدة'], ['شحنات اتضافت', 1], ['شحنات اتشالت', 1]], ev || '<tr><td colspan="8" class="sub">لسه مفيش أحداث</td></tr>'), n(L.st.length) + ' دفعة متابعة • بيتسجّل التغيير بس — مفيش تكرار لما مفيش تغيير • حقل cashout.amount محفوظ للتحقيق ومش مبلغ تحويل');
  }
  function tBat(R) {
    var B = batches(R), ok = B.filter(function (b) { return b.ok; }).length, ST = statement(R);
    var body = B.map(function (b) { return '<tr data-sr="tid" data-v="' + esc(b.id) + '" style="cursor:pointer"><td class="b num">' + esc(b.id) + '</td><td>' + dshort(b.date) + '</td><td class="e">' + n(b.n) + '</td><td class="e">' + N0(b.col) + '</td><td class="e">' + N0(b.fees) + '</td><td class="e">' + N0((b.disc || 0) + (b.comp || 0)) + '</td><td class="e b">' + N0(b.net) + '</td><td class="e"><span class="sub">لم يثبت بعد</span></td><td class="e">' + (b.diff === null ? '—' : (Math.abs(b.diff) < 1 ? n(0) : '<span class="bad" style="padding:2px 8px;border-radius:8px">' + n(b.diff) + '</span>')) + '</td><td class="e"><span class="sub">غير متاح</span></td><td>' + esc(b.st) + '</td></tr>'; }).join('');
    return grid('الدفعات', [kpi('دفعات', n(B.length)), kpi('دفعات ليها تاريخ تحويل من بوسطة', n(cnt(B, function (b) { return b.date; })), 'من ' + n(B.length)), kpi('دفعات مبلغ تحويلها الفعلي مثبت', n(0), 'بوسطة مش بتدّي المبلغ الفعلي في البيانات المتاحة')])
      + sec('دفعات التحويل', table([['رقم الدفعة'], ['تاريخ التحويل (بوسطة)'], ['شحنات', 1], ['التحصيل', 1], ['الرسوم والضريبة', 1], ['خصومات وتعويضات', 1], ['صافي الشحنات', 1], ['مبلغ التحويل الفعلي', 1], ['الفرق', 1], ['الوصول لحساب تراث', 1], ['الحالة']], body), 'مبلغ التحويل الفعلي مش موجود في بيانات بوسطة المتاحة • التاريخ من بوسطة مش تاريخ بنك مؤكد • الوصول لحساب تراث برا نطاق الصفحة') + blog() + ST;
  }
  function tDiff(R) {
    var lv = LV.map(function (t, i) { var a = R.filter(function (r) { return r.m[i] !== '-'; }), ok = a.filter(function (r) { return r.m[i] === '1'; }).length; return '<tr><td class="b">' + (i + 1) + '. ' + t + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + n(ok) + '</td><td class="e">' + n(a.length - ok) + '</td><td class="e">' + (a.length ? pc(ok / a.length) : '—') + '</td></tr>'; }).join('');
    var ap = R.filter(function (r) { return r.mst >= 1 && r.mst <= 5; }), strict = cnt(ap, function (r) { return r.ecod === 0 ? r.codReq === 0 : Math.abs(r.codReq - r.oval) < 0.5; }), after = cnt(ap, function (r) { return r.mst <= 3; });
    var mg = byKey(R, function (r) { return S.data.mst[r.mst]; });
    var pre = sec('مطابقة التحصيل — قبل وبعد اعتماد الرسوم والتقريب', table([['الحالة'], ['شحنات', 1], ['الفرق غير المبرر', 1]], S.data.mst.slice(1).map(function (k) { var a = mg[k] || []; return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + N0(sum(a, function (r) { return r.unexp; })) + '</td></tr>'; }).join(''),
      '<tfoot><tr class="tot"><td>قبل (تطابق حرفي مع قيمة الطلب)</td><td class="e">' + n(strict) + ' من ' + n(ap.length) + '</td><td></td></tr><tr class="tot"><td>بعد (قاعدة كل فترة: الرسوم + التقريب)</td><td class="e">' + n(after) + ' من ' + n(ap.length) + '</td><td></td></tr></tfoot>'), 'القواعد: ' + S.data.rule.rules.map(function (x) { return (x.from || 'البداية') + ' → ' + (x.to || 'النهارده') + ': ' + (x.fee === null ? 'غير مثبتة' : '+' + x.fee + (x.round ? ' وتقريب لأقرب ' + S.data.rule.step : ' من غير تقريب')); }).join(' • '));
    var h = pre + sec('المطابقة التلقائية — 7 مستويات', table([['المستوى'], ['منطبق على', 1], ['نجح', 1], ['فشل', 1], ['نسبة المطابقة', 1]], lv));
    var G = { G1: [], G2: [], G3: [] }; R.forEach(function (r) { String(r.gap || '').split(',').forEach(function (g) { if (G[g]) G[g].push(r); }); });
    Object.keys(G).forEach(function (k) {
      var a = G[k], st = byKey(a, function (r) { return S.data.stages[r.stage]; });
      h += sec('فجوة: ' + GAPN[k] + ' — ' + n(a.length), table([['التصنيف الجديد'], ['عدد', 1], ['صافي الشيت القديم', 1], ['صافي بوسطة', 1]], Object.keys(st).map(function (s) { var x = st[s]; return '<tr><td class="b">' + esc(s) + '</td><td class="e">' + n(x.length) + '</td><td class="e">' + N0(sum(x, function (r) { return r.oldNet; })) + '</td><td class="e">' + N0(sum(x, function (r) { return r.src === 'بوسطة' ? r.net : null; })) + '</td></tr>'; }).join('')), 'تغيّر التصنيف مش معناه إن الحالة اتقفلت');
    });
    var bad = R.filter(function (r) { return /0/.test(r.m); }).slice(0, 200);
    return h + sec('شحنات فيها فرق', table(SHIPH, bad.map(shipRow).join('')), 'أول 200 — استخدم الفلاتر');
  }
  function drawer() {
    var r = rows().filter(function (x) { return x.t === S.open; })[0]; if (!r) return '';
    var L = [['أُرسلت', r.sent], ['انتهت (تسليم/إرجاع)', r.day], ['دخلت محفظة بوسطة', r.wal], ['ميعاد التوريد المتوقع', r.nxt], ['تحويل من بوسطة (' + (r.tid || '—') + ')', r.trd], ['وصلت لحساب تراث (برا النطاق)', null]];
    var kv = function (k, v) { return '<tr><td class="b">' + k + '</td><td class="e">' + v + '</td></tr>'; };
    return '<div class="mgpop" role="dialog" aria-label="تفاصيل الشحنة" style="position:fixed;top:70px;inset-inline-end:16px;width:min(560px,calc(100vw - 32px));max-height:85vh"><div class="sh"><h2 class="num">' + esc(r.t) + '</h2><button type="button" class="mggs" data-sr="close">إغلاق ✕</button></div>'
      + '<p class="pgs">طلب ' + esc(r.ord || '—') + ' • ' + esc(r.move) + ' • ' + esc(r.st) + ' • ' + esc(r.gov || '') + ' • المصدر: ' + esc(r.src) + ' (' + esc(r.sync) + ')</p>'
      + '<h3>الخط الزمني</h3><ol style="margin:0;padding-inline-start:18px">' + L.map(function (x) { return '<li>' + x[0] + ': ' + (x[1] ? dshort(x[1]) : '<span class="sub">غير متاح</span>') + '</li>'; }).join('') + '</ol>'
      + '<h3>الفلوس</h3><table class="t">' + kv('قيمة الطلب الأصلية', N0(r.oval)) + kv('وسيلة الدفع', esc(r.pay || '—')) + kv('الرسوم الإضافية المعتمدة', N0(r.efee)) + kv('فرق التقريب', N0(r.ernd)) + kv('إجمالي التحصيل المتوقع', N0(r.ecod)) + kv('المطلوب تحصيله عند بوسطة', N0(r.codReq)) + kv('الفرق الإجمالي عن قيمة الطلب', N0(r.cdiff)) + kv('الفرق غير المبرر', N0(r.unexp)) + kv('حالة مطابقة التحصيل', esc(S.data.mst[r.mst] || '—')) + kv('القاعدة السارية وقت الإرسال', r.rule === null || r.rule === undefined || r.rule < 0 ? '<span class="sub">غير متاح</span>' : esc(S.data.rule.rules[r.rule].src)) + (r.cand ? kv('فئات ممكنة', esc(r.cand)) : '') + (r.tidOld ? kv('التحويل حسب الماليات القديمة', esc(r.tidOld) + ' • ' + esc(r.trdOld || '—')) : '') + kv('المحصّل', N0(r.col)) + kv('رسوم الشحن', N0(r.ship)) + kv('التحصيل و COD', N0(r.cfee)) + kv('التأمين', N0(r.ins)) + kv('فتح الشحنة', N0(r.open)) + kv('الضريبة', N0(r.vat)) + kv('خصومات', N0(r.disc)) + kv('رسوم إضافية', N0(r.extra)) + kv('التعويض', N0(r.comp)) + kv('إجمالي رسوم بوسطة', N0(r.fees)) + kv('الصافي', N0(r.net)) + kv('مبلغ الدفعة كلها', N0(r.bam)) + kv('صافي الشيت القديم / «اتورّد»؟', N0(r.oldNet) + ' / ' + (r.oldDep ? 'اتورّد' : 'لسه')) + '</table>'
      + '<h3>الحجم</h3><table class="t">' + kv('المنتج', esc(r.pmix || r.prod || '—')) + kv('قطع الطلب / قطع بوسطة', N0(r.items) + ' / ' + N0(r.bitems)) + kv('الحجم المعلن', esc(r.dsz || '—')) + kv('الحجم المحاسَب', esc(r.bsz || '—')) + kv('الوزن', esc(r.wnote || '—')) + '</table>'
      + '<h3>المطابقة</h3><ol style="margin:0;padding-inline-start:18px">' + LV.map(function (t, i) { var v = r.m[i]; return '<li>' + t + ': ' + (v === '1' ? '✔' : v === '0' ? '<b style="color:var(--red)">✘</b>' : '<span class="sub">مش منطبق</span>') + '</li>'; }).join('') + '</ol>'
      + '<p class="pgs">مرحلة الفلوس: <b>' + esc(S.data.stages[r.stage]) + '</b>' + (r.gap ? ' • فجوات: ' + esc(r.gap.split(',').map(function (g) { return GAPN[g]; }).join('، ')) : '') + '</p></div>';
  }
  function page() {
    if (S.err) return '<p class="msg">' + esc(S.err) + ' <button type="button" class="mggs" data-sr="reload">إعادة المحاولة</button></p>';
    if (!S.data) { load(false); return '<p class="msg">بيحمّل بيانات المطابقة…</p>'; }
    var R = filtered(), fn = { sum: tSum, all: tAll, size: tSize, fees: tFees, due: tDue, bat: tBat, diff: tDiff }[S.tab] || tSum;
    return head('مطابقة شحنات وحسابات بوسطة', 'المسلّم ≠ المحصّل ≠ المحوّل ≠ المستلم • الناقص بيتكتب «غير متاح» مش صفر') + freshness() + seg('tab', TABS, S.tab) + filters() + fn(R) + drawer();
  }
  function load(fresh) {
    if (S.loading) return; S.loading = true; S.err = '';
    google.script.run.withSuccessHandler(function (d) { S.loading = false; if (d && d.__denied) { S.err = 'مش مسموح بعرض المطابقة لحسابك'; } else if (d && d.__err) { S.err = 'تعذّر تحميل البيانات'; } else { S.data = d; } if (typeof draw === 'function') draw(); })
      .withFailureHandler(function () { S.loading = false; S.err = 'تعذّر تحميل البيانات'; if (typeof draw === 'function') draw(); }).portalShipRec(!!fresh);
  }
  function csv() {
    var R = filtered(), F = S.data.F.filter(function (k) { return k !== 'm'; }).concat(['m']);
    var esc2 = function (v) { v = v === null || v === undefined ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var txt = '﻿' + F.join(',') + '\n' + R.map(function (r) { return F.map(function (k) { return esc2(k === 'stage' ? S.data.stages[r.stage] : r[k]); }).join(','); }).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = 'مطابقة-الشحن-' + new Date().toISOString().slice(0, 10) + '.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  // نقطة الدخول الوحيدة من index.html
  window.srHost_ = function (oldPage) {
    return '<div class="noprint" style="margin-bottom:12px">' + seg('view', [['old', 'شركات الشحن'], ['rec', 'مطابقة شحنات وحسابات بوسطة']], S.view) + '</div>' + (S.view === 'rec' ? page() : oldPage());
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sr]'); if (!b) return;
    var k = b.getAttribute('data-sr'), v = b.getAttribute('data-v');
    if (k === 'view') S.view = v; else if (k === 'tab') S.tab = v; else if (k === 'gran') S.gran = v; else if (k === 'pb') S.pb = v; else if (k === 'open') S.open = v; else if (k === 'close') S.open = null;
    else if (k === 'stage') { S.f.stage = v; S.tab = 'all'; } else if (k === 'tid') { S.q = v; S.tab = 'all'; }
    else if (k === 'clear') { S.q = ''; S.f = { dt: 'day', from: '', to: '', move: '', stage: '', prod: '', gov: '', bsz: '' }; }
    else if (k === 'reload') { S.data = null; load(true); } else if (k === 'csv') return csv(); else if (k === 'print') return window.print(); else return;
    if (typeof draw === 'function') draw();
  });
  document.addEventListener('change', function (e) { var t = e.target; if (!t || !t.getAttribute) return; var k = t.getAttribute('data-srf'); if (!k) return; S.f[k] = t.value; draw(); });
  var qt = null; document.addEventListener('input', function (e) { var t = e.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-srq')) return; clearTimeout(qt); qt = setTimeout(function () { S.q = t.value; draw(); var x = document.querySelector('[data-srq]'); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 350); });
  if (typeof module !== 'undefined') module.exports = { srAgg_: srAgg_, batches: batches, S: S, torathFees: torathFees, whereMoney: whereMoney, bostaSummary: bostaSummary, periodAgg: periodAgg, statement: statement, blog: blog, MET: MET, metTot: metTot, BASES: BASES, filtered: filtered };
})();
