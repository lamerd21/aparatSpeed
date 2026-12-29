<div dir="rtl">

# ⚡ کنترل سرعت آپارات

سرعت پخش ویدیوهای آپارات را از **0.1x تا 5x** تغییر دهید؛ بدون نصب افزونه.

![پیش‌نمایش](preview.svg)

## چرا؟

گزینه‌های سرعت در خود سایت محدود است. این اسکریپت یک نوار لغزنده بالای صفحه اضافه می‌کند.

## امکانات

- 🎚️ تنظیم سرعت از 0.1x تا 5x با گام 0.1
- ↩️ بازگشت به سرعت عادی با یک کلیک
- 🖥️ طراحی‌شده برای نمایش در حالت تمام‌صفحه
- 📌 قابل استفاده به‌صورت بوکمارک
- 🪶 بدون وابستگی و بدون ارسال داده

## نصب و استفاده

**[صفحه‌ی نصب](https://USERNAME.github.io/aparat-speed/)**

### بوکمارک (پیشنهادی)

1. این کد را با دکمه‌ی کپیِ گوشه‌ی کادر بردارید:

```javascript
javascript:(()=>{window.spdClose?.();let r=1;const make=(tag,props)=>Object.assign(document.createElement(tag),props);const box=make('div',{dir:'ltr'});box.style.cssText='position:fixed;top:10px;left:0;right:0;margin:auto;width:max-content;z-index:2147483647;display:flex;gap:10px;align-items:center;padding:10px 14px;background:#222;color:#fff;border-radius:12px;font:14px sans-serif;box-shadow:0 4px 16px #0008';const s=make('input',{type:'range',min:0.1,max:5,step:0.1,value:1});s.style.width='240px';const t=make('b',{textContent:'1.0x'});t.style.minWidth='40px';const apply=()=>document.querySelectorAll('video').forEach(v=>{if(v.playbackRate!==r){v.defaultPlaybackRate=r;v.playbackRate=r;}});const set=x=>{r=+x;s.value=r;t.textContent=r.toFixed(1)+'x';apply();};const events=['play','playing','ratechange','loadedmetadata'];const move=()=>(document.fullscreenElement||document.body).appendChild(box);window.spdClose=()=>{set(1);events.forEach(e=>document.removeEventListener(e,apply,true));document.removeEventListener('fullscreenchange',move);box.remove();};s.oninput=()=>set(s.value);box.append(s,t,make('button',{textContent:'1x',onclick:()=>set(1)}),make('button',{textContent:'✕',onclick:()=>window.spdClose()}));events.forEach(e=>document.addEventListener(e,apply,true));document.addEventListener('fullscreenchange',move);move();})();
```

2. یک بوکمارک جدید بسازید و کد را در قسمت URL بگذارید.
3. در صفحه‌ی ویدیوی آپارات روی بوکمارک کلیک کنید.

### کنسول مرورگر

1. در صفحه‌ی ویدیو کلید `F12` را بزنید و به تب Console بروید.
2. کد را Paste کنید و `Enter` بزنید.

## نکته‌ها

- تا وقتی باکس باز است، منوی سرعت سایت اثری ندارد.
- ممکن است مرورگر در سرعت‌های خیلی کم یا زیاد صدا را قطع کند.
- با بارگذاری دوباره‌ی صفحه باید اسکریپت را دوباره اجرا کنید.
- این پروژه غیررسمی است و وابستگی به آپارات ندارد.

## مجوز

[MIT](LICENSE)

</div>

---

**English:** A tiny bookmarklet that adds a 0.1x–5x playback speed slider to Aparat videos. Copy `aparat-speed.js` into a bookmark URL, then click it on a video page. Unofficial project.
