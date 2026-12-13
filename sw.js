// sw.js (v2 13/12) — شرط تثبيت «Torath CO» كتطبيق. مفيش أي تخزين: كل طلب بيروح للشبكة زي ما هو.
// بيتدخل بس في فتح صفحات الدومين: لو مفيش نت، بيعرض رسالة «مفيش اتصال» بدل صفحة الخطأ (ومن غير أي بيانات).
'use strict';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
var OFF = '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Torath CO</title>'
  + '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f4f2ec;color:#24235c;font:16px system-ui,sans-serif;text-align:center;padding:24px">'
  + '<div><h1 style="font-size:20px">مفيش اتصال بالإنترنت</h1><p>أول ما النت يرجع اضغط «جرّب تاني».</p><button onclick="location.reload()" style="min-height:48px;padding:10px 24px;border:0;border-radius:12px;background:#24235c;color:#fff;font:600 16px system-ui">جرّب تاني</button></div>';
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.mode !== 'navigate' || new URL(r.url).origin !== self.location.origin) return; // أي حاجة تانية: المتصفح بيتعامل معاها عادي
  // 13/12 (المالك 08:47): الصفحة دايماً من الخادم مباشرة (no-store) — مفيش نسخة قديمة محفوظة في المتصفح تتفتح
  e.respondWith(fetch(r.url, { cache: 'no-store', credentials: 'same-origin' }).then(function (res) { return res.redirected ? Response.redirect(res.url, 302) : res; }).catch(function () { return new Response(OFF, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }); }));
});
