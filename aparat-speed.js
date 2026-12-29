javascript:(()=>{
if(window.spdShow){window.spdShow();return;}
window.spdClose?.();
let r=1;
const make=(tag,props)=>Object.assign(document.createElement(tag),props);
const box=make('div',{dir:'ltr'});
box.style.cssText='position:fixed;top:10px;left:0;right:0;margin:auto;width:max-content;z-index:2147483647;display:flex;gap:10px;align-items:center;padding:10px 14px;background:#222;color:#fff;border-radius:12px;font:14px/1.4 sans-serif;box-shadow:0 4px 16px #0008';
const s=make('input',{type:'range',min:0.1,max:5,step:0.1,value:1});
s.style.cssText='width:240px;min-width:0;margin:0;padding:0;appearance:auto;accent-color:#e0145f';
const t=make('b',{textContent:'1.0x'});
t.style.cssText='min-width:40px;color:#fff;font:bold 14px/1.4 sans-serif';
const apply=()=>document.querySelectorAll('video').forEach(v=>{if(v.playbackRate!==r){v.defaultPlaybackRate=r;v.playbackRate=r;}});
const set=x=>{r=+x;s.value=r;t.textContent=r.toFixed(1)+'x';apply();};
const events=['play','playing','ratechange','loadedmetadata'];
const move=()=>(document.fullscreenElement||document.body).appendChild(box);
window.spdShow=()=>{box.style.display='flex';move();};
s.oninput=()=>set(s.value);
box.append(s,t,make('button',{textContent:'1x',onclick:()=>set(1)}),make('button',{textContent:'✕',onclick:()=>{box.style.display='none';}}));
box.querySelectorAll('button').forEach(b=>b.style.cssText='margin:0;padding:4px 10px;border:0;border-radius:6px;background:#eee;color:#111;font:14px/1.4 sans-serif;cursor:pointer');
events.forEach(e=>document.addEventListener(e,apply,true));
document.addEventListener('fullscreenchange',move);
move();
})();
