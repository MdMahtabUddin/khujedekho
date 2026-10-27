// public/sw.js - KhujeDekho Offline Service Worker for Progressive Web App (PWA)
const CACHE_NAME = "khujedekho-v2";
const OFFLINE_URLS = [
  "/",
  "/emergency",
  "/manifest.json",
  "/logo-icon.svg",
  "/logo-app-icon.jpg",
  "/favicon.ico",
];

const EMERGENCY_OFFLINE_PAGE = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>অফলাইন জরুরি নম্বর - KhujeDekho</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #064e3b; color: #fff; margin: 0; padding: 20px; }
    .card { background: rgba(255,255,255,0.1); border-radius: 16px; padding: 16px; margin-bottom: 12px; backdrop-filter: blur(10px); }
    h1 { font-size: 20px; margin-bottom: 8px; color: #a7f3d0; }
    h2 { font-size: 16px; margin: 0 0 4px 0; }
    p { font-size: 13px; margin: 0 0 10px 0; color: #e2e8f0; }
    .btn { display: inline-block; background: #10b981; color: #fff; text-decoration: none; padding: 8px 16px; border-radius: 20px; font-weight: bold; font-size: 13px; }
    .btn-red { background: #ef4444; }
  </style>
</head>
<body>
  <h1>📡 আপনি অফলাইনে আছেন (Offline Mode)</h1>
  <p>ইন্টারনেট সংযোগ না থাকলেও নিচের জাতীয় জরুরি নম্বরগুলোতে সরাসরি কল করা যাবে:</p>
  
  <div class="card">
    <h2>🚨 জাতীয় জরুরি হেল্পলাইন</h2>
    <p>পুলিশ, ফায়ার সার্ভিস ও জরুরি অ্যাম্বুলেন্স (২৪ ঘণ্টা সচল)</p>
    <a href="tel:999" class="btn btn-red">📞 কল করুন ৯৯৯ (999)</a>
  </div>

  <div class="card">
    <h2>🏥 জাতীয় স্বাস্থ্য বাতায়ন</h2>
    <p>সরকারি সার্বক্ষণিক ডাক্তার পরামর্শ ও জরুরি স্বাস্থ্যসেবা</p>
    <a href="tel:16263" class="btn">📞 কল করুন ১৬২৬৩ (16263)</a>
  </div>

  <div class="card">
    <h2>⚡ ডেসকো বিদ্যুৎ জরুরি কন্ট্রোল</h2>
    <p>ঢাকা বিদ্যুৎ বিভ্রাট ও জরুরি লোডশেডিং অভিযোগ</p>
    <a href="tel:16120" class="btn">📞 কল করুন ১৬১২০</a>
  </div>

  <div class="card">
    <h2>⚡ ডিপিডিসি বিদ্যুৎ হেল্পলাইন</h2>
    <p>ঢাকা পাওয়ার ডিস্ট্রিবিউশন বিদ্যুৎ কন্ট্রোল</p>
    <a href="tel:16116" class="btn">📞 কল করুন ১৬১১৬</a>
  </div>

  <div class="card">
    <h2>🚒 ফায়ার সার্ভিস কেন্দ্রীয় কন্ট্রোল</h2>
    <p>অগ্নিনির্বাপণ ও জরুরি উদ্ধার কন্ট্রোল রুম</p>
    <a href="tel:01730336699" class="btn btn-red">📞 কল করুন 01730-336699</a>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(OFFLINE_URLS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Cache successful image or static asset requests
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          (event.request.url.includes("/logo") || event.request.url.endsWith(".svg") || event.request.url.endsWith(".jpg"))
        ) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        // When offline, try cache first
        const cached = await caches.match(event.request);
        if (cached) return cached;

        // If it was a navigation request and device is offline, show emergency offline page
        if (event.request.mode === "navigate") {
          return new Response(EMERGENCY_OFFLINE_PAGE, {
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        }

        return new Response("Offline", { status: 503, statusText: "Service Unavailable" });
      })
  );
});
