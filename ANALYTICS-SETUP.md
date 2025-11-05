# Google Services Setup

## Google Search Console

1. Go to https://search.google.com/search-console
2. Add property: https://sakralin.com
3. Choose verification method:
   - **HTML file upload**: Download the verification file and add to `public/` folder
   - **HTML tag**: Add meta tag to `index.html` in `<head>` section:
     ```html
     <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />
     ```
   - **DNS record**: Add TXT record to your DNS settings

4. After verification:
   - Submit sitemap: https://sakralin.com/sitemap.xml
   - Monitor performance in Search Console
   - Fix any crawl errors

## Google Analytics 4

1. Go to https://analytics.google.com
2. Create a new GA4 property
3. Get your Measurement ID (format: G-XXXXXXXXXX)
4. Add to `index.html` before closing `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## Google Tag Manager (Alternative to GA)

1. Go to https://tagmanager.google.com
2. Create a new container
3. Get your Container ID (format: GTM-XXXXXXX)
4. Add to `index.html`:

**After opening `<head>` tag:**
```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
<!-- End Google Tag Manager -->
```

**After opening `<body>` tag:**
```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

## Meta Pixel (Facebook)

1. Go to https://business.facebook.com/events_manager
2. Create a pixel
3. Get your Pixel ID
4. Add to `index.html` before closing `</head>`:

```html
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
```

## Microsoft Clarity (Free Heatmaps)

1. Go to https://clarity.microsoft.com
2. Create a new project
3. Get your Clarity ID
4. Add to `index.html` before closing `</head>`:

```html
<!-- Microsoft Clarity -->
<script type="text/javascript">
(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "YOUR_CLARITY_ID");
</script>
```

## Hotjar (User Behavior Analytics)

1. Go to https://www.hotjar.com
2. Create a new site
3. Get your Hotjar ID
4. Add to `index.html` before closing `</head>`:

```html
<!-- Hotjar Tracking Code -->
<script>
(function(h,o,t,j,a,r){
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:YOUR_HOTJAR_ID,hjsv:6};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script');r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

---

**Note:** Replace all placeholder IDs with your actual IDs from each service.
