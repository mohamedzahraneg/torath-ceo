// shim.js — بيخلي صفحات البوابة الحالية (Ceo.html / Mos.html / Admin.html) تشتغل على ceo.torath.co من غير أي تعديل في كودها.
// بيعرّف google.script.run و google.script.url بنفس الشكل اللي الصفحات بتستخدمه، وبيبعت النداءات لنقطة البيانات (Api.gs).
// مفيش أسرار هنا: معرّف OAuth عام بطبيعته، ورابط نقطة البيانات عام. التوكن في الذاكرة بس (مش localStorage ولا كوكيز).
// الحماية الحقيقية كلها على الخادم — القوائم هنا لراحة المستخدم بس، وأي نداء من أدوات المطور بيتفحص على الخادم بنفس الطريقة.
(function () {
  'use strict';
  var CFG = window.__TORATH_CFG || {}; // { api, clientId } — من config.js
  var API_RE = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,}\/exec$/;
  var READ = ['portalCeo', 'portalMos', 'portalPing'], ADMIN = ['aclGet', 'aclSave', 'aclRemove'], WRITE = ['aclSave', 'aclRemove'];
  var FRESH_S = 240; // الخادم بيطلب توكن عمره ≤ 300 ثانية للكتابة — بنجدد قبلها بهامش
  var BASE = location.origin + location.pathname.replace(/[^/]*$/, ''); // روابط الصفحات بتفضل على نفس الدومين ونفس المسار
  var PAGE = (location.pathname.match(/([^/]*)$/) || [])[1] || 'index.html';
  var tok = null, exp = 0, iat = 0, waiters = [], wantFresh = false, gisState = 0, out = false;
  function now() { return Math.floor(Date.now() / 1000); }
  function claims(t) { try { var p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(p + '==='.slice((p.length + 3) % 4))))); } catch (x) { return {}; } }
  // 04/12: التوكن بيتنقل بين صفحات الدومين في نفس التاب بس (sessionStorage — بيتمسح بقفل التاب، وبالخروج، وبأي رفض). مفيش localStorage ولا كوكيز.
  var SK = '__torath_tok';
  function keep(t) { try { if (t) window.sessionStorage.setItem(SK, t); else window.sessionStorage.removeItem(SK); } catch (x) {} }
  function setTok(t) { var c = claims(t); keep(t); tok = t; exp = Number(c.exp || 0); iat = Number(c.iat || 0); out = false; wantFresh = false; var w = waiters; waiters = []; w.forEach(function (f) { f(); }); }
  (function () { try { var t = window.sessionStorage.getItem(SK), c = t ? claims(t) : {}; if (t && Number(c.exp || 0) - 60 > now()) { tok = t; exp = Number(c.exp); iat = Number(c.iat || 0); } else if (t) keep(''); } catch (x) {} })();
  function valid(fresh) { return !!tok && exp - 60 > now() && (!fresh || now() - iat < FRESH_S); }
  function needTok(fresh) { return new Promise(function (res) { if (valid(fresh)) return res(); tok = null; wantFresh = wantFresh || !!fresh; waiters.push(res); signIn(); }); }
  // مكتبة دخول جوجل بتتحمّل من هنا (مش من الصفحة) عشان نرجّع google.script لو المكتبة غيّرت window.google
  function loadGis(cb) {
    if (gisState === 2) return cb();
    if (gisState === 0) { gisState = 1; var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onload = function () { gisState = 2; attach(); cb(); }; s.onerror = function () { gisState = 0; msgBox('مكتبة دخول جوجل ماتحمّلتش — جرّب تاني.'); }; document.head.appendChild(s); }
    else setTimeout(function () { loadGis(cb); }, 200);
  }
  function box() {
    var b = document.getElementById('__signin');
    if (!b) { b = document.createElement('div'); b.id = '__signin'; b.setAttribute('dir', 'rtl');
      b.style.cssText = 'position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;background:rgba(244,242,236,.98);z-index:99999;font:16px system-ui;color:#24235c';
      b.innerHTML = '<div id="__smsg"></div><div id="__gbtn"></div>'; document.body.appendChild(b); }
    return b;
  }
  function msgBox(m) { if (!document.body) return; var b = box(); b.style.display = 'flex'; document.getElementById('__smsg').textContent = m; }
  var inited = false;
  function signIn(why) {
    why = typeof why === 'string' ? why : '';
    if (!document.body) { document.addEventListener('DOMContentLoaded', function () { signIn(why); }); return; }
    if (!API_RE.test(String(CFG.api || ''))) return msgBox('نسخة الاختبار لسه مش متوصلة بنقطة البيانات (config.js).');
    msgBox(why || (wantFresh ? 'أكّد دخولك بحساب جوجل قبل الحفظ' : 'ادخل بحساب جوجل المعتمد'));
    loadGis(function () {
      var GA = window.google && window.google.accounts && window.google.accounts.id; if (!GA) return msgBox('دخول جوجل مش متاح دلوقتي.');
      if (!inited) { inited = true; GA.initialize({ client_id: CFG.clientId, auto_select: true, ux_mode: 'popup', itp_support: true, use_fedcm_for_prompt: true, cancel_on_tap_outside: false,
        callback: function (r) { if (r && r.credential) { box().style.display = 'none'; setTok(r.credential); } } }); }
      GA.renderButton(document.getElementById('__gbtn'), { theme: 'outline', size: 'large', text: 'signin_with', locale: 'ar' });
      if (!out) GA.prompt(); // بعد «خروج» مفيش دخول تلقائي — لازم ضغطة على الزرار
    });
  }
  // مسح الجلسة من الصفحة: التوكن من الذاكرة + قفل الدخول التلقائي + مسح محتوى الصفحة (أي أرقام كانت معروضة).
  function wipe(msg) {
    tok = null; exp = 0; iat = 0; keep('');
    try { var GA = window.google && window.google.accounts; GA && GA.id && GA.id.disableAutoSelect(); } catch (x) {}
    document.body.innerHTML = '<div dir="rtl" style="font:16px system-ui;padding:40px;color:#24235c">' + (msg || 'اتسجل خروجك.') + '</div>'; signIn(msg ? msg + ' — ادخل بحساب تاني مسموح له.' : '');
  }
  // خروج: كمان بيلغي على الخادم كل توكنات المستخدم ده اللي اتعملت قبل اللحظة دي (على كل الأجهزة).
  function logout() {
    var t = tok, done = function () { out = true; wipe('اتسجل خروجك.'); };
    if (!t || !API_RE.test(String(CFG.api || ''))) return done();
    return post('apiLogout', [], '', t).then(done, done);
  }
  function logoutBtn() { if (document.getElementById('__logout')) return; var b = document.createElement('button'); b.id = '__logout'; b.type = 'button'; b.textContent = 'خروج';
    b.style.cssText = 'position:fixed;bottom:calc(12px + env(safe-area-inset-bottom,0px));left:12px;z-index:9999;padding:8px 16px;border-radius:10px;border:1px solid #ccd;background:#fff;color:#24235c;font:14px system-ui;cursor:pointer';
    b.onclick = logout; document.body.appendChild(b); }
  function post(fn, args, n, t) {
    return fetch(CFG.api, { method: 'POST', credentials: 'omit', redirect: 'follow', cache: 'no-store', referrerPolicy: 'no-referrer', mode: 'cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args, tok: t || tok, n: n || '' }) })
      .then(function (r) { if (!r.ok) throw new Error('server'); return r.json(); });
  }
  var RETRY = { expired: 1, revoked: 1, reauth: 1 };
  function call(fn, args, tries) {
    tries = tries || 0;
    if (READ.indexOf(fn) < 0 && ADMIN.indexOf(fn) < 0) return Promise.reject(new Error('غير متاح من الدومين'));
    if (!API_RE.test(String(CFG.api || ''))) { signIn(); return Promise.reject(new Error('not_configured')); }
    var write = WRITE.indexOf(fn) >= 0;
    return needTok(write)
      .then(function () { return write ? post('aclNonce', []).then(function (r) { if (r && r.nonce) return { n: r.nonce }; return { d: r }; }) : { n: '' }; })
      .then(function (x) { return x.d ? x.d : post(fn, args, x.n); })
      .then(function (d) {
        if (d && RETRY[d.__denied] && tries < 2) { tok = null; if (d.__denied === 'reauth') wantFresh = true; return call(fn, args, tries + 1); }
        if (d && typeof d === 'object') { if ('__base' in d) d.__base = BASE; if (fn === 'aclGet' && 'base' in d) d.base = BASE; }
        return d;
      });
  }
  var DENY_AR = { not_allowed: 'الحساب ده مش مسموح له.', disabled: 'الحساب ده اتوقف.', admin_off: 'إدارة الصلاحيات من الدومين مقفولة.', no_identity: 'لازم تدخل بحساب جوجل معتمد.', rate: 'طلبات كتير — استنى دقيقة.', busy: 'الخادم مشغول — حاول تاني.', bad_nonce: 'العملية اتلغت — حاول تاني.', reauth: 'لازم تأكيد دخول جديد قبل الحفظ.' };
  function runner(ok, fail, uo) {
    var h = {};
    h.withSuccessHandler = function (f) { return runner(f, fail, uo); };
    h.withFailureHandler = function (f) { return runner(ok, f, uo); };
    h.withUserObject = function (o) { return runner(ok, fail, o); };
    return new Proxy(h, { get: function (t, k) { if (k in t) return t[k]; return function () { var a = [].slice.call(arguments), fn = String(k), adm = ADMIN.indexOf(fn) >= 0;
      call(fn, a).then(function (d) {
        // من غير تبويبات CEO: البوابة الحالية بتفتح صفحة التسويق — نفس السلوك هنا
        if (fn === 'portalCeo' && d && d.__denied === 'no_tabs' && PAGE !== 'mos.html') { location.replace('mos.html' + location.search + location.hash); return; }
        // 04/12: أي رفض نهائي (حساب مش في القائمة/موقوف/من غير هوية) = الصفحة تتمسح كلها ومايدخلش أصلاً — مش صفحة فاضية
        if (!adm && d && d.__denied && d.__denied !== 'no_tabs') { wipe(DENY_AR[d.__denied] || 'مرفوض.'); return; }
        if (adm && d && d.__denied) { if (fn === 'aclGet') { wipe(DENY_AR[d.__denied] || 'مرفوض.'); return; } if (fail) fail(new Error(DENY_AR[d.__denied] || 'مرفوض.'), uo); return; }
        if (adm && d && (d.__fail || d.__err)) { if (fail) fail(new Error(d.__fail || 'الخادم مش متاح دلوقتي.'), uo); return; }
        if (ok) ok(d, uo);
      }, function (e) { if (fail) fail(e instanceof Error ? e : new Error('الخادم مش بيرد'), uo); }); }; } });
  }
  function loc() { var q = {}, qs = {}; new URLSearchParams(location.search).forEach(function (v, k) { q[k] = v; (qs[k] = qs[k] || []).push(v); }); return { parameter: q, parameters: qs, hash: location.hash.replace(/^#/, '') }; }
  var SCRIPT = { run: runner(null, null, undefined), url: { getLocation: function (cb) { setTimeout(function () { cb(loc()); }, 0); } }, host: { close: function () {}, setHeight: function () {} } };
  function attach() { var G = window.google = window.google || {}; if (G.script !== SCRIPT) G.script = SCRIPT; }
  attach();
  // سحب الصلاحية أثناء الجلسة: نداء صلاحية كل دقيقة؛ أي رفض = مسح الصفحة فوراً (كل الصفحات، حتى صفحة الصلاحيات)
  setInterval(function () { if (!tok) return; call('portalPing', [new URLSearchParams(location.search).get('as') || '']).then(function (d) { if (d && d.__denied && !RETRY[d.__denied]) wipe('الصلاحية اتسحبت أو الجلسة انتهت.'); }, function () {}); }, 60000);
  document.addEventListener('DOMContentLoaded', logoutBtn);
  if (typeof module !== 'undefined') module.exports = { runner: runner, loc: loc, call: call, _set: function (t) { setTok(t); }, _cfg: CFG, _base: BASE, _logout: logout };
})();
