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
  if (APP || !ENFORCE) return;
  window.__TORATH_GATE = true;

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
    if (installed) return P('<b>اتثبّت.</b>', 'افتح «حسابات تراث» من ' + (ANDROID ? 'الشاشة الرئيسية.' : 'سطح المكتب.'));
    if (IOS) return ios();
    if (INAPP) return P('الرابط مفتوح من جوه تطبيق تاني.', 'افتحه في <b>كروم</b> وثبّته من هناك.') + copyBtn();
    if (deferred) return P('الحسابات بتشتغل كتطبيق بس.') + '<button type="button" id="__ibtn">ثبّت التطبيق</button>';
    if (FIREFOX) return P('فايرفوكس مش بيثبّت تطبيقات.', 'افتح الرابط بـ<b>كروم</b> أو <b>إيدج</b>.') + copyBtn();
    if (MAC_SAFARI) return P('من قايمة <b>ملف</b> اختار <b>«إضافة إلى Dock»</b>.', 'وافتح «حسابات تراث» من الـDock.');
    return P('لو متثبّت: افتحه من أيقونة <b>«حسابات تراث»</b>.', ANDROID ? 'لو لأ: قايمة كروم ⋮ ← <b>«تثبيت التطبيق»</b>.' : 'لو لأ: أيقونة التثبيت في شريط العنوان.');
  }
  function draw() {
    if (!document.body) return;
    var b = document.getElementById('__inst');
    if (!b) { b = document.createElement('div'); b.id = '__inst'; b.setAttribute('dir', 'rtl'); b.setAttribute('lang', 'ar'); b.setAttribute('role', 'dialog'); b.setAttribute('aria-modal', 'true'); b.setAttribute('aria-labelledby', '__ih'); document.body.appendChild(b);
      b.addEventListener('click', function (ev) {
        if (ev.target.id === '__ibtn' && deferred) { var d = deferred; d.prompt(); d.userChoice.then(function (c) { if (c && c.outcome === 'accepted') installed = true; deferred = null; draw(); }, function () {}); }
        if (ev.target.id === '__icp') { var u = location.origin + '/'; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { ev.target.textContent = 'اتنسخ ✓'; }, function () { ev.target.textContent = u; }); }
      }); }
    b.innerHTML = '<div class="c"><img src="/icons/icon-192.png" alt=""><h1 id="__ih">ثبّت «حسابات تراث» كتطبيق</h1>' + body() + '<p class="n">لأمان البيانات: من التطبيق المتثبّت بس.</p></div>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
  setTimeout(draw, 1500); // لو حدث التثبيت اتأخر
})();
