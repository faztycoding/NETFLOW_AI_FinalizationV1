(function(){"use strict";const yt={green:{rgb:"0, 255, 65",hex:"#00ff41",accentRgb:"0, 255, 180",accentHex:"#00ffb4",doneRgb:"34, 197, 94",doneHex:"#22c55e"},red:{rgb:"220, 38, 38",hex:"#dc2626",accentRgb:"251, 146, 60",accentHex:"#fb923c",doneRgb:"34, 197, 94",doneHex:"#22c55e"},blue:{rgb:"43, 125, 233",hex:"#2b7de9",accentRgb:"6, 182, 212",accentHex:"#06b6d4",doneRgb:"34, 197, 94",doneHex:"#22c55e"},yellow:{rgb:"234, 179, 8",hex:"#eab308",accentRgb:"245, 158, 11",accentHex:"#f59e0b",doneRgb:"34, 197, 94",doneHex:"#22c55e"},purple:{rgb:"139, 92, 246",hex:"#8b5cf6",accentRgb:"168, 85, 247",accentHex:"#a855f7",doneRgb:"34, 197, 94",doneHex:"#22c55e"}};let lt=yt.blue,Rt=null;function Wt(e){e&&yt[e]&&(Rt=e,lt=yt[e],ge(),tt&&(tt.remove(),tt=null),Qt(),requestAnimationFrame(()=>Oe()))}function Xe(){if(Rt&&yt[Rt])return yt[Rt];try{const e=localStorage.getItem("netflow_app_theme");if(e&&yt[e])return yt[e]}catch{}return yt.blue}let ct=43,dt=125,pt=233;function ge(){const e=lt.hex.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);e&&(ct=parseInt(e[1],16),dt=parseInt(e[2],16),pt=parseInt(e[3],16))}const me='<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',he='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';let H=null,st=null,tt=null,be=0,jt=null,mt=null,ne=0,$t=!1,ft=null,It=null,ht=null,Kt=0,oe=performance.now(),we=0,Yt=null,At=1,it=[];function Xt(e){const t=[{stepId:"open-flow",label:"เปิด Google Flow",status:"waiting"},{stepId:"new-project",label:"สร้างโปรเจคใหม่",status:"waiting"},{stepId:"settings",label:"กำหนดค่าเริ่มต้น",status:"waiting"},{stepId:"upload-char",label:"อัปโหลดภาพตัวละคร",status:"waiting"},{stepId:"upload-prod",label:"อัปโหลดภาพสินค้า",status:"waiting"},{stepId:"img-prompt",label:"ใส่คำสั่งสร้างภาพ",status:"waiting"},{stepId:"img-generate",label:"สั่งสร้างภาพ",status:"waiting"},{stepId:"img-wait",label:"รอผลลัพธ์การสร้างภาพ",status:"waiting",progress:0},{stepId:"animate",label:"แปลงเป็นภาพเคลื่อนไหว",status:"waiting"}];if(e<=1)t.push({stepId:"vid-prompt",label:"ใส่คำสั่งสร้างวิดีโอ",status:"waiting"},{stepId:"vid-generate",label:"สั่งสร้างวิดีโอ",status:"waiting"},{stepId:"vid-wait",label:"กำลังสร้างวิดีโอ",status:"waiting",progress:0},{stepId:"download",label:"ดาวน์โหลดวิดีโอ",status:"waiting"},{stepId:"upscale",label:"อัปสเกลความละเอียด",status:"waiting",progress:0},{stepId:"open",label:"เปิดดูตัวอย่างวิดีโอ",status:"waiting"});else{t.push({stepId:"vid-prompt",label:"ฉาก 1 — ใส่คำสั่ง",status:"waiting"},{stepId:"vid-generate",label:"ฉาก 1 — สั่งสร้าง",status:"waiting"},{stepId:"vid-wait",label:"ฉาก 1 — กำลังสร้าง",status:"waiting",progress:0});for(let i=2;i<=e;i++)t.push({stepId:`scene${i}-prompt`,label:`ฉาก ${i} — ใส่คำสั่ง`,status:"waiting"},{stepId:`scene${i}-gen`,label:`ฉาก ${i} — สั่งสร้าง`,status:"waiting"},{stepId:`scene${i}-wait`,label:`ฉาก ${i} — กำลังสร้าง`,status:"waiting",progress:0});t.push({stepId:"download",label:"ดาวน์โหลดวิดีโอ",status:"waiting"},{stepId:"upscale",label:"อัปสเกลความละเอียด",status:"waiting",progress:0},{stepId:"open",label:"เปิดดูตัวอย่างวิดีโอ",status:"waiting"})}return t}const ut=[{id:"ingest",title:"ASSET_INGEST",steps:[{id:"open-flow",label:"เปิด Google Flow",status:"waiting"},{id:"new-project",label:"สร้างโปรเจคใหม่",status:"waiting"},{id:"settings",label:"กำหนดค่าเริ่มต้น",status:"waiting"},{id:"upload-char",label:"อัปโหลดภาพตัวละคร",status:"waiting"},{id:"upload-prod",label:"อัปโหลดภาพสินค้า",status:"waiting"}]},{id:"image",title:"AI_IMAGE_SYNTHESIS",steps:[{id:"img-prompt",label:"ใส่คำสั่งสร้างภาพ",status:"waiting"},{id:"img-generate",label:"สั่งสร้างภาพ",status:"waiting"},{id:"img-wait",label:"รอผลลัพธ์การสร้างภาพ",status:"waiting",progress:0}]},{id:"video",title:"VIDEO_PRODUCTION",steps:[{id:"animate",label:"แปลงเป็นภาพเคลื่อนไหว",status:"waiting"},{id:"vid-prompt",label:"ใส่คำสั่งสร้างวิดีโอ",status:"waiting"},{id:"vid-generate",label:"สั่งสร้างวิดีโอ",status:"waiting"},{id:"vid-wait",label:"กำลังสร้างวิดีโอ",status:"waiting",progress:0}]},{id:"render",title:"FINAL_RENDER_OUTPUT",steps:[{id:"download",label:"ดาวน์โหลดวิดีโอ",status:"waiting"},{id:"upscale",label:"อัปสเกลความละเอียด",status:"waiting",progress:0},{id:"open",label:"เปิดดูตัวอย่างวิดีโอ",status:"waiting"}]}];it=Xt(1);function Qe(e){const t=e.rgb,i=e.accentRgb,s=e.doneRgb,l=e.hex,p=e.accentHex,o=e.doneHex,r=(()=>{const S=l.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);if(!S)return"#4ade80";const c=C=>Math.min(255,C+80);return`#${[1,2,3].map(C=>c(parseInt(S[C],16)).toString(16).padStart(2,"0")).join("")}`})(),a=(()=>{const S=o.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);if(!S)return"#4ade80";const c=C=>Math.min(255,C+60);return`#${[1,2,3].map(C=>c(parseInt(S[C],16)).toString(16).padStart(2,"0")).join("")}`})(),d=l.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i),m=d?Math.max(parseInt(d[1],16),parseInt(d[2],16),parseInt(d[3],16),1):255,h=d?parseInt(d[1],16)/m:0,v=d?parseInt(d[2],16)/m:1,B=d?parseInt(d[3],16)/m:.25,R=S=>`${Math.round(h*S)}, ${Math.round(v*S)}, ${Math.round(B*S)}`;return`
/* ─── Google Font ─── */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;600;700;800;900&family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');

/* ─── Overlay Container ─── */
#netflow-engine-overlay {
    position: fixed;
    inset: 0;
    z-index: 999999;
    background:
        radial-gradient(ellipse at 25% 15%, rgba(${t},0.15) 0%, transparent 55%),
        radial-gradient(ellipse at 75% 85%, rgba(${i},0.12) 0%, transparent 50%),
        radial-gradient(ellipse at 10% 80%, rgba(${t},0.08) 0%, transparent 45%),
        radial-gradient(ellipse at 90% 10%, rgba(${i},0.08) 0%, transparent 45%),
        radial-gradient(ellipse at 50% 50%, rgba(${R(18)},0.94) 0%, rgba(${R(4)},0.98) 40%, rgba(0,0,0,0.99) 100%);
    /* backdrop-filter removed — bg is 94%+ opaque, blur is invisible but costs ~10ms/frame */
    font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    animation: nf-fade-in 0.6s ease-out;
    overflow: hidden;
}

/* ─── Matrix Rain Canvas ─── */
#nf-matrix-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    opacity: 0.85;
}

/* ─── Hex Grid Overlay ─── */
#nf-hex-grid-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    opacity: 0.24;
}

/* ─── Vignette Overlay (enhanced with theme tint at edges) ─── */
#netflow-engine-overlay .nf-vignette {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.85) 85%, rgba(0,0,0,0.95) 100%),
        radial-gradient(ellipse at 0% 0%, rgba(${t},0.12) 0%, transparent 40%),
        radial-gradient(ellipse at 100% 100%, rgba(${i},0.09) 0%, transparent 40%),
        radial-gradient(ellipse at 100% 0%, rgba(${t},0.06) 0%, transparent 35%),
        radial-gradient(ellipse at 0% 100%, rgba(${i},0.06) 0%, transparent 35%);
    pointer-events: none;
    z-index: 1;
}

/* ─── Scanline CRT Effect ─── */
#netflow-engine-overlay .nf-crt-scanlines {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(${t},0.045) 2px,
        rgba(${t},0.045) 4px
    );
    pointer-events: none;
    z-index: 1;
    contain: strict;
}

/* ─── Radial Pulse Ring (enhanced glow + gradient border) ─── */
#netflow-engine-overlay .nf-pulse-ring {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 800px;
    height: 800px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 1.5px solid rgba(${t},0.24);
    pointer-events: none;
    z-index: 1;
    will-change: transform, opacity;
    animation: nf-pulse-expand 5s ease-out infinite;
}
#netflow-engine-overlay .nf-pulse-ring:nth-child(2) { animation-delay: 1.6s; width: 600px; height: 600px; border-color: rgba(${i},0.18); }
#netflow-engine-overlay .nf-pulse-ring:nth-child(3) { animation-delay: 3.2s; width: 1100px; height: 1100px; }

@keyframes nf-pulse-expand {
    0%   { transform: translate(-50%, -50%) scale(0.2); opacity: 1; }
    50%  { opacity: 0.5; }
    100% { transform: translate(-50%, -50%) scale(1.6);  opacity: 0; }
}

@keyframes nf-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* ─── Background Pattern: Hex Dot Grid (scrolls upper-right) ─── */
#netflow-engine-overlay::before {
    content: '';
    position: absolute;
    inset: -30px;
    background-image:
        radial-gradient(circle, rgba(${t},0.15) 1px, transparent 1px),
        radial-gradient(circle, rgba(${t},0.10) 1px, transparent 1px);
    background-size: 26px 45px, 26px 45px;
    background-position: 0 0, 13px 22.5px;
    pointer-events: none;
    z-index: 0;
    animation: nf-pat-hex 35s linear infinite;
}

@keyframes nf-pat-hex {
    from { transform: translate(0, 0); }
    to   { transform: translate(26px, -45px); }
}

/* ─── Background Pattern: Fine Grid (scrolls lower-left) ─── */
#netflow-engine-overlay::after {
    content: '';
    position: absolute;
    inset: -30px;
    background-image:
        linear-gradient(rgba(${t},0.08) 1px, transparent 1px),
        linear-gradient(90deg, rgba(${t},0.08) 1px, transparent 1px);
    background-size: 55px 55px;
    pointer-events: none;
    z-index: 0;
    animation: nf-pat-grid 50s linear infinite;
}

@keyframes nf-pat-grid {
    from { transform: translate(0, 0); }
    to   { transform: translate(-55px, 55px); }
}

/* ─── Diagonal Traces A (35° scrolling right) ─── */
.nf-pat-diag-a {
    position: absolute;
    inset: -120px;
    will-change: transform;
    background: repeating-linear-gradient(
        35deg,
        transparent,
        transparent 70px,
        rgba(${i},0.054) 70px,
        rgba(${i},0.054) 71px
    );
    pointer-events: none;
    z-index: 0;
    animation: nf-pat-diag-r 28s linear infinite;
}

/* ─── Diagonal Traces B (-35° scrolling left) ─── */
.nf-pat-diag-b {
    position: absolute;
    inset: -120px;
    will-change: transform;
    background: repeating-linear-gradient(
        -35deg,
        transparent,
        transparent 90px,
        rgba(${t},0.042) 90px,
        rgba(${t},0.042) 91px
    );
    pointer-events: none;
    z-index: 0;
    animation: nf-pat-diag-l 35s linear infinite;
}

@keyframes nf-pat-diag-r {
    from { transform: translateX(0); }
    to   { transform: translateX(140px); }
}
@keyframes nf-pat-diag-l {
    from { transform: translateX(0); }
    to   { transform: translateX(-180px); }
}

/* ─── Data Stream Columns (vertical, scrolling up) ─── */
.nf-pat-data {
    position: absolute;
    inset: -120px;
    will-change: transform;
    background: repeating-linear-gradient(
        90deg,
        transparent 0px,
        transparent 110px,
        rgba(${t},0.066) 110px,
        rgba(${t},0.066) 111px,
        transparent 111px,
        transparent 113px,
        rgba(${i},0.045) 113px,
        rgba(${i},0.045) 114px
    );
    pointer-events: none;
    z-index: 0;
    animation: nf-pat-up 18s linear infinite;
}

@keyframes nf-pat-up {
    from { transform: translateY(0); }
    to   { transform: translateY(-220px); }
}

/* ─── Noise / Grain Texture ─── */
.nf-pat-noise {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
    opacity: 0.09;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-repeat: repeat;
    background-size: 200px 200px;
    contain: strict;
}

/* ─── Ambient Orbs (large soft drifting glows) ─── */
.nf-ambient-orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    will-change: transform;
}
.nf-orb-1 {
    width: 550px; height: 550px;
    background: radial-gradient(circle, rgba(${t},0.21) 0%, transparent 70%);
    top: -8%; left: -6%;
    animation: nf-orb-1 22s ease-in-out infinite alternate;
}
.nf-orb-2 {
    width: 450px; height: 450px;
    background: radial-gradient(circle, rgba(${i},0.16) 0%, transparent 70%);
    bottom: -6%; right: -4%;
    animation: nf-orb-2 28s ease-in-out infinite alternate;
}
.nf-orb-3 {
    width: 380px; height: 380px;
    background: radial-gradient(circle, rgba(${t},0.13) 0%, transparent 70%);
    top: 35%; left: 55%;
    animation: nf-orb-3 32s ease-in-out infinite alternate;
}
.nf-orb-4 {
    width: 320px; height: 320px;
    background: radial-gradient(circle, rgba(${i},0.12) 0%, transparent 70%);
    top: 60%; left: 10%;
    animation: nf-orb-4 26s ease-in-out infinite alternate;
}

@keyframes nf-orb-1 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(220px, 180px) scale(1.15); }
}
@keyframes nf-orb-2 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(-200px, -140px) scale(1.1); }
}
@keyframes nf-orb-3 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(-160px, 120px) scale(0.9); }
}
@keyframes nf-orb-4 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(180px, -100px) scale(1.2); }
}

/* ─── Center Glow Pulse ─── */
.nf-center-glow {
    position: absolute;
    left: 50%; top: 50%;
    width: 700px; height: 700px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: radial-gradient(circle, rgba(${t},0.18) 0%, rgba(${i},0.06) 40%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    animation: nf-center-pulse 6s ease-in-out infinite;
}

@keyframes nf-center-pulse {
    0%, 100% { opacity: 0.7; transform: translate(-50%, -50%) scale(1); }
    50%      { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
}

/* ─── Extra Ambient Orbs (5-8) for 3x density ─── */
.nf-orb-5 {
    width: 480px; height: 480px;
    background: radial-gradient(circle, rgba(${t},0.18) 0%, transparent 65%);
    top: 10%; right: 15%;
    animation: nf-orb-5 24s ease-in-out infinite alternate;
}
@keyframes nf-orb-5 {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(-180px, 160px) scale(1.25); }
}

/* ─── Pattern: Circuit Board Traces ─── */
.nf-pat-circuit {
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(0deg, rgba(${t},0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(${t},0.04) 1px, transparent 1px),
        linear-gradient(0deg, rgba(${i},0.025) 2px, transparent 2px),
        linear-gradient(90deg, rgba(${i},0.025) 2px, transparent 2px);
    background-size: 80px 80px, 80px 80px, 160px 160px, 160px 160px;
    pointer-events: none;
    z-index: 0;
    contain: strict;
}

/* ─── Pattern: Honeycomb Hex ─── */
.nf-pat-honeycomb {
    position: absolute;
    inset: 0;
    background-image:
        radial-gradient(circle at 50% 0%, rgba(${t},0.06) 2px, transparent 2px),
        radial-gradient(circle at 0% 75%, rgba(${i},0.05) 2px, transparent 2px),
        radial-gradient(circle at 100% 75%, rgba(${t},0.05) 2px, transparent 2px);
    background-size: 40px 46px;
    pointer-events: none;
    z-index: 0;
    contain: strict;
}

/* ─── Pattern: Radar Sweep ─── */
.nf-pat-radar {
    position: absolute;
    left: 50%; top: 50%;
    width: 1000px; height: 1000px;
    transform: translate(-50%, -50%);
    background: conic-gradient(
        from 0deg,
        transparent 0deg,
        rgba(${t},0.1) 15deg,
        transparent 60deg,
        transparent 180deg,
        rgba(${i},0.06) 195deg,
        transparent 240deg,
        transparent 360deg
    );
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    will-change: transform;
    animation: nf-radar-spin 12s linear infinite;
    opacity: 0.6;
}
@keyframes nf-radar-spin {
    from { transform: translate(-50%, -50%) rotate(0deg); }
    to   { transform: translate(-50%, -50%) rotate(360deg); }
}

/* ─── Pattern: Horizontal Wave Lines ─── */
.nf-pat-wave-h {
    position: absolute;
    inset: -40px;
    will-change: transform;
    background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 18px,
        rgba(${i},0.035) 18px,
        rgba(${i},0.035) 19px
    );
    pointer-events: none;
    z-index: 0;
    animation: nf-wave-h 12s linear infinite;
}
@keyframes nf-wave-h {
    from { transform: translateY(0); }
    to   { transform: translateY(38px); }
}

/* ─── Pattern: Binary Dots ─── */
.nf-pat-binary {
    position: absolute;
    inset: -70px;
    will-change: transform;
    background-image:
        radial-gradient(circle, rgba(${t},0.07) 1.5px, transparent 1.5px),
        radial-gradient(circle, rgba(${i},0.05) 1px, transparent 1px);
    background-size: 18px 22px, 30px 36px;
    background-position: 0 0, 9px 11px;
    pointer-events: none;
    z-index: 0;
    animation: nf-binary-fall 15s linear infinite;
}
@keyframes nf-binary-fall {
    from { transform: translateY(0); }
    to   { transform: translateY(-66px); }
}

/* ─── Pattern: Crosshatch Fine Lines ─── */
.nf-pat-crosshatch {
    position: absolute;
    inset: 0;
    background:
        repeating-linear-gradient(
            45deg, transparent, transparent 40px,
            rgba(${t},0.03) 40px, rgba(${t},0.03) 41px
        ),
        repeating-linear-gradient(
            -45deg, transparent, transparent 40px,
            rgba(${i},0.025) 40px, rgba(${i},0.025) 41px
        );
    pointer-events: none;
    z-index: 0;
    contain: strict;
}

/* ─── Pattern: Concentric Ripples ─── */
.nf-pat-ripple-1 {
    position: absolute;
    left: 20%; top: 30%;
    width: 700px; height: 700px;
    transform: translate(-50%, -50%);
    background: repeating-radial-gradient(
        circle, transparent 0px, transparent 30px,
        rgba(${t},0.04) 30px, rgba(${t},0.04) 31px
    );
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    will-change: transform, opacity;
    animation: nf-ripple-grow 8s ease-out infinite;
}
.nf-pat-ripple-2 {
    position: absolute;
    left: 80%; top: 70%;
    width: 550px; height: 550px;
    transform: translate(-50%, -50%);
    background: repeating-radial-gradient(
        circle, transparent 0px, transparent 25px,
        rgba(${i},0.035) 25px, rgba(${i},0.035) 26px
    );
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    will-change: transform, opacity;
    animation: nf-ripple-grow 10s ease-out infinite;
    animation-delay: 3s;
}
@keyframes nf-ripple-grow {
    0%   { transform: translate(-50%, -50%) scale(0.3); opacity: 1; }
    100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
}

/* ─── Pattern: Diamond Tiles ─── */
.nf-pat-diamond {
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(45deg, rgba(${t},0.035) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(${t},0.035) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, rgba(${i},0.03) 75%),
        linear-gradient(-45deg, transparent 75%, rgba(${i},0.03) 75%);
    background-size: 60px 60px;
    background-position: 0 0, 0 30px, 30px -30px, 30px 0px;
    pointer-events: none;
    z-index: 0;
    contain: strict;
}

/* ─── Pattern: Plasma Blobs ─── */
.nf-pat-plasma {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(ellipse at 20% 50%, rgba(${t},0.14) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 20%, rgba(${i},0.12) 0%, transparent 45%),
        radial-gradient(ellipse at 60% 80%, rgba(${t},0.10) 0%, transparent 40%),
        radial-gradient(ellipse at 30% 10%, rgba(${i},0.08) 0%, transparent 50%),
        radial-gradient(ellipse at 70% 60%, rgba(${t},0.09) 0%, transparent 45%);
    pointer-events: none;
    z-index: 0;
    will-change: opacity;
    animation: nf-plasma 20s ease-in-out infinite alternate;
}
@keyframes nf-plasma {
    0%   { opacity: 0.4; }
    50%  { opacity: 0.7; }
    100% { opacity: 0.5; }
}

/* ─── Pattern: Tech Scan Band ─── */
.nf-pat-techscan {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        transparent 0%,
        rgba(${t},0.08) 1.5%,
        rgba(${i},0.04) 2.5%,
        transparent 4%,
        transparent 100%
    );
    pointer-events: none;
    z-index: 0;
    will-change: transform;
    animation: nf-techscan 6s linear infinite;
}
@keyframes nf-techscan {
    from { transform: translateY(-100%); }
    to   { transform: translateY(100%); }
}

/* ─── Main Layout: Cross Pattern ─── */
.nf-layout {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* ─── SVG Pipes Layer ─── */
.nf-pipes-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
}

/* ─── Central Core Monitor ─── */
.nf-core-monitor {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62vw;
    max-width: 750px;
    min-height: 380px;
    max-height: 72vh;
    display: flex;
    flex-direction: column;
    background: rgba(${R(8)}, 0.85);
    border: 1.5px solid rgba(${t},0.35);
    border-radius: 17px;
    padding: 0;
    overflow: hidden;
    box-shadow:
        0 0 60px rgba(${t},0.15),
        0 0 120px rgba(${t},0.08),
        0 0 200px rgba(${R(180)},0.05),
        inset 0 1px 0 rgba(${t},0.1),
        inset 0 0 40px rgba(${t},0.03);
    animation: nf-core-breathe 4s ease-in-out infinite;
    z-index: 10;
}

@keyframes nf-core-breathe {
    0%, 100% {
        box-shadow:
            0 0 60px rgba(${t},0.15),
            0 0 120px rgba(${t},0.08),
            0 0 200px rgba(${R(180)},0.05),
            inset 0 1px 0 rgba(${t},0.1),
            inset 0 0 40px rgba(${t},0.03);
    }
    50% {
        box-shadow:
            0 0 80px rgba(${t},0.25),
            0 0 160px rgba(${t},0.12),
            0 0 250px rgba(${R(180)},0.08),
            inset 0 1px 0 rgba(${t},0.15),
            inset 0 0 50px rgba(${t},0.05);
    }
}

/* ─── Brain Neural Visualization ─── */
.nf-brain-wrap {
    position: absolute;
    top: 48px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    height: calc(100% - 48px);
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
}

.nf-brain-svg {
    width: 100%;
    height: 100%;
    opacity: 0.5;
    filter: drop-shadow(0 0 18px rgba(${i},0.25));
}

@keyframes nf-synapse-pulse {
    0%, 100% { opacity: 0.25; }
    50% { opacity: 1; }
}

@keyframes nf-synapse-pulse-fast {
    0%, 100% { opacity: 0.15; }
    30% { opacity: 1; }
    60% { opacity: 0.3; }
}

@keyframes nf-neuron-flow {
    0% { stroke-dashoffset: 14; }
    100% { stroke-dashoffset: 0; }
}

@keyframes nf-brain-ambient {
    0%, 100% { opacity: 0.45; filter: drop-shadow(0 0 18px rgba(${i},0.25)); }
    50%      { opacity: 0.6;  filter: drop-shadow(0 0 28px rgba(${i},0.4)); }
}

.nf-brain-svg {
    animation: nf-brain-ambient 5s ease-in-out infinite;
}

/* Thinking streak animation — bright dash races along sulci */
@keyframes nf-think-streak {
    0%   { stroke-dashoffset: 220; opacity: 0; }
    6%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { stroke-dashoffset: -220; opacity: 0; }
}
@keyframes nf-think-streak-rev {
    0%   { stroke-dashoffset: -220; opacity: 0; }
    6%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { stroke-dashoffset: 220; opacity: 0; }
}

.nf-brain-streak {
    mix-blend-mode: screen;
    filter: drop-shadow(0 0 4px currentColor);
}

/* Hot-spot pulse at sulci intersections */
@keyframes nf-hotspot-pulse {
    0%, 100% { r: 2; opacity: 0.25; }
    50% { r: 4.5; opacity: 0.85; }
}

/* Ensure all content floats above the brain */
.nf-core-header,
.nf-terminal,
.nf-log-feed,
.nf-engine-core {
    position: relative;
    z-index: 1;
}

/* Core header */
.nf-core-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 17px 22px 12px;
    border-bottom: 1px solid rgba(${t},0.2);
    background: linear-gradient(180deg, rgba(${t},0.06) 0%, transparent 100%);
}

.nf-core-title {
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: 'Rajdhani', 'Orbitron', monospace;
    font-size: 22px;
    font-weight: 700;
    color: #fff;
    letter-spacing: 1.5px;
}

.nf-core-title-label {
    color: rgba(255, 255, 255, 0.5);
    font-weight: 500;
}

.nf-core-title-val {
    color: ${r};
    font-weight: 700;
    text-shadow: 0 0 10px rgba(${t},0.5);
}

.nf-status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${l};
    box-shadow: 0 0 8px rgba(${t}, 0.7);
    animation: nf-blink 1.5s ease-in-out infinite;
}

@keyframes nf-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
}

.nf-core-counter {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 58px;
    height: 34px;
    border-radius: 10px;
    padding: 0 8px;
    background: rgba(${t},0.1);
    border: 1px solid rgba(${t},0.3);
    font-family: 'Rajdhani', 'Orbitron', monospace;
    font-size: 20px;
    font-weight: 700;
    color: #fff;
    text-shadow: 0 0 8px rgba(${t},0.4);
}

/* Terminal log */
.nf-terminal {
    padding: 10px 17px;
    min-height: 100px;
    max-height: 55vh;
    flex: 1;
    overflow-y: auto;
    font-family: 'Rajdhani', 'Share Tech Mono', monospace;
    font-size: 19px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 1.0);
    scrollbar-width: thin;
    scrollbar-color: rgba(${t},0.3) transparent;
}

.nf-terminal::-webkit-scrollbar { width: 4px; }
.nf-terminal::-webkit-scrollbar-track { background: transparent; }
.nf-terminal::-webkit-scrollbar-thumb { background: rgba(${t},0.3); border-radius: 2px; }

.nf-term-line {
    display: flex;
    align-items: center;
    gap: 6px;
    transition: color 0.3s, opacity 0.3s;
}

.nf-term-line.nf-term-active { color: #fff; }
.nf-term-line.nf-term-done { color: rgba(${s}, 0.85); }
.nf-term-line.nf-term-error { color: rgba(239, 68, 68, 0.8); }
.nf-term-line.nf-term-waiting { color: rgba(255, 255, 255, 0.55); }

.nf-term-prefix {
    color: rgba(${t},0.92);
    font-weight: 700;
    user-select: none;
}

.nf-term-active .nf-term-prefix { color: ${l}; text-shadow: 0 0 6px rgba(${t},0.4); }

.nf-term-status {
    margin-left: auto;
    font-size: 17px;
    font-weight: 600;
    padding: 1px 7px;
    border-radius: 4px;
    letter-spacing: 0.5px;
}

.nf-term-active .nf-term-status {
    background: rgba(${t},0.12);
    color: ${r};
    animation: nf-status-pulse 1.5s ease-in-out infinite;
    text-shadow: 0 0 6px rgba(${t},0.3);
}

@keyframes nf-status-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

.nf-term-done .nf-term-status {
    background: rgba(${s}, 0.12);
    color: ${a};
}

.nf-term-error .nf-term-status {
    background: rgba(239, 68, 68, 0.15);
    color: #f87171;
}

/* Engine Core Visualizer */
.nf-engine-core {
    position: relative;
    height: 185px;
    margin: 0;
    border-top: 1px solid rgba(${t},0.2);
    background: linear-gradient(180deg, rgba(${R(5)},0.95) 0%, rgba(${R(12)},0.98) 100%);
    overflow: hidden;
}

/* Scanline overlay */
.nf-engine-core::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(${t},0.045) 2px,
        rgba(${t},0.045) 4px
    );
    pointer-events: none;
    z-index: 4;
}

/* HUD Frame — hidden */
.nf-engine-frame {
    display: none;
}

@keyframes nf-frame-pulse {
    0%, 100% {
        border-color: rgba(${t},0.25);
        box-shadow: 0 0 20px rgba(${t},0.08), inset 0 0 20px rgba(${t},0.02);
    }
    50% {
        border-color: rgba(${t},0.45);
        box-shadow: 0 0 30px rgba(${t},0.15), inset 0 0 30px rgba(${t},0.04);
    }
}

/* Frame corner accents — hidden */
.nf-frame-corner {
    display: none;
}

/* Wave SVG */
.nf-engine-waves {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
}

/* 3D Gear container */
.nf-gear-wrap {
    position: absolute;
    left: 14%;
    top: 55%;
    transform: translate(-50%, -50%);
    width: 92px;
    height: 92px;
    z-index: 3;
    perspective: 260px;
}

.nf-gear-spinner {
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    animation: nf-gear-rotate 10s linear infinite;
}

@keyframes nf-gear-rotate {
    0%   { transform: rotateY(0deg)   rotateX(18deg); }
    100% { transform: rotateY(360deg) rotateX(18deg); }
}

/* Gear glow aura */
.nf-gear-aura {
    position: absolute;
    left: 14%;
    top: 55%;
    transform: translate(-50%, -50%);
    width: 110px;
    height: 110px;
    background: radial-gradient(circle, rgba(${t},0.25) 0%, rgba(${i},0.08) 40%, transparent 70%);
    border-radius: 50%;
    filter: blur(14px);
    animation: nf-aura-breathe 3s ease-in-out infinite;
    z-index: 2;
}

@keyframes nf-aura-breathe {
    0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
    50%      { opacity: 1;   transform: translate(-50%, -50%) scale(1.3); }
}

/* ─── Brand row inside engine core ─── */
.nf-engine-brand-inner {
    position: absolute;
    top: 46%;
    left: 18px;
    right: 18px;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding-left: 0;
    z-index: 3;
    pointer-events: none;
}

.nf-brand-gear-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 72px;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
    filter:
        drop-shadow(0 0 3px rgba(${t},0.7))
        drop-shadow(0 0 8px rgba(${t},0.3));
    opacity: 0.75;
    border-radius: 50%;
    overflow: hidden;
}

.nf-brand-gear-left {
    left: 34px;
}

.nf-brand-gear-right {
    right: 34px;
}

.nf-brand-inner-text {
    font-family: 'Orbitron', 'JetBrains Mono', monospace;
    font-size: 18px;
    font-weight: 900;
    letter-spacing: 8px;
    white-space: nowrap;
    text-transform: uppercase;
    background: linear-gradient(135deg, rgba(${t},1) 0%, rgba(255,255,255,0.95) 45%, rgba(${t},0.9) 70%, rgba(255,255,255,0.85) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    -webkit-text-stroke: 0.5px rgba(255,255,255,0.35);
    filter:
        drop-shadow(0 0 4px rgba(255,255,255,0.9))
        drop-shadow(0 0 12px rgba(${t},0.8))
        drop-shadow(0 0 30px rgba(${t},0.45))
        drop-shadow(0 0 60px rgba(${t},0.2));
    text-align: center;
}

.nf-brand-gear-icon svg { overflow: hidden; }

.nf-kinetic-outer  { animation: nf-k-cw  20s linear infinite; transform-origin: 120px 120px; }
.nf-kinetic-mid    { animation: nf-k-ccw 14s linear infinite; transform-origin: 120px 120px; }
.nf-kinetic-inner  { animation: nf-k-cw   8s linear infinite; transform-origin: 120px 120px; }
.nf-kinetic-sub    { animation: nf-k-cw   5s linear infinite; transform-origin: center; }
.nf-kinetic-pulse  { animation: nf-k-pulse 2s ease-in-out infinite; }

@keyframes nf-k-cw   { from { transform: rotate(0deg); }   to { transform: rotate(360deg); } }
@keyframes nf-k-ccw  { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
@keyframes nf-k-pulse { 0%,100% { opacity:0.5; } 50% { opacity:1; } }

/* Stats bar — SpaceX Mission Control HUD */
.nf-engine-stats {
    position: absolute;
    bottom: 10px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0;
    font-family: 'Share Tech Mono', 'JetBrains Mono', monospace;
    font-size: 12.5px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    z-index: 5;
    border: 1px solid rgba(${t},0.25);
    border-top: 1px solid rgba(${i},0.3);
    border-radius: 4px;
    background: linear-gradient(180deg, rgba(${R(6)},0.75) 0%, rgba(${R(3)},0.92) 100%);
    padding: 6px 0;
    box-shadow: 0 0 12px rgba(${t},0.12), 0 0 24px rgba(${t},0.06), inset 0 1px 0 rgba(${i},0.08);
}

.nf-stat-item {
    display: flex;
    gap: 6px;
    align-items: center;
    padding: 0 10px;
    position: relative;
    white-space: nowrap;
}

.nf-stat-item:not(:last-child)::after {
    content: '';
    position: absolute;
    right: 0;
    top: 15%;
    bottom: 15%;
    width: 1px;
    background: linear-gradient(180deg, transparent, rgba(${t},0.4), transparent);
}

.nf-stat-label {
    color: rgba(${t},0.75);
    font-weight: 600;
    font-size: 11.5px;
    letter-spacing: 1.8px;
    text-shadow: 0 0 4px rgba(${t},0.3);
    white-space: nowrap;
}
.nf-stat-val {
    color: rgba(${i},1);
    font-weight: 800;
    font-size: 13.5px;
    text-shadow:
        0 0 5px rgba(${i},0.7),
        0 0 12px rgba(${i},0.35),
        0 0 20px rgba(${t},0.2);
    letter-spacing: 1px;
}

/* ─── Cross-Pattern Modules ─── */
.nf-module {
    position: absolute;
    width: 264px;
    background: rgba(${R(8)}, 0.88);
    border: none;
    border-radius: 12px;
    padding: 14px 17px;
    overflow: hidden;
    animation: nf-module-in 0.5s ease-out both;
    transition: box-shadow 0.4s;
    z-index: 5;
}

.nf-module.nf-active {
    box-shadow:
        0 0 30px rgba(${t},0.12),
        0 0 60px rgba(${t},0.06),
        inset 0 0 20px rgba(${t},0.03);
}

.nf-module.nf-done {
    box-shadow: 0 0 20px rgba(${s}, 0.1);
}

.nf-module::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(${t},0.5), transparent);
    animation: nf-scanline 3s ease-in-out infinite;
}

.nf-module.nf-done::before {
    background: linear-gradient(90deg, transparent, rgba(${s}, 0.5), transparent);
}

@keyframes nf-scanline {
    0%, 100% { transform: translateX(-100%); }
    50% { transform: translateX(100%); }
}

@keyframes nf-module-in {
    from { opacity: 0; transform: translateY(10px) scale(0.95); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Cross layout positions — tight around center (matching reference image) */
.nf-mod-tl {
    top: 50%;
    left: 50%;
    transform: translate(calc(-100% - 246px), calc(-100% - 14px));
    animation-delay: 0.1s;
}
.nf-mod-tr {
    top: 50%;
    left: 50%;
    transform: translate(246px, calc(-100% - 14px));
    animation-delay: 0.2s;
}
.nf-mod-bl {
    display: none;
}
.nf-mod-br {
    display: none;
}

.nf-mod-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
}

.nf-mod-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1.2px;
    color: ${l};
    text-transform: uppercase;
    text-shadow: 0 0 8px rgba(${t},0.5), 0 0 16px rgba(${t},0.2);
}

.nf-mod-pct {
    font-size: 19px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    color: rgba(255, 255, 255, 0.8);
}

/* ─── Sub-Steps ─── */
.nf-step {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 3px 0;
    font-size: 18px;
    color: rgba(255, 255, 255, 0.3);
    transition: color 0.3s;
    font-family: 'Inter', sans-serif;
}

.nf-step.nf-step-active {
    color: rgba(255, 255, 255, 0.95);
    text-shadow:
        0 0 4px rgba(255,255,255,0.6),
        0 0 10px rgba(${t},0.8),
        0 0 20px rgba(${t},0.5),
        0 0 35px rgba(${t},0.3);
}
.nf-step.nf-step-done {
    color: rgba(${s}, 0.85);
    text-shadow:
        0 0 4px rgba(${s},0.5),
        0 0 12px rgba(${s},0.3);
}
.nf-step.nf-step-error {
    color: rgba(239, 68, 68, 0.9);
    text-shadow:
        0 0 4px rgba(239,68,68,0.5),
        0 0 12px rgba(239,68,68,0.3);
}

.nf-step-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    flex-shrink: 0;
    transition: all 0.3s;
}

.nf-step-active .nf-step-dot {
    background: ${l};
    box-shadow: 0 0 6px rgba(${t},0.6);
    animation: nf-dot-pulse 1s ease-in-out infinite;
}

.nf-step-done .nf-step-dot {
    background: ${o};
    box-shadow: 0 0 5px rgba(${s}, 0.5);
}

.nf-step-error .nf-step-dot { background: #ef4444; }

@keyframes nf-dot-pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.5); }
}

/* ─── Progress Bars ─── */
.nf-progress-bar {
    flex: 1;
    height: 3px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 2px;
    overflow: hidden;
    max-width: 72px;
}

.nf-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, ${l}, ${r});
    border-radius: 2px;
    transition: width 0.5s ease;
    box-shadow: 0 0 6px rgba(${t},0.4);
}

.nf-step-done .nf-progress-fill {
    background: linear-gradient(90deg, ${o}, ${a});
}

.nf-mod-progress {
    height: 2.5px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
    margin-top: 10px;
    overflow: hidden;
}

.nf-mod-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, ${l}, ${p});
    border-radius: 2px;
    transition: width 0.6s ease;
    width: 0%;
    box-shadow: 0 0 6px rgba(${t},0.3);
}

.nf-module.nf-done .nf-mod-progress-fill {
    background: linear-gradient(90deg, ${o}, ${a});
}

/* ─── Footer with brand logo ─── */
.nf-footer {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
}

.nf-brand {
    font-family: 'Orbitron', 'JetBrains Mono', monospace;
    font-size: 25px;
    font-weight: 800;
    letter-spacing: 7px;
    color: rgba(${t}, 0.35);
    text-transform: uppercase;
    text-shadow: 0 0 20px rgba(${t},0.2), 0 0 40px rgba(${t},0.1);
}

.nf-brand-logo {
    width: 43px;
    height: 43px;
    border-radius: 50%;
    border: 2px solid rgba(${t},0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(${R(8)},0.8);
    box-shadow: 0 0 20px rgba(${t},0.15);
}

.nf-brand-row {
    display: flex;
    align-items: center;
    gap: 14px;
}

.nf-timer {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.2);
    font-family: 'JetBrains Mono', monospace;
    margin-top: 2px;
    letter-spacing: 1px;
}

/* ─── Close Button ─── */
.nf-close-btn {
    position: absolute;
    top: 14px;
    right: 14px;
    background: rgba(${t}, 0.04);
    border: 1px solid rgba(${t}, 0.15);
    border-radius: 8px;
    color: rgba(${t}, 0.5);
    font-size: 19px;
    padding: 6px 14px;
    cursor: pointer;
    transition: all 0.2s;
    z-index: 20;
    font-family: inherit;
}

.nf-close-btn:hover {
    background: rgba(${t}, 0.15);
    border-color: rgba(${t}, 0.4);
    color: #fff;
    text-shadow: 0 0 8px rgba(${t},0.5);
}

/* ─── Stop Automation Button ─── */
.nf-stop-btn {
    position: absolute;
    top: 14px;
    right: 110px;
    background: rgba(255, 60, 60, 0.08);
    border: 1px solid rgba(255, 60, 60, 0.25);
    border-radius: 8px;
    color: rgba(255, 100, 100, 0.8);
    font-size: 13px;
    padding: 6px 14px;
    cursor: pointer;
    transition: all 0.2s;
    z-index: 20;
    font-family: inherit;
    display: flex;
    align-items: center;
    gap: 6px;
}
.nf-stop-btn:hover {
    background: rgba(255, 60, 60, 0.2);
    border-color: rgba(255, 60, 60, 0.6);
    color: #ff4444;
    text-shadow: 0 0 8px rgba(255,60,60,0.5);
}
.nf-stop-btn .nf-stop-icon {
    width: 10px;
    height: 10px;
    background: currentColor;
    border-radius: 2px;
}

/* ─── Glowing Pipe Animations ─── */
@keyframes nf-pipe-flow {
    0% { stroke-dashoffset: 40; }
    100% { stroke-dashoffset: 0; }
}

@keyframes nf-pipe-glow-pulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 0.8; }
}

.nf-pipe-base {
    fill: none;
    stroke: rgba(${t},0.2);
    stroke-width: 4px;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
}

.nf-pipe-glow {
    fill: none;
    stroke: rgba(${t},0.3);
    stroke-width: 12px;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
    filter: blur(6px);
    animation: nf-pipe-glow-pulse 3s ease-in-out infinite;
}

.nf-pipe-flow {
    fill: none;
    stroke: url(#nf-pipe-gradient);
    stroke-width: 3px;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
    stroke-dasharray: 10 14;
    animation: nf-pipe-flow 1.2s linear infinite;
}

.nf-pipe-dot {
    fill: rgba(${t},0.9);
    filter: drop-shadow(0 0 6px rgba(${t},0.9));
}

/* ─── Particles ─── */
.nf-particle {
    position: absolute;
    width: 2px; height: 2px;
    background: rgba(${t},0.5);
    border-radius: 50%;
    animation: nf-float-up linear infinite;
    pointer-events: none;
    box-shadow: 0 0 4px rgba(${t},0.3);
}

@keyframes nf-float-up {
    from { transform: translateY(0) scale(1); opacity: 0.7; }
    to { transform: translateY(-150px) scale(0); opacity: 0; }
}

/* ─── Fade-out ─── */
.nf-fade-out {
    animation: nf-fade-out 0.5s ease-in forwards;
}

@keyframes nf-fade-out {
    to { opacity: 0; }
}

/* ─── Hidden state ─── */
#netflow-engine-overlay.nf-hidden {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s ease;
}

#netflow-engine-overlay.nf-visible {
    opacity: 1;
    pointer-events: auto;
    transition: opacity 0.4s ease;
}

/* ─── Floating Toggle Button ─── */
#nf-toggle-btn {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 999998;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid rgba(${t},0.5);
    background: rgba(${R(8)}, 0.9);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: ${l};
    font-size: 23px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 20px rgba(${t},0.3), 0 4px 12px rgba(0,0,0,0.5);
    transition: all 0.3s ease;
    animation: nf-toggle-pulse 2.5s ease-in-out infinite;
    font-family: 'Inter', system-ui, sans-serif;
}

#nf-toggle-btn:hover {
    transform: scale(1.1);
    border-color: rgba(${t},0.8);
    box-shadow: 0 0 30px rgba(${t},0.5), 0 4px 16px rgba(0,0,0,0.6);
    background: rgba(${t},0.15);
}

#nf-toggle-btn.nf-toggle-hidden {
    opacity: 0;
    pointer-events: none;
    transform: scale(0.5);
    transition: all 0.3s ease;
}

#nf-toggle-btn.nf-toggle-visible {
    opacity: 1;
    pointer-events: auto;
    transform: scale(1);
    transition: all 0.3s ease;
}

@keyframes nf-toggle-pulse {
    0%, 100% { box-shadow: 0 0 20px rgba(${t},0.3), 0 4px 12px rgba(0,0,0,0.5); }
    50% { box-shadow: 0 0 30px rgba(${t},0.5), 0 4px 16px rgba(0,0,0,0.5); }
}

/* ─── Corner decorative brackets ─── */
.nf-corner-deco {
    position: absolute;
    width: 20px;
    height: 20px;
    border-color: rgba(${t},0.15);
    border-style: solid;
    border-width: 0;
    pointer-events: none;
    z-index: 2;
}
.nf-corner-deco.nf-deco-tl { top: 8px; left: 8px; border-top-width: 1px; border-left-width: 1px; }
.nf-corner-deco.nf-deco-tr { top: 8px; right: 8px; border-top-width: 1px; border-right-width: 1px; }
.nf-corner-deco.nf-deco-bl { bottom: 8px; left: 8px; border-bottom-width: 1px; border-left-width: 1px; }
.nf-corner-deco.nf-deco-br { bottom: 8px; right: 8px; border-bottom-width: 1px; border-right-width: 1px; }

/* ─── Process Step Rows ─── */
.nf-proc-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 3px 0;
    transition: all 0.3s;
    color: rgba(255,255,255,0.25);
}
.nf-proc-num {
    width: 24px;
    font-size: 17px;
    font-weight: 700;
    text-align: right;
    flex-shrink: 0;
    color: rgba(${t},0.35);
}
.nf-proc-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: rgba(255,255,255,0.1);
    flex-shrink: 0;
    transition: all 0.3s;
}
.nf-proc-label {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 18px;
    text-shadow: 0 0 4px rgba(255,255,255,0.08);
    transition: text-shadow 0.3s, color 0.3s;
}
.nf-proc-badge {
    font-size: 16px;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 3px;
    letter-spacing: 0.3px;
    flex-shrink: 0;
    color: rgba(255,255,255,0.2);
}

/* Process row states */
.nf-proc-active {
    color: #fff;
}
.nf-proc-active .nf-proc-label {
    text-shadow:
        0 0 4px rgba(${t},0.6),
        0 0 10px rgba(${t},0.4),
        0 0 20px rgba(${t},0.2);
}
.nf-proc-active .nf-proc-num {
    color: ${l};
    text-shadow: 0 0 6px rgba(${t},0.4);
}
.nf-proc-active .nf-proc-dot {
    background: ${l};
    box-shadow: 0 0 6px rgba(${t},0.6);
    animation: nf-dot-pulse 1s ease-in-out infinite;
}
.nf-proc-active .nf-proc-badge {
    background: rgba(${t},0.12);
    color: ${r};
    animation: nf-status-pulse 1.5s ease-in-out infinite;
    text-shadow: 0 0 6px rgba(${t},0.3);
}

.nf-proc-done {
    color: rgba(${s},0.85);
}
.nf-proc-done .nf-proc-num {
    color: rgba(${s},0.5);
    text-shadow: 0 0 4px rgba(${s},0.3);
}
.nf-proc-done .nf-proc-label {
    text-shadow:
        0 0 3px rgba(${s},0.4),
        0 0 8px rgba(${s},0.2);
}
.nf-proc-done .nf-proc-dot {
    background: ${o};
    box-shadow: 0 0 5px rgba(${s},0.5);
}
.nf-proc-done .nf-proc-badge {
    background: rgba(${s},0.1);
    color: ${a};
    text-shadow: 0 0 4px rgba(${s},0.3);
}

.nf-proc-error {
    color: rgba(239,68,68,0.8);
}
.nf-proc-error .nf-proc-label {
    text-shadow:
        0 0 3px rgba(239,68,68,0.4),
        0 0 8px rgba(239,68,68,0.2);
}
.nf-proc-error .nf-proc-dot { background: #ef4444; }
.nf-proc-error .nf-proc-badge {
    background: rgba(239,68,68,0.1);
    color: #f87171;
    text-shadow: 0 0 4px rgba(239,68,68,0.3);
}

.nf-proc-skipped {
    opacity: 0.15;
}

/* ═══════════════════════════════════════════════════════════════════════════
   RESPONSIVE BREAKPOINTS — scale everything proportionally for all screens
   ═══════════════════════════════════════════════════════════════════════════ */

/* ─── Extra Large (≥1600px) — plenty of room ─── */
@media (min-width: 1600px) {
    .nf-core-monitor { width: 58vw; max-width: 850px; }
}

/* ─── Large Laptop (1200–1599px) — default sweet spot, no changes needed ─── */

/* ─── Medium / Small Laptop (900–1199px) ─── */
@media (max-width: 1199px) {
    .nf-core-monitor { width: 72vw; max-width: 680px; min-height: 340px; }
    .nf-core-title { font-size: 19px; gap: 8px; }
    .nf-core-counter { min-width: 50px; height: 30px; font-size: 17px; }
    .nf-terminal { padding: 8px 14px; font-size: 17px; line-height: 1.55; }
    .nf-proc-label { font-size: 16px; }
    .nf-proc-num { font-size: 15px; width: 20px; }
    .nf-proc-badge { font-size: 14px; }
    .nf-term-status { font-size: 15px; }
    .nf-engine-core { height: 160px; }
    .nf-brand-inner-text { font-size: 15px; letter-spacing: 6px; }
    .nf-brand-gear-icon { width: 60px; height: 60px; }
    .nf-brand-gear-left { left: 24px; }
    .nf-brand-gear-right { right: 24px; }
    .nf-engine-stats { font-size: 11px; padding: 5px 0; }
    .nf-stat-label { font-size: 10px; letter-spacing: 1.2px; }
    .nf-stat-val { font-size: 12px; }
    .nf-module { width: 220px; padding: 10px 12px; }
    .nf-mod-title { font-size: 15px; }
    .nf-mod-pct { font-size: 16px; }
    .nf-step { font-size: 15px; gap: 5px; }
    .nf-mod-tl { transform: translate(calc(-100% - 200px), calc(-100% - 14px)); }
    .nf-mod-tr { transform: translate(200px, calc(-100% - 14px)); }
    .nf-mod-bl { transform: translate(calc(-100% - 200px), 14px); }
    .nf-mod-br { transform: translate(200px, 14px); }
}

/* ─── Tablet (600–899px) ─── */
@media (max-width: 899px) {
    .nf-core-monitor { width: 88vw; max-width: 560px; min-height: 300px; max-height: 78vh; border-radius: 13px; }
    .nf-core-header { padding: 12px 16px 10px; }
    .nf-core-title { font-size: 16px; gap: 6px; letter-spacing: 1px; }
    .nf-core-counter { min-width: 44px; height: 28px; font-size: 15px; border-radius: 8px; }
    .nf-terminal { padding: 6px 12px; font-size: 15px; line-height: 1.5; min-height: 80px; }
    .nf-proc-label { font-size: 14.5px; }
    .nf-proc-num { font-size: 14px; width: 18px; }
    .nf-proc-badge { font-size: 13px; padding: 1px 5px; }
    .nf-proc-dot { width: 5px; height: 5px; }
    .nf-term-status { font-size: 13.5px; padding: 1px 5px; }
    .nf-engine-core { height: 140px; }
    .nf-engine-frame { inset: 6px 10px; }
    .nf-brand-inner-text { font-size: 13px; letter-spacing: 4px; }
    .nf-brand-gear-icon { width: 50px; height: 50px; }
    .nf-brand-gear-left { left: 16px; }
    .nf-brand-gear-right { right: 16px; }
    .nf-engine-stats { font-size: 10px; padding: 4px 0; bottom: 6px; left: 8px; right: 8px; }
    .nf-stat-label { font-size: 9px; letter-spacing: 1px; }
    .nf-stat-val { font-size: 11px; }
    .nf-stat-item { padding: 0 6px; gap: 4px; }
    .nf-module { width: 180px; padding: 8px 10px; border-radius: 10px; }
    .nf-mod-title { font-size: 13px; letter-spacing: 0.8px; }
    .nf-mod-pct { font-size: 14px; }
    .nf-step { font-size: 13px; gap: 4px; padding: 2px 0; }
    .nf-step-dot { width: 5px; height: 5px; }
    .nf-mod-tl { transform: translate(calc(-100% - 160px), calc(-100% - 10px)); }
    .nf-mod-tr { transform: translate(160px, calc(-100% - 10px)); }
    .nf-mod-bl { transform: translate(calc(-100% - 160px), 10px); }
    .nf-mod-br { transform: translate(160px, 10px); }
    .nf-close-btn { top: 10px; right: 10px; padding: 4px 10px; font-size: 16px; }
    .nf-stop-btn { top: 10px; right: 80px; font-size: 11px; padding: 4px 10px; }
    .nf-gear-wrap { width: 70px; height: 70px; }
    .nf-gear-aura { width: 80px; height: 80px; }
    .nf-pulse-ring { width: 500px; height: 500px; }
    .nf-pulse-ring:nth-child(2) { width: 380px; height: 380px; }
    .nf-pulse-ring:nth-child(3) { width: 700px; height: 700px; }
}

/* ─── Small Phone (≤599px) ─── */
@media (max-width: 599px) {
    .nf-core-monitor { width: 96vw; max-width: none; min-height: 260px; max-height: 82vh; border-radius: 10px; }
    .nf-core-header { padding: 10px 12px 8px; }
    .nf-core-title { font-size: 14px; gap: 5px; letter-spacing: 0.5px; }
    .nf-core-title-label { font-size: 12px; }
    .nf-status-dot { width: 6px; height: 6px; }
    .nf-core-counter { min-width: 38px; height: 26px; font-size: 13px; border-radius: 6px; padding: 0 6px; }
    .nf-terminal { padding: 5px 10px; font-size: 13.5px; line-height: 1.45; min-height: 60px; max-height: 50vh; }
    .nf-proc-row { gap: 4px; padding: 2px 0; }
    .nf-proc-label { font-size: 13px; }
    .nf-proc-num { font-size: 12px; width: 16px; }
    .nf-proc-badge { font-size: 11px; padding: 0px 4px; }
    .nf-proc-dot { width: 4px; height: 4px; }
    .nf-term-status { font-size: 12px; padding: 0px 4px; }
    .nf-engine-core { height: 110px; }
    .nf-engine-frame { inset: 4px 8px; }
    .nf-engine-brand-inner { left: 10px; right: 10px; }
    .nf-brand-inner-text { font-size: 10px; letter-spacing: 2.5px; }
    .nf-brand-gear-icon { width: 38px; height: 38px; }
    .nf-brand-gear-left { left: 8px; }
    .nf-brand-gear-right { right: 8px; }
    .nf-engine-stats { font-size: 8.5px; padding: 3px 0; bottom: 4px; left: 6px; right: 6px; letter-spacing: 0.8px; }
    .nf-stat-label { font-size: 7.5px; letter-spacing: 0.6px; }
    .nf-stat-val { font-size: 9px; }
    .nf-stat-item { padding: 0 4px; gap: 2px; }
    /* Hide cross-pattern modules on small screens — terminal view only */
    .nf-module { display: none; }
    .nf-pipes-svg { display: none; }
    .nf-close-btn { top: 8px; right: 8px; padding: 3px 8px; font-size: 14px; border-radius: 6px; }
    .nf-stop-btn { top: 8px; right: 66px; font-size: 10px; padding: 3px 8px; }
    .nf-gear-wrap { width: 55px; height: 55px; }
    .nf-gear-aura { width: 65px; height: 65px; }
    .nf-pulse-ring { width: 300px; height: 300px; }
    .nf-pulse-ring:nth-child(2) { width: 220px; height: 220px; }
    .nf-pulse-ring:nth-child(3) { width: 450px; height: 450px; }
    .nf-center-glow { width: 400px; height: 400px; }
    .nf-ambient-orb { display: none; }
    .nf-corner-deco { display: none; }
}

/* ─── Very Short Screens (max-height ≤ 600px) ─── */
@media (max-height: 600px) {
    .nf-core-monitor { max-height: 90vh; min-height: 220px; }
    .nf-terminal { max-height: 35vh; min-height: 50px; }
    .nf-engine-core { height: 100px; }
    .nf-core-header { padding: 8px 14px 6px; }
    .nf-brand-inner-text { font-size: 11px; letter-spacing: 3px; }
    .nf-brand-gear-icon { width: 44px; height: 44px; }
}

    `}function Qt(){tt||(tt=document.createElement("style"),tt.id="netflow-overlay-styles",tt.textContent=Qe(lt),document.head.appendChild(tt))}function xe(e){e.innerHTML="",it.forEach((t,i)=>{const s=document.createElement("div");s.className="nf-proc-row nf-proc-waiting",s.id=`nf-proc-${t.stepId}`,s.innerHTML=`
            <span class="nf-proc-num">${i+1}</span>
            <span class="nf-proc-dot"></span>
            <span class="nf-proc-label">${t.label}</span>
            <span class="nf-proc-badge">(queued)</span>
        `,e.appendChild(s)})}function ye(){const e=document.getElementById("nf-terminal");if(!e)return;xe(e);const t=document.getElementById("nf-step-counter");t&&(t.textContent=`0/${it.length}`)}function ve(e,t){let r="";for(let v=0;v<20;v++){const B=v/20*Math.PI*2,R=(v+.2)/20*Math.PI*2,S=(v+.5)/20*Math.PI*2,c=(v+.8)/20*Math.PI*2,C=(v+1)/20*Math.PI*2;r+=`${v===0?"M":"L"}${(120+100*Math.cos(B)).toFixed(1)},${(120+100*Math.sin(B)).toFixed(1)} `,r+=`L${(120+100*Math.cos(R)).toFixed(1)},${(120+100*Math.sin(R)).toFixed(1)} `,r+=`L${(120+112*Math.cos(S)).toFixed(1)},${(120+112*Math.sin(S)).toFixed(1)} `,r+=`L${(120+100*Math.cos(c)).toFixed(1)},${(120+100*Math.sin(c)).toFixed(1)} `,r+=`L${(120+100*Math.cos(C)).toFixed(1)},${(120+100*Math.sin(C)).toFixed(1)} `}r+="Z";const a=14,d=72,m=62;let h="";for(let v=0;v<a;v++){const B=v/a*Math.PI*2,R=(v+.25)/a*Math.PI*2,S=(v+.75)/a*Math.PI*2,c=(v+1)/a*Math.PI*2;h+=`${v===0?"M":"L"}${(120+m*Math.cos(B)).toFixed(1)},${(120+m*Math.sin(B)).toFixed(1)} `,h+=`L${(120+d*Math.cos(R)).toFixed(1)},${(120+d*Math.sin(R)).toFixed(1)} `,h+=`L${(120+d*Math.cos(S)).toFixed(1)},${(120+d*Math.sin(S)).toFixed(1)} `,h+=`L${(120+m*Math.cos(c)).toFixed(1)},${(120+m*Math.sin(c)).toFixed(1)} `}return h+="Z",`<svg width="72" height="72" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="nfKGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="rgba(${e},0.9)"/>
                <stop offset="100%" stop-color="rgba(${t},0.7)"/>
            </linearGradient>
            <linearGradient id="nfKGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="rgba(${t},0.7)"/>
                <stop offset="100%" stop-color="rgba(${e},0.5)"/>
            </linearGradient>
        </defs>

        <!-- Outer ring (CW) -->
        <g class="nf-kinetic-outer">
            <path d="${r}" fill="none" stroke="url(#nfKGrad)" stroke-width="1.2" stroke-linejoin="bevel"/>
            <circle cx="120" cy="120" r="100" fill="none" stroke="rgba(${e},0.15)" stroke-width="0.4"/>
        </g>

        <!-- Inner ring (CCW) -->
        <g class="nf-kinetic-mid">
            <path d="${h}" fill="none" stroke="url(#nfKGrad2)" stroke-width="1" stroke-linejoin="bevel"/>
            <circle cx="120" cy="120" r="${m}" fill="none" stroke="rgba(${t},0.15)" stroke-width="0.3" stroke-dasharray="2,3"/>
        </g>

        <!-- Thin separator ring -->
        <circle cx="120" cy="120" r="50" fill="none" stroke="rgba(${e},0.12)" stroke-width="0.3"/>

        <!-- Core dot -->
        <circle cx="120" cy="120" r="5" fill="rgba(${e},0.8)">
            <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite"/>
        </circle>
    </svg>`}function Ze(){const e=document.createElement("div");e.id="netflow-engine-overlay",ft=document.createElement("canvas"),ft.id="nf-matrix-canvas",e.appendChild(ft);const t=document.createElement("div");t.className="nf-pat-plasma",e.appendChild(t);for(let k=1;k<=2;k++){const D=document.createElement("div");D.className=`nf-ambient-orb nf-orb-${k}`,e.appendChild(D)}const i=document.createElement("div");i.className="nf-pat-diag-a",e.appendChild(i);const s=document.createElement("div");s.className="nf-pat-noise",e.appendChild(s);const l=document.createElement("div");l.className="nf-crt-scanlines",e.appendChild(l);const p=document.createElement("div");p.className="nf-vignette",e.appendChild(p);for(let k=0;k<2;k++){const D=document.createElement("div");D.className="nf-pulse-ring",e.appendChild(D)}["nf-deco-tl","nf-deco-tr","nf-deco-bl","nf-deco-br"].forEach(k=>{const D=document.createElement("div");D.className=`nf-corner-deco ${k}`,e.appendChild(D)});const o=document.createElement("button");o.className="nf-stop-btn",o.innerHTML='<span class="nf-stop-icon"></span> หยุด',o.style.cssText="position:absolute !important;top:14px !important;right:110px !important;z-index:2147483646 !important;cursor:pointer !important;pointer-events:auto !important;background:rgba(255,60,60,0.08) !important;border:1px solid rgba(255,60,60,0.25) !important;border-radius:8px !important;color:rgba(255,100,100,0.8) !important;font-size:13px !important;padding:6px 14px !important;font-family:inherit !important;display:flex !important;align-items:center !important;gap:6px !important;",o.onclick=()=>{var k;window.__NETFLOW_STOP__=!0;try{Lt("⛔ ผู้ใช้หยุดการทำงาน")}catch{}try{typeof chrome<"u"&&((k=chrome.runtime)!=null&&k.sendMessage)&&chrome.runtime.sendMessage({action:"AUTOMATION_STOPPED"})}catch{}},e.appendChild(o);const r=document.createElement("div");r.className="nf-layout";const a=document.createElement("div");a.className="nf-core-monitor",a.id="nf-core-monitor";const d=document.createElement("div");d.className="nf-core-header",d.innerHTML=`
        <div class="nf-core-title">
            <span class="nf-core-title-label">NETFLOW CORE:</span>
            <span class="nf-core-title-val">ACTIVE</span>
            <span class="nf-status-dot"></span>
        </div>
        <div class="nf-core-counter" id="nf-step-counter">0/${it.length}</div>
    `,a.appendChild(d);const m=document.createElement("div");m.className="nf-terminal",m.id="nf-terminal",xe(m),a.appendChild(m);const h=document.createElement("div");h.className="nf-engine-core",h.id="nf-engine-core";const v=document.createElement("div");v.className="nf-engine-frame",["nf-fc-tl","nf-fc-tr","nf-fc-bl","nf-fc-br"].forEach(k=>{const D=document.createElement("div");D.className=`nf-frame-corner ${k}`,v.appendChild(D)}),h.appendChild(v);const B="http://www.w3.org/2000/svg",R=document.createElementNS(B,"svg");R.setAttribute("class","nf-engine-waves"),R.setAttribute("viewBox","0 0 560 140"),R.setAttribute("preserveAspectRatio","none"),R.id="nf-engine-waves";for(let k=0;k<4;k++){const D=document.createElementNS(B,"path");D.setAttribute("fill","none"),D.setAttribute("stroke-width",k<2?"1.5":"1"),D.setAttribute("stroke",k<2?`rgba(${lt.rgb},${.14+k*.1})`:`rgba(${lt.accentRgb},${.1+(k-2)*.08})`),D.setAttribute("data-wave-idx",String(k)),R.appendChild(D)}h.appendChild(R);const S=document.createElement("div");S.className="nf-engine-brand-inner",S.innerHTML=`
        <div class="nf-brand-gear-icon nf-brand-gear-left">
            ${ve(lt.rgb,lt.accentRgb)}
        </div>
        <div class="nf-brand-inner-text">NETFLOW AI ENGINE V1.0</div>
        <div class="nf-brand-gear-icon nf-brand-gear-right">
            ${ve(lt.rgb,lt.accentRgb)}
        </div>
    `,h.appendChild(S);const c=document.createElement("div");c.className="nf-engine-stats",c.id="nf-engine-stats",c.innerHTML=[["SCENES","nf-stat-scenes","1/1"],["ELAPSED","nf-stat-elapsed","00:00"],["STEP","nf-stat-step","0/0"],["STATUS","nf-stat-status","READY"],["PROGRESS","nf-stat-progress","—"],["FPS","nf-stat-fps","--"]].map(([k,D,x])=>`<div class="nf-stat-item"><span class="nf-stat-label">${k}</span><span class="nf-stat-val" id="${D}">${x}</span></div>`).join(""),h.appendChild(c),a.appendChild(h),r.appendChild(a);const C=["nf-mod-tl","nf-mod-tr","nf-mod-bl","nf-mod-br"];ut.forEach((k,D)=>{const x=Je(k);x.classList.add(C[D]),x.id=`nf-mod-${k.id}`,r.appendChild(x)}),e.appendChild(r);for(let k=0;k<10;k++){const D=document.createElement("div");D.className="nf-particle",D.style.left=`${5+Math.random()*90}%`,D.style.bottom=`${Math.random()*40}%`,D.style.animationDuration=`${3+Math.random()*5}s`,D.style.animationDelay=`${Math.random()*4}s`;const x=.3+Math.random()*.4,I=.7+Math.random()*.3;D.style.background=`rgba(${Math.floor(ct*I)}, ${Math.floor(dt*I)}, ${Math.floor(pt*I)}, ${x})`,D.style.width=`${1+Math.random()*2}px`,D.style.height=D.style.width,e.appendChild(D)}return e}function Je(e){const t=document.createElement("div");t.className="nf-module";const i=document.createElement("div");i.className="nf-mod-header",i.innerHTML=`
        <div class="nf-mod-title">${e.title}</div>
        <span class="nf-mod-pct" id="nf-pct-${e.id}">0%</span>
    `,t.appendChild(i),e.steps.forEach(l=>{const p=document.createElement("div");p.className="nf-step",p.id=`nf-step-${l.id}`;let o="";l.progress!==void 0&&(o=`
                <div class="nf-progress-bar">
                    <div class="nf-progress-fill" id="nf-bar-${l.id}" style="width: 0%"></div>
                </div>
            `),p.innerHTML=`
            <span class="nf-step-dot"></span>
            <span class="nf-step-label">${l.label}</span>
            ${o}
        `,t.appendChild(p)});const s=document.createElement("div");return s.className="nf-mod-progress",s.innerHTML=`<div class="nf-mod-progress-fill" id="nf-modbar-${e.id}"></div>`,t.appendChild(s),t}function tn(){be=Date.now(),jt=setInterval(()=>{const e=Math.floor((Date.now()-be)/1e3),t=String(Math.floor(e/60)).padStart(2,"0"),i=String(e%60).padStart(2,"0"),s=document.getElementById("nf-timer");s&&(s.textContent=`${t}:${i}`);const l=document.getElementById("nf-stat-elapsed");l&&(l.textContent=`${t}:${i}`)},1e3)}function $e(){jt&&(clearInterval(jt),jt=null)}const en=50,Ee=120,ke=.4;let St=null,Ce=0,Te=0,Ie=0,Bt=[];function nn(e,t){Bt=[];for(let i=0;i<en;i++){const s=Math.random();let l;s<.22?l=0:s<.4?l=1:s<.55?l=2:s<.68?l=3:s<.84?l=4:l=5;const p=Math.random()*e,o=Math.random()*t,r=50+Math.random()*220,a=Math.random()*Math.PI*2,d=(.003+Math.random()*.008)*(Math.random()>.5?1:-1);Bt.push({x:l===0?Math.random()*e:p+Math.cos(a)*r,y:l===0?Math.random()*t:o+Math.sin(a)*r,vx:(Math.random()-.5)*ke,vy:(Math.random()-.5)*ke,radius:1.2+Math.random()*2.5,pulsePhase:Math.random()*Math.PI*2,pulseSpeed:.02+Math.random()*.03,motion:l,oCx:p,oCy:o,oRadius:r,oAngle:a,oSpeed:d})}}function Ae(){if(!ft)return;const e=ft;if(It=e.getContext("2d"),!It)return;const t=()=>{e.width=window.innerWidth,e.height=window.innerHeight,Bt.length===0&&nn(e.width,e.height)};t(),window.addEventListener("resize",t);let i=null,s=0,l=0,p=0;function o(){if(!It||!ft){ht=null;return}if(ht=requestAnimationFrame(o),Kt++,p++,p%3!==0)return;const r=It,a=ft.width,d=ft.height;r.fillStyle=`rgba(${ct*.04|0},${dt*.04|0},${pt*.06|0},1)`,r.fillRect(0,0,a,d),(!i||s!==a||l!==d)&&(s=a,l=d,i=r.createRadialGradient(a*.5,d*.5,0,a*.5,d*.5,Math.max(a,d)*.6),i.addColorStop(0,`rgba(${ct*.08|0},${dt*.08|0},${pt*.1|0},0.4)`),i.addColorStop(1,"rgba(0,0,0,0)")),r.fillStyle=i,r.fillRect(0,0,a,d);const m=Bt,h=m.length,v=Ee*Ee;for(let S=0;S<h;S++){const c=m[S];if(c.pulsePhase+=c.pulseSpeed,c.motion===0)c.x+=c.vx,c.y+=c.vy,c.x<0?(c.x=0,c.vx=Math.abs(c.vx)*(.8+Math.random()*.4)):c.x>a&&(c.x=a,c.vx=-Math.abs(c.vx)*(.8+Math.random()*.4)),c.y<0?(c.y=0,c.vy=Math.abs(c.vy)*(.8+Math.random()*.4)):c.y>d&&(c.y=d,c.vy=-Math.abs(c.vy)*(.8+Math.random()*.4));else if(c.motion===1)c.oAngle+=c.oSpeed,c.x=c.oCx+Math.cos(c.oAngle)*c.oRadius,c.y=c.oCy+Math.sin(c.oAngle)*c.oRadius,c.oCx+=Math.sin(c.oAngle*.3)*.15,c.oCy+=Math.cos(c.oAngle*.3)*.15;else if(c.motion===2)c.oAngle+=c.oSpeed,c.x=c.oCx+Math.cos(c.oAngle)*c.oRadius,c.y=c.oCy+Math.sin(c.oAngle)*c.oRadius*.5,c.oCx+=Math.sin(c.oAngle*.2)*.1,c.oCy+=Math.cos(c.oAngle*.2)*.1;else if(c.motion===3){c.oAngle+=c.oSpeed;const C=c.oAngle,k=c.oRadius*.7;c.x=c.oCx+k*Math.cos(C),c.y=c.oCy+k*Math.sin(C)*Math.cos(C),c.oCx+=Math.sin(C*.15)*.12,c.oCy+=Math.cos(C*.15)*.12}else if(c.motion===4){c.oAngle+=c.oSpeed*1.2;const C=c.oRadius*(.5+.5*Math.abs(Math.sin(c.oAngle*.15)));c.x=c.oCx+Math.cos(c.oAngle)*C,c.y=c.oCy+Math.sin(c.oAngle)*C,c.oCx+=Math.sin(c.oAngle*.1)*.18,c.oCy+=Math.cos(c.oAngle*.1)*.18}else c.oAngle+=c.oSpeed,c.x+=c.vx*.8,c.y=c.oCy+Math.sin(c.oAngle+c.x*.008)*c.oRadius*.35,c.x<-30?c.x=a+30:c.x>a+30&&(c.x=-30),c.oCy+=Math.sin(c.oAngle*.1)*.08;if(c.motion>0){const C=c.oRadius+50;c.oCx<-C?c.oCx=a+C:c.oCx>a+C&&(c.oCx=-C),c.oCy<-C?c.oCy=d+C:c.oCy>d+C&&(c.oCy=-C)}}r.beginPath(),r.strokeStyle=`rgba(${ct},${dt},${pt},0.06)`,r.lineWidth=.4;const B=new Path2D;for(let S=0;S<h;S++){const c=m[S];for(let C=S+1;C<h;C++){const k=m[C],D=c.x-k.x,x=c.y-k.y,I=D*D+x*x;I<v&&(1-I/v<.4?(r.moveTo(c.x,c.y),r.lineTo(k.x,k.y)):(B.moveTo(c.x,c.y),B.lineTo(k.x,k.y)))}}if(r.stroke(),r.strokeStyle=`rgba(${ct},${dt},${pt},0.18)`,r.lineWidth=.8,r.stroke(B),!St||Ce!==ct||Te!==dt||Ie!==pt){St=document.createElement("canvas");const S=48;St.width=S,St.height=S;const c=St.getContext("2d"),C=c.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);C.addColorStop(0,`rgba(${ct},${dt},${pt},0.9)`),C.addColorStop(.3,`rgba(${ct},${dt},${pt},0.35)`),C.addColorStop(1,`rgba(${ct},${dt},${pt},0)`),c.fillStyle=C,c.fillRect(0,0,S,S),Ce=ct,Te=dt,Ie=pt}const R=St;for(let S=0;S<h;S++){const c=m[S],C=.6+.4*Math.sin(c.pulsePhase),k=c.radius*5*(.8+C*.4);r.globalAlpha=.5+C*.4,r.drawImage(R,c.x-k/2,c.y-k/2,k,k)}r.globalAlpha=1,r.fillStyle="rgba(255,255,255,0.45)",r.beginPath();for(let S=0;S<h;S++){const c=m[S];if(c.radius>2){const C=.6+.4*Math.sin(c.pulsePhase),k=c.radius*(.8+C*.4)*.35;r.moveTo(c.x+k,c.y),r.arc(c.x,c.y,k,0,Math.PI*2)}}r.fill()}o()}function on(){ht!==null&&(cancelAnimationFrame(ht),ht=null),ft=null,It=null,Bt=[]}let Dt=null;const Zt=560,an=140,Se=Zt/2,_e=an/2,Pe=[];for(let e=0;e<=Zt;e+=8){const t=Math.abs(e-Se)/Se;Pe.push(Math.pow(Math.min(1,t*1.6),.6))}const rn=[0,1,2,3].map(e=>({amp:10+e*5,freq:(1.2+e*.35)*Math.PI*2/Zt,off:e*.6,spd:.7+e*.12}));let ie=!1;function ae(){if(mt=requestAnimationFrame(ae),ie=!ie,ie)return;if(ne+=.07,!Dt){const t=document.getElementById("nf-engine-waves");if(!t){mt=null;return}Dt=Array.from(t.querySelectorAll("path"))}const e=[];for(let t=0;t<Dt.length;t++){const i=rn[t],s=ne*i.spd+i.off;e.length=0,e.push(`M 0 ${_e}`);let l=0;for(let p=0;p<=Zt;p+=8){const o=_e+i.amp*Pe[l++]*Math.sin(p*i.freq+s);e.push(`L${p} ${o*10+.5|0}`)}Dt[t].setAttribute("d",e.join(" "))}}function sn(){ne=0,Kt=0,oe=performance.now(),ae(),Ae(),Yt=setInterval(()=>{const e=performance.now(),t=(e-oe)/1e3;if(t>0){we=Math.round(Kt/t);const i=document.getElementById("nf-stat-fps");i&&(i.textContent=`${we}`)}Kt=0,oe=e},1e3)}function Me(){mt!==null&&(cancelAnimationFrame(mt),mt=null),Yt&&(clearInterval(Yt),Yt=null),Dt=null,on()}function Jt(){let e=0;const t=it.filter(d=>d.status!=="skipped").length;for(const d of it){const m=document.getElementById(`nf-proc-${d.stepId}`);if(!m)continue;m.className="nf-proc-row";const h=m.querySelector(".nf-proc-badge");switch(d.status){case"done":m.classList.add("nf-proc-done"),h&&(h.textContent="✅ done"),e++;break;case"active":m.classList.add("nf-proc-active"),h&&(h.textContent=d.progress!==void 0&&d.progress>0?`⏳ ${d.progress}%`:"⏳ active");break;case"error":m.classList.add("nf-proc-error"),h&&(h.textContent="❌ error");break;case"skipped":m.classList.add("nf-proc-skipped"),h&&(h.textContent="— skip");break;default:m.classList.add("nf-proc-waiting"),h&&(h.textContent="(queued)")}}const i=it.findIndex(d=>d.status==="active"),s=i>=0?i+1:e>=t&&t>0?it.length:e,l=document.getElementById("nf-step-counter");l&&(l.textContent=`${s}/${it.length}`);const p=document.querySelector(".nf-core-title-val"),o=document.querySelector(".nf-status-dot");e>=t&&t>0?(p&&(p.textContent="COMPLETE",p.style.color=lt.doneHex),o&&(o.style.background=lt.doneHex,o.style.boxShadow=`0 0 8px rgba(${lt.doneRgb},0.7)`)):it.some(m=>m.status==="error")?(p&&(p.textContent="ERROR",p.style.color="#f87171"),o&&(o.style.background="#ef4444",o.style.boxShadow="0 0 8px rgba(239,68,68,0.7)")):it.some(m=>m.status==="active")&&p&&(p.textContent="ACTIVE",p.style.color=lt.hex,p.style.textShadow=`0 0 10px rgba(${lt.rgb},0.5)`);const r=document.getElementById("nf-terminal"),a=r==null?void 0:r.querySelector(".nf-proc-active");a&&r&&a.scrollIntoView({behavior:"smooth",block:"center"})}function Re(){st&&st.isConnected||(Qt(),st=document.createElement("button"),st.id="nf-toggle-btn",st.className="nf-toggle-visible",st.innerHTML=$t?me:he,st.title="ซ่อน/แสดง Netflow Overlay",st.style.cssText="position:fixed !important;top:20px !important;right:20px !important;z-index:2147483647 !important;width:48px !important;height:48px !important;border-radius:50% !important;border:2px solid rgba(255,255,255,0.5) !important;background:rgba(0,0,0,0.85) !important;color:#fff !important;font-size:23px !important;cursor:pointer !important;display:flex !important;align-items:center !important;justify-content:center !important;pointer-events:auto !important;",st.onclick=()=>Be(),document.body.appendChild(st))}function Be(){H&&(Re(),$t?(H.classList.remove("nf-hidden"),H.classList.add("nf-visible"),H.style.opacity="1",H.style.pointerEvents="auto",st&&(st.innerHTML=he),$t=!1,It&&ft&&ht===null&&Ae(),mt===null&&ae()):(H.classList.remove("nf-visible"),H.classList.add("nf-hidden"),H.style.opacity="0",H.style.pointerEvents="none",st&&(st.innerHTML=me),$t=!0,ht!==null&&(cancelAnimationFrame(ht),ht=null),mt!==null&&(cancelAnimationFrame(mt),mt=null)))}const De={red:"themes/theme-red.jpg",yellow:"themes/theme-yellow.jpg",blue:"themes/theme-blue.jpg",purple:"themes/theme-purple.jpg",green:"themes/theme-green.jpg"};function Oe(){const e=document.getElementById("nf-core-monitor");if(!e)return;let t=Rt;if(!t)try{t=localStorage.getItem("netflow_app_theme")||"blue"}catch{t="blue"}const i=De[t]||De.blue;let s;try{s=chrome.runtime.getURL(i)}catch{s=`/${i}`}const l=lt.rgb;e.style.backgroundImage=["linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 45%, rgba(0,0,0,0.90) 100%)",`linear-gradient(180deg, rgba(${l},0.25) 0%, rgba(${l},0.12) 50%, rgba(${l},0.20) 100%)`,`url('${s}')`].join(", "),e.style.backgroundSize="auto, auto, 50%",e.style.backgroundPosition="center, center, center",e.style.backgroundRepeat="no-repeat, no-repeat, no-repeat",e.style.setProperty("--nf-bg-set","1"),e.style.border=`1.5px solid rgba(${l},0.45)`,e.style.boxShadow=`0 0 70px rgba(${l},0.22), 0 0 140px rgba(${l},0.1), inset 0 1px 0 rgba(${l},0.15)`}function te(e=1){if(lt=Xe(),ge(),H&&H.isConnected){H.style.cssText="position:fixed !important;inset:0 !important;z-index:2147483647 !important;pointer-events:auto !important;opacity:1 !important;background:#0a0a0f !important;overflow:hidden !important;font-family:Inter,system-ui,-apple-system,sans-serif !important;",(!tt||!tt.isConnected)&&(tt=null,Qt()),setTimeout(()=>{if(H)try{tt!=null&&tt.sheet&&tt.sheet.cssRules.length>0&&(H.style.removeProperty("background"),H.style.removeProperty("font-family"),H.style.removeProperty("overflow"))}catch{}},200);for(const t of ut)for(const i of t.steps)i.status="waiting",i.progress=i.progress!==void 0?0:void 0;At=e,it=Xt(e),ye();for(const t of ut)re(t);if(ee(),Jt(),!H.querySelector(".nf-stop-btn")){const t=document.createElement("button");t.className="nf-stop-btn",t.innerHTML='<span class="nf-stop-icon"></span> หยุด',t.style.cssText="position:absolute !important;top:14px !important;right:110px !important;z-index:2147483646 !important;cursor:pointer !important;pointer-events:auto !important;background:rgba(255,60,60,0.08) !important;border:1px solid rgba(255,60,60,0.25) !important;border-radius:8px !important;color:rgba(255,100,100,0.8) !important;font-size:13px !important;padding:6px 14px !important;font-family:inherit !important;display:flex !important;align-items:center !important;gap:6px !important;",t.onclick=()=>{var i;window.__NETFLOW_STOP__=!0;try{Lt("⛔ ผู้ใช้หยุดการทำงาน")}catch{}try{typeof chrome<"u"&&((i=chrome.runtime)!=null&&i.sendMessage)&&chrome.runtime.sendMessage({action:"AUTOMATION_STOPPED"})}catch{}},H.appendChild(t)}$t&&Be();return}H&&!H.isConnected&&(H=null),tt&&(tt.remove(),tt=null),Qt();for(const t of ut)for(const i of t.steps)i.status="waiting",i.progress=i.progress!==void 0?0:void 0;if(At=e,it=Xt(e),e>1){const t=ut.find(s=>s.id==="video");if(t){const s=[{id:"animate",label:"สลับเป็นโหมดวิดีโอ",status:"waiting"},{id:"vid-prompt",label:"Scene 1 Prompt",status:"waiting"},{id:"vid-generate",label:"Scene 1 Generate",status:"waiting"},{id:"vid-wait",label:"Scene 1 รอผล",status:"waiting",progress:0}];for(let l=2;l<=e;l++)s.push({id:`scene${l}-prompt`,label:`Scene ${l} Prompt`,status:"waiting"}),s.push({id:`scene${l}-gen`,label:`Scene ${l} Generate`,status:"waiting"}),s.push({id:`scene${l}-wait`,label:`Scene ${l} รอผล`,status:"waiting",progress:0});t.steps=s}const i=ut.find(s=>s.id==="render");if(i){const s=i.steps.find(p=>p.id==="download");s&&(s.label="ดาวน์โหลด 720p");const l=i.steps.find(p=>p.id==="upscale");l&&(l.label="Full Video")}}H=Ze(),H.style.cssText="position:fixed !important;inset:0 !important;z-index:2147483647 !important;pointer-events:auto !important;opacity:1 !important;background:#0a0a0f !important;overflow:hidden !important;font-family:Inter,system-ui,-apple-system,sans-serif !important;",document.body.appendChild(H),H.classList.add("nf-visible"),$t=!1,Re(),tn(),sn(),requestAnimationFrame(()=>Oe()),setTimeout(()=>{if(H)try{tt!=null&&tt.sheet&&tt.sheet.cssRules.length>0&&(H.style.removeProperty("background"),H.style.removeProperty("font-family"),H.style.removeProperty("overflow"))}catch{}},200)}function Le(){$e(),Me(),$t=!1,H&&(H.classList.add("nf-fade-out"),setTimeout(()=>{H==null||H.remove(),H=null},500)),st&&(st.remove(),st=null)}const ln={settings:"SETTINGS","upload-char":"UPLOAD","upload-prod":"UPLOAD","img-prompt":"PROMPT","img-generate":"GENERATE","img-wait":"IMG WAIT",animate:"ANIMATE","vid-prompt":"VID PROMPT","vid-generate":"VID GEN","vid-wait":"VID WAIT",download:"DOWNLOAD",upscale:"UPSCALE",open:"OPENING"};function cn(e,t,i){const s=it.findIndex(h=>h.status==="active"),l=it.filter(h=>h.status==="done").length,p=it.length,o=s>=0?s+1:l>=p?p:l,r=document.getElementById("nf-stat-step");r&&(r.textContent=`${o}/${p}`);let a=1;for(const h of it)if(h.status==="active"||h.status==="done")if(h.stepId.startsWith("scene")){const v=h.stepId.match(/^scene(\d+)-/);v&&(a=Math.max(a,parseInt(v[1],10)))}else(h.stepId==="download"||h.stepId==="upscale"||h.stepId==="open")&&(a=At);const d=document.getElementById("nf-stat-scenes");if(d&&(d.textContent=At>1?`${a}/${At}`:"1/1"),t==="active"){const h=document.getElementById("nf-stat-status"),v=ln[e]||e.toUpperCase();h&&(h.textContent=v)}else if(t==="done"&&l>=p){const h=document.getElementById("nf-stat-status");h&&(h.textContent="COMPLETE")}else if(t==="error"){const h=document.getElementById("nf-stat-status");h&&(h.textContent="ERROR")}const m=document.getElementById("nf-stat-progress");m&&(i!==void 0&&i>0?m.textContent=`${Math.min(100,i)}%`:t==="active"&&(m.textContent="—"))}function P(e,t,i){if(!H)return;for(const l of ut)for(const p of l.steps)p.id===e&&(p.status=t,i!==void 0&&(p.progress=i));for(const l of it)l.stepId===e&&(l.status=t,i!==void 0&&(l.progress=i));const s=document.getElementById(`nf-step-${e}`);if(s&&(s.className="nf-step",t==="active"?s.classList.add("nf-step-active"):t==="done"?s.classList.add("nf-step-done"):t==="error"&&s.classList.add("nf-step-error")),cn(e,t,i),i!==void 0){const l=document.getElementById(`nf-bar-${e}`);l&&(l.style.width=`${Math.min(100,i)}%`)}ee(),Jt()}function _t(e){P(e,"skipped");const t=document.getElementById(`nf-step-${e}`);t&&(t.style.opacity="0.2")}function Ot(e=4e3){$e(),Me(),ee(),Jt(),setTimeout(()=>Le(),e)}function ee(){for(const e of ut){const t=e.steps.filter(a=>a.status!=="skipped").length,i=e.steps.filter(a=>a.status==="done").length,s=e.steps.some(a=>a.status==="active"),l=t>0?Math.round(i/t*100):0,p=document.getElementById(`nf-pct-${e.id}`);p&&(p.textContent=`${l}%`);const o=document.getElementById(`nf-modbar-${e.id}`);o&&(o.style.width=`${l}%`);const r=document.getElementById(`nf-mod-${e.id}`);r&&(r.classList.remove("nf-active","nf-done"),l>=100?r.classList.add("nf-done"):s&&r.classList.add("nf-active"))}}function dn(e){var s,l,p,o;At=e;const t=new Map;for(const r of it)t.set(r.stepId,{status:r.status,progress:r.progress});it=Xt(e);for(const r of it){const a=t.get(r.stepId);a&&(r.status=a.status,a.progress!==void 0&&(r.progress=a.progress))}if(ye(),e>1){const r=ut.find(a=>a.id==="video");if(r){const a=[{id:"animate",label:"สลับเป็นโหมดวิดีโอ",status:((s=r.steps.find(d=>d.id==="animate"))==null?void 0:s.status)||"waiting"},{id:"vid-prompt",label:"Scene 1 Prompt",status:((l=r.steps.find(d=>d.id==="vid-prompt"))==null?void 0:l.status)||"waiting"},{id:"vid-generate",label:"Scene 1 Generate",status:((p=r.steps.find(d=>d.id==="vid-generate"))==null?void 0:p.status)||"waiting"},{id:"vid-wait",label:"Scene 1 รอผล",status:((o=r.steps.find(d=>d.id==="vid-wait"))==null?void 0:o.status)||"waiting",progress:0}];for(let d=2;d<=e;d++)a.push({id:`scene${d}-prompt`,label:`Scene ${d} Prompt`,status:"waiting"}),a.push({id:`scene${d}-gen`,label:`Scene ${d} Generate`,status:"waiting"}),a.push({id:`scene${d}-wait`,label:`Scene ${d} รอผล`,status:"waiting",progress:0});r.steps=a,re(r)}}const i=ut.find(r=>r.id==="render");if(i&&e>1){const r=i.steps.find(d=>d.id==="download");r&&(r.label="ดาวน์โหลด 720p");const a=i.steps.find(d=>d.id==="upscale");a&&(a.label="Full Video"),re(i)}ee(),Jt()}function re(e){const t=document.getElementById(`nf-mod-${e.id}`);if(!t)return;t.querySelectorAll(".nf-step, .nf-mod-progress").forEach(l=>l.remove()),e.steps.forEach(l=>{const p=document.createElement("div");p.className="nf-step",p.id=`nf-step-${l.id}`;let o="";l.progress!==void 0&&(o=`
                <div class="nf-progress-bar">
                    <div class="nf-progress-fill" id="nf-bar-${l.id}" style="width: 0%"></div>
                </div>
            `),p.innerHTML=`
            <span class="nf-step-dot"></span>
            <span class="nf-step-label">${l.label}</span>
            ${o}
        `,t.appendChild(p)});const s=document.createElement("div");s.className="nf-mod-progress",s.innerHTML=`<div class="nf-mod-progress-fill" id="nf-modbar-${e.id}"></div>`,t.appendChild(s)}function Lt(e){e.replace(/^\[Netflow AI\]\s*/,"")}let Pt=null,Et=null;const pn=new Promise(e=>{Et=e,setTimeout(()=>e(null),2e3)});try{chrome.runtime.sendMessage({type:"GET_TAB_ID"},e=>{!chrome.runtime.lastError&&(e!=null&&e.tabId)&&(Pt=e.tabId,console.log(`[Netflow AI] Tab ID: ${Pt}`)),Et&&(Et(Pt),Et=null)})}catch{Et&&(Et(null),Et=null)}function bt(){return Pt?`netflow_pending_action_${Pt}`:"netflow_pending_action"}function Ne(){try{chrome.runtime.sendMessage({type:"AUTOMATION_FINISHED"})}catch{}}const n=e=>{console.log(`[Netflow AI] ${e}`);try{Lt(e)}catch{}try{chrome.runtime.sendMessage({action:"FLOW_LOG",level:"info",msg:e})}catch{}},M=e=>{console.warn(`[Netflow AI] ${e}`);try{Lt(`⚠️ ${e}`)}catch{}try{chrome.runtime.sendMessage({action:"FLOW_LOG",level:"warn",msg:`⚠️ ${e}`})}catch{}};(()=>{const e=(i,s)=>{const l=i.tagName.toLowerCase(),p=i.id?`#${i.id}`:"",o=i.className&&typeof i.className=="string"?"."+i.className.trim().split(/\s+/).join("."):"",r=i.getBoundingClientRect(),a={};for(const c of i.attributes)["class","id","style"].includes(c.name)||(a[c.name]=c.value.length>80?c.value.slice(0,80)+"…":c.value);const d=(i.textContent||"").trim().slice(0,120),m=Array.from(i.querySelectorAll('i, [class*="icon"]')).map(c=>{var C;return(C=c.textContent)==null?void 0:C.trim()}).filter(Boolean).join(", "),h=[];let v=i.parentElement;for(let c=0;c<5&&v;c++){const C=v.tagName.toLowerCase(),k=v.id?`#${v.id}`:"",D=v.className&&typeof v.className=="string"?"."+v.className.trim().split(/\s+/).slice(0,2).join("."):"";h.push(`${C}${k}${D}`),v=v.parentElement}const B=s==="click"?`%c🖱️ CLICK %c<${l}${p}${o}>`:`%c👆 HOVER %c<${l}${p}${o}>`;console.groupCollapsed(B,s==="click"?"background:#e74c3c;color:#fff;padding:2px 6px;border-radius:3px;font-weight:bold":"background:#3498db;color:#fff;padding:2px 6px;border-radius:3px;font-weight:bold","color:#f39c12;font-weight:bold"),console.log("Element:",i),console.log("Selector:",`${l}${p}${o}`),console.log("Rect:",{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}),Object.keys(a).length&&console.log("Attributes:",a),d&&console.log("Text:",d),m&&console.log("Icons:",m),h.length&&console.log("Ancestors:",h.join(" > ")),console.groupEnd()};document.addEventListener("click",i=>{const s=i.target;s!=null&&s.closest("#netflow-engine-overlay")||e(s,"click")},!0);let t=null;document.addEventListener("mouseover",i=>{const s=i.target;s!==t&&(s!=null&&s.closest("#netflow-engine-overlay")||(t=s,e(s,"hover")))},!0),console.log("%c[Netflow AI] 🔍 Debug Element Inspector ACTIVE — click/hover elements to inspect","background:#2ecc71;color:#000;padding:4px 8px;border-radius:4px;font-weight:bold")})();function se(e=3e3){n(`🔒 จะปิดแท็บ automation ใน ${e/1e3} วินาที...`),setTimeout(()=>{try{chrome.runtime.sendMessage({action:"CLOSE_AUTOMATION_TAB"},t=>{chrome.runtime.lastError?M(`ปิดแท็บไม่ได้: ${chrome.runtime.lastError.message}`):n(`✅ ปิดแท็บแล้ว: ${t==null?void 0:t.message}`)})}catch(t){M(`ปิดแท็บผิดพลาด: ${t.message}`)}},e)}async function le(){try{if(await new Promise(l=>{try{chrome.runtime.sendMessage({type:"PEEK_CACHED_VIDEO"},p=>{if(chrome.runtime.lastError){l(!1);return}l(!!(p!=null&&p.cached))})}catch{l(!1)}})){n("[TikTok] ✅ Background มี video cached อยู่แล้ว (จาก download) — ข้าม page capture เพื่อไม่ overwrite");const l=document.querySelectorAll("video");for(const p of l){const o=p.src||p.currentSrc||"";if(o)return o}return null}n("[TikTok] ไม่มี cached video — จะ capture จากหน้า...");const t=document.querySelectorAll("video");let i=null,s=0;for(const l of t){let p=l.src||"";if(!p){const a=l.querySelector("source");a&&(p=a.getAttribute("src")||"")}if(!p&&l.currentSrc&&(p=l.currentSrc),!p)continue;if(et()){i||(i=p,s=1);continue}const o=l.getBoundingClientRect(),r=o.width*o.height;o.width>50&&r>s&&(s=r,i=p)}if(!i)return n("[TikTok] ไม่พบ video URL บนหน้า"),null;n(`[TikTok] พบ video URL: ${i.substring(0,80)}... (area=${s.toFixed(0)})`);try{n("[TikTok] กำลัง fetch video blob จาก content script (มี auth)...");const l=await fetch(i);if(!l.ok)return n(`[TikTok] fetch failed: HTTP ${l.status}`),await Fe(i),i;const p=await l.blob(),o=(p.size/1024/1024).toFixed(1);n(`[TikTok] Video blob fetched: ${o} MB, type: ${p.type}`),p.size<1e5&&n(`[TikTok] ⚠️ Blob เล็กเกินไป (${p.size} bytes) — อาจเป็น thumbnail`);const r=await new Promise((a,d)=>{const m=new FileReader;m.onloadend=()=>a(m.result),m.onerror=()=>d(new Error("FileReader error")),m.readAsDataURL(p)});n(`[TikTok] Data URL พร้อม: ${(r.length/1024/1024).toFixed(1)} MB`),await new Promise(a=>{chrome.runtime.sendMessage({type:"CACHE_VIDEO_DATA",data:r},d=>{chrome.runtime.lastError?n(`[TikTok] CACHE_VIDEO_DATA error: ${chrome.runtime.lastError.message}`):d!=null&&d.success?n("[TikTok] ✅ Video cached in background service worker"):n(`[TikTok] CACHE_VIDEO_DATA failed: ${d==null?void 0:d.error}`),a()})})}catch(l){n(`[TikTok] Content script fetch error: ${l.message}`),await Fe(i)}return i}catch(e){return n(`[TikTok] captureVideoUrl error: ${e.message}`),null}}async function Fe(e){if(e.startsWith("https://"))try{await new Promise(t=>{chrome.runtime.sendMessage({type:"PRE_FETCH_VIDEO",url:e},i=>{chrome.runtime.lastError?n(`[TikTok] PRE_FETCH_VIDEO error: ${chrome.runtime.lastError.message}`):i!=null&&i.success?n(`[TikTok] Video pre-fetched via background: ${((i.size||0)/1024/1024).toFixed(1)} MB`):n(`[TikTok] PRE_FETCH_VIDEO failed: ${i==null?void 0:i.error}`),t()})})}catch{}}function ce(e){if(e){if(window.__VIDEO_COMPLETE_SENT__){n("[TikTok] ⚠️ VIDEO_GENERATION_COMPLETE already sent, skipping duplicate");return}window.__VIDEO_COMPLETE_SENT__=!0;try{chrome.runtime.sendMessage({type:"VIDEO_GENERATION_COMPLETE",videoUrl:e,source:"veo"}),n("[TikTok] Sent VIDEO_GENERATION_COMPLETE (source=veo)")}catch{}}}const Y=/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent),de=/Win/i.test(navigator.userAgent),ze=Y?"🍎 Mac":de?"🪟 Win":"🐧 Other";n(`สคริปต์โหลดบนหน้า Google Flow แล้ว ${ze}`),window.__VIDEO_COMPLETE_SENT__=!1;class pe extends Error{constructor(){super("AUTOMATION_STOPPED"),this.name="NetflowAbortError"}}let Nt=null,kt=null,Ve=!1;const Mt=new Map;let qe=0;function fn(){if(Nt)return Nt;try{const e=new Blob(["self.onmessage=function(e){var d=e.data;setTimeout(function(){self.postMessage(d.id)},d.ms)};"],{type:"application/javascript"});return Nt=new Worker(URL.createObjectURL(e)),Nt.onmessage=t=>{const i=Mt.get(t.data);i&&(Mt.delete(t.data),i())},console.log("[Netflow AI] ⚡ Web Worker timer created — background tab throttling defeated"),Nt}catch{return console.warn("[Netflow AI] Web Worker timer unavailable (CSP?) — trying port relay"),null}}function un(){if(kt)return kt;if(Ve)return null;try{return kt=chrome.runtime.connect({name:"timer"}),kt.onMessage.addListener(e=>{const t=Mt.get(e.id);t&&(Mt.delete(e.id),t())}),kt.onDisconnect.addListener(()=>{kt=null}),console.log("[Netflow AI] ⚡ Port relay timer connected — background tab throttling defeated"),kt}catch{return Ve=!0,console.warn("[Netflow AI] Port relay unavailable — falling back to setTimeout"),null}}let Ft=!1;const f=e=>new Promise((t,i)=>{if(Ft)return i(new pe);let s=!1;const l=()=>{if(!s){if(s=!0,Ft)return i(new pe);t()}};setTimeout(l,e);const p=fn();if(p){const a=++qe;Mt.set(a,l),p.postMessage({id:a,ms:e});try{chrome.runtime.sendMessage({type:"TIMER_DELAY",ms:e+2e3},()=>{chrome.runtime.lastError||l()})}catch{}return}try{chrome.runtime.sendMessage({type:"TIMER_DELAY",ms:e},()=>{chrome.runtime.lastError?setTimeout(l,e):l()});return}catch{}const o=un();if(o){const a=++qe;Mt.set(a,l),o.postMessage({cmd:"delay",id:a,ms:e});return}const r=setTimeout(l,e);f._lastId=r});function Ct(){return Ft}const et=()=>document.hidden;let Ue=0;async function Tt(){if(!document.hidden)return!1;const e=Date.now();if(e-Ue<15e3)return!1;Ue=e;try{return n("🔄 Tab ซ่อนอยู่ — ขอ background สลับ tab ชั่วคราวเพื่ออัพเดท DOM"),chrome.runtime.sendMessage({type:"BRIEF_ACTIVATE_TAB"}),await f(1500),!0}catch{return!1}}async function wt(){if(!document.hidden)return!0;n("🔄 Tab ซ่อนอยู่ — ดึงหน้าต่าง Chrome ขึ้นมาข้างหน้า...");try{await new Promise(t=>chrome.runtime.sendMessage({type:"FOCUS_TAB"},()=>t()));const e=Date.now();for(;document.hidden&&Date.now()-e<5e3;)await f(200);return document.hidden?(n("⚠️ Tab ยังซ่อนอยู่หลัง 5 วินาที"),!1):(n("✅ Tab กลับมาแสดงผลแล้ว — รอ DOM render 3 วิ"),await f(3e3),!0)}catch{return n("⚠️ ensureTabVisible ล้มเหลว"),!1}}function He(){var s,l,p;const e=document.querySelectorAll("div, p, span");for(const o of e){const r=(o.textContent||"").trim().toLowerCase();if(r.includes("experiencing high demand")||r.includes("high demand. things might not be working")){let a=o.parentElement;for(let d=0;d<5&&a;d++){const m=a.querySelector("button");if(m&&((s=m.textContent)!=null&&s.toLowerCase().includes("close")||m.innerHTML.includes("close")||m.innerHTML.includes("svg")||(l=m.textContent)!=null&&l.includes("X"))){m.click(),n("❌ ปิดแจ้งเตือน High Demand อัตโนมัติ");break}if(a.getAttribute("role")==="alert"||a.style.position==="fixed"){a.style.display="none",n("❌ ซ่อนแจ้งเตือน High Demand อัตโนมัติ");break}a=a.parentElement}}}const t=["audio generation failed","couldn't generate","could not generate","failed to generate","generation failed","ไม่สามารถสร้าง","สร้างไม่สำเร็จ","try again later","ลองอีกครั้งภายหลัง","ลองใหม่อีกครั้ง","something went wrong","เกิดข้อผิดพลาด","safety filter","policy violation","content policy","might violate","violate our policies","อาจละเมิด","unable to generate","ไม่สามารถสร้างวิดีโอ","couldn't generate video","couldn't generate image"],i=document.querySelectorAll("div, span, p, h1, h2, h3, li");for(const o of i){if(o.closest("#netflow-engine-overlay"))continue;const r=(o.textContent||"").trim().toLowerCase();if(!(r.length>200||r.length<5)&&!(r.includes("high demand")||r.includes("experiencing high demand")||r.includes("things might not be working"))){for(const a of t)if(r.includes(a)){if(r.includes("high demand")||r.includes("experiencing high demand"))continue;return((p=o.textContent)==null?void 0:p.trim())||a}}}return null}function gn(e){let t=e;const i=[/STRICT FACE & HEAD LOCK:[^.]*\./gi,/BODY LOCK:[^.]*\./gi,/HAIR LOCK:[^.]*\./gi,/FACE LOCK[^.]*\./gi,/PRODUCT IDENTITY LOCK:[^.]*\./gi,/LABEL LOCK:[^.]*\./gi,/PRODUCT EVERY FRAME:[^.]*\./gi,/TRANSITION STABILITY:[^.]*\./gi,/ANTI[_-]DUPLICATION:[^.]*\./gi,/ANTI[_-]TEXT[^.]*\./gi,/ANTI[_-]MORPH[^.]*\./gi,/ANTI[_-]DISTORTION[^.]*\./gi,/ANTI[_-]ADDITION[^.]*\./gi,/ANTI[_-]FLOATING[^.]*\./gi,/PROPS vs PRODUCT:[^.]*\./gi,/BRAND IDENTITY FREEZE[^.]*\./gi,/BRAND MORPHING[^.]*\./gi,/PRODUCT SIZE \(CRITICAL\):[^.]*\./gi,/PRODUCT SIZE REALISM:[^.]*\./gi,/VOICE DISCIPLINE:[^.]*\./gi,/ZERO INVENTION:[^.]*\./gi,/REALISM:[^.]*\./gi,/SCREEN CONTENT[^.]*\./gi,/SINGLE UTENSIL RULE[^.]*\./gi,/PRODUCT LOCK[^.]*\./gi,/FACE & HEAD LOCK[^.]*\./gi,/CLOTHING FIDELITY[^.]*\./gi,/FRONT[_-]FACING[^.]*\./gi];for(const o of i)t=t.replace(o,"");const s=["DO NOT","NEVER","FORBIDDEN","MUST NOT","ABSOLUTELY NO","IMMUTABLE","LOCKED","HIGHEST PRIORITY","#1 FORBIDDEN","Do NOT let","Do NOT add","Do NOT generate","Do NOT simplify","Do NOT invent","ZERO on-screen","NO split screen","NO collage","NO side-by-side","NO divided frames","never morph","never simplify","never change shape","never disappear","never be hidden","never exit","BRAND MORPHING IS","objects MUST NOT magically"];return t=t.split(/(?<=[.!])\s+/).filter(o=>!s.some(r=>o.includes(r))).join(" "),t=t.replace(/\s{2,}/g," ").trim(),t.length>1200&&(t=t.replace(/Render with extreme surface detail[^.]*\./gi,""),t=t.replace(/High-fidelity visual detail[^.]*\./gi,""),t=t.replace(/Product lit with soft rim light[^.]*\./gi,""),t=t.replace(/visible material texture[^.]*\./gi,""),t=t.replace(/Fluid motion, cinematic motion blur[^.]*\./gi,""),t=t.replace(/AI-observed appearance:[^.]*\./gi,""),t=t.replace(/Reference clothing:[^.]*\./gi,""),t=t.replace(/\s{2,}/g," ").trim()),n(`🛡️ Safe retry prompt: ${e.length} → ${t.length} chars (${Math.round((1-t.length/e.length)*100)}% reduction)`),t}async function Q(e){if(et()){e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0})),e.click();return}const t=e.getBoundingClientRect(),i=t.left+t.width/2,s=t.top+t.height/2,l={bubbles:!0,cancelable:!0,clientX:i,clientY:s,button:0};e.dispatchEvent(new PointerEvent("pointerdown",{...l,pointerId:1,isPrimary:!0,pointerType:"mouse"})),e.dispatchEvent(new MouseEvent("mousedown",l)),await f(80),e.dispatchEvent(new PointerEvent("pointerup",{...l,pointerId:1,isPrimary:!0,pointerType:"mouse"})),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l)),await f(50),e.click()}function zt(e){const t=e.getBoundingClientRect(),i=t.left+t.width/2,s=t.top+t.height/2,l={bubbles:!0,cancelable:!0,clientX:i,clientY:s};e.dispatchEvent(new PointerEvent("pointerenter",{...l,pointerId:1,isPrimary:!0,pointerType:"mouse"})),e.dispatchEvent(new MouseEvent("mouseenter",l)),e.dispatchEvent(new PointerEvent("pointerover",{...l,pointerId:1,isPrimary:!0,pointerType:"mouse"})),e.dispatchEvent(new MouseEvent("mouseover",l)),e.dispatchEvent(new PointerEvent("pointermove",{...l,pointerId:1,isPrimary:!0,pointerType:"mouse"})),e.dispatchEvent(new MouseEvent("mousemove",l))}function mn(e){const t=[],i=document.querySelectorAll("i, span[class*='icon'], span[class*='material'], span[class*='google-symbols'], [data-icon]");for(const s of i){if((s.textContent||"").trim()!==e)continue;let p=s,o=null,r=1/0;for(let a=0;a<20&&p&&(p=p.parentElement,!(!p||p===document.body));a++){if(et()){a>=3&&p.children.length>0&&!o&&(o=p);continue}const d=p.getBoundingClientRect();if(d.width>100&&d.height>80&&d.width<window.innerWidth*.6&&d.top>=-10&&d.bottom<=window.innerHeight+10){const m=d.width*d.height;m<r&&(o=p,r=m)}}o&&!t.includes(o)&&t.push(o)}return t.sort((s,l)=>{const p=s.getBoundingClientRect(),o=l.getBoundingClientRect();return p.left-o.left}),t}function fe(e=!1){const t=[],i=document.querySelectorAll("video");for(const o of i){let r=o.parentElement;for(let a=0;a<10&&r;a++){if(et()){if(a>=3&&r.children.length>0){t.push({el:r,left:0});break}r=r.parentElement;continue}const d=r.getBoundingClientRect();if(d.width>120&&d.height>80&&d.width<window.innerWidth*.7&&d.top>=-50&&d.left<window.innerWidth*.75){t.push({el:r,left:d.left});break}r=r.parentElement}}const s=document.querySelectorAll("i, span.material-symbols-outlined, span.google-symbols, .google-symbols");for(const o of s){const r=(o.textContent||"").trim();if(r==="play_arrow"||r==="play_circle"||r==="videocam"){let a=o.parentElement;for(let d=0;d<10&&a;d++){if(et()){if(d>=3&&a.children.length>0){t.push({el:a,left:0});break}a=a.parentElement;continue}const m=a.getBoundingClientRect();if(m.width>120&&m.height>80&&m.width<window.innerWidth*.7&&m.top>=-50&&m.left<window.innerWidth*.75){t.push({el:a,left:m.left});break}a=a.parentElement}}}const l=document.querySelectorAll("img");for(const o of l){const r=(o.alt||"").toLowerCase();if(r.includes("video")||r.includes("วิดีโอ")){let a=o.parentElement;for(let d=0;d<10&&a;d++){if(et()){if(d>=3&&a.children.length>0){t.push({el:a,left:0});break}a=a.parentElement;continue}const m=a.getBoundingClientRect();if(m.width>120&&m.height>80&&m.width<window.innerWidth*.7&&m.top>=-50&&m.left<window.innerWidth*.75){t.push({el:a,left:m.left});break}a=a.parentElement}}}const p=Array.from(new Set(t.map(o=>o.el))).map(o=>t.find(r=>r.el===o));if(p.sort((o,r)=>o.left-r.left),p.length>0){const o=p[0].el,r=o.getBoundingClientRect();return e||n(`🎬 พบการ์ดวิดีโอที่ (${r.left.toFixed(0)},${r.top.toFixed(0)}) ขนาด ${r.width.toFixed(0)}x${r.height.toFixed(0)}`),o}return e||n("🎬 ไม่พบการ์ดวิดีโอ"),null}function hn(){const e=mn("image");if(e.length>0){const i=e[0].getBoundingClientRect();return n(`🖼️ พบการ์ดรูปภาพ ${e.length} ใบ — ใบแรกที่ (${i.left.toFixed(0)},${i.top.toFixed(0)}) ขนาด ${i.width.toFixed(0)}x${i.height.toFixed(0)}`),e[0]}const t=document.querySelectorAll("canvas");for(const i of t){let s=i.parentElement;for(let l=0;l<10&&s;l++){if(et()){if(l>=3&&s.children.length>0)return n("🖼️ พบการ์ดรูปภาพจาก <canvas> (minimized mode)"),s;s=s.parentElement;continue}const p=s.getBoundingClientRect();if(p.width>100&&p.height>80&&p.width<window.innerWidth*.6)return n(`🖼️ พบการ์ดรูปภาพจาก <canvas> สำรองที่ (${p.left.toFixed(0)},${p.top.toFixed(0)})`),s;s=s.parentElement}}return n("🖼️ ไม่พบการ์ดรูปภาพ"),null}function bn(e,t){var r;const[i,s]=e.split(","),l=((r=i.match(/:(.*?);/))==null?void 0:r[1])||"image/png",p=atob(s),o=new Uint8Array(p.length);for(let a=0;a<p.length;a++)o[a]=p.charCodeAt(a);return new File([o],t,{type:l})}async function wn(e,t=1024,i=.8){try{if(e.length<5e5)return n(`🗜️ รูปเล็กพอ (${(e.length/1024).toFixed(0)} KB base64) — ไม่บีบอัด`),e;n(`🗜️ รูปใหญ่ (${(e.length/1024).toFixed(0)} KB base64) — กำลังบีบอัด...`);const s=new Image;await new Promise((m,h)=>{s.onload=()=>m(),s.onerror=()=>h(new Error("Image load failed")),s.src=e});let{width:p,height:o}=s;if(p>t||o>t){const m=t/Math.max(p,o);p=Math.round(p*m),o=Math.round(o*m)}const r=document.createElement("canvas");r.width=p,r.height=o;const a=r.getContext("2d");if(!a)return e;a.drawImage(s,0,0,p,o);const d=r.toDataURL("image/jpeg",i);return n(`🗜️ บีบอัดแล้ว: ${(e.length/1024).toFixed(0)} KB → ${(d.length/1024).toFixed(0)} KB (${p}x${o})`),r.width=0,r.height=0,d}catch(s){return M(`🗜️ บีบอัดล้มเหลว: ${s.message} — ใช้รูปต้นฉบับ`),e}}function xt(e){var l;const t=[],i=new WeakSet,s=["i.google-symbols","i[class*='google-symbols']",".material-symbols-outlined",".material-icons",".material-symbols-rounded",".material-symbols-sharp","i[class*='material']","span[class*='material']","i[class*='icon']","span[class*='icon']","[data-icon]","[class*='gm-icon']","[class*='gmat-icon']","i"];for(const p of s){for(const o of document.querySelectorAll(p))if(((l=o.textContent)==null?void 0:l.trim())===e){const r=o.closest("button");r&&!i.has(r)&&(i.add(r),t.push(r))}if(t.length>0)break}if(t.length===0)for(const p of document.querySelectorAll("button")){const o=(p.getAttribute("aria-label")||"").toLowerCase();(o===e.toLowerCase()||o.includes(e.toLowerCase()))&&(i.has(p)||(i.add(p),t.push(p)))}return t}function xn(){const e=["add","add_2","add_circle","add_circle_outline","attach_file","attach_file_add","attachment","note_add"];let t=[];for(const o of e)if(t=xt(o),t.length>0)break;if(t.length>0){let o=null,r=0;for(const a of t){const d=a.getBoundingClientRect();d.bottom>window.innerHeight*.6&&d.y>r&&(r=d.y,o=a)}if(o)return n(`พบปุ่ม "+" ของ Prompt Bar (icon) ที่ y=${r.toFixed(0)}`),o}n("ไม่พบปุ่มเพิ่มจากไอคอน — ลอง fallback ทั้งหมด");const i=["add","attach","upload","create","insert","plus","เพิ่ม","แนบ","อัปโหลด","สร้าง"];for(const o of document.querySelectorAll("button")){const r=(o.getAttribute("aria-label")||"").toLowerCase(),a=(o.getAttribute("title")||"").toLowerCase();if(i.some(d=>r.includes(d)||a.includes(d))){if(et())return n('พบปุ่ม "+" (aria/title) hidden mode'),o;const d=o.getBoundingClientRect();if(d.bottom>window.innerHeight*.6&&d.width<80&&d.height<80)return n(`พบปุ่ม "+" (aria="${r}" title="${a}") ที่ y=${d.y.toFixed(0)}`),o}}const s=document.querySelectorAll("button");for(const o of s){const r=(o.textContent||"").trim();if(r!=="+"&&r!=="add"&&r!=="Add")continue;if(et())return o;const a=o.getBoundingClientRect();if(a.bottom>window.innerHeight*.6&&a.width<80&&a.height<80)return n(`พบปุ่ม "+" (text="${r}") ที่ y=${a.y.toFixed(0)}`),o}const l=document.querySelector('[data-slate-editor="true"], [role="textbox"][contenteditable="true"]');if(l){const o=l.getBoundingClientRect();let r=null,a=1/0;for(const d of s){const m=d.getBoundingClientRect();if(m.width<10||m.height<10||m.width>100||m.height>100||Math.abs(m.top-o.top)>80)continue;const h=Math.abs(m.left-o.left)+Math.abs(m.top-o.top);h<a&&(a=h,r=d)}if(r)return n(`พบปุ่ม "+" (ใกล้ prompt bar, dist=${a.toFixed(0)})`),r}for(const o of s){const r=o.querySelector("svg");if(!r)continue;const a=r.querySelectorAll("path, line, polygon"),d=Array.from(a).map(m=>m.getAttribute("d")||"").join(" ");if(d.includes("M12")||d.includes("M11")||d.includes("M10")){if(et())return o;const m=o.getBoundingClientRect();if(m.bottom>window.innerHeight*.6&&m.width<80&&m.height<80)return n(`พบปุ่ม "+" (SVG) ที่ y=${m.y.toFixed(0)}`),o}}for(const o of s){const r=(o.getAttribute("aria-label")||"").toLowerCase(),a=(o.textContent||"").trim().toLowerCase();if(r.includes("add media")||r.includes("add")||r.includes("create")||a==="+"||a==="add"||a.includes("add media")){const d=o.getBoundingClientRect();if(d.width>0&&d.height>0)return n(`พบปุ่ม "+" (fallback toolbar, aria="${r}", text="${a.substring(0,30)}")`),o}}const p=[];for(const o of s){const r=o.getBoundingClientRect();if(r.bottom>window.innerHeight*.6&&r.width>0){const a=(o.textContent||"").trim().substring(0,30),d=o.getAttribute("aria-label")||"",m=(o.className||"").substring(0,40),h=o.querySelector("i, span[class*='icon'], svg")?"has-icon":"no-icon";p.push(`"${a}" aria="${d}" cls="${m}" ${h} y=${r.y.toFixed(0)}`)}}return M(`ไม่พบปุ่ม "+" — ปุ่มที่พบบริเวณล่าง (${p.length}): ${p.slice(0,5).join(" | ")}`),null}function ue(){for(const s of["arrow_forward","send","arrow_upward","navigate_next","arrow_right"]){const l=xt(s);let p=null,o=0;for(const r of l){const a=r.getBoundingClientRect();a.y>o&&(o=a.y,p=r)}if(p)return n(`พบปุ่ม Generate จากไอคอน "${s}" ที่ y=${o.toFixed(0)}`),p}const e=document.querySelectorAll("button");let t=null,i=0;for(const s of e){if(et())break;const l=s.getBoundingClientRect();if(l.bottom>window.innerHeight*.7&&l.right>window.innerWidth*.5){const p=Math.abs(l.width-l.height)<10&&l.width<60,o=l.y+l.x+(p?1e3:0);o>i&&(i=o,t=s)}}if(t)return n("พบปุ่ม Generate จากตำแหน่งขวาล่าง"),t;for(const s of e){const l=(s.getAttribute("aria-label")||"").toLowerCase();if(l.includes("generate")||l.includes("submit")||l.includes("send")||l.includes("สร้าง"))return s}return null}function Vt(){const e=document.querySelectorAll("textarea");for(const s of e)if(et()||s.getBoundingClientRect().bottom>window.innerHeight*.5)return s;const t=document.querySelectorAll('[contenteditable="true"]');for(const s of t)if(et()||s.getBoundingClientRect().bottom>window.innerHeight*.5)return s;const i=document.querySelectorAll("input[type='text'], input:not([type])");for(const s of i){const l=s.placeholder||"";if(l.includes("สร้าง")||l.includes("prompt")||l.includes("describe"))return s}return e.length>0?e[e.length-1]:null}async function qt(e,t){var i,s,l,p;e.focus(),await f(300),n("วางข้อความ: วิธี 1 — Slate beforeinput insertFromPaste");try{const o=new DataTransfer;o.setData("text/plain",t),o.setData("text/html",`<p>${t.replace(/\n/g,"<br>")}</p>`);const r=new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:"insertFromPaste",dataTransfer:o});e.dispatchEvent(r),n("วางข้อความ: ส่ง beforeinput insertFromPaste แล้ว");const a=new InputEvent("input",{bubbles:!0,inputType:"insertFromPaste",dataTransfer:o});e.dispatchEvent(a),await f(800);const d=(e.textContent||"").replace(/คุณต้องการสร้างอะไร|What do you want to create/gi,"").trim();if(d.length>20){n(`วางข้อความ: ✅ วิธี 1 สำเร็จ (${d.length} ตัวอักษร)`);return}n(`วางข้อความ: วิธี 1 — ไม่พบข้อความ (ได้ ${d.length} ตัวอักษร)`)}catch(o){n(`วางข้อความ: วิธี 1 ล้มเหลว: ${o.message}`)}n("วางข้อความ: วิธี 2 — Slate beforeinput insertText");try{e.focus(),await f(100);const o=new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:"insertText",data:t});e.dispatchEvent(o);const r=new InputEvent("input",{bubbles:!0,inputType:"insertText",data:t});e.dispatchEvent(r),await f(800);const a=(e.textContent||"").replace(/คุณต้องการสร้างอะไร|What do you want to create/gi,"").trim();if(a.length>20){n(`วางข้อความ: ✅ วิธี 2 สำเร็จ (${a.length} ตัวอักษร)`);return}n("วางข้อความ: วิธี 2 — ไม่พบข้อความ")}catch(o){n(`วางข้อความ: วิธี 2 ล้มเหลว: ${o.message}`)}n("วางข้อความ: วิธี 3 — ClipboardEvent paste");try{e.focus(),await f(200);const o=new DataTransfer;o.setData("text/plain",t),o.setData("text/html",`<p>${t.replace(/\n/g,"<br>")}</p>`);const r=new ClipboardEvent("paste",{bubbles:!0,cancelable:!0,clipboardData:o});e.dispatchEvent(r),await f(800);const a=(e.textContent||"").replace(/คุณต้องการสร้างอะไร|What do you want to create/gi,"").trim();if(a.length>20){n(`วางข้อความ: ✅ วิธี 3 สำเร็จ (${a.length} ตัวอักษร)`);return}n("วางข้อความ: วิธี 3 — ไม่พบข้อความ")}catch(o){n(`วางข้อความ: วิธี 3 ล้มเหลว: ${o.message}`)}n("วางข้อความ: วิธี 4 — navigator.clipboard + execCommand paste");try{if((i=navigator.clipboard)!=null&&i.writeText)await navigator.clipboard.writeText(t),n("วางข้อความ: คัดลอกไปคลิปบอร์ดผ่าน navigator.clipboard");else{const r=document.createElement("textarea");r.value=t,r.style.cssText="position:fixed;left:-9999px;top:-9999px;opacity:0",document.body.appendChild(r),r.focus(),r.select(),document.execCommand("copy"),document.body.removeChild(r),n("วางข้อความ: คัดลอกไปคลิปบอร์ดผ่าน execCommand")}e.focus(),await f(200),document.execCommand("paste"),await f(500);const o=(e.textContent||"").replace(/คุณต้องการสร้างอะไร|What do you want to create/gi,"").trim();if(o.length>20){n(`วางข้อความ: ✅ วิธี 4 สำเร็จ (${o.length} ตัวอักษร)`);return}}catch(o){n(`วางข้อความ: วิธี 4 ล้มเหลว: ${o.message}`)}n("วางข้อความ: วิธี 5 — React fiber Slate editor");try{const o=Object.keys(e).find(r=>r.startsWith("__reactFiber$")||r.startsWith("__reactInternalInstance$"));if(o){let r=e[o];for(let a=0;a<30&&r;a++){const d=r.memoizedProps,m=r.memoizedState;if((s=d==null?void 0:d.editor)!=null&&s.insertText){n("วางข้อความ: พบ Slate editor ผ่าน fiber props");const h=d.editor;h.selection,h.insertText(t),n("วางข้อความ: ✅ วิธี 5 — แทรกผ่าน editor.insertText");return}if((p=(l=m==null?void 0:m.memoizedState)==null?void 0:l.editor)!=null&&p.insertText){n("วางข้อความ: พบ Slate editor ผ่าน fiber state"),m.memoizedState.editor.insertText(t),n("วางข้อความ: ✅ วิธี 5 — แทรกผ่าน state editor");return}r=r.return}n("วางข้อความ: พบ Fiber แต่ไม่พบ Slate editor ใน tree")}else n("วางข้อความ: ไม่พบ React fiber บน element")}catch(o){n(`วางข้อความ: วิธี 5 ล้มเหลว: ${o.message}`)}n("วางข้อความ: ⚠️ ลองครบทั้ง 5 วิธีแล้ว — ตรวจสอบผลใน Console")}function Ut(){const e=new Set,t=document.querySelectorAll('img, canvas, video, [role="img"], [style*="background-image"], [class*="thumb"], [class*="preview"], [class*="upload"], [class*="attachment"]');for(const i of t){if(i.closest("#netflow-engine-overlay")||(i instanceof HTMLImageElement||i instanceof HTMLVideoElement)&&!i.src)continue;if(et()){e.add(i);continue}const s=i.getBoundingClientRect();if(!(i.offsetParent!==null||getComputedStyle(i).position==="fixed")||s.width<=0||s.height<=0)continue;const p=s.width>20&&s.width<220&&s.height>20&&s.height<220&&s.bottom>window.innerHeight*.55,o=s.width>40&&s.width<600&&s.height>40&&s.height<600&&s.bottom>window.innerHeight*.35&&s.top<window.innerHeight*.98;(p||o)&&e.add(i)}return e.size}async function Ge(e,t=5e3){var r;const i=Date.now(),s=["upload","upload_file","upload_2","cloud_upload","file_upload","add_photo_alternate","photo_library"],l=["upload image","อัปโหลดรูปภาพ","upload","อัปโหลด","upload file","add image","เพิ่มรูป","เพิ่มรูปภาพ"],p=new Set(["tab","tablist","tabpanel","navigation"]);for(;Date.now()-i<t;){for(const h of document.querySelectorAll("button")){if(h===e)continue;const v=h.querySelector("i");if(!v)continue;const B=(v.textContent||"").trim().toLowerCase();if(B==="upload"||B==="upload_file"||B==="cloud_upload"){const R=h.getBoundingClientRect();if(R.width>0&&R.height>0&&R.y>window.innerHeight*.4)return n(`🎯 พบปุ่ม Upload โดยตรง (icon="${B}" y=${R.y.toFixed(0)})`),h}}const a=[],d=e.getAttribute("aria-controls");if(d){const h=document.getElementById(d);h&&a.push(h)}const m=e.getAttribute("aria-owns");if(m){const h=document.getElementById(m);h&&a.push(h)}for(const h of["[data-radix-portal]","[data-radix-popper-content-wrapper]",'[role="dialog"]','[role="menu"]','[role="listbox"]',"[data-radix-menu-content]","[data-radix-dropdown-menu-content]","[data-radix-popover-content]",'[class*="popover"]','[class*="dropdown"]','[class*="menu-content"]','[class*="dialog"]'])for(const v of document.querySelectorAll(h))a.push(v);for(const h of document.querySelectorAll("[id]"))(h.id||"").match(/^radix-/)&&a.push(h);for(const h of a)for(const v of h.querySelectorAll("button, [role='menuitem'], [role='option'], li, div[tabindex], a")){if(v===e)continue;const B=(v.getAttribute("role")||"").toLowerCase();if(p.has(B))continue;const R=v.querySelector("i, span[class*='icon'], span[class*='material']"),S=((r=R==null?void 0:R.textContent)==null?void 0:r.trim().toLowerCase())||"";if(s.includes(S))return n(`พบปุ่ม Upload (icon="${S}")`),v;const c=(v.textContent||"").trim().toLowerCase(),C=Array.from(v.querySelectorAll("span, div, p")).map(D=>{var x;return((x=D.textContent)==null?void 0:x.trim().toLowerCase())||""});if(l.some(D=>c===D||C.some(x=>x===D))){if(c==="image"||c==="video"||c==="รูปภาพ"||c==="วิดีโอ")continue;return n(`พบปุ่ม Upload (text="${c.substring(0,40)}")`),v}const k=(v.getAttribute("aria-label")||"").toLowerCase();if(l.some(D=>k.includes(D)))return n(`พบปุ่ม Upload (aria="${k}")`),v}if(Date.now()-i>t/2)for(const h of document.querySelectorAll("button, [role='menuitem']")){if(h===e)continue;const v=(h.getAttribute("role")||"").toLowerCase();if(p.has(v))continue;const B=(h.textContent||"").trim().toLowerCase();if(B==="image"||B==="video"||B==="รูปภาพ"||B==="วิดีโอ")continue;const R=h.getBoundingClientRect();if(!(R.width===0||R.height===0||R.y<window.innerHeight*.4)&&l.some(S=>B===S||B.includes(S))&&B.length<50)return n(`พบปุ่ม Upload (global search, text="${B.substring(0,40)}")`),h}await f(500)}const o=[];for(const a of["[data-radix-portal]",'[role="dialog"]','[role="menu"]']){const d=document.querySelectorAll(a);if(d.length>0)for(const m of d){const h=m.querySelectorAll("button, [role='menuitem']");for(const v of h)o.push(`[${a}] "${(v.textContent||"").trim().substring(0,30)}"`)}}return M(`ไม่พบปุ่ม Upload — พบ elements ใน dialogs: ${o.slice(0,8).join(" | ")||"(ว่าง)"}`),null}async function yn(){document.querySelectorAll("[data-netflow-captured]").forEach(t=>t.removeAttribute("data-netflow-captured")),document.documentElement.removeAttribute("data-nf-block-active");const e=document.createElement("script");if(e.textContent=`(function(){
        if(window.__nfBlocked) return;
        window.__nfBlocked = true;
        window.__nfOrigClick = HTMLInputElement.prototype.click;
        window.__nfOrigShowPicker = HTMLInputElement.prototype.showPicker;
        HTMLInputElement.prototype.click = function(){
            if(this.type==='file'){
                this.setAttribute('data-netflow-captured','1');
                console.log('[Netflow] Captured file input via click() in MAIN world');
                return;
            }
            return window.__nfOrigClick.call(this);
        };
        if(typeof window.__nfOrigShowPicker==='function'){
            HTMLInputElement.prototype.showPicker=function(){
                if(this.type==='file'){
                    this.setAttribute('data-netflow-captured','1');
                    console.log('[Netflow] Captured file input via showPicker() in MAIN world');
                    return;
                }
                return window.__nfOrigShowPicker.call(this);
            };
        }
        document.documentElement.setAttribute('data-nf-block-active','1');
    })();`,document.documentElement.appendChild(e),e.remove(),document.documentElement.hasAttribute("data-nf-block-active")){n("🛡️ File dialog blocked in MAIN WORLD (inline script)");return}M("⚠️ Inline script blocked by CSP — using chrome.scripting fallback");try{await new Promise((t,i)=>{chrome.runtime.sendMessage({type:"BLOCK_FILE_DIALOG"},s=>{chrome.runtime.lastError?i(new Error(chrome.runtime.lastError.message)):t()})}),await f(200),document.documentElement.hasAttribute("data-nf-block-active")?n("🛡️ File dialog blocked in MAIN WORLD (chrome.scripting fallback)"):M("❌ Failed to block file dialog — both methods failed")}catch(t){M(`❌ chrome.scripting fallback failed: ${t.message}`)}}function vn(){const e=document.createElement("script");e.textContent=`(function(){
        if(!window.__nfBlocked) return;
        HTMLInputElement.prototype.click = window.__nfOrigClick;
        if(typeof window.__nfOrigShowPicker==='function'){
            HTMLInputElement.prototype.showPicker = window.__nfOrigShowPicker;
        }
        delete window.__nfBlocked;
        delete window.__nfOrigClick;
        delete window.__nfOrigShowPicker;
        document.documentElement.removeAttribute('data-nf-block-active');
    })();`,document.documentElement.appendChild(e),e.remove(),document.documentElement.hasAttribute("data-nf-block-active")&&chrome.runtime.sendMessage({type:"UNBLOCK_FILE_DIALOG"},()=>{}),document.querySelectorAll("[data-netflow-captured]").forEach(t=>t.removeAttribute("data-netflow-captured")),n("🛡️ File dialog UNBLOCKED in MAIN WORLD")}async function We(e,t){n(`── กำลังอัพโหลด ${t} ไปยัง Prompt Bar ──`);const i=await wn(e),s=bn(i,t);n(`ขนาดไฟล์: ${(s.size/1024).toFixed(1)} KB`);const l=Ut();n(`รูปย่อปัจจุบันใน Prompt Bar: ${l} รูป`),n("── ขั้นตอน 1: คลิกปุ่ม '+' (Create) ──"),await wt();const p=Vt();p&&(p.focus(),await f(500));let o=null;for(let a=0;a<15&&(o=xn(),!o);a++){if(await f(1e3),a%3===0){const d=Vt();d&&d.focus()}n(`⏳ รอปุ่ม '+' บน Prompt Bar... (${a+1}/15)`)}if(!o)return M("ไม่พบปุ่ม '+' บน Prompt Bar"),!1;o.click(),n("คลิกปุ่ม '+' (Create) ✅"),await f(1500),n("── ขั้นตอน 2: หาและคลิกปุ่ม 'Upload image' ──");const r=await Ge(o,5e3);if(!r){M("ไม่พบปุ่ม 'Upload image' ใน Dialog — ลอง pointer events สำหรับปุ่ม '+'");const a=o.getBoundingClientRect(),d=a.left+a.width/2,m=a.top+a.height/2,h={bubbles:!0,cancelable:!0,clientX:d,clientY:m,button:0};o.dispatchEvent(new PointerEvent("pointerdown",{...h,pointerId:1,isPrimary:!0,pointerType:"mouse"})),o.dispatchEvent(new MouseEvent("mousedown",h)),await f(80),o.dispatchEvent(new PointerEvent("pointerup",{...h,pointerId:1,isPrimary:!0,pointerType:"mouse"})),o.dispatchEvent(new MouseEvent("mouseup",h)),o.dispatchEvent(new MouseEvent("click",h)),await f(1500);const v=await Ge(o,3e3);return v?await je(v,s,t,l):(M("❌ ไม่พบปุ่ม Upload image หลังจากลองทั้ง 2 วิธี"),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),!1)}return await je(r,s,t,l)}async function je(e,t,i,s){var d;n("── ขั้นตอน 3: บล็อค file dialog + คลิก Upload + ฉีดไฟล์ ──"),await yn();try{document.querySelectorAll("[data-netflow-captured]").forEach(m=>m.removeAttribute("data-netflow-captured")),e.click(),n("คลิกปุ่ม 'Upload image' ✅"),await f(800)}finally{vn()}let l=document.querySelector('input[type="file"][data-netflow-captured]');if(l&&n(`🎯 พบ captured file input จาก main world: accept="${l.accept}"`),l||(l=$n()||document.querySelector('input[type="file"]')),!l)return M("ไม่พบ file input หลังคลิก Upload — ลอง direct drag-drop"),await En(t,s);const p=new DataTransfer;p.items.add(t),l.files=p.files,n(`ฉีดไฟล์ ${i} เข้า file input (${((d=l.files)==null?void 0:d.length)??0} ไฟล์)`);const o=l._valueTracker;o&&(o.setValue(""),n("รีเซ็ต React _valueTracker")),l.dispatchEvent(new Event("change",{bubbles:!0})),n("ส่ง change event ✅ (single event เพื่อป้องกันรูปซ้ำ)"),n("── ขั้นตอน 4: รอยืนยันรูปย่อ ──");const r=Date.now();let a=!1;for(;Date.now()-r<15e3;){const m=Ut();if(m>s)return n(`✅ สำเร็จ: รูปย่อเพิ่มจาก ${s} → ${m}`),!0;const h=document.querySelectorAll("span, div, p");for(const v of h){const B=(v.textContent||"").trim();if(/^\d{1,3}%$/.test(B)){a=!0,n(`กำลังอัพโหลด: ${B}`);break}}await f(1e3)}return a?(n(`✅ ตรวจพบการอัพโหลด ${i} แล้ว แม้ยังนับรูปย่อใหม่ไม่ชัด — ดำเนินการต่อ`),!0):(M(`❌ อัพโหลด ${i} ไม่สำเร็จ — ไม่พบรูปย่อภายใน 15 วินาที`),!1)}function $n(){const e=document.querySelectorAll('input[type="file"][accept*="image"]');if(e.length>0)return e[e.length-1];const t=document.querySelectorAll('input[type="file"]');return t.length>0?t[t.length-1]:null}async function En(e,t){n("── Fallback: drag-and-drop ลงบน workspace ──");const i=new DataTransfer;i.items.add(e);let s=null;const l=document.querySelectorAll('[class*="workspace"], [class*="drop"], [class*="media"], main, [role="main"]');for(const m of l){const h=m.getBoundingClientRect();if(h.width>200&&h.height>200){s=m;break}}s||(s=document.elementFromPoint(window.innerWidth/2,window.innerHeight/2)||document.body);const p=s.getBoundingClientRect(),o=p.left+p.width/2,r=p.top+p.height/2,a={bubbles:!0,cancelable:!0,clientX:o,clientY:r,dataTransfer:i};s.dispatchEvent(new DragEvent("dragenter",a)),await f(100),s.dispatchEvent(new DragEvent("dragover",a)),await f(100),s.dispatchEvent(new DragEvent("drop",a)),n(`ส่ง drag-drop ลง <${s.tagName}>`);const d=Date.now();for(;Date.now()-d<8e3;){if(Ut()>t)return n("✅ drag-drop สำเร็จ — พบรูปย่อใหม่"),!0;await f(1e3)}return M("❌ drag-drop ล้มเหลว — ไม่พบรูปย่อใหม่"),!1}async function kn(e,t){var k,D;n("=== ขั้น 0: ตั้งค่า Flow ===");let i=null;for(let x=0;x<10;x++){const I=document.querySelectorAll("button, div, span, [role='button']");for(const b of I){const y=(b.textContent||"").trim();if(!(y.length>80)&&!(y.includes("ดาวน์โหลด")||y.includes("Download")||y.includes("download"))&&!(y.length>30)&&(y.includes("Nano Banana")||y.includes("Imagen")||y.includes("วิดีโอ")||y.includes("รูปภาพ")||y.includes("Image")||y.includes("Video"))){const g=b.getBoundingClientRect();g.bottom>window.innerHeight*.7&&g.width>30&&g.height>10&&(!i||(b.textContent||"").length<(i.textContent||"").length)&&(i=b)}}if(i){n(`พบปุ่มตั้งค่าจากข้อความ: "${(i.textContent||"").substring(0,40).trim()}"`);break}const u=document.querySelectorAll("i.google-symbols, i[class*='google-symbols'], .material-symbols-outlined, .material-icons, .material-symbols-rounded, span[class*='material'], span[class*='icon'], i");for(const b of u){const y=((k=b.textContent)==null?void 0:k.trim())||"";if(y.includes("crop")||y==="aspect_ratio"||y==="photo_size_select_large"){const g=b.closest("button, div[role='button'], [role='button']")||b.parentElement;if(g){const E=g.getBoundingClientRect();if(E.bottom>window.innerHeight*.7&&E.width>0){i=g,n(`พบปุ่มตั้งค่าจากไอคอน: ${y}`);break}}}}if(i)break;for(const b of I){const y=(b.textContent||"").trim();if(!(y.length>40)&&/x[1-4]/.test(y)&&(y.includes("วิดีโอ")||y.includes("รูปภาพ")||y.includes("Video")||y.includes("Image"))){const g=b.getBoundingClientRect();if(g.bottom>window.innerHeight*.7&&g.width>30){i=b,n(`พบปุ่มตั้งค่าจาก x-count + mode text: "${y.substring(0,40)}"`);break}}}if(i)break;n(`⏳ รอปุ่มตั้งค่า... (${x+1}/10)`),await f(1e3)}if(!i)return M("ไม่พบปุ่มตั้งค่า (หมด 10 รอบ)"),!1;const s=["Video","Image","วิดีโอ","รูปภาพ","Nano Banana","Imagen"],l=x=>{const I=(x.textContent||"").trim();return I.length>40||I.includes("ดาวน์โหลด")||I.includes("Download")||I.includes("download")?!1:s.some(u=>I.includes(u))},p=[];p.push(i);const o=i.closest("button");o&&o!==i&&l(o)&&(p.unshift(o),n(`ปุ่มตั้งค่า: parent <button> "${(o.textContent||"").trim().substring(0,30)}"`));const r=i.closest('[role="button"]');r&&r!==i&&r!==o&&l(r)&&(p.unshift(r),n(`ปุ่มตั้งค่า: parent [role=button] "${(r.textContent||"").trim().substring(0,30)}"`));let a=i;for(let x=0;x<3&&a;x++)a=a.parentElement,a&&l(a)&&!p.includes(a)&&p.push(a);const d=()=>document.querySelectorAll('[data-radix-portal], [data-radix-popper-content-wrapper], [role="dialog"], [role="menu"], [role="listbox"]').length;let m=!1,h=p[0];for(const x of p){const I=d();n(`ลองคลิกตั้งค่า: <${x.tagName}> "${(x.textContent||"").trim().substring(0,30)}"`),await Q(x),await f(2500);const u=d(),b=!!document.querySelector('[role="tab"]');if(u>I||b){m=!0,h=x,n(`✅ Popover เปิดแล้ว (portals: ${I}→${u}, tabs: ${b})`);break}n(`❌ ไม่มี popover เปิด (portals: ${I}→${u}) — ลองตัวถัดไป`),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(500)}m||(n("⚠️ Popover ไม่เปิดจากการคลิก — ลองคลิกปุ่มตั้งค่าอีกครั้งพร้อมรอนานขึ้น (Mac)"),await Q(h),await f(5e3));let v=!1,B=null;for(let x=0;x<3&&!B;x++){x>0&&(n(`⏳ ลองหาแท็บ Image อีกครั้ง (${x+1}/3)...`),await Q(h),await f(2e3));const I=document.querySelectorAll('.flow_tab_slider_trigger[role="tab"], [class*="tab_slider_trigger"][role="tab"]');for(const u of I){const b=u.getAttribute("aria-controls")||"",y=u.id||"";if(b.toUpperCase().includes("IMAGE")||y.toUpperCase().includes("IMAGE")){B=u,n(`พบแท็บ Image ผ่าน flow_tab_slider_trigger (aria-controls: ${b})`);break}}if(!B)for(const u of document.querySelectorAll('[role="tab"]')){const b=u.id||"";if(b.toUpperCase().includes("IMAGE")){B=u,n(`พบแท็บ Image ผ่าน id: ${b}`);break}}if(!B)for(const u of document.querySelectorAll('[role="tab"]')){const b=u.getAttribute("aria-label")||((D=u.textContent)==null?void 0:D.trim())||"";if(b.toLowerCase().includes("image")||b.includes("รูปภาพ")){B=u,n(`พบแท็บ Image ผ่าน accessible name: "${b.substring(0,30)}"`);break}}if(!B)for(const u of document.querySelectorAll("button, div, span, [role='menuitem'], [role='option'], [role='tab'], [role='button']")){const b=(u.textContent||"").trim();if(!(b.length>30)&&(b==="Image"||b.endsWith("Image")||b==="รูปภาพ"||b==="ภาพ"||b.includes("รูปภาพ"))&&!b.includes("Video")&&!b.includes("วิดีโอ")){const y=u.getBoundingClientRect();if(y.width>0&&y.height>0){B=u,n(`พบแท็บ Image ผ่านข้อความ: "${b}"`);break}}}if(!B)for(const u of document.querySelectorAll('[data-radix-portal], [data-radix-popper-content-wrapper], [role="dialog"], [role="menu"]')){for(const b of u.querySelectorAll('button, [role="tab"]')){const y=(b.textContent||"").trim().toLowerCase();if((y==="image"||y.includes("image"))&&!y.includes("video")){B=b,n(`พบแท็บ Image ใน Radix portal: "${y}"`);break}}if(B)break}B||await f(1e3)}if(B){const x=B.getAttribute("data-state")||"",I=B.getAttribute("aria-selected")||"";x==="active"||I==="true"?(v=!0,n("แท็บ Image เปิดอยู่แล้ว — ไม่ต้องคลิก")):(await Q(B),v=!0,n("✅ คลิกแท็บ Image — สลับเป็นโหมดรูปภาพแล้ว"),await f(400))}if(!v&&!B){n("⚠️ ลองสลับโหมดด้วยวิธีตรง..."),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(500);const x=document.querySelectorAll("button, div, span, [role='button'], [role='tab']"),I=[];for(const u of x){const b=(u.textContent||"").trim();if(b.length>40||!b.includes("Video")&&!b.includes("วิดีโอ"))continue;const y=u.getBoundingClientRect();!et()&&(y.bottom<window.innerHeight*.7||y.width<10||y.height<8)||I.push(u)}I.sort((u,b)=>(u.textContent||"").length-(b.textContent||"").length);for(const u of I){n(`Fallback 6: คลิก "${(u.textContent||"").trim().substring(0,30)}" <${u.tagName}>`);const b=[u],y=u.closest("button, [role='button']");y&&y!==u&&b.push(y),u.parentElement&&b.push(u.parentElement);for(const g of b){await Q(g),await f(2500);const E=document.querySelectorAll('[role="option"], [role="menuitem"], [role="tab"], [role="radio"], button, div, span');for(const w of E){const $=(w.textContent||"").trim();if(!($.length>20)&&($==="Image"||$==="รูปภาพ"||$==="ภาพ"||$.endsWith("Image"))&&!$.includes("Video")&&!$.includes("วิดีโอ")&&(w.getBoundingClientRect().width>0||et())){await Q(w),v=!0,n(`✅ สลับเป็น Image ผ่าน Fallback 6: "${$}"`),await f(500);break}}if(v)break;document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(300)}if(v)break}}v||M("⚠️ ไม่พบปุ่มโหมด Image — อาจอยู่ในโหมดนี้แล้ว หรือต้องสลับด้วยตนเอง");const R=e==="horizontal"?"LANDSCAPE":"PORTRAIT",S=[`button.flow_tab_slider_trigger[aria-controls*="${R}"]`,`button[role='tab'][aria-controls*="${R}"]`,`[aria-controls*="${R}"]`];let c=null;for(const x of S){const I=document.querySelector(x);if(I){c=I;break}}if(c){const x=c.getBoundingClientRect(),I={bubbles:!0,cancelable:!0,clientX:x.left+x.width/2,clientY:x.top+x.height/2,button:0};c.dispatchEvent(new PointerEvent("pointerdown",{...I,pointerId:1,isPrimary:!0,pointerType:"mouse"})),await f(80),c.dispatchEvent(new PointerEvent("pointerup",{...I,pointerId:1,isPrimary:!0,pointerType:"mouse"})),c.dispatchEvent(new MouseEvent("mouseup",I)),c.dispatchEvent(new MouseEvent("click",I)),n(`เลือกทิศทาง: ${e==="horizontal"?"16:9 (Landscape)":"9:16 (Portrait)"}`),await f(400)}else M(`⚠️ ไม่พบปุ่มเลือกทิศทาง (${R})`);const C=`x${t}`;for(const x of document.querySelectorAll("button, div, span, [role='tab'], [role='option'], [role='button']")){const I=(x.textContent||"").trim();if(!(I.length>10)&&(I===C||I===`${t}`)){const u=x.getBoundingClientRect(),b={bubbles:!0,cancelable:!0,clientX:u.left+u.width/2,clientY:u.top+u.height/2,button:0};x.dispatchEvent(new PointerEvent("pointerdown",{...b,pointerId:1,isPrimary:!0,pointerType:"mouse"})),x.dispatchEvent(new MouseEvent("mousedown",b)),await f(80),x.dispatchEvent(new PointerEvent("pointerup",{...b,pointerId:1,isPrimary:!0,pointerType:"mouse"})),x.dispatchEvent(new MouseEvent("mouseup",b)),x.dispatchEvent(new MouseEvent("click",b)),n(`เลือกจำนวน: ${C}`),await f(400);break}}return await f(300),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(300),await Q(h),n("ปิดหน้าตั้งค่าแล้ว"),await f(600),!0}async function Cn(e){const t=e==="quality"?"Veo 3.1 - Quality":"Veo 3.1 - Fast",i=e==="quality"?"Quality":"Fast",s=e==="quality"?"Fast":"Quality",l=e==="quality"?"คุณภาพ":"เร็ว",p=e==="quality"?"เร็ว":"คุณภาพ";n(`=== เลือกคุณภาพ Veo: ${t} (${l}) ===`);let o=null;const r=Date.now()+1e4;for(;!o&&Date.now()<r;){const S=document.querySelectorAll("button, [role='button'], [role='combobox'], [aria-haspopup], div[class*='dropdown'], [class*='select'], [class*='picker']");for(const c of S){const C=(c.textContent||"").trim();if(!(C.length>80)&&(C.includes("Veo")||C.includes("veo"))&&(c.hasAttribute("aria-haspopup")||c.hasAttribute("aria-expanded")||c.getAttribute("role")==="combobox"||C.includes("arrow_drop_down")||c.querySelector("svg"))){o=c,n(`พบปุ่ม Veo dropdown (Strategy A): "${C.substring(0,50).trim()}"`);break}}if(!o)for(const c of S){const C=(c.textContent||"").trim();if(!(C.length>80)&&(C.includes("Veo")||C.includes("veo"))){const k=c.getBoundingClientRect();if(k.width>0&&k.height>0){o=c,n(`พบปุ่ม Veo dropdown (Strategy B): "${C.substring(0,50).trim()}"`);break}}}if(!o)for(const c of S){const C=(c.textContent||"").trim();if(!(C.length>50)&&(C.includes("Fast")||C.includes("Quality")||C.includes("เร็ว")||C.includes("คุณภาพ"))&&(c.hasAttribute("aria-haspopup")||c.hasAttribute("aria-expanded")||c.querySelector("svg"))){o=c,n(`พบปุ่ม dropdown จากคำว่า Fast/Quality/TH (Strategy C): "${C.substring(0,50).trim()}"`);break}}if(!o){const c=document.querySelectorAll("div, span, button, [role='button']");for(const C of c){const k=(C.textContent||"").trim();if(k==="Veo 3.1 - Fast"||k==="Veo 3.1 - Quality"||k==="Fast"||k==="Quality"||k==="Veo 3.1 - เร็ว"||k==="Veo 3.1 - คุณภาพสูง"||k==="Veo 3.1 - คุณภาพ"||k==="Veo 2 - Fast"||k==="Veo 2 - Quality"){const D=C.getBoundingClientRect();if(D.width>0&&D.height>0){o=C,n(`พบปุ่มโดยข้อความเป๊ะๆ (Strategy D): "${k}"`);break}}}}if(!o){const c=document.querySelectorAll("button, [role='button'], div[tabindex], span[tabindex]");for(const C of c){const k=(C.textContent||"").trim();if(!(k.length>60)&&(k.includes("3.1")||k.includes("model")||k.includes("โมเดล"))){const D=C.getBoundingClientRect();if(D.bottom>window.innerHeight*.4&&D.width>0&&D.height>0){o=C,n(`พบปุ่ม model selector (Strategy E): "${k.substring(0,50).trim()}"`);break}}}}o||await f(1e3)}if(!o)return M("ไม่พบปุ่ม Veo quality dropdown หลังรอ 10 วินาที — ข้ามขั้นตอน (ใช้ค่าเดิม)"),!0;const a=(o.textContent||"").trim();if(a.includes(t)||a.includes(i)&&!a.includes(s)||a.includes(l)&&!a.includes(p))return n(`✅ Veo quality เป็น "${a}" อยู่แล้ว — ไม่ต้องเปลี่ยน`),!0;const d=o.getBoundingClientRect(),m=d.left+d.width/2,h=d.top+d.height/2,v={bubbles:!0,cancelable:!0,clientX:m,clientY:h,button:0};o.dispatchEvent(new PointerEvent("pointerdown",{...v,pointerId:1,isPrimary:!0,pointerType:"mouse"})),o.dispatchEvent(new MouseEvent("mousedown",v)),await f(80),o.dispatchEvent(new PointerEvent("pointerup",{...v,pointerId:1,isPrimary:!0,pointerType:"mouse"})),o.dispatchEvent(new MouseEvent("mouseup",v)),o.dispatchEvent(new MouseEvent("click",v)),n("คลิกเปิด Veo quality dropdown"),await f(1e3);let B=!1;const R=document.querySelectorAll("button, [role='menuitem'], [role='option'], [role='listitem'], li, div[role='button']");for(const S of R){const c=(S.textContent||"").trim();if((c===t||c===i||c.includes(t)||c.includes(l))&&!c.includes("arrow_drop_down")){const k=S.getBoundingClientRect();if(k.width>0&&k.height>0){const D=k.left+k.width/2,x=k.top+k.height/2,I={bubbles:!0,cancelable:!0,clientX:D,clientY:x,button:0};S.dispatchEvent(new PointerEvent("pointerdown",{...I,pointerId:1,isPrimary:!0,pointerType:"mouse"})),S.dispatchEvent(new MouseEvent("mousedown",I)),await f(80),S.dispatchEvent(new PointerEvent("pointerup",{...I,pointerId:1,isPrimary:!0,pointerType:"mouse"})),S.dispatchEvent(new MouseEvent("mouseup",I)),S.dispatchEvent(new MouseEvent("click",I)),n(`✅ เลือก "${c}" สำเร็จ`),B=!0;break}}}return B?(await f(600),!0):(M(`ไม่พบตัวเลือก "${t}" หรือ "${l}" ใน dropdown`),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(300),document.body.click(),!1)}async function Tn(e){var k,D,x,I;try{console.clear(),console.log("%c[Netflow AI] 🚀 Automation started — console cleared","color:#00e676;font-weight:bold;font-size:14px"),sessionStorage.removeItem("netflow_last_run"),sessionStorage.setItem("netflow_last_run",new Date().toISOString())}catch{}const t=navigator.userAgent,i=t.match(/Chrome\/(\d+\.\d+\.\d+\.\d+)/),s=i?i[1]:"unknown",l=Y?"macOS":de?"Windows":/Linux/i.test(t)?"Linux":/CrOS/i.test(t)?"ChromeOS":"Unknown",p=Y?((D=(k=t.match(/Mac OS X ([0-9_]+)/))==null?void 0:k[1])==null?void 0:D.replace(/_/g,"."))||"":de&&((x=t.match(/Windows NT ([0-9.]+)/))==null?void 0:x[1])||"",o=navigator.language||"unknown",r=`${window.innerWidth}x${window.innerHeight}`;n("══════════════════════════════════════════"),n(`🖥️ ระบบ: ${l} ${p} | Chrome ${s}`),n(`🌐 ภาษา: ${o} | หน้าจอ: ${r} | แพลตฟอร์ม: ${ze}`),n("══════════════════════════════════════════");try{Wt(e.theme)}catch{}try{te(e.sceneCount||1)}catch(u){console.warn("Overlay show error:",u)}const a=[],d=[];if(e.needsNewProject){try{P("open-flow","done"),P("new-project","active"),n("=== สร้างโปรเจคใหม่ ===");let u=null;for(let b=0;b<15;b++){const y=document.querySelectorAll("button, [role='button']");for(const g of y){const E=(g.textContent||"").trim().toLowerCase();if(E.includes("new project")||E.includes("สร้างโปรเจค")||E.includes("โปรเจกต์ใหม่")){u=g;break}}if(!u){const g=document.querySelectorAll("i.google-symbols, i[class*='google-symbols'], i[class*='material'], span[class*='material'], span[class*='icon'], span[class*='google-symbols'], i");for(const E of g)if((E.textContent||"").trim()==="add_2"){const w=E.closest("button");if(w){u=w;break}}if(!u){const E=xt("add_2");E.length>0&&(u=E[0])}}if(u)break;n(`⏳ รอปุ่ม New Project... (${b+1}/15)`),await f(1e3)}if(u){n(`✅ พบปุ่ม New Project: "${(u.textContent||"").trim().substring(0,30)}"`),await Q(u),await f(500),await Q(u),await f(2e3);let b=!1;for(let y=0;y<30;y++){const g=window.location.pathname.includes("/project/"),E=!!document.querySelector('[data-slate-editor="true"]');if(g&&E){n("✅ ตรวจพบหน้า Workspace (Project URL + Slate Editor)"),await f(2e3),b=!0;break}else if(E&&!window.location.pathname.endsWith("/")){n("✅ ตรวจพบหน้า Workspace (Slate Editor)"),await f(2e3),b=!0;break}await f(500)}n(b?"✅ Workspace พร้อมแล้ว":"⚠️ Workspace อาจยังไม่โหลดเสร็จ — ดำเนินการต่อ"),P("new-project","done"),a.push("✅ New Project")}else M("ไม่พบปุ่ม New Project — อาจอยู่ใน workspace แล้ว ดำเนินการต่อ"),P("new-project","skipped"),a.push("⚠️ New Project (skipped)")}catch(u){M(`New Project error: ${u.message}`),P("new-project","error"),a.push("⚠️ New Project")}await f(3e3)}else{try{P("open-flow","skipped")}catch{}try{P("new-project","skipped")}catch{}await f(3e3)}try{P("settings","active");const u=e.orientation||"vertical",b=e.outputCount||1,y=await kn(u,b);a.push(y?"✅ Settings":"⚠️ Settings"),P("settings",y?"done":"error")}catch(u){M(`ตั้งค่าผิดพลาด: ${u.message}`),a.push("⚠️ Settings"),P("settings","error")}try{const u=e.veoQuality||"fast";await Cn(u)?(a.push(`✅ Veo ${u}`),n(`✅ Veo quality: ${u}`)):(a.push("⚠️ Veo quality"),M("ไม่สามารถเลือก Veo quality ได้ — ใช้ค่าเดิม"))}catch(u){M(`Veo quality error: ${u.message}`),a.push("⚠️ Veo quality")}document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(300),document.body.click(),await f(500),n("=== ขั้น 1: อัพโหลดรูปอ้างอิง ===");const m=()=>{const u=document.querySelectorAll("span, div, p, label");for(const b of u){const y=(b.textContent||"").trim();if(/^\d{1,3}%$/.test(y)){if(y==="100%")return null;const g=b.getBoundingClientRect();if(g.width>0&&g.height>0&&g.top>0&&g.top<window.innerHeight)return y}}return null},h=async u=>{n(`รอการอัพโหลด ${u} เสร็จ...`),await f(2e3);const b=Date.now(),y=6e4;let g="",E=Date.now();const w=15e3;for(;Date.now()-b<y;){const $=m();if($){if($!==g)g=$,E=Date.now(),n(`กำลังอัพโหลด: ${$} — รอ...`);else if(Date.now()-E>w){n(`✅ อัพโหลด ${u} — % ค้างที่ ${$} นาน ${w/1e3} วินาที ถือว่าเสร็จ`),await f(1e3);return}await f(1500)}else{n(`✅ อัพโหลด ${u} เสร็จ — ไม่พบตัวบอก %`),await f(1e3);return}}M(`⚠️ อัพโหลด ${u} หมดเวลาหลัง ${y/1e3} วินาที — ดำเนินการต่อ`)};if(e.characterImage){P("upload-char","active");try{const u=await We(e.characterImage,"character.png");a.push(u?"✅ ตัวละคร":"⚠️ ตัวละคร"),u||d.push("character upload failed"),P("upload-char",u?"done":"error")}catch(u){M(`อัพโหลดตัวละครผิดพลาด: ${u.message}`),a.push("❌ ตัวละคร"),d.push("character upload error"),P("upload-char","error")}await h("character"),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(500)}else _t("upload-char");if(e.productImage){P("upload-prod","active");try{const u=await We(e.productImage,"product.png");a.push(u?"✅ สินค้า":"⚠️ สินค้า"),u||d.push("product upload failed"),P("upload-prod",u?"done":"error")}catch(u){M(`อัพโหลดสินค้าผิดพลาด: ${u.message}`),a.push("❌ สินค้า"),d.push("product upload error"),P("upload-prod","error")}await h("product"),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(500)}else _t("upload-prod");n("ปิด dialog ที่เปิดอยู่..."),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(800),document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:!0})),await f(800);const v=m();v&&(n(`⚠️ อัพโหลดยังแสดง ${v} — รอเพิ่มเติม...`),await h("final")),n("อัพโหลดทั้งหมดเสร็จ — ไปต่อที่ Prompt"),await f(1e3);const B=(e.characterImage?1:0)+(e.productImage?1:0);if(B>0){let u=Ut();u<B&&(n(`⏳ เห็นรูปย่อแค่ ${u}/${B} — รอ 3 วินาที...`),await f(3e3),u=Ut()),u>=B?n(`✅ ยืนยันรูปย่ออ้างอิง: ${u}/${B}`):M(`⚠️ คาดว่าจะมี ${B} รูปย่อ แต่พบ ${u} — ดำเนินการต่อ`)}if(Ct()){n("⛔ ผู้ใช้สั่งหยุด — ยกเลิกก่อนวาง Prompt"),d.push("stopped by user");try{Ot(3e3)}catch{}return{success:!1,message:"⛔ หยุดโดยผู้ใช้",step:"stopped"}}n("=== ขั้น 2: วาง Image Prompt ==="),P("img-prompt","active"),await f(1e3);const R=Vt();R?(await qt(R,e.imagePrompt),n(`วาง Prompt แล้ว (${e.imagePrompt.length} ตัวอักษร)`),a.push("✅ Prompt"),P("img-prompt","done")):(M("ไม่พบช่องป้อนข้อความ Prompt"),a.push("❌ Prompt"),d.push("prompt input not found"),P("img-prompt","error")),await f(800);const S=new Set;document.querySelectorAll("img").forEach(u=>{u.src&&S.add(u.src)}),n(`บันทึกรูปเดิม: ${S.size} รูปก่อน Generate`),n("=== ขั้น 3: คลิก Generate → ==="),P("img-generate","active"),await f(500);const c=ue();if(c){const u=c.getBoundingClientRect(),b=u.left+u.width/2,y=u.top+u.height/2,g={bubbles:!0,cancelable:!0,clientX:b,clientY:y,button:0};c.dispatchEvent(new PointerEvent("pointerdown",{...g,pointerId:1,isPrimary:!0,pointerType:"mouse"})),c.dispatchEvent(new MouseEvent("mousedown",g)),await f(80),c.dispatchEvent(new PointerEvent("pointerup",{...g,pointerId:1,isPrimary:!0,pointerType:"mouse"})),c.dispatchEvent(new MouseEvent("mouseup",g)),c.dispatchEvent(new MouseEvent("click",g)),n("ส่งชุดคลิกเต็มรูปแบบบนปุ่ม Generate แล้ว"),a.push("✅ Generate"),await f(500),c.dispatchEvent(new PointerEvent("pointerdown",{...g,pointerId:1,isPrimary:!0,pointerType:"mouse"})),c.dispatchEvent(new MouseEvent("mousedown",g)),await f(80),c.dispatchEvent(new PointerEvent("pointerup",{...g,pointerId:1,isPrimary:!0,pointerType:"mouse"})),c.dispatchEvent(new MouseEvent("mouseup",g)),c.dispatchEvent(new MouseEvent("click",g)),n("ส่งคลิกซ้ำเพื่อความปลอดภัยบนปุ่ม Generate"),P("img-generate","done")}else M("ไม่พบปุ่ม → Generate"),a.push("❌ Generate"),d.push("generate button not found"),P("img-generate","error");n("=== ขั้น 4: รอรูปที่สร้าง + ทำเป็นวิดีโอ ==="),P("img-wait","active");try{n("รอ 15 วินาทีเพื่อเริ่มการสร้าง..."),await f(15e3);const u=()=>{const w=document.querySelectorAll("div, span, p, label, strong, small");for(const $ of w){if($.closest("#netflow-engine-overlay"))continue;const O=($.textContent||"").trim();if(O.length>10)continue;const T=O.match(/(\d{1,3})\s*%/);if(!T)continue;const L=parseInt(T[1],10);if(L<1||L>100)continue;if(et())return L;const N=$.getBoundingClientRect();if(!(N.width===0||N.width>150)&&!(N.top<0||N.top>window.innerHeight))return L}return null};n("ค้นหารูปที่สร้างใหม่ (ไม่ใช่รูปเดิม)...");let b=null,y=-1,g=0;const E=Date.now();for(;!b&&Date.now()-E<18e4;){const w=document.querySelectorAll("img");for(const $ of w){if(S.has($.src)||!($.alt||"").toLowerCase().includes("generated"))continue;if(et()?$.naturalWidth>120&&$.naturalHeight>120:(()=>{const L=$.getBoundingClientRect();return L.width>120&&L.height>120&&L.top>0&&L.top<window.innerHeight*.85})()){const L=$.closest("div");if(L){b=L,n(`พบรูป AI จาก alt="${$.alt}": ${$.src.substring(0,80)}...${et()?" (hidden-mode)":""}`);break}}}if(!b)for(const $ of w){if(S.has($.src))continue;const O=$.closest("div"),T=(O==null?void 0:O.textContent)||"";if(T.includes("product.png")||T.includes("character.png")||T.includes(".png")||T.includes(".jpg"))continue;if(et()?$.naturalWidth>120&&$.naturalHeight>120:(()=>{const N=$.getBoundingClientRect();return N.width>120&&N.height>120&&N.top>0&&N.top<window.innerHeight*.85})()){const N=$.closest("div");if(N){b=N,n(`พบรูปใหม่ (สำรอง): ${$.src.substring(0,80)}...${et()?" (hidden-mode)":""}`);break}}}if(!b){if(Ct()){n("⛔ ผู้ใช้สั่งหยุดระหว่างรอรูป");break}const $=g>0?Date.now()-g:1/0;if(y<20||$>3e4){const T=He();if(T){M(`❌ สร้างรูปล้มเหลว: ${T}`),d.push(`image gen failed: ${T}`),P("img-wait","error");break}}const O=u();if(O!==null)O!==y&&(n(`🖼️ ความคืบหน้ารูปภาพ: ${O}%`),y=O,P("img-wait","active",O)),g=Date.now();else if(y>30){const T=Math.floor((Date.now()-g)/1e3);T>=3&&n(`🖼️ % หายที่ ${y}% — รูปน่าจะเสร็จแล้ว`),document.hidden&&T>=5&&y>50&&(n("🍎 Tab ซ่อน + รูปน่าจะเสร็จ → เปิด tab เต็มเพื่อตรวจหารูป"),await wt(),await f(3e3))}document.hidden&&y>0&&Date.now()-g>1e4&&await Tt(),document.hidden&&y<1&&Date.now()-E>3e4&&await Tt(),await f(3e3)}}if(!b)M("หมดเวลารอรูปที่สร้าง"),a.push("⚠️ Wait Image"),P("img-wait","error");else{n("พบรูปที่สร้างแล้ว"),a.push("✅ Image Found"),P("img-wait","done",100),await wt();const w=b.getBoundingClientRect(),$=w.left+w.width/2,O=w.top+w.height/2,T={bubbles:!0,cancelable:!0,clientX:$,clientY:O};b.dispatchEvent(new PointerEvent("pointerenter",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),b.dispatchEvent(new MouseEvent("mouseenter",T)),b.dispatchEvent(new PointerEvent("pointerover",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),b.dispatchEvent(new MouseEvent("mouseover",T)),b.dispatchEvent(new PointerEvent("pointermove",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),b.dispatchEvent(new MouseEvent("mousemove",T)),n("ส่งเหตุการณ์ hover บนรูปแล้ว"),await f(1500);let L=null;for(const N of["more_vert","more_horiz","more"]){const j=xt(N);for(const A of j){const _=A.getBoundingClientRect();if(_.top>=w.top-20&&_.top<=w.bottom&&_.right>=w.right-150&&_.right<=w.right+20){L=A;break}}if(L)break}if(!L){const N=document.querySelectorAll("button");for(const j of N){const A=j.getBoundingClientRect();if(A.width<50&&A.height<50&&A.top>=w.top-10&&A.top<=w.top+60&&A.left>=w.right-80){const _=j.querySelectorAll("i, span[class*='icon'], span[class*='material']");for(const V of _)if((((I=V.textContent)==null?void 0:I.trim())||"").includes("more")){L=j;break}if(L)break;const z=j.getAttribute("aria-label")||"";if(z.includes("เพิ่มเติม")||z.includes("more")){L=j;break}}}}if(!L)M("ไม่พบปุ่ม 3 จุดบนรูปที่สร้าง"),a.push("⚠️ 3-dots");else{const N=L.getBoundingClientRect(),j=N.left+N.width/2,A=N.top+N.height/2,_={bubbles:!0,cancelable:!0,clientX:j,clientY:A,button:0};L.dispatchEvent(new PointerEvent("pointerdown",{..._,pointerId:1,isPrimary:!0,pointerType:"mouse"})),L.dispatchEvent(new MouseEvent("mousedown",_)),await f(80),L.dispatchEvent(new PointerEvent("pointerup",{..._,pointerId:1,isPrimary:!0,pointerType:"mouse"})),L.dispatchEvent(new MouseEvent("mouseup",_)),L.dispatchEvent(new MouseEvent("click",_)),n("คลิกปุ่ม 3 จุดแล้ว"),await f(1500);let z=null;const V=document.querySelectorAll("button, [role='menuitem'], [role='option'], li, div[role='button']");for(const U of V){const F=(U.textContent||"").trim();if(F.includes("ทำให้เป็นภาพเคลื่อนไหว")||F.includes("Animate")||F.includes("animate")){z=U;break}}if(!z)M("ไม่พบเมนู 'ทำให้เป็นภาพเคลื่อนไหว'"),a.push("⚠️ Animate");else{const U=z.getBoundingClientRect(),F=U.left+U.width/2,K=U.top+U.height/2,W={bubbles:!0,cancelable:!0,clientX:F,clientY:K,button:0};z.dispatchEvent(new PointerEvent("pointerdown",{...W,pointerId:1,isPrimary:!0,pointerType:"mouse"})),z.dispatchEvent(new MouseEvent("mousedown",W)),await f(80),z.dispatchEvent(new PointerEvent("pointerup",{...W,pointerId:1,isPrimary:!0,pointerType:"mouse"})),z.dispatchEvent(new MouseEvent("mouseup",W)),z.dispatchEvent(new MouseEvent("click",W)),n("✅ คลิก 'ทำให้เป็นภาพเคลื่อนไหว' — สลับเป็นโหมดวิดีโอแล้ว"),a.push("✅ Animate"),P("animate","done"),await f(3e3)}}}}catch(u){M(`ขั้น 4 ผิดพลาด: ${u.message}`),a.push("⚠️ Animate")}if(Ct()){n("⛔ ผู้ใช้สั่งหยุด — ยกเลิกก่อนขั้นวิดีโอ"),d.push("stopped by user");try{Ot(3e3)}catch{}return{success:!1,message:"⛔ หยุดโดยผู้ใช้",step:"stopped"}}if(e.videoPrompt){n("=== ขั้น 5: วาง Video Prompt + สร้างวิดีโอ ==="),P("vid-prompt","active");try{n("รอ UI โหมดวิดีโอ..."),await f(3e3);let u=!1;const b=document.querySelectorAll("button, span, div");for(const w of b){const $=(w.textContent||"").trim(),O=w.getBoundingClientRect();if(($==="วิดีโอ"||$==="Video"||$.includes("วิดีโอ"))&&O.bottom>window.innerHeight*.7){u=!0,n("ยืนยัน: อยู่ในโหมดวิดีโอแล้ว");break}}u||n("ไม่พบตัวบอกโหมดวิดีโอ — ดำเนินการต่อ (อาจอยู่ในโหมดวิดีโอหลัง Animate)");let y=!1;if(document.hidden){n("🔄 Tab ซ่อนอยู่ — สลับมาค้างเพื่อวาง prompt + กด Generate");try{await new Promise($=>chrome.runtime.sendMessage({type:"FOCUS_TAB"},()=>$())),y=!0;const w=Date.now();for(;document.hidden&&Date.now()-w<5e3;)await f(200);document.hidden?n("⚠️ Tab ยังซ่อนอยู่หลัง FOCUS_TAB 5 วิ — ลองวางต่อ"):(n("✅ Tab กลับมาแสดงผลแล้ว — รอ DOM render 3 วิ"),await f(3e3))}catch{n("⚠️ FOCUS_TAB ล้มเหลว — ลองวางต่อ")}}await f(1e3);let g=!1;for(let w=1;w<=5&&!g;w++){if(w>1&&document.hidden){n(`🔄 Retry ${w}: Tab ซ่อน — ดึง Chrome ขึ้นมาอีกครั้ง`);try{await new Promise(L=>chrome.runtime.sendMessage({type:"FOCUS_TAB"},()=>L())),y=!0;const T=Date.now();for(;document.hidden&&Date.now()-T<5e3;)await f(200);document.hidden||await f(2e3)}catch{}}const $=Vt();if(!$){n(`⚠️ ครั้งที่ ${w}: ไม่พบช่อง Prompt — รอแล้วลองใหม่`),await f(3e3);continue}w>1&&($.focus(),await f(500)),await qt($,e.videoPrompt),await f(500);const O=($.textContent||"").replace(/คุณต้องการสร้างอะไร|What do you want to create/gi,"").trim();O.length>=20?(n(`วาง Video Prompt สำเร็จ ครั้งที่ ${w} (${O.length} ตัวอักษร)`),a.push("✅ Video Prompt"),P("vid-prompt","done"),g=!0):(n(`⚠️ ครั้งที่ ${w}: Prompt ไม่ถูกวาง (ได้ ${O.length} ตัวอักษร)`),await f(1500))}if(!g)throw M("❌ วาง Video Prompt ไม่สำเร็จหลังลอง 5 ครั้ง — หยุด ไม่กด Generate"),a.push("❌ Video Prompt"),d.push("video prompt paste failed after 5 attempts"),P("vid-prompt","error"),new Error("Video prompt paste failed");await f(1e3),P("vid-generate","active");const E=ue();if(E){const w=E.getBoundingClientRect(),$=w.left+w.width/2,O=w.top+w.height/2,T={bubbles:!0,cancelable:!0,clientX:$,clientY:O,button:0};E.dispatchEvent(new PointerEvent("pointerdown",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),E.dispatchEvent(new MouseEvent("mousedown",T)),await f(80),E.dispatchEvent(new PointerEvent("pointerup",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),E.dispatchEvent(new MouseEvent("mouseup",T)),E.dispatchEvent(new MouseEvent("click",T)),n("✅ คลิก Generate สำหรับวิดีโอ — เริ่มสร้างวิดีโอ!"),a.push("✅ Video Generate"),P("vid-generate","done"),await f(500),E.dispatchEvent(new PointerEvent("pointerdown",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),E.dispatchEvent(new MouseEvent("mousedown",T)),await f(80),E.dispatchEvent(new PointerEvent("pointerup",{...T,pointerId:1,isPrimary:!0,pointerType:"mouse"})),E.dispatchEvent(new MouseEvent("mouseup",T)),E.dispatchEvent(new MouseEvent("click",T)),n("ส่งคลิกซ้ำเพื่อความปลอดภัยบนปุ่ม Generate วิดีโอ")}else M("ไม่พบปุ่ม Generate สำหรับวิดีโอ"),a.push("❌ Video Generate"),d.push("video generate button not found"),P("vid-generate","error");if(y){await f(2e3);try{chrome.runtime.sendMessage({type:"UNFOCUS_TAB"})}catch{}n("🔄 คืน tab เดิม — วิดีโอกำลังสร้างเบื้องหลัง")}}catch(u){M(`ขั้น 5 ผิดพลาด: ${u.message}`),a.push("⚠️ Video Gen"),d.push(`video gen error: ${u.message}`)}}else n("ไม่มี Video Prompt — ข้ามขั้นสร้างวิดีโอ"),_t("animate"),_t("vid-prompt"),_t("vid-generate"),_t("vid-wait");if(e.videoPrompt){P("vid-wait","active");const u=e.sceneCount||1,b=e.videoScenePrompts||[e.videoPrompt];if(u>1)try{dn(u)}catch{}n(`=== ขั้น 6: รอวิดีโอ + ${u>1?`ต่อ ${u} ฉาก`:"ดาวน์โหลด"} ===`);const y=()=>{const w=document.querySelectorAll("div, span, p, label, strong, small");for(const $ of w){if($.closest("#netflow-engine-overlay"))continue;const O=($.textContent||"").trim();if(O.length>10)continue;const T=O.match(/(\d{1,3})\s*%/);if(!T)continue;const L=parseInt(T[1],10);if(L<1||L>100)continue;if(et())return L;const N=$.getBoundingClientRect();if(!(N.width===0||N.width>150)&&!(N.top<0||N.top>window.innerHeight))return L}return null},g=async(w=6e5)=>{n("รอการสร้างวิดีโอ..."),P("vid-wait","active"),await f(5e3);const $=()=>{const q=document.querySelectorAll("div, span, p, label, strong, small");let Z=0;for(const ot of q){if(ot.closest("#netflow-engine-overlay"))continue;const G=(ot.textContent||"").trim();if(G.includes("%")&&G.length<15){const rt=ot.tagName.toLowerCase(),at=ot.className&&typeof ot.className=="string"?ot.className.split(/\s+/).slice(0,2).join(" "):"",J=ot.getBoundingClientRect();if(n(`  🔍 "${G}" ใน <${rt}.${at}> ที่ (${J.left.toFixed(0)},${J.top.toFixed(0)}) w=${J.width.toFixed(0)}`),Z++,Z>=5)break}}Z===0&&n("  🔍 ไม่พบ element ที่มีข้อความ '%'")},O=async(q,Z)=>{n(`🔄 Policy Retry ${Z}/2 — สร้าง Safe Prompt แล้วลองใหม่...`),await wt(),await f(2e3);const ot=Vt();if(!ot)return M("❌ Retry: ไม่พบช่อง Prompt"),!1;ot.focus(),await f(300);const G=window.getSelection();G&&G.selectAllChildren(ot),await f(200),ot.dispatchEvent(new InputEvent("beforeinput",{bubbles:!0,cancelable:!0,inputType:"deleteContentBackward"})),ot.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:"deleteContentBackward"})),await f(500);let rt=gn(q);Z>=2&&(rt=rt.substring(0,600).replace(/\s\S*$/,"").trim(),n(`🛡️ 2nd retry: ultra-short prompt (${rt.length} chars)`)),await qt(ot,rt),await f(500);const at=(ot.textContent||"").replace(/คุณต้องการสร้างอะไร|What do you want to create/gi,"").trim();if(at.length<20)return M(`❌ Retry: วาง Safe Prompt ไม่สำเร็จ (${at.length} ตัวอักษร)`),!1;n(`✅ วาง Safe Prompt สำเร็จ (${at.length} ตัวอักษร)`),await f(500);const J=ue();if(!J)return M("❌ Retry: ไม่พบปุ่ม Generate"),!1;const gt=J.getBoundingClientRect(),vt=gt.left+gt.width/2,Ht=gt.top+gt.height/2,Gt={bubbles:!0,cancelable:!0,clientX:vt,clientY:Ht,button:0};return J.dispatchEvent(new PointerEvent("pointerdown",{...Gt,pointerId:1,isPrimary:!0,pointerType:"mouse"})),J.dispatchEvent(new MouseEvent("mousedown",Gt)),await f(80),J.dispatchEvent(new PointerEvent("pointerup",{...Gt,pointerId:1,isPrimary:!0,pointerType:"mouse"})),J.dispatchEvent(new MouseEvent("mouseup",Gt)),J.dispatchEvent(new MouseEvent("click",Gt)),n(`✅ คลิก Generate สำหรับ Safe Retry ${Z}`),await f(5e3),!0},T=fe();n(T?"📍 การ์ดวิดีโอมีอยู่แล้วตั้งแต่เริ่ม":"⏳ ยังไม่มีการ์ดวิดีโอ — จะติดตามความคืบหน้า %"),n("🔍 สแกนข้อความ % เพื่อตรวจสอบ:"),$();const L=Date.now();let N=-1,j=0,A=!1,_=0;const z=2;for(;Date.now()-L<w;){const q=y();if(q!==null){if(q!==N&&(n(`ความคืบหน้าวิดีโอ: ${q}%`),N=q,P("vid-wait","active",q)),j=Date.now(),q>=100){n("✅ ตรวจพบ 100%!"),A=!0;break}}else if(N>30){const Z=Math.floor((Date.now()-j)/1e3);if(Z>=5){n(`✅ % หายไปที่ ${N}% (หาย ${Z} วินาที) — วิดีโอเสร็จ!`),A=!0;break}n(`⏳ % หายที่ ${N}% — ยืนยันใน ${5-Z} วินาที...`)}else{const Z=Math.floor((Date.now()-L)/1e3);Z%15<3&&n(`⏳ รอ... (${Z} วินาที) ไม่พบ %`)}if(!A&&N>0&&fe(!0)&&!T){n(`✅ การ์ดวิดีโอปรากฏขึ้นที่ ${N}% — วิดีโอเสร็จ!`),A=!0;break}if(Ct())return n("⛔ ผู้ใช้สั่งหยุดระหว่างรอวิดีโอ"),null;if(N<1){const Z=He();if(Z){if(M(`❌ สร้างวิดีโอล้มเหลว: ${Z}`),_<z&&e.videoPrompt)if(_++,n(`🔄 Policy violation detected — attempting safe retry ${_}/${z}...`),await O(e.videoPrompt,_)){N=-1,j=0,n(`✅ Safe retry ${_} started — continuing to monitor...`);continue}else M(`❌ Safe retry ${_} failed to start`);return null}}document.hidden&&N>0&&Date.now()-j>1e4&&await Tt(),document.hidden&&N<1&&Date.now()-L>3e4&&await Tt(),await f(3e3)}await wt();let V=null;for(let q=1;q<=10&&(V=fe(),!V);q++)n(`⏳ รอการ์ดวิดีโอ... (ครั้งที่ ${q}/10)`),q%3===0&&await wt(),await f(3e3);if(!V)return n("❌ ไม่พบการ์ดวิดีโอที่จะคลิกหลังลอง 10 ครั้ง (30 วิ)"),P("vid-wait","error"),null;const U=V;A?(P("vid-wait","done",100),n("รอ 4 วินาทีก่อนคลิก..."),await f(4e3)):n("⚠️ หมดเวลา — ลองคลิกการ์ดวิดีโอต่อ");const F=U.getBoundingClientRect();let K=F.left+F.width/2,W=F.top+F.height/2,X=U;const nt=U.querySelector("video, img, canvas");if(nt){const q=nt.getBoundingClientRect();q.width>50&&q.height>50&&(K=q.left+q.width/2,W=q.top+q.height/2,X=nt,n(`🎯 พบรูปย่อ <${nt.tagName.toLowerCase()}> ในการ์ดที่ (${K.toFixed(0)},${W.toFixed(0)}) ${q.width.toFixed(0)}x${q.height.toFixed(0)}`))}else W=F.top+F.height*.3,n(`🎯 ไม่พบรูปย่อย่อย — คลิกส่วนบน 1/3 ที่ (${K.toFixed(0)},${W.toFixed(0)})`);n(`🖱️ ชี้เมาส์การ์ดวิดีโอ 4 วินาที ที่ (${K.toFixed(0)}, ${W.toFixed(0)})...`),zt(X);for(let q=0;q<8;q++){const Z={bubbles:!0,cancelable:!0,clientX:K+q%2,clientY:W};X.dispatchEvent(new PointerEvent("pointermove",{...Z,pointerId:1,isPrimary:!0,pointerType:"mouse"})),X.dispatchEvent(new MouseEvent("mousemove",Z)),await f(500)}try{chrome.storage.local.set({[bt()]:{timestamp:Date.now(),action:"mute_video",sceneCount:u,scenePrompts:b,theme:e.theme}}),n(`💾 บันทึก pending action: mute_video (${u} ฉาก, ${b.length} prompts, theme: ${e.theme})`)}catch(q){n(`⚠️ ไม่สามารถบันทึก pending action: ${q.message}`)}return n("คลิกการ์ดวิดีโอเพื่อเข้าหน้ารายละเอียด..."),await E(X),n("✅ คลิกการ์ดวิดีโอเสร็จ"),U},E=async w=>{const $=w.getBoundingClientRect(),O=$.left+$.width/2,T=$.top+$.height/2,L={bubbles:!0,cancelable:!0,clientX:O,clientY:T,button:0};w.dispatchEvent(new PointerEvent("pointerdown",{...L,pointerId:1,isPrimary:!0,pointerType:"mouse"})),w.dispatchEvent(new MouseEvent("mousedown",L)),await f(80),w.dispatchEvent(new PointerEvent("pointerup",{...L,pointerId:1,isPrimary:!0,pointerType:"mouse"})),w.dispatchEvent(new MouseEvent("mouseup",L)),w.dispatchEvent(new MouseEvent("click",L)),await f(50),w.click(),n("คลิกการ์ดวิดีโอแล้ว"),await f(2e3)};try{if(!await g())M("หมดเวลารอการสร้างวิดีโอ"),a.push("⚠️ Video Wait"),P("vid-wait","error");else{a.push("✅ Video Complete"),P("vid-wait","done",100),n("✅ คลิกเข้าหน้ารายละเอียดวิดีโอแล้ว — รอ mute จาก pending action"),await f(3e3);const $=await new Promise(O=>{chrome.storage.local.get(bt(),T=>{if(chrome.runtime.lastError){O(null);return}O((T==null?void 0:T[bt()])||null)})});$&&!$._claimed&&(n("🔄 สคริปต์ยังทำงานอยู่หลังคลิกการ์ด (SPA navigation) — เรียก pending action โดยตรง"),chrome.storage.local.remove(bt()),$.action==="mute_video"?await Ke($.sceneCount||1,$.scenePrompts||[],$.theme):$.action==="wait_scene_gen_and_download"&&await Ye($.sceneCount||2,$.currentScene||2,$.theme,$.scenePrompts||[]))}}catch(w){M(`ขั้น 6 ผิดพลาด: ${w.message}`),a.push("⚠️ Step6"),d.push(`step 6: ${w.message}`)}}const C=d.length===0;try{Ot(C?5e3:8e3)}catch(u){console.warn("Overlay complete error:",u)}return{success:C,message:C?`สำเร็จ! ${a.join(" → ")}`:`บางขั้นตอนมีปัญหา: ${a.join(" → ")} | ${d.join(", ")}`,step:C?"done":"partial"}}async function Ke(e,t=[],i){var D;n("═══ Auto Mute: ปิดเสียงวิดีโอ ═══");try{i&&Wt(i)}catch{}try{te(e)}catch(x){n(`⚠️ showOverlay error: ${x.message}`)}try{const x=["settings","upload-char","upload-prod","img-prompt","img-generate","img-wait","animate","vid-prompt","vid-generate","vid-wait"];for(const I of x)P(I,"done");e>=2&&P("scene2-prompt","active"),n(`✅ overlay restored: ${x.length} steps done, sceneCount=${e}`)}catch(x){n(`⚠️ overlay restore error: ${x.message}`)}await f(1500);const s=(()=>{for(const x of document.querySelectorAll("button")){const I=x.querySelectorAll("i, span[class*='icon'], span[class*='material']");for(const b of I){const y=(b.textContent||"").trim();if(y==="volume_up"||y==="volume_off"||y==="volume_mute"){const g=x.getBoundingClientRect();if(g.width>0&&g.height>0)return x}}const u=(x.getAttribute("aria-label")||"").toLowerCase();if(u.includes("mute")||u.includes("ปิดเสียง")){const b=x.getBoundingClientRect();if(b.width>0&&b.height>0)return x}}return null})();s?(s.click(),n("🔇 คลิกปิดเสียงวิดีโอแล้ว ✅")):n("⚠️ ไม่พบปุ่มปิดเสียง — ข้าม");let l=null;if(e>=2){n(`═══ ${e} ฉาก — เริ่มต่อฉาก ═══`),await f(2e3);for(let A=2;A<=e;A++){const _=t[A-1];if(!_){M(`ไม่พบ prompt สำหรับฉากที่ ${A}`);continue}n(`── ฉากที่ ${A}/${e}: วาง prompt + generate ──`);let z=null;const V=Date.now();for(;!z&&Date.now()-V<1e4;){const G=document.querySelectorAll("[data-slate-editor='true']");if(G.length>0&&(z=G[G.length-1]),!z){const rt=document.querySelectorAll("[role='textbox'][contenteditable='true']");rt.length>0&&(z=rt[rt.length-1])}z||await f(1e3)}if(!z){M("ไม่พบช่อง prompt (Slate editor)");return}n(`พบ Slate editor: <${z.tagName.toLowerCase()}> ${z.className.substring(0,40)}`),await qt(z,_),n(`วาง prompt ฉาก ${A} (${_.length} ตัวอักษร) ✅`);try{P(`scene${A}-prompt`,"done"),P(`scene${A}-gen`,"active")}catch{}await f(1e3);const U=z.getBoundingClientRect();let F=null,K=1/0;for(const G of document.querySelectorAll("button")){if(G.disabled)continue;const rt=G.querySelectorAll("i, span[class*='icon'], span[class*='material'], span[class*='google-symbols']");let at=!1;for(const vt of rt){const Ht=(vt.textContent||"").trim();if(Ht==="arrow_forward"||Ht==="send"||Ht==="arrow_upward"){at=!0;break}}if(!at)continue;const J=G.getBoundingClientRect();if(J.width<=0||J.height<=0)continue;const gt=Math.abs(J.top-U.top)+Math.abs(J.right-U.right);gt<K&&(K=gt,F=G)}if(!F)for(const G of["arrow_forward","send","arrow_upward"]){const rt=xt(G);for(const at of rt)if(!at.disabled){const J=at.getBoundingClientRect();if(J.width>0&&J.height>0){F=at;break}}if(F)break}if(!F)for(const G of document.querySelectorAll("button")){const rt=G.querySelectorAll("i, span[class*='icon'], span[class*='material']");for(const at of rt)if((at.textContent||"").trim()==="arrow_forward"){const J=G.getBoundingClientRect();if(J.width>0&&J.height>0){F=G;break}}if(F)break}if(!F){M("ไม่พบปุ่ม Generate/Send");return}await new Promise(G=>{chrome.storage.local.set({[bt()]:{timestamp:Date.now(),action:"wait_scene_gen_and_download",theme:i,sceneCount:e,currentScene:A,scenePrompts:t}},()=>G())}),n(`💾 บันทึก pending action: wait_scene_gen_and_download (ฉาก ${A}/${e})`),await Q(F),n(`คลิก Generate ฉาก ${A} ✅`);try{P(`scene${A}-gen`,"done"),P(`scene${A}-wait`,"active")}catch{}n(`── รอวิดีโอฉาก ${A} gen เสร็จ ──`),await f(5e3);let W=0,X=0;const nt=Date.now(),q=6e5,Z=5e3;let ot=!1;for(;Date.now()-nt<q;){let G=null;const rt=document.querySelectorAll("div, span, p, label, strong, small");for(const at of rt){if(at.closest("#netflow-engine-overlay"))continue;const gt=(at.textContent||"").trim().match(/^(\d{1,3})%$/);if(gt){const vt=at.getBoundingClientRect();if(vt.width>0&&vt.height>0&&vt.width<120&&vt.height<60){G=parseInt(gt[1],10);break}}}if(G!==null){if(G!==W){n(`🎬 ฉาก ${A} ความคืบหน้า: ${G}%`),W=G;try{P(`scene${A}-wait`,"active",G)}catch{}}X=0}else if(W>0){if(X===0)X=Date.now(),n(`🔍 ฉาก ${A}: % หายไป (จาก ${W}%) — กำลังยืนยัน...`);else if(Date.now()-X>=Z){n(`✅ ฉาก ${A}: % หายไป ${Z/1e3} วินาที — เจนเสร็จ!`),ot=!0;break}}if(Ct()){n("⛔ ผู้ใช้สั่งหยุด");return}document.hidden&&W>0&&X===0&&await Tt(),await f(2e3)}ot||M(`ฉาก ${A} หมดเวลา`),n(`✅ ฉาก ${A} เสร็จแล้ว`);try{P(`scene${A}-wait`,"done",100)}catch{}chrome.storage.local.remove(bt()),n("🗑️ ลบ pending action (tracking เสร็จแล้วบนหน้านี้)"),await f(2e3)}n("── เริ่มดาวน์โหลด Full Video ──");try{P("download","active")}catch{}let x=!1;if(await wt()&&document.hidden===!1&&(x=!0),document.hidden){n("🔄 Tab ยังซ่อนอยู่ — ลอง FOCUS_TAB โดยตรง");try{await new Promise(A=>chrome.runtime.sendMessage({type:"FOCUS_TAB"},()=>A())),x=!0,await f(Y?8e3:5e3)}catch{}}await f(Y?3e3:2e3);const u=Date.now();let b=null;const y=Date.now();for(;!b&&Date.now()-y<(Y?15e3:1e4);){const A=xt("download");for(const _ of A){const z=_.getBoundingClientRect();if(z.width>0&&z.height>0){b=_;break}}if(!b)for(const _ of document.querySelectorAll("button")){const z=_.querySelector("i, span[class*='icon'], span[class*='material']");if(z&&(z.textContent||"").trim()==="download"){const F=_.getBoundingClientRect();if(F.width>0&&F.height>0){b=_;break}}const V=(_.getAttribute("aria-label")||"").toLowerCase(),U=(_.getAttribute("title")||"").toLowerCase();if(V.includes("download")||V.includes("ดาวน์โหลด")||U.includes("download")||U.includes("ดาวน์โหลด")){const F=_.getBoundingClientRect();if(F.width>0&&F.height>0){b=_;break}}}b||await f(1e3)}if(!b){if(M("ไม่พบปุ่มดาวน์โหลด"),x)try{chrome.runtime.sendMessage({type:"UNFOCUS_TAB"})}catch{}return}await Q(b),n("คลิกดาวน์โหลดแล้ว ✅");try{P("download","done"),P("upscale","active")}catch{}await f(Y?3e3:1500);const g=(A,_)=>new Promise(async z=>{const V=Date.now(),F=[A.toLowerCase(),"full video","entire video","complete video","download video"];for(;Date.now()-V<_;){const X="[role='menuitem'], [data-radix-collection-item], [data-radix-menu-content] div, [data-radix-dropdown-menu-content] div, [role='menu'] div, [role='listbox'] div, [role='option']";for(const nt of document.querySelectorAll(X)){const q=(nt.textContent||"").trim(),Z=q.toLowerCase();if(q.length<100&&q.length>0){for(const ot of F)if(Z.includes(ot)){const G=nt.getBoundingClientRect();if(G.width>0&&G.height>0){n(`🔍 พบเมนู: "${q}" (matched "${ot}")`),z(nt);return}}}}await f(500)}const K="[role='menuitem'], [data-radix-collection-item], [data-radix-menu-content] *, [data-radix-dropdown-menu-content] *, [role='menu'] *, [role='listbox'] *",W=[];for(const X of document.querySelectorAll(K)){const nt=(X.textContent||"").trim(),q=X.getBoundingClientRect();nt.length>0&&nt.length<100&&q.width>0&&q.height>0&&!W.includes(nt)&&W.push(nt)}W.length>0?n(`🔍 เมนูที่เห็น: [${W.join(" | ")}]`):n("🔍 ไม่พบเมนูใดๆ ใน dropdown (อาจปิดไปแล้ว)"),z(null)}),E=(A,_)=>new Promise(async z=>{const V=Date.now();for(;Date.now()-V<A;){const U="button[role='menuitem'], div[role='menuitem'] button, [data-radix-collection-item], [data-radix-menu-content] button, [role='menu'] button";for(const F of document.querySelectorAll(U)){const K=(F.textContent||"").trim();if(K.includes("720p")&&K.length<50){const X=F.getBoundingClientRect();if(X.width>0&&X.height>0){z(F);return}}const W=F.querySelectorAll("span");for(const X of W)if((X.textContent||"").trim()==="720p"){const nt=F.getBoundingClientRect();if(nt.width>0&&nt.height>0){z(F);return}}}_!=null&&_.isConnected&&zt(_),await f(500)}z(null)});let w=null;for(let A=0;A<(Y?5:4)&&!w;A++){A>0&&(n(`🔄 ลองหา 720p ครั้งที่ ${A+1}...`),b.isConnected&&(await Q(b),n("🔄 คลิกปุ่ม Download อีกครั้ง (เปิดเมนูใหม่)"),await f(Y?3e3:2e3)));const _=await E(2e3,null);if(_){n("🎯 พบ 720p โดยตรงใน dropdown (ไม่ต้องผ่าน Full Video)"),w=_;break}const z=await g("Full Video",Y?1e4:7e3);if(!z){M("ไม่พบ Full Video");continue}zt(z),await f(Y?1e3:500),await Q(z),n("คลิก/hover Full Video ✅"),await f(Y?3e3:2e3),w=await E(Y?12e3:8e3,z)}if(w)await Q(w),n("คลิก 720p ✅");else{M("ไม่พบ 720p — ลอง fallback คลิก Full Video โดยตรง"),b.isConnected&&(await Q(b),await f(2e3));const A=await g("video",5e3);if(A)await Q(A),n("🔄 คลิก video menu item โดยตรงเป็น fallback");else{if(x)try{chrome.runtime.sendMessage({type:"UNFOCUS_TAB"})}catch{}return}}if(x){try{chrome.runtime.sendMessage({type:"UNFOCUS_TAB"})}catch{}n("🔄 คืน tab เดิม — ดาวน์โหลดสั่งงานเสร็จแล้ว (รอไฟล์โหลดเบื้องหลัง)")}n("⏳ รอระบบเตรียมไฟล์ Full Video (Rendering)...");const $=Date.now();let O=!1,T=!1;for(;Date.now()-$<3e5;){for(const A of document.querySelectorAll("div[data-title] div, div[data-content] div")){const _=(A.textContent||"").trim();if(_==="Download complete!"||_==="ดาวน์โหลดเสร็จ"){n("✅ เตรียมไฟล์เสร็จสิ้น! (toast)"),O=!0;break}(_.includes("Downloading your extended video")||_.includes("กำลังดาวน์โหลด"))&&(T||(T=!0,n("⏳ กำลังเตรียมไฟล์วิดีโอรวม...")))}if(O)break;if(T){let A=!1;for(const _ of document.querySelectorAll("div[data-title] div, div[data-content] div"))if((_.textContent||"").trim().includes("Downloading")){A=!0;break}if(!A){n("✅ เตรียมไฟล์เสร็จสิ้น (toast หายไป)"),O=!0;break}}if(Ct()){n("⛔ ผู้ใช้สั่งหยุดระหว่างเตรียมไฟล์");return}await f(2e3)}if(!O){M("เตรียมไฟล์หมดเวลา");return}try{P("upscale","done",100),P("open","active")}catch{}n("⬇️ รอ Chrome ดาวน์โหลดไฟล์ลงเครื่อง..."),await f(5e3);let L=!1;const N=Date.now();for(;Date.now()-N<6e4&&!L;){try{await new Promise(A=>{chrome.runtime.sendMessage({action:"OPEN_LATEST_VIDEO",afterTimestamp:u},_=>{chrome.runtime.lastError?M(`ตรวจสอบดาวน์โหลดผิดพลาด: ${chrome.runtime.lastError.message}`):_!=null&&_.success?(n(`✅ เปิดวิดีโอใน Chrome แล้ว: ${_.message}`),L=!0,_.downloadUrl&&(l=_.downloadUrl,n(`[TikTok] จะใช้ download URL: ${_.downloadUrl.substring(0,80)}...`))):n(`⏳ กำลังดาวน์โหลดไฟล์ลงเครื่อง... (${Math.round((Date.now()-N)/1e3)}s)`),A()})})}catch(A){M(`ตรวจสอบผิดพลาด: ${A.message}`)}L||await f(3e3)}L||M("ไม่สามารถหา/เปิดวิดีโอที่ดาวน์โหลดได้"),n("[TikTok] กำลัง capture + cache video blob จาก content script...");const j=await le();l||(l=j);try{P("open","done"),Ot(8e3)}catch{}n("═══ ดาวน์โหลด Full Video เสร็จสิ้น ═══"),ce(l),se(2e3);return}if(n("═══ 1 ฉาก — เริ่มดาวน์โหลด ═══"),await wt(),document.hidden){n("🔄 Tab ยังซ่อนอยู่ — ลอง FOCUS_TAB โดยตรง");try{await new Promise(x=>chrome.runtime.sendMessage({type:"FOCUS_TAB"},()=>x())),await f(Y?8e3:5e3)}catch{}}await f(Y?3e3:2e3);const p=(x,I="button, [role='menuitem'], [role='option'], li, span, div[role='button']")=>{for(const u of document.querySelectorAll(I)){const b=(u.textContent||"").trim();if(b.includes(x)&&b.length<100){const y=u.getBoundingClientRect();if(y.width>0&&y.height>0&&y.top>=0)return u}}return null};n("── ค้นหาปุ่มดาวน์โหลด ──");let o=null;const r=Date.now();for(;!o&&Date.now()-r<(Y?15e3:1e4);){const x=xt("download");for(const I of x){const u=I.getBoundingClientRect();if(u.width>0&&u.height>0){o=I;break}}if(!o)for(const I of document.querySelectorAll("button, [role='button']")){const u=(I.textContent||"").trim(),b=u.toLowerCase();if((b.includes("download")||b.includes("ดาวน์โหลด"))&&u.length<80){const y=I.getBoundingClientRect();if(y.width>0&&y.height>0){o=I;break}}}if(!o)for(const I of document.querySelectorAll("button")){const u=(I.getAttribute("aria-label")||"").toLowerCase(),b=(I.getAttribute("title")||"").toLowerCase();if(u.includes("download")||u.includes("ดาวน์")||b.includes("download")||b.includes("ดาวน์")){const y=I.getBoundingClientRect();if(y.width>0&&y.height>0){o=I;break}}}o||(n(`รอปุ่มดาวน์โหลด... (${document.querySelectorAll("button").length} ปุ่ม)`),await f(1e3))}if(!o){M("ไม่พบปุ่มดาวน์โหลด (รอ 10 วินาที)");return}n(`พบปุ่มดาวน์โหลด: "${(o.textContent||"").trim().substring(0,40)}"`),await Q(o),n("คลิกปุ่มดาวน์โหลดแล้ว ✅"),await f(Y?3e3:1500);const a=Date.now();let d=null;const m=Date.now();for(;!d&&Date.now()-m<(Y?1e4:5e3);)d=p("1080p"),d||(n("รอ 1080p..."),await f(500));if(!d){M("ไม่พบ 1080p");return}await Q(d),n("คลิก 1080p Upscaled ✅"),n("รอการอัปสเกลเสร็จ...");const h=Date.now();let v=!1,B=!1,R=0;const S=3e3;for(;Date.now()-h<3e5;){const I=((document.body.innerText||"")+" "+(document.body.textContent||"")).toLowerCase();if(I.includes("upscaling complete")||I.includes("อัปสเกลเสร็จ")){n("✅ Upscaling complete!"),v=!0;break}for(const b of document.querySelectorAll("div, span, p")){const y=(b.textContent||"").trim().toLowerCase();if(y.length<60&&(y.includes("upscaling complete")||y.includes("อัปสเกลเสร็จ"))){n(`✅ Upscaling complete! (element: "${(D=b.textContent)==null?void 0:D.trim()}")`),v=!0;break}}if(v)break;if(I.includes("upscaling your video")||I.includes("กำลังอัปสเกล")){B=!0,R=0;const b=Math.floor((Date.now()-h)/1e3);n(`⏳ กำลังอัปสเกล... (${b} วินาที)`)}else if(B){if(R===0)R=Date.now(),n("🔍 ข้อความ Upscaling หายไป — กำลังยืนยัน...");else if(Date.now()-R>=S){n(`✅ ข้อความ Upscaling หายไป ${S/1e3} วินาที — เสร็จ!`),v=!0;break}}else{const b=Math.floor((Date.now()-h)/1e3);b%10<3&&n(`⏳ รอ Upscale... (${b} วินาที)`)}if(Ct()){n("⛔ ผู้ใช้สั่งหยุดระหว่างรอ Upscale");return}await f(2e3)}if(!v){M("Upscale หมดเวลา — ไฟล์อาจยังอัปสเกลอยู่");return}n("⬇️ รอ Chrome ดาวน์โหลดไฟล์ลงเครื่อง..."),await f(5e3);let c=!1;const C=Date.now();for(;Date.now()-C<6e4&&!c;){try{await new Promise(x=>{chrome.runtime.sendMessage({action:"OPEN_LATEST_VIDEO",afterTimestamp:a},I=>{chrome.runtime.lastError?M(`ตรวจสอบดาวน์โหลดผิดพลาด: ${chrome.runtime.lastError.message}`):I!=null&&I.success?(n(`✅ เปิดวิดีโอใน Chrome แล้ว: ${I.message}`),c=!0,I.downloadUrl&&(l=I.downloadUrl,n(`[TikTok] จะใช้ download URL: ${I.downloadUrl.substring(0,80)}...`))):n(`⏳ กำลังดาวน์โหลดไฟล์ลงเครื่อง... (${Math.round((Date.now()-C)/1e3)}s)`),x()})})}catch(x){M(`ตรวจสอบผิดพลาด: ${x.message}`)}c||await f(3e3)}c||M("ไม่สามารถหา/เปิดวิดีโอที่ดาวน์โหลดได้"),n("[TikTok] กำลัง capture + cache video blob จาก content script...");const k=await le();l||(l=k),n("═══ ดาวน์โหลดเสร็จสิ้น ═══"),ce(l),se(2e3)}async function Ye(e=2,t=2,i,s=[]){n(`═══ Pending: รอ scene ${t}/${e} gen เสร็จ + ดาวน์โหลด ═══`);try{i&&Wt(i)}catch{}try{te(e)}catch(g){n(`⚠️ showOverlay error: ${g.message}`)}try{const g=["settings","upload-char","upload-prod","img-prompt","img-generate","img-wait","animate","vid-prompt","vid-generate","vid-wait"];for(let E=2;E<=t;E++)g.push(`scene${E}-prompt`,`scene${E}-gen`),E<t&&g.push(`scene${E}-wait`);for(const E of g)P(E,"done");P(`scene${t}-wait`,"active"),n(`✅ overlay restored: ${g.length} steps done (scene ${t}/${e} navigate)`)}catch(g){n(`⚠️ overlay restore error: ${g.message}`)}await f(2e3);const l=(()=>{for(const g of document.querySelectorAll("button")){const E=g.querySelectorAll("i, span[class*='icon'], span[class*='material']");for(const $ of E){const O=($.textContent||"").trim();if(O==="volume_up"||O==="volume_off"||O==="volume_mute"){const T=g.getBoundingClientRect();if(T.width>0&&T.height>0)return g}}const w=(g.getAttribute("aria-label")||"").toLowerCase();if(w.includes("mute")||w.includes("ปิดเสียง")){const $=g.getBoundingClientRect();if($.width>0&&$.height>0)return g}}return null})();l?(l.click(),n("🔇 คลิกปิดเสียงวิดีโอแล้ว ✅")):n("⚠️ ไม่พบปุ่มปิดเสียง — ข้าม"),n(`── รอวิดีโอ scene ${t} gen เสร็จ (หลัง page navigate) ──`);let p=0,o=0;const r=Date.now(),a=6e5,d=5e3;let m=!1,h=0;for(;Date.now()-r<a;){let g=null;const E=document.querySelectorAll("div, span, p, label, strong, small");for(const w of E){if(w.closest("#netflow-engine-overlay"))continue;const O=(w.textContent||"").trim().match(/^(\d{1,3})%$/);if(O){const T=w.getBoundingClientRect();if(T.width>0&&T.height>0&&T.width<120&&T.height<60){g=parseInt(O[1],10);break}}}if(g!==null){if(h=0,g!==p){n(`🎬 scene ${t} ความคืบหน้า: ${g}%`),p=g;try{P(`scene${t}-wait`,"active",g)}catch{}}o=0}else if(p>0){if(o===0)o=Date.now(),n(`🔍 scene ${t}: % หายไป (จาก ${p}%) — กำลังยืนยัน...`);else if(Date.now()-o>=d){n(`✅ scene ${t}: % หายไป ${d/1e3} วินาที — เจนเสร็จ!`),m=!0;break}}else if(h++,h>=15){const w=document.querySelectorAll("video");let $=!1;for(const O of w)if(O.readyState>=2&&!O.paused&&O.getBoundingClientRect().width>200){$=!0;break}if($){n(`✅ scene ${t}: พบวิดีโอกำลังเล่น — ถือว่า gen เสร็จแล้ว`),m=!0;break}if(h>=30){n(`✅ scene ${t}: ไม่พบ % มานาน 60 วินาที — ถือว่าเสร็จ`),m=!0;break}}document.hidden&&p>0&&o===0&&await Tt(),await f(2e3)}m||n(`⚠️ scene ${t} หมดเวลา — ลองต่อไป`);try{P(`scene${t}-wait`,"done",100)}catch{}if(n(`✅ scene ${t} เสร็จ`),t<e&&s.length>0){n(`═══ ยังเหลืออีก ${e-t} ฉาก — ต่อฉากถัดไป ═══`),await f(2e3);for(let g=t+1;g<=e;g++){const E=s[g-1];if(!E){n(`⚠️ ไม่พบ prompt สำหรับฉากที่ ${g} — ข้าม`);continue}n(`── ฉากที่ ${g}/${e}: วาง prompt + generate (pending recovery) ──`);let w=null;const $=Date.now();for(;!w&&Date.now()-$<1e4;){const V=document.querySelectorAll("[data-slate-editor='true']");if(V.length>0&&(w=V[V.length-1]),!w){const U=document.querySelectorAll("[role='textbox'][contenteditable='true']");U.length>0&&(w=U[U.length-1])}w||await f(1e3)}if(!w){n(`⚠️ ไม่พบ Slate editor สำหรับฉาก ${g}`);break}await qt(w,E),n(`วาง prompt ฉาก ${g} (${E.length} ตัวอักษร) ✅`);try{P(`scene${g}-prompt`,"done"),P(`scene${g}-gen`,"active")}catch{}await f(1e3);const O=w.getBoundingClientRect();let T=null,L=1/0;for(const V of document.querySelectorAll("button")){if(V.disabled)continue;const U=V.querySelectorAll("i, span[class*='icon'], span[class*='material'], span[class*='google-symbols']");let F=!1;for(const X of U){const nt=(X.textContent||"").trim();if(nt==="arrow_forward"||nt==="send"||nt==="arrow_upward"){F=!0;break}}if(!F)continue;const K=V.getBoundingClientRect();if(K.width<=0||K.height<=0)continue;const W=Math.abs(K.top-O.top)+Math.abs(K.right-O.right);W<L&&(L=W,T=V)}if(!T)for(const V of["arrow_forward","send","arrow_upward"]){const U=xt(V);for(const F of U)if(!F.disabled){const K=F.getBoundingClientRect();if(K.width>0&&K.height>0){T=F;break}}if(T)break}if(!T)for(const V of document.querySelectorAll("button")){const U=V.querySelectorAll("i, span[class*='icon'], span[class*='material']");for(const F of U)if((F.textContent||"").trim()==="arrow_forward"){const K=V.getBoundingClientRect();if(K.width>0&&K.height>0){T=V;break}}if(T)break}if(!T){n(`⚠️ ไม่พบปุ่ม Generate สำหรับฉาก ${g}`);break}await new Promise(V=>{chrome.storage.local.set({[bt()]:{timestamp:Date.now(),action:"wait_scene_gen_and_download",theme:i,sceneCount:e,currentScene:g,scenePrompts:s}},()=>V())}),await Q(T),n(`คลิก Generate ฉาก ${g} ✅`);try{P(`scene${g}-gen`,"done"),P(`scene${g}-wait`,"active")}catch{}await f(5e3);let N=0,j=0;const A=Date.now();let _=!1,z=0;for(;Date.now()-A<6e5;){let V=null;const U=document.querySelectorAll("div, span, p, label, strong, small");for(const F of U){if(F.closest("#netflow-engine-overlay"))continue;const W=(F.textContent||"").trim().match(/^(\d{1,3})%$/);if(W){const X=F.getBoundingClientRect();if(X.width>0&&X.height>0&&X.width<120&&X.height<60){V=parseInt(W[1],10);break}}}if(V!==null){if(z=0,V!==N){n(`🎬 ฉาก ${g} ความคืบหน้า: ${V}%`),N=V;try{P(`scene${g}-wait`,"active",V)}catch{}}j=0}else if(N>0){if(j===0)j=Date.now();else if(Date.now()-j>=5e3){n(`✅ ฉาก ${g}: เจนเสร็จ!`),_=!0;break}}else if(z++,z>=15){const F=document.querySelectorAll("video");let K=!1;for(const W of F)if(W.readyState>=2&&!W.paused&&W.getBoundingClientRect().width>200){K=!0;break}if(K){n(`✅ ฉาก ${g}: พบวิดีโอเล่นอยู่ — เสร็จ`),_=!0;break}if(z>=30){n(`✅ ฉาก ${g}: ไม่พบ % 60 วินาที — ถือว่าเสร็จ`),_=!0;break}}document.hidden&&N>0&&j===0&&await Tt(),await f(2e3)}_||n(`⚠️ ฉาก ${g} หมดเวลา`);try{P(`scene${g}-wait`,"done",100)}catch{}n(`✅ ฉาก ${g} เสร็จแล้ว`),chrome.storage.local.remove(bt()),await f(2e3)}}n("✅ ทุกฉากเสร็จ — เริ่มดาวน์โหลด"),await f(3e3);let v=null;try{P("download","active")}catch{}if(n("── เริ่มดาวน์โหลด Full Video (หลัง page navigate) ──"),await wt(),document.hidden){n("🔄 Tab ยังซ่อนอยู่ — ลอง FOCUS_TAB โดยตรง");try{await new Promise(g=>chrome.runtime.sendMessage({type:"FOCUS_TAB"},()=>g())),await f(Y?8e3:5e3)}catch{}}await f(Y?3e3:2e3);const B=Date.now();let R=null;const S=Date.now();for(;!R&&Date.now()-S<(Y?15e3:1e4);){const g=xt("download");for(const E of g){const w=E.getBoundingClientRect();if(w.width>0&&w.height>0){R=E;break}}if(!R)for(const E of document.querySelectorAll("button")){const w=E.querySelector("i, span[class*='icon'], span[class*='material']");if(w&&(w.textContent||"").trim()==="download"){const T=E.getBoundingClientRect();if(T.width>0&&T.height>0){R=E;break}}const $=(E.getAttribute("aria-label")||"").toLowerCase(),O=(E.getAttribute("title")||"").toLowerCase();if($.includes("download")||$.includes("ดาวน์โหลด")||O.includes("download")||O.includes("ดาวน์โหลด")){const T=E.getBoundingClientRect();if(T.width>0&&T.height>0){R=E;break}}}R||await f(1e3)}if(!R){M("ไม่พบปุ่มดาวน์โหลด");return}await Q(R),n("คลิกดาวน์โหลดแล้ว ✅");try{P("download","done"),P("upscale","active")}catch{}await f(Y?3e3:1500);const c=(g,E)=>new Promise(async w=>{const $=Date.now(),T=[g.toLowerCase(),"full video","entire video","complete video","download video"];for(;Date.now()-$<E;){const j="[role='menuitem'], [data-radix-collection-item], [data-radix-menu-content] div, [data-radix-dropdown-menu-content] div, [role='menu'] div, [role='listbox'] div, [role='option']";for(const A of document.querySelectorAll(j)){const _=(A.textContent||"").trim(),z=_.toLowerCase();if(_.length<100&&_.length>0){for(const V of T)if(z.includes(V)){const U=A.getBoundingClientRect();if(U.width>0&&U.height>0){n(`🔍 พบเมนู: "${_}" (matched "${V}")`),w(A);return}}}}await f(500)}const L="[role='menuitem'], [data-radix-collection-item], [data-radix-menu-content] *, [data-radix-dropdown-menu-content] *, [role='menu'] *, [role='listbox'] *",N=[];for(const j of document.querySelectorAll(L)){const A=(j.textContent||"").trim(),_=j.getBoundingClientRect();A.length>0&&A.length<100&&_.width>0&&_.height>0&&!N.includes(A)&&N.push(A)}N.length>0?n(`🔍 เมนูที่เห็น: [${N.join(" | ")}]`):n("🔍 ไม่พบเมนูใดๆ ใน dropdown (อาจปิดไปแล้ว)"),w(null)}),C=(g,E)=>new Promise(async w=>{const $=Date.now();for(;Date.now()-$<g;){const O="button[role='menuitem'], div[role='menuitem'] button, [data-radix-collection-item], [data-radix-menu-content] button, [role='menu'] button";for(const T of document.querySelectorAll(O)){const L=(T.textContent||"").trim();if(L.includes("720p")&&L.length<50){const j=T.getBoundingClientRect();if(j.width>0&&j.height>0){w(T);return}}const N=T.querySelectorAll("span");for(const j of N)if((j.textContent||"").trim()==="720p"){const A=T.getBoundingClientRect();if(A.width>0&&A.height>0){w(T);return}}}E!=null&&E.isConnected&&zt(E),await f(500)}w(null)});let k=null;for(let g=0;g<(Y?5:4)&&!k;g++){g>0&&(n(`🔄 ลองหา 720p ครั้งที่ ${g+1}...`),R.isConnected&&(await Q(R),n("🔄 คลิกปุ่ม Download อีกครั้ง (เปิดเมนูใหม่)"),await f(Y?3e3:2e3)));const E=await C(2e3,null);if(E){n("🎯 พบ 720p โดยตรงใน dropdown (ไม่ต้องผ่าน Full Video)"),k=E;break}const w=await c("Full Video",Y?1e4:7e3);if(!w){M("ไม่พบ Full Video");continue}zt(w),await f(Y?1e3:500),await Q(w),n("คลิก/hover Full Video ✅"),await f(Y?3e3:2e3),k=await C(Y?12e3:8e3,w)}if(k)await Q(k),n("คลิก 720p ✅");else{M("ไม่พบ 720p — ลอง fallback คลิก Full Video โดยตรง"),R.isConnected&&(await Q(R),await f(2e3));const g=await c("video",5e3);if(g)await Q(g),n("🔄 คลิก video menu item โดยตรงเป็น fallback");else return}n("⏳ รอระบบเตรียมไฟล์ Full Video (Rendering)...");const D=Date.now();let x=!1,I=!1;for(;Date.now()-D<3e5;){for(const g of document.querySelectorAll("div[data-title] div, div[data-content] div")){const E=(g.textContent||"").trim();if(E==="Download complete!"||E==="ดาวน์โหลดเสร็จ"){n("✅ เตรียมไฟล์เสร็จสิ้น! (toast)"),x=!0;break}(E.includes("Downloading your extended video")||E.includes("กำลังดาวน์โหลด"))&&(I||(I=!0,n("⏳ กำลังเตรียมไฟล์วิดีโอรวม...")))}if(x)break;if(I){let g=!1;for(const E of document.querySelectorAll("div[data-title] div, div[data-content] div"))if((E.textContent||"").trim().includes("Downloading")){g=!0;break}if(!g){n("✅ เตรียมไฟล์เสร็จสิ้น (toast หายไป)"),x=!0;break}}await f(2e3)}if(!x){M("เตรียมไฟล์หมดเวลา");return}try{P("upscale","done",100),P("open","active")}catch{}n("⬇️ รอ Chrome ดาวน์โหลดไฟล์ลงเครื่อง..."),await f(5e3);let u=!1;const b=Date.now();for(;Date.now()-b<6e4&&!u;){try{await new Promise(g=>{chrome.runtime.sendMessage({action:"OPEN_LATEST_VIDEO",afterTimestamp:B},E=>{chrome.runtime.lastError?M(`ตรวจสอบดาวน์โหลดผิดพลาด: ${chrome.runtime.lastError.message}`):E!=null&&E.success?(n(`✅ เปิดวิดีโอใน Chrome แล้ว: ${E.message}`),u=!0,E.downloadUrl&&(v=E.downloadUrl,n(`[TikTok] จะใช้ download URL: ${E.downloadUrl.substring(0,80)}...`))):n(`⏳ กำลังดาวน์โหลดไฟล์ลงเครื่อง... (${Math.round((Date.now()-b)/1e3)}s)`),g()})})}catch(g){M(`ตรวจสอบผิดพลาด: ${g.message}`)}u||await f(3e3)}u||M("ไม่สามารถหา/เปิดวิดีโอที่ดาวน์โหลดได้"),n("[TikTok] กำลัง capture + cache video blob จาก content script...");const y=await le();v||(v=y);try{P("open","done"),Ot(8e3)}catch{}n("═══ ดาวน์โหลด Full Video เสร็จสิ้น (หลัง page navigate) ═══"),ce(v),se(2e3)}async function In(){try{await pn;const e=bt();let t=await new Promise(o=>{chrome.storage.local.get(e,r=>{if(chrome.runtime.lastError){o(null);return}o((r==null?void 0:r[e])||null)})});if(!t&&Pt){const o="netflow_pending_action";t=await new Promise(r=>{chrome.storage.local.get(o,a=>{if(chrome.runtime.lastError){r(null);return}r((a==null?void 0:a[o])||null)})}),t&&(n("🔄 Pending action found under global key (legacy fallback)"),chrome.storage.local.remove(o))}if(!t||!t.timestamp)return;if(!window.location.href.includes("/edit/")){n("⏭️ pending action พบ แต่ไม่ใช่หน้า video detail — ข้าม");return}if(t._claimed){n("⏭️ pending action ถูก tab อื่น claim แล้ว — ข้าม");return}const s=Date.now()-t.timestamp;if(s>3e5){n("⏰ พบ pending action แต่เก่าเกินไป — ข้าม"),chrome.storage.local.remove(e);return}const l=`${Date.now()}-${Math.random().toString(36).slice(2)}`;if(t._claimed=l,await new Promise(o=>{chrome.storage.local.set({[e]:t},()=>o())}),await f(300),!await new Promise(o=>{chrome.storage.local.get(e,r=>{const a=r==null?void 0:r[e];o((a==null?void 0:a._claimed)===l)})})){n("⏭️ pending action ถูก tab อื่น claim ชนะ — ข้าม");return}chrome.storage.local.remove(e),n(`🔄 ตรวจพบ pending action: ${t.action} (อายุ ${Math.round(s/1e3)} วินาที)`),t.action==="mute_video"?await Ke(t.sceneCount||1,t.scenePrompts||[],t.theme):t.action==="wait_scene_gen_and_download"||t.action==="wait_scene2_gen_and_download"?await Ye(t.sceneCount||2,t.currentScene||2,t.theme,t.scenePrompts||[]):n(`⚠️ ไม่รู้จัก pending action: ${t.action}`)}catch(e){n(`⚠️ checkAndRunPendingAction error: ${e.message}`)}}chrome.runtime.onMessage.addListener((e,t,i)=>{if((e==null?void 0:e.action)==="GENERATE_IMAGE")return Ft=!1,n("ได้รับคำสั่ง GENERATE_IMAGE"),i({success:!0,message:"⏳ เริ่มกระบวนการอัตโนมัติแล้ว — ดูผลที่หน้า Google Flow",step:"started"}),Tn(e).then(s=>{if(n(`✅ ระบบอัตโนมัติเสร็จ: ${s.message}`),!s.success){n("⚠️ Automation จบแต่มีข้อผิดพลาด — ส่ง VIDEO_GENERATION_ERROR เพื่อให้ loop ข้ามไปรอบถัดไป");try{chrome.runtime.sendMessage({type:"VIDEO_GENERATION_ERROR",error:s.message||"Automation completed with errors",source:"veo",recoverable:!0})}catch{}}Ne()}).catch(s=>{if(s instanceof pe||(s==null?void 0:s.name)==="NetflowAbortError"){n("⛔ Automation หยุดทำงานโดยผู้ใช้");try{Lt("⛔ ผู้ใช้หยุดการทำงาน")}catch{}try{Le()}catch{}try{chrome.runtime.sendMessage({action:"AUTOMATION_STOPPED"})}catch{}}else{console.error("[Netflow AI] Generate error:",s),n(`❌ Automation ล้มเหลว: ${(s==null?void 0:s.message)||"Unknown error"} — ส่ง VIDEO_GENERATION_ERROR`);try{chrome.runtime.sendMessage({type:"VIDEO_GENERATION_ERROR",error:(s==null?void 0:s.message)||"Automation failed",source:"veo",recoverable:!0})}catch{}}Ne()}),!1;if((e==null?void 0:e.action)==="STOP_AUTOMATION"||(e==null?void 0:e.type)==="STOP_ALL")return n("⛔ ได้รับ STOP Signal — ตั้งค่าสถานะหยุด"),Ft=!0,i({success:!0,message:"Stop signal processed"}),!1;if((e==null?void 0:e.action)==="PING")return i({status:"ready"}),!1;if((e==null?void 0:e.type)==="CAPTURE_PAGE_VIDEO")return(async()=>{try{const s=document.querySelectorAll("video");let l="",p=0;for(const d of s){const m=d.src||d.currentSrc||"";if(!m)continue;const h=d.getBoundingClientRect(),v=h.width*h.height;(v>p||!l&&m)&&(p=v,l=m)}if(!l){i({success:!1,error:"No video found"});return}const o=await fetch(l);if(!o.ok){i({success:!1,error:"HTTP "+o.status});return}const r=await o.blob();if(r.size<1e4){i({success:!1,error:"Video too small: "+r.size});return}const a=await new Promise((d,m)=>{const h=new FileReader;h.onloadend=()=>d(h.result),h.onerror=()=>m(new Error("FileReader error")),h.readAsDataURL(r)});i({success:!0,data:a,size:r.size})}catch(s){i({success:!1,error:s.message})}})(),!0;if((e==null?void 0:e.action)==="CLICK_FIRST_IMAGE")return i({success:!0,message:"⏳ กำลังคลิกรูปแรก..."}),(async()=>{n("CLICK_FIRST_IMAGE — ค้นหาการ์ดรูปแรกผ่านไอคอน <i>image</i>..."),await f(500);const s=hn();if(!s){M("ไม่พบการ์ดรูปผ่านไอคอน <i>image</i>");return}const l=s.getBoundingClientRect(),p=l.left+l.width/2,o=l.top+l.height/2;n(`การ์ดรูปที่ (${p.toFixed(0)}, ${o.toFixed(0)}) ${l.width.toFixed(0)}x${l.height.toFixed(0)} — คลิก 2 ครั้ง`);for(let r=0;r<2;r++){const a=document.elementFromPoint(p,o);a?(await Q(a),n(`คลิก ${r+1}/2 บน <${a.tagName.toLowerCase()}>`)):(await Q(s),n(`คลิก ${r+1}/2 บนการ์ด (สำรอง)`)),await f(300)}n("✅ คลิกการ์ดรูป 2 ครั้งเสร็จ")})(),!1}),n("สคริปต์ Google Flow พร้อมแล้ว — รอคำสั่ง"),(async()=>{try{const e=await new Promise(t=>{chrome.storage.local.get("netflow_preshow_overlay",i=>{if(chrome.runtime.lastError){t(null);return}t((i==null?void 0:i.netflow_preshow_overlay)||null)})});if(e&&e.timestamp&&Date.now()-e.timestamp<3e4){n("⚡ Pre-show overlay — แสดง overlay ทันที");try{Wt(e.theme)}catch{}try{te(e.sceneCount||1)}catch(t){n(`⚠️ pre-show overlay error: ${t.message}`)}chrome.storage.local.remove("netflow_preshow_overlay")}}catch{}})(),In()})();
