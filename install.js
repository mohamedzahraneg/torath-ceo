// install.js — 05/12 (موافقة المالك 08:59): ceo.torath.co بيشتغل كتطبيق متثبّت بس.
// لو الصفحة اتفتحت في متصفح عادي: مفيش دخول ولا أي نداء بيانات خالص (shim.js بيقرا __TORATH_GATE)، وبتظهر شاشة «ثبّت التطبيق».
// ده تحكم في طريقة الفتح بس — الحماية الحقيقية (الدخول والصلاحيات) زي ما هي على الخادم.
(function () {
  'use strict';
  var mm = function (q) { try { return window.matchMedia(q).matches; } catch (x) { return false; } };
  var APP = mm('(display-mode: standalone)') || mm('(display-mode: fullscreen)') || mm('(display-mode: minimal-ui)') || mm('(display-mode: window-controls-overlay)')
    || window.navigator.standalone === true || String(document.referrer || '').indexOf('android-app://') === 0;
  // ملف الخدمة: شرط التثبيت في كروم — بيمرر الطلبات للشبكة زي ما هي ومش بيخزن أي بيانات على الجهاز
  try { if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {}); } catch (x) {}
  window.__TORATH_APP = APP;
  // مرحلة 1: الموقع بقى قابل للتثبيت، والإجبار مقفول لحد ما الدخول من جوه التطبيق يتجرّب على أندرويد وآيفون وكمبيوتر. مرحلة 2: ENFORCE = true
  var ENFORCE = false;
  // 13/12 (المالك 08:35): التطبيق القديم «حسابات تراث» إجباري يتحذف ويتثبّت Torath CO الجديد.
  // الجديد بيفتح على /?app=co (start_url في manifest، ومعرّف تطبيق جديد). القديم بيفتح على / من غير العلامة ← شاشة «احذف القديم» ومفيش دخول ولا بيانات.
  var NEWAPP = /[?&]app=co(&|$)/.test(location.search);
  if (APP) {
    try { if (NEWAPP) sessionStorage.setItem('__torath_app', 'co'); else NEWAPP = sessionStorage.getItem('__torath_app') === 'co'; } catch (x) {}
    if (NEWAPP) return;
    window.__TORATH_GATE = true; return oldApp();
  }
  // في المتصفح: العلامة بتتحط في الرابط من غير إعادة تحميل، علشان «إضافة للشاشة الرئيسية» على الآيفون يحفظ الرابط الجديد
  if (!NEWAPP) { try { var u = new URL(location.href); u.searchParams.set('app', 'co'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (x) {} }
  function oldApp() {
    var css = 'body>*:not(#__old){display:none!important}#__old{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:#f4f2ec;color:#24235c;font:15px/1.8 system-ui,-apple-system,sans-serif;text-align:center}'
      + '#__old .c{max-width:420px}#__old img{width:96px;height:auto}#__old h1{font-size:20px;margin:12px 0}#__old ol{text-align:start;margin:12px auto;padding:0;list-style-position:inside}#__old li,#__old p,#__old h1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#__old button{min-height:48px;padding:10px 24px;border:1px solid #ccd;border-radius:12px;background:#fff;color:#24235c;font:600 15px system-ui,sans-serif}';
    var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
    function draw() { if (!document.body) return; if (document.getElementById('__old')) return; var d = document.createElement('div'); d.id = '__old'; d.setAttribute('dir', 'rtl'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
      d.innerHTML = '<div class="c"><img src="/icons/torath-logo.png" alt=""><h1>النسخة دي من التطبيق اتوقفت</h1><p>لازم تثبّت التطبيق الجديد <b>Torath CO</b>:</p><ol><li>احذف «حسابات تراث» من الشاشة.</li><li>افتح <b>ceo.torath.co</b> في ' + (/iPad|iPhone|iPod/.test(navigator.userAgent || '') ? 'سفاري' : 'كروم') + '.</li><li>ثبّت <b>Torath CO</b> وافتحه من أيقونته الجديدة.</li></ol><button type="button" id="__ocp">انسخ الرابط</button></div>';
      d.addEventListener('click', function (ev) { if (ev.target.id !== '__ocp') return; var x = location.origin + '/'; (navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject()).then(function () { ev.target.textContent = 'اتنسخ ✓'; }, function () { ev.target.textContent = x; }); });
      document.body.appendChild(d); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
  }
  if (!ENFORCE) return offer();
  window.__TORATH_GATE = true;

  // 05/12: لحد ما الإجبار يتفعّل — زرار «ثبّت التطبيق» ثابت تحت (كروم بيعرض شريط التثبيت بتاعه مرة واحدة بس وبعدين بيخفيه أسابيع)
  function offer() {
    var ua = navigator.userAgent || '', IOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), ev = null, b = null;
    window.__TORATH_BIP = 'none';
    function btn() {
      if (!document.body) return;
      if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = '__ibtn2'; b.textContent = 'ثبّت التطبيق';
        b.style.cssText = 'position:fixed;bottom:calc(12px + env(safe-area-inset-bottom,0px));right:12px;z-index:100000;padding:8px 16px;border-radius:10px;border:0;background:#24235c;color:#fff;font:600 14px system-ui;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)';
        b.onclick = function () {
          if (ev) { var e = ev; e.prompt(); e.userChoice.then(function (c) { window.__TORATH_BIP = c && c.outcome; if (c && c.outcome === 'accepted') { ev = null; b.remove(); } }, function () {}); return; }
          if (IOS) sheet();
        }; document.body.appendChild(b); }
    }
    function sheet() {
      var d = document.getElementById('__isheet'); if (d) { d.remove(); return; }
      d = document.createElement('div'); d.id = '__isheet'; d.setAttribute('dir', 'rtl');
      d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:100000;background:#fff;color:#24235c;border:1px solid #ccd;border-radius:14px;padding:14px 16px;font:15px/1.8 system-ui;box-shadow:0 6px 24px rgba(0,0,0,.18);white-space:nowrap;overflow:hidden';
      d.innerHTML = '<b>علشان تثبّته على الآيفون (من سفاري):</b><br>1. اضغط زرار «مشاركة».<br>2. اختار «إضافة إلى الشاشة الرئيسية».<br>3. اضغط «إضافة» وافتح التطبيق.';
      d.onclick = function () { d.remove(); }; document.body.appendChild(d);
    }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; window.__TORATH_BIP = 'ready'; if (document.body) btn(); else document.addEventListener('DOMContentLoaded', btn); });
    window.addEventListener('appinstalled', function () { window.__TORATH_BIP = 'installed'; ev = null; if (b) b.remove(); });
    if (IOS && !/CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|WhatsApp/.test(ua)) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', btn); else btn(); }
  }

  var ua = navigator.userAgent || '', deferred = null, installed = false;
  var IOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var ANDROID = /Android/i.test(ua);
  var INAPP = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|MicroMessenger|Snapchat|TikTok|; wv\)/i.test(ua);
  var IOS_OTHER = IOS && /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  var FIREFOX = /Firefox\//.test(ua) && !IOS;
  var MAC_SAFARI = !IOS && /Macintosh/.test(ua) && /Version\/\d+.*Safari/.test(ua) && !/Chrome|Chromium|Edg\//.test(ua);

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; draw(); });
  window.addEventListener('appinstalled', function () { installed = true; deferred = null; draw(); });

  var st = document.createElement('style');
  st.textContent = 'body>*:not(#__inst){display:none!important}#__inst{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:#f4f2ec;color:#24235c;font:15px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;overflow:auto}'
    + '#__inst .c{max-width:420px;width:100%;text-align:center}#__inst p,#__inst li,#__inst h1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#__inst img{width:88px;height:88px;border-radius:20px;box-shadow:0 4px 16px rgba(36,35,92,.18)}#__inst h1{font-size:21px;margin:14px 0 6px}#__inst p{margin:6px 0;color:#4a4970}'
    + '#__inst ol{text-align:start;margin:12px auto;padding-inline-start:22px;max-width:320px}#__inst li{margin:6px 0}#__inst button{min-height:48px;padding:10px 26px;border:0;border-radius:12px;background:#24235c;color:#fff;font:600 16px system-ui,sans-serif;cursor:pointer;margin-top:10px}'
    + '#__inst button.s{background:#fff;color:#24235c;border:1px solid #ccd}#__inst .n{font-size:13px;color:#6b6a8a;margin-top:14px}#__inst b{color:#24235c}';
  (document.head || document.documentElement).appendChild(st);

  var P = function () { return [].map.call(arguments, function (t) { return '<p>' + t + '</p>'; }).join(''); };
  function ios() {
    if (INAPP) return P('الرابط مفتوح من جوه تطبيق تاني.', 'افتحه في <b>سفاري</b> وثبّته من هناك.') + copyBtn();
    return P('علشان تثبّته على الآيفون' + (IOS_OTHER ? ' (أو من سفاري)' : '') + ':') + '<ol><li>اضغط زرار <b>«مشاركة»</b>.</li><li>اختار <b>«إضافة إلى الشاشة الرئيسية»</b>.</li><li>اضغط <b>«إضافة»</b> وافتح التطبيق.</li></ol>';
  }
  function copyBtn() { return '<button type="button" class="s" id="__icp">انسخ الرابط</button>'; }
  function body() {
    if (installed) return P('<b>اتثبّت.</b>', 'افتح «Torath CO» من ' + (ANDROID ? 'الشاشة الرئيسية.' : 'سطح المكتب.'));
    if (IOS) return ios();
    if (INAPP) return P('الرابط مفتوح من جوه تطبيق تاني.', 'افتحه في <b>كروم</b> وثبّته من هناك.') + copyBtn();
    if (deferred) return P('الحسابات بتشتغل كتطبيق بس.') + '<button type="button" id="__ibtn">ثبّت التطبيق</button>';
    if (FIREFOX) return P('فايرفوكس مش بيثبّت تطبيقات.', 'افتح الرابط بـ<b>كروم</b> أو <b>إيدج</b>.') + copyBtn();
    if (MAC_SAFARI) return P('من قايمة <b>ملف</b> اختار <b>«إضافة إلى Dock»</b>.', 'وافتح «Torath CO» من الـDock.');
    return P('لو متثبّت: افتحه من أيقونة <b>«Torath CO»</b>.', ANDROID ? 'لو لأ: قايمة كروم ⋮ ← <b>«تثبيت التطبيق»</b>.' : 'لو لأ: أيقونة التثبيت في شريط العنوان.');
  }
  function draw() {
    if (!document.body) return;
    var b = document.getElementById('__inst');
    if (!b) { b = document.createElement('div'); b.id = '__inst'; b.setAttribute('dir', 'rtl'); b.setAttribute('lang', 'ar'); b.setAttribute('role', 'dialog'); b.setAttribute('aria-modal', 'true'); b.setAttribute('aria-labelledby', '__ih'); document.body.appendChild(b);
      b.addEventListener('click', function (ev) {
        if (ev.target.id === '__ibtn' && deferred) { var d = deferred; d.prompt(); d.userChoice.then(function (c) { if (c && c.outcome === 'accepted') installed = true; deferred = null; draw(); }, function () {}); }
        if (ev.target.id === '__icp') { var u = location.origin + '/'; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { ev.target.textContent = 'اتنسخ ✓'; }, function () { ev.target.textContent = u; }); }
      }); }
    b.innerHTML = '<div class="c"><img src="/icons/co-icon-192.png" alt=""><h1 id="__ih">ثبّت «Torath CO» كتطبيق</h1>' + body() + '<p class="n">لأمان البيانات: من التطبيق المتثبّت بس.</p></div>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
  setTimeout(draw, 1500); // لو حدث التثبيت اتأخر
})();
