(() => {
  "use strict";

  const STATE_KEY = "__IRON_REACTOR_DYNAMIC__";
  window[STATE_KEY]?.cleanup?.();

  const blueprintUrl = __BLUEPRINT_DATA_URL__;
  const backgroundUrl = __BACKGROUND_DATA_URL__;
  const style = document.createElement("style");
  style.id = "iron-reactor-overlay-style";
  style.textContent = `
    html { --ir-glass-x: 58%; --ir-glass-y: 32%; }
    body > #root { position: relative; z-index: 1; }
    body > #root main.bg-surface,
    body > #root main.main-surface {
      background: radial-gradient(720px circle at var(--ir-glass-x) var(--ir-glass-y), rgb(167 244 255 / 5%), transparent 58%), rgb(5 9 13 / 11%) !important;
      backdrop-filter: blur(1.5px) saturate(112%) contrast(104%);
      isolation: isolate;
    }
    body > #root aside.app-shell-left-panel {
      background: radial-gradient(360px circle at var(--ir-glass-x) var(--ir-glass-y), rgb(177 247 255 / 8%), transparent 62%), linear-gradient(145deg, rgb(255 255 255 / 4%), transparent 38%), rgb(5 9 14 / 56%) !important;
      backdrop-filter: blur(18px) saturate(116%) contrast(105%);
      border-right: 1px solid rgb(178 240 250 / 11%);
      box-shadow: inset -1px 0 rgb(255 255 255 / 3%), 14px 0 36px rgb(0 0 0 / 16%);
    }
    body > #root [class*="_ApplicationMenuTopBar_"] {
      background: linear-gradient(180deg, rgb(255 255 255 / 5%), transparent), rgb(4 8 13 / 48%);
      backdrop-filter: blur(14px) saturate(112%);
      border-bottom: 1px solid rgb(188 244 252 / 8%);
    }
    body > #root [class*="_ComposerLayoutRoot_"] {
      background: radial-gradient(460px circle at var(--ir-glass-x) var(--ir-glass-y), rgb(181 248 255 / 11%), transparent 58%), linear-gradient(145deg, rgb(255 255 255 / 7%), transparent 42%), rgb(13 18 24 / 57%) !important;
      backdrop-filter: blur(22px) saturate(120%) contrast(106%);
      border: 1px solid rgb(198 248 255 / 13%);
      box-shadow: inset 0 1px rgb(255 255 255 / 10%), inset 0 -1px rgb(39 195 218 / 7%), 0 14px 42px rgb(0 0 0 / 24%);
      transition: border-color 280ms ease, box-shadow 380ms ease, background 500ms ease;
    }
    body > #root [class*="_ComposerLayoutRoot_"]:focus-within {
      border-color: rgb(128 232 247 / 30%);
      box-shadow: inset 0 1px rgb(255 255 255 / 13%), inset 0 -1px rgb(55 215 236 / 13%), 0 0 0 1px rgb(88 220 239 / 8%), 0 16px 48px rgb(0 0 0 / 28%);
    }
    body > #root .rounded-3xl.bg-surface-elevated-secondary {
      background: radial-gradient(320px circle at var(--ir-glass-x) var(--ir-glass-y), rgb(177 246 255 / 7%), transparent 62%), rgb(12 17 23 / 34%) !important;
      backdrop-filter: blur(9px) saturate(114%) contrast(104%);
      border: 1px solid rgb(192 245 253 / 12%);
      box-shadow: inset 0 1px rgb(255 255 255 / 8%), 0 16px 44px rgb(0 0 0 / 25%);
    }
    body > #root .rounded-3xl.bg-surface-elevated-secondary .bg-surface-elevated-secondary { background-color: transparent !important; }
    body > #root [data-app-action-sidebar-thread-selected="true"] {
      background: linear-gradient(105deg, rgb(174 242 251 / 12%), rgb(67 194 216 / 7%) 52%, rgb(255 255 255 / 4%)) !important;
      border: 1px solid rgb(177 239 249 / 10%);
      box-shadow: inset 0 1px rgb(255 255 255 / 7%), 0 5px 18px rgb(0 0 0 / 14%);
    }
    #iron-reactor-background, #iron-reactor-overlay { position: fixed; inset: 0; overflow: hidden; pointer-events: none; contain: layout paint; --ir-x: var(--ir-parallax-x, 0px); --ir-y: var(--ir-parallax-y, 0px); --ir-sidebar-width: 275px; }
    #iron-reactor-background { z-index: 0; }
    #iron-reactor-overlay { z-index: -1; }
    #iron-reactor-background .ir-wallpaper { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; opacity: .96; filter: brightness(.78) saturate(.96) contrast(1.04); }
    #iron-reactor-background .ir-main-veil { position: absolute; inset: 0; background: linear-gradient(90deg, rgb(3 7 11 / 54%), rgb(3 7 11 / 48%) 46%, rgb(3 7 11 / 42%)); }
    #iron-reactor-background .ir-sidebar-veil { position: absolute; inset: 0 auto 0 0; width: var(--ir-sidebar-width); background: rgb(7 11 17 / 38%); border-right: 1px solid rgb(128 222 236 / 11%); box-shadow: 14px 0 34px rgb(0 0 0 / 18%); }
    #iron-reactor-overlay .ir-armor-rig { position: absolute; left: 66%; top: 51%; width: clamp(210px, 24vw, 390px); aspect-ratio: 2 / 3; pointer-events: none; user-select: none; transform-origin: 50% 43%; transform: perspective(900px) translate(calc(-50% + var(--ir-x)), calc(-50% + var(--ir-y))) rotateX(var(--ir-rotate-x, 0deg)) rotateY(var(--ir-rotate-y, 0deg)) scale(1); transition: transform 1100ms cubic-bezier(.16,1,.3,1); will-change: transform; transform-style: preserve-3d; }
    #iron-reactor-overlay .ir-turntable { position: absolute; left: 50%; bottom: -1.5%; width: 72%; height: 12%; transform: translateX(-50%) rotateX(68deg); transform-style: preserve-3d; opacity: .24; transition: opacity 420ms ease, filter 420ms ease; }
    #iron-reactor-overlay .ir-turntable::before, #iron-reactor-overlay .ir-turntable::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 1px solid rgb(132 239 254 / 60%); box-shadow: 0 0 7px rgb(73 222 245 / 28%), inset 0 0 7px rgb(73 222 245 / 18%); animation: ir-turntable-spin 8s linear infinite; }
    #iron-reactor-overlay .ir-turntable::after { inset: 19% 12%; border-style: dashed; animation-direction: reverse; animation-duration: 5.5s; }
    #iron-reactor-overlay .ir-particle-halo { position: absolute; inset: -6% -18%; border-radius: 48%; opacity: .12; background: radial-gradient(ellipse, rgb(106 233 255 / 21%), rgb(215 173 101 / 5%) 35%, transparent 70%); filter: blur(14px); transition: opacity 700ms ease, transform 1050ms cubic-bezier(.16,1,.3,1); }
    #iron-reactor-overlay .ir-blueprint { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: .38; filter: brightness(1.02) contrast(1.18) drop-shadow(0 0 3px rgb(97 230 247 / 34%)); transition: opacity 650ms ease, filter 650ms ease; }
    #iron-reactor-overlay .ir-mark-hud { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; opacity: .34; filter: drop-shadow(0 0 3px rgb(103 235 255 / 45%)); transition: opacity 650ms ease, filter 650ms ease; }
    #iron-reactor-overlay .ir-mark-hud > g:not(.ir-nodes):not(.ir-mk3-system) { display: none; }
    #iron-reactor-overlay .ir-mk3-system { fill: none; stroke-linecap: round; stroke-linejoin: round; }
    #iron-reactor-overlay .ir-mk3-zone { opacity: .22; stroke: rgb(151 239 251 / 62%); stroke-width: 1.35; vector-effect: non-scaling-stroke; transition: opacity 320ms ease, filter 320ms ease, stroke 320ms ease; }
    #iron-reactor-overlay .ir-zone-head, #iron-reactor-overlay .ir-zone-left-foot, #iron-reactor-overlay .ir-zone-right-foot { opacity: .62; stroke: rgb(190 247 255 / 84%); stroke-width: 2; }
    #iron-reactor-overlay .ir-mk3-zone .ir-micro { stroke-width: .8; stroke-dasharray: 2 5; opacity: .72; }
    #iron-reactor-overlay .ir-particle-dot { fill: rgb(197 249 255 / 86%); stroke: none; filter: drop-shadow(0 0 2px rgb(92 231 250 / 78%)); transform-box: fill-box; transform-origin: center; animation: ir-mk3-particle-pulse 2.2s ease-in-out infinite alternate; }
    #iron-reactor-overlay .ir-particle-dot:nth-child(3n) { animation-delay: -700ms; }
    #iron-reactor-overlay .ir-particle-dot:nth-child(4n) { animation-delay: -1.3s; }
    #iron-reactor-overlay .ir-eye-plate { fill: rgb(188 249 255 / 38%); stroke: rgb(222 254 255 / 92%); stroke-width: 1.4; transition: fill 260ms ease, filter 260ms ease; }
    #iron-reactor-overlay .ir-mk3-secondary { opacity: .34; stroke: rgb(137 227 241 / 58%); stroke-width: 1.05; stroke-dasharray: 3 6; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-thruster-ray { opacity: .28; stroke: rgb(137 241 255 / 82%); stroke-width: 1.4; stroke-dasharray: 3 7; }
    #iron-reactor-overlay .ir-mk3-energy { opacity: .18; stroke: rgb(102 230 248 / 72%); stroke-width: 1.4; stroke-dasharray: 4 11; vector-effect: non-scaling-stroke; }
    html[data-ir-state="arming"] #iron-reactor-overlay .ir-mk3-energy { opacity: .62; animation: ir-mk3-energy-flow 1.4s linear infinite; }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-mk3-energy { opacity: .88; animation: ir-mk3-energy-flow .95s linear infinite; }
    html[data-ir-zone="head"] #iron-reactor-overlay .ir-zone-head,
    html[data-ir-zone="chest"] #iron-reactor-overlay .ir-zone-chest,
    html[data-ir-zone="left-arm"] #iron-reactor-overlay .ir-zone-left-arm,
    html[data-ir-zone="right-arm"] #iron-reactor-overlay .ir-zone-right-arm,
    html[data-ir-zone="waist"] #iron-reactor-overlay .ir-zone-waist,
    html[data-ir-zone="left-leg"] #iron-reactor-overlay .ir-zone-left-leg,
    html[data-ir-zone="right-leg"] #iron-reactor-overlay .ir-zone-right-leg { opacity: 1; stroke: rgb(218 252 255 / 94%); filter: drop-shadow(0 0 4px rgb(92 231 250 / 72%)); }
    html[data-ir-zone="left-foot"] #iron-reactor-overlay .ir-zone-left-foot,
    html[data-ir-zone="right-foot"] #iron-reactor-overlay .ir-zone-right-foot { opacity: 1; stroke: rgb(228 254 255 / 98%); filter: drop-shadow(0 0 5px rgb(76 228 251 / 80%)); }
    html[data-ir-zone="left-foot"] #iron-reactor-overlay .ir-zone-left-foot .ir-thruster-ray,
    html[data-ir-zone="right-foot"] #iron-reactor-overlay .ir-zone-right-foot .ir-thruster-ray { opacity: 1; animation: ir-mk3-thruster .7s linear infinite; }
    html[data-ir-zone="head"] #iron-reactor-overlay .ir-eye-plate { fill: rgb(226 254 255 / 94%); filter: drop-shadow(0 0 5px rgb(107 238 255 / 90%)); }
    html[data-ir-zone="chest"] #iron-reactor-overlay .ir-mk3-secondary,
    html[data-ir-zone="waist"] #iron-reactor-overlay .ir-mk3-secondary { opacity: .88; stroke-dasharray: 7 5; animation: ir-mk3-energy-flow 1.2s linear infinite; }
    #iron-reactor-overlay.ir-booting .ir-mk3-zone { animation: ir-mk3-boot 1.25s cubic-bezier(.2,.8,.2,1) both; }
    #iron-reactor-overlay.ir-booting .ir-zone-chest { animation-delay: 120ms; }
    #iron-reactor-overlay.ir-booting .ir-zone-left-arm, #iron-reactor-overlay.ir-booting .ir-zone-right-arm { animation-delay: 300ms; }
    #iron-reactor-overlay.ir-booting .ir-zone-waist { animation-delay: 470ms; }
    #iron-reactor-overlay.ir-booting .ir-zone-left-leg, #iron-reactor-overlay.ir-booting .ir-zone-right-leg { animation-delay: 610ms; }
    #iron-reactor-overlay.ir-booting .ir-zone-left-foot, #iron-reactor-overlay.ir-booting .ir-zone-right-foot { animation-delay: 700ms; }
    #iron-reactor-overlay.ir-booting .ir-zone-head { animation-delay: 760ms; }
    #iron-reactor-overlay .ir-mark-hud .ir-cyan { fill: rgb(95 230 249 / 3%); stroke: rgb(145 241 255 / 72%); stroke-width: 2.4; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-structure { fill: rgb(97 228 244 / 2%); stroke: rgb(177 244 252 / 82%); stroke-width: 2.7; stroke-linecap: round; stroke-dasharray: 1.4 4.2; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-structure-heavy { fill: none; stroke: rgb(210 251 255 / 92%); stroke-width: 3.4; stroke-linecap: round; stroke-dasharray: 1.2 3.1; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-node { fill: rgb(218 252 255 / 88%); stroke: rgb(93 228 245 / 75%); stroke-width: 1.4; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 5px rgb(97 233 250 / 72%)); }
    #iron-reactor-overlay .ir-mark-hud .ir-red { fill: rgb(132 20 24 / 5%); stroke: rgb(216 104 90 / 48%); stroke-width: 1.8; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-gold { fill: rgb(214 166 63 / 5%); stroke: rgb(244 210 131 / 54%); stroke-width: 1.8; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-silver { fill: rgb(222 232 235 / 5%); stroke: rgb(231 248 251 / 58%); stroke-width: 1.8; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-detail { fill: none; stroke: rgb(168 239 248 / 62%); stroke-width: 1.25; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-detail-fine { fill: none; stroke: rgb(139 225 238 / 42%); stroke-width: .8; stroke-linecap: round; stroke-dasharray: 2 5; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-fastener { fill: rgb(205 250 255 / 78%); stroke: rgb(87 218 238 / 65%); stroke-width: .7; vector-effect: non-scaling-stroke; }
    #iron-reactor-overlay .ir-mark-hud .ir-seam { fill: none; stroke-dasharray: 5 10; animation: ir-seam-flow 7s linear infinite; }
    #iron-reactor-overlay .ir-eye { position: absolute; top: 5.8%; width: 5.2%; height: .9%; opacity: .28; background: linear-gradient(90deg, transparent, #eaffff 28%, #8ef4ff 72%, transparent); filter: blur(.15px) drop-shadow(0 0 5px #7eeeff); clip-path: polygon(0 18%, 100% 0, 82% 100%, 10% 75%); transition: opacity 420ms ease, filter 420ms ease; }
    #iron-reactor-overlay .ir-eye-left { left: 42%; }
    #iron-reactor-overlay .ir-eye-right { right: 42%; transform: scaleX(-1); }
    #iron-reactor-overlay .ir-reactor { position: absolute; left: 50%; top: 20.85%; width: 9.3%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; opacity: .42; border: 1px solid rgb(162 247 255 / 70%); box-shadow: 0 0 8px rgb(93 228 255 / 48%), inset 0 0 7px rgb(241 255 255 / 54%); transition: opacity 450ms ease, filter 450ms ease, transform 700ms cubic-bezier(.16,1,.3,1); }
    #iron-reactor-overlay .ir-reactor::before, #iron-reactor-overlay .ir-reactor::after { content: ""; position: absolute; border-radius: 50%; }
    #iron-reactor-overlay .ir-reactor::before { inset: 12%; border: 1px dashed rgb(220 251 255 / 78%); animation: ir-reactor-spin 8s linear infinite; }
    #iron-reactor-overlay .ir-reactor::after { inset: 30%; background: #dffcff; box-shadow: 0 0 7px #99f4ff, 0 0 16px rgb(90 230 255 / 70%); animation: ir-reactor-pulse 2.8s ease-in-out infinite; }
    #iron-reactor-overlay .ir-scan { position: absolute; left: 14%; right: 14%; top: 4%; height: 1px; opacity: 0; background: linear-gradient(90deg, transparent, rgb(128 239 255 / 85%) 22% 78%, transparent); box-shadow: 0 0 8px rgb(88 232 255 / 80%); }
    #iron-reactor-overlay .ir-telemetry { position: absolute; left: 76%; top: 28%; width: max-content; padding-left: 12px; opacity: .2; color: rgb(169 242 252 / 82%); font: 600 7px/1.5 ui-monospace, SFMono-Regular, Consolas, monospace; letter-spacing: .13em; text-transform: uppercase; border-left: 1px solid rgb(126 234 249 / 45%); transition: opacity 450ms ease, transform 650ms cubic-bezier(.16,1,.3,1); }
    html[data-ir-state="arming"] #iron-reactor-overlay .ir-mark-hud { opacity: .58; }
    html[data-ir-state="arming"] #iron-reactor-overlay .ir-blueprint { opacity: .56; filter: brightness(1.25) contrast(1.16) drop-shadow(0 0 10px rgb(97 230 247 / 40%)); }
    html[data-ir-state="arming"] #iron-reactor-overlay .ir-detail-fine { opacity: .72; }
    html[data-ir-state="arming"] #iron-reactor-overlay .ir-eye { opacity: .78; }
    html[data-ir-state="arming"] #iron-reactor-overlay .ir-scan { opacity: .72; animation: ir-armor-scan 1.25s ease-in-out infinite; }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-armor-rig { transform: perspective(900px) translate(calc(-50% + var(--ir-x)), calc(-50% + var(--ir-y))) rotateX(var(--ir-rotate-x, 0deg)) rotateY(var(--ir-rotate-y, 0deg)) scale(1.25); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-turntable { opacity: .78; filter: drop-shadow(0 0 6px rgb(82 227 248 / 46%)); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-particle-halo { opacity: .42; transform: scale(1.12); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-mark-hud { opacity: .96; filter: drop-shadow(0 0 5px rgb(103 235 255 / 62%)); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-blueprint { opacity: .94; filter: brightness(1.52) contrast(1.34) drop-shadow(0 0 7px rgb(97 230 247 / 54%)); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-detail { stroke: rgb(191 247 253 / 78%); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-detail-fine { opacity: .9; animation: ir-detail-flow 5s linear infinite; }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-node { animation: ir-node-pulse 1.8s ease-in-out infinite alternate; }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-eye { opacity: 1; filter: brightness(1.35) drop-shadow(0 0 8px #9cf6ff); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-reactor { opacity: 1; filter: brightness(1.35); transform: translate(-50%, -50%) scale(1.18); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-scan { opacity: .9; animation: ir-armor-scan 1.6s ease-in-out infinite; }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-telemetry { opacity: .74; transform: translateX(7px); }
    @keyframes ir-seam-flow { to { stroke-dashoffset: -90; } }
    @keyframes ir-mk3-energy-flow { to { stroke-dashoffset: -60; } }
    @keyframes ir-mk3-boot { 0% { opacity: 0; stroke-dasharray: 1 18; } 48% { opacity: .95; stroke-dasharray: 8 4; filter: drop-shadow(0 0 5px rgb(91 231 250 / 75%)); } 100% { opacity: .22; stroke-dasharray: none; filter: none; } }
    @keyframes ir-mk3-particle-pulse { to { opacity: .38; transform: scale(.62); } }
    @keyframes ir-mk3-thruster { to { stroke-dashoffset: -30; } }
    @keyframes ir-turntable-spin { to { transform: rotateZ(360deg); } }
    @keyframes ir-detail-flow { to { stroke-dashoffset: -48; } }
    @keyframes ir-node-pulse { to { opacity: .45; transform: scale(.72); transform-origin: center; } }
    @keyframes ir-reactor-spin { to { transform: rotate(360deg); } }
    @keyframes ir-reactor-pulse { 0%,100% { opacity: .65; transform: scale(.84); } 50% { opacity: 1; transform: scale(1.06); } }
    @keyframes ir-armor-scan { 0% { top: 5%; } 52%,100% { top: 94%; } }
    @media (max-width: 760px) { #iron-reactor-overlay .ir-armor-rig { left: 70%; width: clamp(180px, 34vw, 300px); } #iron-reactor-overlay .ir-telemetry { display: none; } }
    @media (prefers-reduced-motion: reduce) { #iron-reactor-overlay .ir-armor-rig { transition-duration: 900ms; } #iron-reactor-overlay .ir-turntable::before { animation-duration: 16s; } #iron-reactor-overlay .ir-turntable::after { animation-duration: 11s; } #iron-reactor-overlay .ir-particle-dot { animation-duration: 4.4s; } }
  `;

  const overlay = document.createElement("div");
  overlay.id = "iron-reactor-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <img class="ir-wallpaper" alt="" decoding="async">
    <div class="ir-main-veil"></div>
    <div class="ir-sidebar-veil"></div>
    <div class="ir-armor-rig">
      <div class="ir-turntable"></div><div class="ir-particle-halo"></div>
      <img class="ir-blueprint" alt="" decoding="async">
      <svg class="ir-mark-hud" viewBox="0 0 1000 1500" aria-hidden="true">
        <g class="ir-structure">
          <!-- Proportions traced from the supplied front orthographic blueprint. -->
          <path class="ir-structure-heavy" d="M425 40h150l-9 145-28 33h-76l-28-33Z"/>
          <path d="M438 61h124l-5 91-24 35h-66l-24-35Z"/><path d="M449 129h102l-18 22h-66Z"/>
          <path class="ir-structure-heavy" d="M454 218 404 190l-54 50 42 42 72-32M546 218l50-28 54 50-42 42-72-32"/>
          <path class="ir-structure-heavy" d="M405 229 330 246 275 300 290 438l95 54 115-28 115 28 95-54 15-138-55-54-75-17-49 23h-52Z"/>
          <path d="M386 268 435 247h130l49 21-34 174-80 22-80-22Z"/>
          <path d="M420 295 463 273h74l43 22-26 79-54 25-54-25Z"/>
          <path class="ir-structure-heavy" d="M420 465 454 481h92l34-16-18 176-62 63-62-63Z"/>
          <path d="M445 493h110l-7 43-48 17-48-17ZM450 555l50 17 50-17-5 43-45 22-45-22ZM455 619l45 20 45-20-4 28-41 43-41-43Z"/>
          <path class="ir-structure-heavy" d="M438 641 500 704l62-63 81 70-31 107-112-39-112 39-31-107Z"/>
          <!-- Arms terminate at the upper-thigh line, as in the blueprint. -->
          <path class="ir-structure-heavy" d="M291 298 215 307l-30 75 20 132 76 21 50-82Z"/><path class="ir-structure-heavy" d="M709 298 785 307l30 75-20 132-76 21-50-82Z"/>
          <path d="M220 321 274 322l35 55-16 127-70-14-19-96Z"/><path d="M780 321 726 322l-35 55 16 127 70-14 19-96Z"/>
          <path class="ir-structure-heavy" d="M205 514 175 552l12 202 64 36 56-58-18-197Z"/><path class="ir-structure-heavy" d="M795 514 825 552l-12 202-64 36-56-58 18-197Z"/>
          <path d="M196 552 244 535l39 30-16 151-53 38-31-25Z"/><path d="M804 552 756 535l-39 30 16 151 53 38 31-25Z"/>
          <path class="ir-structure-heavy" d="M190 754 166 786l15 77 37 24 35-31-2-66Z"/><path class="ir-structure-heavy" d="M810 754 834 786l-15 77-37 24-35-31 2-66Z"/>
          <!-- Thick separated thighs, compact knees, long tapered shins. -->
          <path class="ir-structure-heavy" d="M388 794 332 822l-33 184 31 52 126-20 24-226Z"/><path class="ir-structure-heavy" d="M612 794 668 822l33 184-31 52-126-20-24-226Z"/>
          <path d="M371 829 423 813l38 24-24 175-87 16-20-40Z"/><path d="M629 829 577 813l-38 24 24 175 87 16 20-40Z"/>
          <path class="ir-structure-heavy" d="M330 1051 392 1028l69 27-17 108-111 0-27-59Z"/><path class="ir-structure-heavy" d="M670 1051 608 1028l-69 27 17 108 111 0 27-59Z"/>
          <path class="ir-structure-heavy" d="M333 1163h111l17 240-48 52-102-28 8-191Z"/><path class="ir-structure-heavy" d="M667 1163H556l-17 240 48 52 102-28-8-191Z"/>
          <path d="M359 1188h69l12 202-37 39-66-20 4-155Z"/><path d="M641 1188h-69l-12 202 37 39 66-20-4-155Z"/>
          <path class="ir-structure-heavy" d="M311 1427 413 1455l62 20-26 16H303l-19-24Z"/><path class="ir-structure-heavy" d="M689 1427 587 1455l-62 20 26 16h146l19-24Z"/>
        </g>
        <g class="ir-red">
          <path d="M425 40h150l-9 145-28 33h-76l-28-33Z"/>
          <path d="M405 229 330 246 275 300 290 438l95 54 115-28 115 28 95-54 15-138-55-54-75-17-49 23h-52Z"/>
          <path d="M205 514 175 552l12 202 64 36 56-58-18-197Z"/><path d="M795 514 825 552l-12 202-64 36-56-58 18-197Z"/>
          <path d="M333 1163h111l17 240-48 52-102-28 8-191Z"/><path d="M667 1163H556l-17 240 48 52 102-28-8-191Z"/>
        </g>
        <g class="ir-gold">
          <path d="M438 61h124l-5 91-24 35h-66l-24-35Z"/>
          <path d="M220 321 274 322l35 55-16 127-70-14-19-96Z"/><path d="M780 321 726 322l-35 55 16 127 70-14 19-96Z"/>
          <path d="M445 493h110l-7 43-48 17-48-17ZM450 555l50 17 50-17-5 43-45 22-45-22"/>
        </g>
        <g class="ir-silver">
          <path d="M454 218 404 190l-54 50 42 42 72-32M546 218l50-28 54 50-42 42-72-32"/>
          <path d="M371 829 423 813l38 24-24 175-87 16-20-40Z"/><path d="M629 829 577 813l-38 24 24 175 87 16 20-40Z"/>
        </g>
        <g class="ir-detail">
          <!-- Helmet: brow, temple, cheek, jaw and neck laminations. -->
          <path d="M438 61 463 48h74l25 13M444 94h112M449 129l19-17h64l19 17M443 152l24 35M557 152l-24 35M462 187l12 18h52l12-18"/>
          <path d="M455 218 467 232h66l12-14M459 230l-13 19 28 18h52l28-18-13-19"/>
          <!-- Clavicle hinges and layered shoulder caps. -->
          <path d="M404 213 375 222l-25 18M596 213l29 9 25 18M392 282l-34 20-12 43M608 282l34 20 12 43"/>
          <path d="M275 300 245 319l-18 44M725 300l30 19 18 44M290 438l35-42 5-150M710 438l-35-42-5-150"/>
          <path d="M305 271 294 302M695 271l11 31M331 255l-8 42M669 255l8 42"/>
          <!-- Chest plate locks, pectoral seams and reactor braces. -->
          <path d="M405 229 435 260l25 13M595 229l-30 31-25 13M386 268l42 32 24 19M614 268l-42 32-24 19"/>
          <path d="M420 374 386 402l-1 90M580 374l34 28 1 90M421 442l41-35M579 442l-41-35"/>
          <path d="M452 319h-31l-22 28M548 319h31l22 28M466 363l-23 46M534 363l23 46"/>
          <!-- Four abdominal laminations and articulated side ribs. -->
          <path d="M445 493 470 506h60l25-13M452 536l22 12h52l22-12M450 555l25 13h50l25-13M455 598l25 13h40l25-13M459 647l24 16h34l24-16"/>
          <path d="M438 497 410 519l18 27-21 29 26 25-19 30 24 27M562 497l28 22-18 27 21 29-26 25 19 30-24 27"/>
          <!-- Upper-arm bands, elbow bearings, gauntlet rails and wrist cuffs. -->
          <path d="M216 338 301 345M211 374l91 9M213 411l85 10M218 450l74 9M784 338l-85 7M789 374l-91 9M787 411l-85 10M782 450l-74 9"/>
          <circle cx="250" cy="525" r="24"/><circle cx="750" cy="525" r="24"/><circle cx="250" cy="525" r="12"/><circle cx="750" cy="525" r="12"/>
          <path d="M205 557 244 545l34 26-10 145-48 31-30-23ZM795 557l-39-12-34 26 10 145 48 31 30-23Z"/>
          <path d="M196 600 274 583M193 649l78-18M190 700l76-20M804 600l-78-17M807 649l-78-18M810 700l-76-20"/>
          <path d="M187 754 251 790M813 754l-64 36"/>
          <!-- Palms and articulated fingers. -->
          <path d="M190 777 217 766l25 22-6 51-19 23-24-16ZM810 777l-27-11-25 22 6 51 19 23 24-16Z"/>
          <path d="M181 805 204 820M179 828l25 12M183 850l24 8M819 805l-23 15M821 828l-25 12M817 850l-24 8"/>
          <!-- Hip sockets, pelvis hinges and thigh longitudinal rails. -->
          <circle cx="405" cy="800" r="23"/><circle cx="595" cy="800" r="23"/><circle cx="405" cy="800" r="10"/><circle cx="595" cy="800" r="10"/>
          <path d="M438 641 405 681l-48 30M562 641l33 40 48 30M388 818l-36 68-20 120M612 818l36 68 20 120"/>
          <path d="M371 829 393 852l-18 143M629 829l-22 23 18 143M423 813l-10 185M577 813l10 185"/>
          <path d="M347 906 443 884M340 955l100-23M653 906l-96-22M660 955l-100-23"/>
          <!-- Knee vent stacks, shin cores, ankle bearings and split toe caps. -->
          <path d="M330 1051 363 1070h75l23-15M670 1051l-33 19h-75l-23-15M333 1091h112M337 1115h104M667 1091H555M663 1115H559"/>
          <path d="M333 1163 363 1192h65l16-29M667 1163l-30 29h-65l-16-29M359 1205l31 21 31-21M641 1205l-31 21-31-21"/>
          <path d="M341 1254 390 1280l49-26M659 1254l-49 26-49-26M337 1342l55 31 49-31M663 1342l-55 31-49-31"/>
          <circle cx="390" cy="1413" r="15"/><circle cx="610" cy="1413" r="15"/>
          <path d="M311 1427 360 1453l53 2M689 1427l-49 26-53 2M303 1467h146M697 1467H551"/>
        </g>
        <g class="ir-detail-fine">
          <path d="M500 218v246M500 704v75M500 779v716"/>
          <path d="M330 246 385 492M670 246 615 492M175 552l132 180M825 552 693 732"/>
          <path d="M299 1006 456 1038M701 1006l-157 32M311 1427l138 64M689 1427l-138 64"/>
          <path d="M275 300 385 492 438 641 357 711M725 300 615 492 562 641 643 711"/>
        </g>
        <g class="ir-fasteners">
          <circle class="ir-fastener" cx="438" cy="61" r="3"/><circle class="ir-fastener" cx="562" cy="61" r="3"/>
          <circle class="ir-fastener" cx="330" cy="246" r="3"/><circle class="ir-fastener" cx="670" cy="246" r="3"/>
          <circle class="ir-fastener" cx="290" cy="438" r="3"/><circle class="ir-fastener" cx="710" cy="438" r="3"/>
          <circle class="ir-fastener" cx="205" cy="514" r="3"/><circle class="ir-fastener" cx="795" cy="514" r="3"/>
          <circle class="ir-fastener" cx="438" cy="641" r="3"/><circle class="ir-fastener" cx="562" cy="641" r="3"/>
          <circle class="ir-fastener" cx="332" cy="822" r="3"/><circle class="ir-fastener" cx="668" cy="822" r="3"/>
          <circle class="ir-fastener" cx="330" cy="1051" r="3"/><circle class="ir-fastener" cx="670" cy="1051" r="3"/>
          <circle class="ir-fastener" cx="333" cy="1163" r="3"/><circle class="ir-fastener" cx="667" cy="1163" r="3"/>
        </g>
        <g class="ir-cyan ir-seam">
          <path d="M500 218v58M405 229l-75 80M595 229l75 80M385 492l-58 52M615 492l58 52"/>
          <path d="M420 465 390 615l48 26M580 465l30 150-48 26M500 464v240"/>
          <path d="M388 794 337 935l25 112M612 794l51 141-25 112M456 810l-22 228M544 810l22 228"/>
          <path d="M333 1163 320 1325l-9 102M667 1163l13 162 9 102"/>
        </g>
        <g class="ir-cyan">
          <circle cx="500" cy="319" r="48" fill="none"/><circle cx="500" cy="319" r="34" fill="none" stroke-dasharray="10 8"/>
          <circle cx="285" cy="302" r="23" fill="none"/><circle cx="715" cy="302" r="23" fill="none"/>
          <path d="M452 319 404 300M548 319l48-19M462 355l-36 70M538 355l36 70" fill="none"/>
          <path d="M211 355 300 361M207 389l91 8M211 425l84 8M217 461l74 8M789 355l-89 6M793 389l-91 8M789 425l-84 8M783 461l-74 8" fill="none"/>
          <path d="M207 566 276 552M201 617l78-15M198 670l75-17M793 566l-69-14M799 617l-78-15M802 670l-75-17" fill="none"/>
          <path d="M382 850 438 832l7 164-68 14ZM618 850l-56-18-7 164 68 14Z" fill="none"/>
          <path d="M332 1080h117M329 1112h116M668 1080H551M671 1112H555" fill="none"/>
          <path d="M358 1201 421 1190l14 194-38 28-48-18ZM642 1201l-63-11-14 194 38 28 48-18Z" fill="none"/>
          <path d="M181 803 219 777l24 35-24 48M819 803l-38-26-24 35 24 48" fill="none"/>
        </g>
        <g class="ir-mk3-system">
          <g class="ir-mk3-zone ir-zone-head">
            <path d="M430 35 451 17h98l21 18-5 77-15 49-24 36-12 15h-28l-12-15-24-36-15-49Z"/>
            <path d="M446 48 467 32h66l21 16 2 58-15 43-22 29-7 15h-24l-7-15-22-29-15-43Z"/>
            <path d="M477 31v30h46V31M446 101h108"/>
            <path class="ir-eye-plate" d="M454 110 489 113l-9 14-22-3ZM546 110 511 113l9 14 22-3Z"/>
            <path d="M459 146 480 173h40l21-27M473 179l10 17h34l10-17"/>
            <circle class="ir-particle-dot" cx="449" cy="53" r="2.2"/><circle class="ir-particle-dot" cx="551" cy="53" r="2.2"/>
            <circle class="ir-particle-dot" cx="472" cy="176" r="2"/><circle class="ir-particle-dot" cx="528" cy="176" r="2"/>
          </g>
          <g class="ir-mk3-zone ir-zone-chest">
            <circle cx="500" cy="313" r="45"/><circle cx="500" cy="313" r="32"/><circle class="ir-micro" cx="500" cy="313" r="22"/>
            <path d="M364 247 429 222h142l65 25-55 72-45-18M419 301l-45 18-55-72M457 350l-73 77 52 36h128l52-36-73-77"/>
            <path d="M418 430 454 452h92l36-22M426 467l39 18h70l39-18M437 505l36 16h54l36-16"/>
            <path class="ir-micro" d="M402 386 439 405h122l37-19M414 445l-27 38M586 445l27 38"/>
          </g>
          <g class="ir-mk3-zone ir-zone-left-arm">
            <circle cx="282" cy="254" r="27"/><circle class="ir-micro" cx="282" cy="254" r="14"/>
            <path d="M251 286 207 315l-18 111 56 58 48-31 20-116Z"/>
            <path d="M215 330h76M204 369l91 8M198 410l88 9M206 460l63 23"/>
            <path d="M218 493 183 526l15 172 52 42 47-54-22-188Z"/>
            <path class="ir-micro" d="M201 545 273 528M198 592l79-18M199 642l82-20"/>
            <path d="M198 700 169 742l20 74 40 28 35-31-14-73Z"/>
          </g>
          <g class="ir-mk3-zone ir-zone-right-arm">
            <circle cx="718" cy="254" r="27"/><circle class="ir-micro" cx="718" cy="254" r="14"/>
            <path d="M749 286 793 315l18 111-56 58-48-31-20-116Z"/>
            <path d="M785 330h-76M796 369l-91 8M802 410l-88 9M794 460l-63 23"/>
            <path d="M782 493 817 526l-15 172-52 42-47-54 22-188Z"/>
            <path class="ir-micro" d="M799 545 727 528M802 592l-79-18M801 642l-82-20"/>
            <path d="M802 700 831 742l-20 74-40 28-35-31 14-73Z"/>
          </g>
          <g class="ir-mk3-zone ir-zone-waist">
            <path d="M438 524 424 594l34 78h84l34-78-14-70"/>
            <path d="M424 558 460 578h80l36-20M430 603l39 22h62l39-22M458 672l-51 51 35 86 58-25 58 25 35-86-51-51"/>
            <circle class="ir-micro" cx="430" cy="747" r="20"/><circle class="ir-micro" cx="570" cy="747" r="20"/>
          </g>
          <g class="ir-mk3-zone ir-zone-left-leg">
            <path d="M407 716 343 751l-35 226 43 66 104-24 20-263Z"/>
            <path d="M359 782 424 755l31 28-23 209-73 17-27-50Z"/>
            <path class="ir-micro" d="M339 837 440 810M329 891l106-27M320 944l109-25"/>
            <path d="M351 1043 409 1026l47 28-13 112H337l-20-61Z"/>
            <path d="M337 1166h106l12 217-52 72-87-28 9-196Z"/>
            <path class="ir-micro" d="M335 1228h99M329 1285h110M323 1341h120"/>
          </g>
          <g class="ir-mk3-zone ir-zone-right-leg">
            <path d="M593 716 657 751l35 226-43 66-104-24-20-263Z"/>
            <path d="M641 782 576 755l-31 28 23 209 73 17 27-50Z"/>
            <path class="ir-micro" d="M661 837 560 810M671 891l-106-27M680 944l-109-25"/>
            <path d="M649 1043 591 1026l-47 28 13 112h106l20-61Z"/>
            <path d="M663 1166H557l-12 217 52 72 87-28-9-196Z"/>
            <path class="ir-micro" d="M665 1228h-99M671 1285H561M677 1341H557"/>
          </g>
          <g class="ir-mk3-zone ir-zone-left-foot">
            <path d="M319 1404 354 1378h58l28 32 11 47-22 31H314l-17-23 10-44Z"/>
            <path d="M326 1415 358 1394h48l22 25-13 27h-86Z"/>
            <path d="M307 1457h122M329 1446l-22 11M415 1446l14 11M358 1394l-5 52M406 1394l9 52"/>
            <path class="ir-micro" d="M319 1427h101M338 1474h74"/>
            <path class="ir-thruster-ray" d="M341 1480v18M365 1480v18M390 1480v18M414 1480v18"/>
            <circle class="ir-particle-dot" cx="316" cy="1410" r="2"/><circle class="ir-particle-dot" cx="354" cy="1385" r="2.2"/><circle class="ir-particle-dot" cx="416" cy="1387" r="2.2"/><circle class="ir-particle-dot" cx="448" cy="1422" r="2"/><circle class="ir-particle-dot" cx="326" cy="1463" r="2.3"/><circle class="ir-particle-dot" cx="420" cy="1463" r="2.3"/>
          </g>
          <g class="ir-mk3-zone ir-zone-right-foot">
            <path d="M681 1404 646 1378h-58l-28 32-11 47 22 31h115l17-23-10-44Z"/>
            <path d="M674 1415 642 1394h-48l-22 25 13 27h86Z"/>
            <path d="M693 1457H571M671 1446l22 11M585 1446l-14 11M642 1394l5 52M594 1394l-9 52"/>
            <path class="ir-micro" d="M681 1427H580M662 1474h-74"/>
            <path class="ir-thruster-ray" d="M659 1480v18M635 1480v18M610 1480v18M586 1480v18"/>
            <circle class="ir-particle-dot" cx="684" cy="1410" r="2"/><circle class="ir-particle-dot" cx="646" cy="1385" r="2.2"/><circle class="ir-particle-dot" cx="584" cy="1387" r="2.2"/><circle class="ir-particle-dot" cx="552" cy="1422" r="2"/><circle class="ir-particle-dot" cx="674" cy="1463" r="2.3"/><circle class="ir-particle-dot" cx="580" cy="1463" r="2.3"/>
          </g>
          <g class="ir-mk3-energy">
            <path d="M500 313 452 340 384 427 282 254 245 484 223 702"/>
            <path d="M500 313 548 340 616 427 718 254 755 484 777 702"/>
            <path d="M500 358v252l-70 137-22 279-18 452"/>
            <path d="M500 358v252l70 137 22 279 18 452"/>
          </g>
          <g class="ir-mk3-secondary">
            <path d="M468 205h64M461 218h78M454 231h92"/>
            <path d="M308 239 335 226l23 14M692 239l-27-13-23 14"/>
            <circle cx="282" cy="254" r="18"/><circle cx="718" cy="254" r="18"/>
            <path d="M500 525v177M480 546h40M474 582h52M469 619h62M464 656h72"/>
            <circle cx="430" cy="747" r="14"/><circle cx="570" cy="747" r="14"/>
            <path d="M390 1364 382 1393M610 1364l8 29"/>
          </g>
        </g>
        <g class="ir-nodes">
          <circle class="ir-node" cx="500" cy="319" r="7"/>
          <circle class="ir-node" cx="285" cy="302" r="5"/><circle class="ir-node" cx="715" cy="302" r="5"/>
          <circle class="ir-node" cx="255" cy="532" r="4"/><circle class="ir-node" cx="745" cy="532" r="4"/>
          <circle class="ir-node" cx="220" cy="758" r="4"/><circle class="ir-node" cx="780" cy="758" r="4"/>
          <circle class="ir-node" cx="405" cy="800" r="5"/><circle class="ir-node" cx="595" cy="800" r="5"/>
          <circle class="ir-node" cx="390" cy="1088" r="5"/><circle class="ir-node" cx="610" cy="1088" r="5"/>
          <circle class="ir-node" cx="390" cy="1172" r="4"/><circle class="ir-node" cx="610" cy="1172" r="4"/>
        </g>
      </svg>
      <i class="ir-eye ir-eye-left"></i><i class="ir-eye ir-eye-right"></i>
      <div class="ir-reactor"></div><div class="ir-scan"></div>
      <div class="ir-telemetry">MARK SYSTEM<br>ARMOR LINK<br>REACTOR SYNC</div>
    </div>`;
  const blueprint = overlay.querySelector(".ir-blueprint");
  const wallpaper = overlay.querySelector(".ir-wallpaper");
  const backgroundLayer = document.createElement("div");
  backgroundLayer.id = "iron-reactor-background";
  backgroundLayer.append(wallpaper, overlay.querySelector(".ir-main-veil"), overlay.querySelector(".ir-sidebar-veil"));
  blueprint.src = blueprintUrl;
  wallpaper.src = backgroundUrl;
  document.head.append(style);
  document.body.append(backgroundLayer);
  const mainSurface = document.querySelector("main.main-surface");
  if (mainSurface) mainSurface.prepend(overlay);
  else document.body.append(overlay);
  overlay.classList.add("ir-booting");
  const bootTimer = window.setTimeout(() => overlay.classList.remove("ir-booting"), 2150);
  document.documentElement.dataset.ironReactorOverlay = "active";

  const syncSidebarWidth = () => {
    const sidebar = document.querySelector("aside.app-shell-left-panel");
    const width = sidebar?.getBoundingClientRect().width;
    if (width && width >= 180 && width <= 460) backgroundLayer.style.setProperty("--ir-sidebar-width", `${Math.round(width)}px`);
  };
  syncSidebarWidth();
  window.addEventListener("resize", syncSidebarWidth, { passive: true });

  let glassFrame = 0;
  let glassX = 58;
  let glassY = 32;
  const renderGlassLight = () => {
    glassFrame = 0;
    document.documentElement.style.setProperty("--ir-glass-x", `${glassX.toFixed(2)}%`);
    document.documentElement.style.setProperty("--ir-glass-y", `${glassY.toFixed(2)}%`);
  };
  const onGlassPointerMove = (event) => {
    glassX = (event.clientX / Math.max(1, innerWidth)) * 100;
    glassY = (event.clientY / Math.max(1, innerHeight)) * 100;
    if (!glassFrame) glassFrame = requestAnimationFrame(renderGlassLight);
  };
  document.addEventListener("pointermove", onGlassPointerMove, { passive: true });

  const interaction = window.IronReactorInteraction.install({
    root: document.documentElement,
    particle: overlay.querySelector(".ir-armor-rig"),
    holdMs: 480,
    zones: [
      { id: "head", x: .50, y: .08, rx: .14, ry: .10 },
      { id: "chest", x: .50, y: .25, rx: .22, ry: .16 },
      { id: "left-arm", x: .23, y: .38, rx: .16, ry: .28 },
      { id: "right-arm", x: .77, y: .38, rx: .16, ry: .28 },
      { id: "waist", x: .50, y: .46, rx: .18, ry: .12 },
      { id: "left-leg", x: .39, y: .74, rx: .15, ry: .29 },
      { id: "right-leg", x: .61, y: .74, rx: .15, ry: .29 },
      { id: "left-foot", x: .38, y: .96, rx: .14, ry: .075 },
      { id: "right-foot", x: .62, y: .96, rx: .14, ry: .075 },
    ],
  });
  const cleanup = () => {
    interaction.cleanup();
    window.clearTimeout(bootTimer);
    window.removeEventListener("resize", syncSidebarWidth);
    document.removeEventListener("pointermove", onGlassPointerMove);
    if (glassFrame) cancelAnimationFrame(glassFrame);
    document.documentElement.style.removeProperty("--ir-glass-x");
    document.documentElement.style.removeProperty("--ir-glass-y");
    overlay.remove();
    backgroundLayer.remove();
    style.remove();
    delete document.documentElement.dataset.ironReactorOverlay;
    delete window[STATE_KEY];
  };
  window[STATE_KEY] = { cleanup, particle: blueprint, overlay, get state() { return interaction.state; }, get zone() { return interaction.zone; } };
})();
