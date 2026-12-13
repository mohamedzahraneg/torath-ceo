// ===== مطابقة الشحن والتحصيل — تبويب جوه «شركات الشحن» (ملف جديد، موافقة المالك 13/12) =====
// بيستخدم أدوات الصفحة نفسها: n · pc · esc · kpi · grid · head · draw. مفيش أي تعديل على حسابات الصفحة القديمة.
// كل رقم ليه حساب واحد هنا (srAgg_) وكل التبويبات بتقرا منه.
(function () {
  'use strict';
  var S = { view: 'old', tab: 'sum', data: null, loading: false, err: '', q: '', f: { dt: 'day', from: '', to: '', move: '', stage: '', prod: '', gov: '', bsz: '' }, open: null, sort: null };
  window.__SR = S;
  var TABS = [['sum', 'الملخص'], ['all', 'كل الشحنات'], ['size', 'الأنواع والأحجام'], ['fees', 'الرسوم'], ['due', 'التحصيل والمستحقات'], ['bat', 'الدفعات والتسويات'], ['diff', 'المطابقة والفروق']];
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
  function srAgg_(R) {
    var bosta = R.filter(function (r) { return r.src === 'بوسطة'; }), del = R.filter(function (r) { return r.code === 45; });
    var A = {
      n: R.length, nBosta: bosta.length, nDel: del.length, nRet: cnt(R, function (r) { return r.move === 'مرتجع'; }), nCrp: cnt(R, function (r) { return r.move === 'استرجاع'; }), nExc: cnt(R, function (r) { return r.move === 'استبدال'; }),
      nTransit: cnt(R, function (r) { return r.stage === 1; }),
      // مراحل الفلوس العشرة (التعريف الجديد)
      m1: sum(R, function (r) { return r.move === 'تسليم' ? r.oval : null; }),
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
      var bv = Object.keys(bams), bam = bv.length === 1 ? Number(bv[0]) : null; // مبلغ الدفعة بيتاخد مرة واحدة — مكرر في كل شحنة
      var net = sum(a, function (r) { return r.net; }), diff = bam !== null && net !== null ? bam - net : null;
      var first = String(a.map(function (r) { return r.wal; }).sort()[0] || '').slice(0, 10);
      var st = bv.length > 1 ? 'بيانات الدفعة متضاربة' : bam === null ? 'مبلغ الدفعة غير متاح من بوسطة' : Math.abs(diff) < 1 ? 'صافي الشحنات = مبلغ الدفعة • الاستلام غير مثبت' : first < (S.data.covFrom || '') ? 'نقص تغطية محتمل (الدفعة قبل بداية البيانات)' : 'غير محسوم — تعريف «مبلغ الدفعة» عند بوسطة غير مثبت، محتاج كشف المحفظة';
      out.push({ id: k, date: String(a[0].trd || '').slice(0, 10), n: a.length, col: sum(a, function (r) { return r.col; }), fees: sum(a, function (r) { return r.fees; }), vat: sum(a, function (r) { return r.vat; }),
        disc: sum(a, function (r) { return r.disc; }), comp: sum(a, function (r) { return r.comp; }), net: net, bam: bam, diff: diff, rec: null, st: st, ok: bam !== null && Math.abs(diff) < 1 });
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
    var s = S.data.sources, d = s.det || {}, lr = d.lastRun || {};
    var it = function (t, at, note) { return '<div><div class="t">' + t + '</div><div class="v" style="font-size:14px">' + (at ? '<span class="num">' + esc(cairo(at)) + '</span>' : '<span class="sub">غير متاح</span>') + '</div><div class="s">' + (note || '') + '</div></div>'; };
    return '<section class="pn noprint"><div class="lgd" style="grid-template-columns:repeat(4,1fr)">'
      + it('تفاصيل بوسطة (المسار المستقل)', d.lastOk, n(d.ok) + ' شحنة مقروءة' + (d.notFound ? ' • ' + n(d.notFound) + ' مش موجودة' : '') + (d.errors ? ' • ' + n(d.errors) + ' خطأ' : '') + (lr.ended ? ' • آخر تشغيل ' + esc(cairo(lr.ended).slice(5)) + (lr.stopped_reason ? ' (' + esc(lr.stopped_reason) + ')' : '') : ''))
      + it('ماليات الشحنات (التكامل الحالي)', s.fin && s.fin.lastUpdate, 'بيتحدث مرتين يومياً 04:20 و16:20')
      + it('الشحنات (الحالات)', s.ship && s.ship.lastUpdate, 'بيتحدث كل دقيقتين')
      + '<div><div class="t">استلام الحسابات</div><div class="v" style="font-size:14px"><span class="sub">غير متاح</span></div><div class="s">مفيش مصدر بنكي معتمد لتحويلات بوسطة</div></div>'
      + '</div><p class="pgs" style="font-size:12px;margin:0">الصفحة اتجهزت <span class="num">' + esc(cairo(S.data.asOf)) + '</span> بتوقيت القاهرة • <button type="button" class="mggs" data-sr="reload">تحديث دلوقتي</button></p></section>';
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
  // ---------- التبويبات ----------
  function tSum(R) {
    var A = srAgg_(R), h = '';
    h += grid('الشحنات', [kpi('كل الشحنات', n(A.n), n(A.nBosta) + ' مقروءة من بوسطة'), kpi('اتسلّمت', n(A.nDel)), kpi('مرتجع', n(A.nRet)), kpi('استرجاع', n(A.nCrp)), kpi('استبدال', n(A.nExc)), kpi('لسه في الطريق', n(A.nTransit))]);
    var M = [['1. قيمة الطلبات (تسليم)', A.m1, 'من شيت الطلبات'], ['2. المطلوب تحصيله', A.m2, 'cod من بوسطة'], ['3. المحصّل من العملاء', A.m3, 'الشحنات المسلّمة'], ['4. دخل محفظة بوسطة (صافي)', A.m4, 'deposited_at'],
      ['5. في المحفظة ولم يتحوّل', A.m5, ''], ['6. مدرج في دفعة تحويل', A.m6, 'رقم تحويل'], ['7. حوّلته بوسطة فعلاً', A.m7, 'تاريخ تحويل من بوسطة — مش دليل استلام'], ['8. وصل لحسابات تراث', null, 'مفيش مصدر استلام معتمد'], ['9. اتطابق مالياً', null, 'محتاج المرحلة 8'], ['10. المتبقي والفروق', A.notWallet, 'انتهت ولم تدخل المحفظة + توريد غير مثبت']];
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
    return '<tr data-sr="open" data-v="' + esc(r.t) + '" style="cursor:pointer"><td class="b num">' + esc(r.t) + '</td><td class="num">' + esc(r.ord || '—') + '</td><td>' + esc(r.move) + '</td><td>' + esc(r.st) + '</td><td>' + esc(r.prod || '—') + '</td><td>' + esc(r.bsz || '—') + '</td><td class="e">' + N0(r.col) + '</td><td class="e">' + N0(r.fees) + '</td><td class="e">' + N0(r.net) + '</td><td>' + esc(st) + '</td><td>' + esc(MSTS[r.mst] || '—') + '</td><td>' + (bad ? '<span class="bad" style="padding:2px 8px;border-radius:8px">' + esc(r.m) + '</span>' : '<span class="num">' + esc(r.m) + '</span>') + '</td></tr>';
  }
  var SHIPH = [['تتبع'], ['طلب'], ['الحركة'], ['الحالة'], ['المنتج'], ['الحجم المحاسَب'], ['المحصّل', 1], ['الرسوم', 1], ['الصافي', 1], ['مرحلة الفلوس'], ['مطابقة التحصيل'], ['المطابقة 1–7']];
  function tAll(R) {
    var lim = 300, a = R.slice(0, lim);
    return sec('كل الشحنات', table(SHIPH, a.map(shipRow).join('')), n(R.length) + ' شحنة' + (R.length > lim ? ' — ظاهر أول ' + lim + '، استخدم البحث أو التصدير للباقي' : '') + ' • المطابقة: 1 نجح، 0 فشل، - مش منطبق');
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
    return h + feeReport(R);
  }
  // الرسوم الإضافية اللي بيدفعها العميل (منفصلة عن رسوم بوسطة اللي تراث بتتحملها) — حساب واحد هنا
  function feeAgg(a) {
    var del = a.filter(function (r) { return r.code === 45 && r.mst >= 1 && r.mst <= 4; });
    return { n: del.length, fee: sum(del, function (r) { return r.efee; }), rnd: sum(del, function (r) { return r.ernd; }),
      un: sum(del, function (r) { return r.mst === 4 ? r.unexp : null; }), nFee: cnt(del, function (r) { return r.efee > 0; }),
      nNo: cnt(del, function (r) { return r.mst === 1 && r.ecod > 0; }), nUp: cnt(del, function (r) { return r.mst === 4 && r.unexp > 0; }), nDn: cnt(del, function (r) { return r.mst === 4 && r.unexp < 0; }) };
  }
  function feeReport(R) {
    var A = feeAgg(R), del = R.filter(function (r) { return r.code === 45 && r.efee > 0; });
    var h = grid('الرسوم الإضافية من العميل (مش رسوم بوسطة)', [kpi('طلبات اتحصّل عليها الرسوم', n(A.nFee), 'من ' + n(A.n) + ' شحنة مسلّمة ليها بيانات'), kpi('إجمالي الرسوم الإضافية', money(A.fee), S.data.rule.fee + ' ج للطلب'), kpi('إجمالي فروق التقريب', money(A.rnd), 'لأقرب ' + S.data.rule.step + ' لفوق'),
      kpi('إجمالي المبرَّر', money((A.fee || 0) + (A.rnd || 0))), kpi('إجمالي غير المبرَّر', money(A.un), n(A.nUp) + ' أكبر • ' + n(A.nDn) + ' أقل من المتوقع'), kpi('كاش اتحصّل من غير الرسوم', n(A.nNo), 'مطابق لقيمة الطلب بالظبط')]);
    var dim = function (t, key) { var g = byKey(R.filter(function (r) { return r.code === 45 && r.mst >= 1 && r.mst <= 4; }), key); return sec(t, table([[t.split(' ').pop()], ['شحنات', 1], ['الرسوم', 1], ['التقريب', 1], ['غير مبرر', 1]], Object.keys(g).sort().map(function (k) { var x = feeAgg(g[k]); return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(x.n) + '</td><td class="e">' + N0(x.fee) + '</td><td class="e">' + N0(x.rnd) + '</td><td class="e">' + N0(x.un) + '</td></tr>'; }).join(''))); };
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
  function tBat(R) {
    var B = batches(R), ok = B.filter(function (b) { return b.ok; }).length;
    var body = B.map(function (b) { return '<tr data-sr="tid" data-v="' + esc(b.id) + '" style="cursor:pointer"><td class="b num">' + esc(b.id) + '</td><td>' + dshort(b.date) + '</td><td class="e">' + n(b.n) + '</td><td class="e">' + N0(b.col) + '</td><td class="e">' + N0(b.fees) + '</td><td class="e">' + N0((b.disc || 0) + (b.comp || 0)) + '</td><td class="e b">' + N0(b.net) + '</td><td class="e b">' + N0(b.bam) + '</td><td class="e">' + (b.diff === null ? '—' : (Math.abs(b.diff) < 1 ? n(0) : '<span class="bad" style="padding:2px 8px;border-radius:8px">' + n(b.diff) + '</span>')) + '</td><td class="e"><span class="sub">غير متاح</span></td><td>' + esc(b.st) + '</td></tr>'; }).join('');
    return grid('الدفعات', [kpi('دفعات', n(B.length)), kpi('صافي الشحنات = مبلغ الدفعة', n(ok), 'من ' + n(B.length)), kpi('مطابقة كاملة', n(0), 'محتاجة استلام بنكي مثبت')])
      + sec('دفعات التحويل', table([['رقم الدفعة'], ['تاريخ التحويل (بوسطة)'], ['شحنات', 1], ['التحصيل', 1], ['الرسوم والضريبة', 1], ['خصومات وتعويضات', 1], ['صافي الشحنات', 1], ['مبلغ الدفعة من بوسطة', 1], ['الفرق', 1], ['المستلم في الحسابات', 1], ['الحالة']], body), 'مبلغ الدفعة بيتكرر في كل شحنة — بيتحسب مرة واحدة • التاريخ من بوسطة مش تاريخ بنك مؤكد');
  }
  function tDiff(R) {
    var lv = LV.map(function (t, i) { var a = R.filter(function (r) { return r.m[i] !== '-'; }), ok = a.filter(function (r) { return r.m[i] === '1'; }).length; return '<tr><td class="b">' + (i + 1) + '. ' + t + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + n(ok) + '</td><td class="e">' + n(a.length - ok) + '</td><td class="e">' + (a.length ? pc(ok / a.length) : '—') + '</td></tr>'; }).join('');
    var ap = R.filter(function (r) { return r.mst >= 1 && r.mst <= 4; }), strict = cnt(ap, function (r) { return r.ecod === 0 ? r.codReq === 0 : Math.abs(r.codReq - r.oval) < 0.5; }), after = cnt(ap, function (r) { return r.mst <= 3; });
    var mg = byKey(R, function (r) { return S.data.mst[r.mst]; });
    var pre = sec('مطابقة التحصيل — قبل وبعد اعتماد الرسوم والتقريب', table([['الحالة'], ['شحنات', 1], ['الفرق غير المبرر', 1]], S.data.mst.slice(1).map(function (k) { var a = mg[k] || []; return '<tr><td class="b">' + esc(k) + '</td><td class="e">' + n(a.length) + '</td><td class="e">' + N0(sum(a, function (r) { return r.unexp; })) + '</td></tr>'; }).join(''),
      '<tfoot><tr class="tot"><td>قبل (تطابق حرفي مع قيمة الطلب)</td><td class="e">' + n(strict) + ' من ' + n(ap.length) + '</td><td></td></tr><tr class="tot"><td>بعد (الرسوم ' + S.data.rule.fee + ' + التقريب لأقرب ' + S.data.rule.step + ')</td><td class="e">' + n(after) + ' من ' + n(ap.length) + '</td><td></td></tr></tfoot>'), 'القاعدة من كود «صفحة الشحن» نفسه: كاش = الإجمالي + 20 متقرّب لفوق • تحويل واسترجاع = 0');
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
    var L = [['أُرسلت', r.sent], ['انتهت (تسليم/إرجاع)', r.day], ['دخلت محفظة بوسطة', r.wal], ['ميعاد التوريد المتوقع', r.nxt], ['تحويل من بوسطة (' + (r.tid || '—') + ')', r.trd], ['وصلت لحسابات تراث', null]];
    var kv = function (k, v) { return '<tr><td class="b">' + k + '</td><td class="e">' + v + '</td></tr>'; };
    return '<div class="mgpop" role="dialog" aria-label="تفاصيل الشحنة" style="position:fixed;top:70px;inset-inline-end:16px;width:min(560px,calc(100vw - 32px));max-height:85vh"><div class="sh"><h2 class="num">' + esc(r.t) + '</h2><button type="button" class="mggs" data-sr="close">إغلاق ✕</button></div>'
      + '<p class="pgs">طلب ' + esc(r.ord || '—') + ' • ' + esc(r.move) + ' • ' + esc(r.st) + ' • ' + esc(r.gov || '') + ' • المصدر: ' + esc(r.src) + ' (' + esc(r.sync) + ')</p>'
      + '<h3>الخط الزمني</h3><ol style="margin:0;padding-inline-start:18px">' + L.map(function (x) { return '<li>' + x[0] + ': ' + (x[1] ? dshort(x[1]) : '<span class="sub">غير متاح</span>') + '</li>'; }).join('') + '</ol>'
      + '<h3>الفلوس</h3><table class="t">' + kv('قيمة الطلب الأصلية', N0(r.oval)) + kv('وسيلة الدفع', esc(r.pay || '—')) + kv('الرسوم الإضافية المعتمدة', N0(r.efee)) + kv('فرق التقريب', N0(r.ernd)) + kv('إجمالي التحصيل المتوقع', N0(r.ecod)) + kv('المطلوب تحصيله عند بوسطة', N0(r.codReq)) + kv('الفرق الإجمالي عن قيمة الطلب', N0(r.cdiff)) + kv('الفرق غير المبرر', N0(r.unexp)) + kv('حالة مطابقة التحصيل', esc(S.data.mst[r.mst] || '—')) + kv('المحصّل', N0(r.col)) + kv('رسوم الشحن', N0(r.ship)) + kv('التحصيل و COD', N0(r.cfee)) + kv('التأمين', N0(r.ins)) + kv('فتح الشحنة', N0(r.open)) + kv('الضريبة', N0(r.vat)) + kv('خصومات', N0(r.disc)) + kv('رسوم إضافية', N0(r.extra)) + kv('التعويض', N0(r.comp)) + kv('إجمالي رسوم بوسطة', N0(r.fees)) + kv('الصافي', N0(r.net)) + kv('مبلغ الدفعة كلها', N0(r.bam)) + kv('صافي الشيت القديم / «اتورّد»؟', N0(r.oldNet) + ' / ' + (r.oldDep ? 'اتورّد' : 'لسه')) + '</table>'
      + '<h3>الحجم</h3><table class="t">' + kv('المنتج', esc(r.pmix || r.prod || '—')) + kv('قطع الطلب / قطع بوسطة', N0(r.items) + ' / ' + N0(r.bitems)) + kv('الحجم المعلن', esc(r.dsz || '—')) + kv('الحجم المحاسَب', esc(r.bsz || '—')) + kv('الوزن', esc(r.wnote || '—')) + '</table>'
      + '<h3>المطابقة</h3><ol style="margin:0;padding-inline-start:18px">' + LV.map(function (t, i) { var v = r.m[i]; return '<li>' + t + ': ' + (v === '1' ? '✔' : v === '0' ? '<b style="color:var(--red)">✘</b>' : '<span class="sub">مش منطبق</span>') + '</li>'; }).join('') + '</ol>'
      + '<p class="pgs">مرحلة الفلوس: <b>' + esc(S.data.stages[r.stage]) + '</b>' + (r.gap ? ' • فجوات: ' + esc(r.gap.split(',').map(function (g) { return GAPN[g]; }).join('، ')) : '') + '</p></div>';
  }
  function page() {
    if (S.err) return '<p class="msg">' + esc(S.err) + ' <button type="button" class="mggs" data-sr="reload">إعادة المحاولة</button></p>';
    if (!S.data) { load(false); return '<p class="msg">بيحمّل بيانات المطابقة…</p>'; }
    var R = filtered(), fn = { sum: tSum, all: tAll, size: tSize, fees: tFees, due: tDue, bat: tBat, diff: tDiff }[S.tab] || tSum;
    return head('مطابقة الشحن والتحصيل', 'المسلّم ≠ المحصّل ≠ المحوّل ≠ المستلم • الناقص بيتكتب «غير متاح» مش صفر') + freshness() + seg('tab', TABS, S.tab) + filters() + fn(R) + drawer();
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
    return '<div class="noprint" style="margin-bottom:12px">' + seg('view', [['old', 'شركات الشحن'], ['rec', 'مطابقة الشحن والتحصيل']], S.view) + '</div>' + (S.view === 'rec' ? page() : oldPage());
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sr]'); if (!b) return;
    var k = b.getAttribute('data-sr'), v = b.getAttribute('data-v');
    if (k === 'view') S.view = v; else if (k === 'tab') S.tab = v; else if (k === 'open') S.open = v; else if (k === 'close') S.open = null;
    else if (k === 'stage') { S.f.stage = v; S.tab = 'all'; } else if (k === 'tid') { S.q = v; S.tab = 'all'; }
    else if (k === 'clear') { S.q = ''; S.f = { dt: 'day', from: '', to: '', move: '', stage: '', prod: '', gov: '', bsz: '' }; }
    else if (k === 'reload') { S.data = null; load(true); } else if (k === 'csv') return csv(); else if (k === 'print') return window.print(); else return;
    if (typeof draw === 'function') draw();
  });
  document.addEventListener('change', function (e) { var t = e.target; if (!t || !t.getAttribute) return; var k = t.getAttribute('data-srf'); if (!k) return; S.f[k] = t.value; draw(); });
  var qt = null; document.addEventListener('input', function (e) { var t = e.target; if (!t || !t.hasAttribute || !t.hasAttribute('data-srq')) return; clearTimeout(qt); qt = setTimeout(function () { S.q = t.value; draw(); var x = document.querySelector('[data-srq]'); if (x) { x.focus(); x.setSelectionRange(x.value.length, x.value.length); } }, 350); });
  if (typeof module !== 'undefined') module.exports = { srAgg_: srAgg_, batches: batches, S: S };
})();
