(() => {
  "use strict";

  const STATE_KEY = "__IRON_REACTOR_DYNAMIC__";
  window[STATE_KEY]?.cleanup?.();

  const particleUrl = __PARTICLE_DATA_URL__;
  const style = document.createElement("style");
  style.id = "iron-reactor-overlay-style";
  style.textContent = `
    #iron-reactor-overlay { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; contain: layout paint; }
    #iron-reactor-overlay .ir-particle-halo, #iron-reactor-overlay .ir-particle { position: absolute; left: 66%; top: 51%; pointer-events: none; user-select: none; transform-origin: 50% 48%; }
    #iron-reactor-overlay .ir-particle-halo { width: min(32vw, 500px); aspect-ratio: .72; border-radius: 50%; opacity: .18; background: radial-gradient(ellipse, rgb(106 233 255 / 24%), rgb(215 173 101 / 8%) 35%, transparent 70%); filter: blur(22px); transform: translate(calc(-50% + var(--ir-parallax-x, 0px)), calc(-50% + var(--ir-parallax-y, 0px))) scale(.96); transition: transform 1100ms cubic-bezier(.16,1,.3,1), opacity 700ms ease; }
    #iron-reactor-overlay .ir-particle { width: clamp(210px, 24vw, 390px); max-height: 78vh; object-fit: contain; opacity: .34; filter: saturate(.72) brightness(.86) drop-shadow(0 0 12px rgb(96 231 255 / 24%)); transform: translate(calc(-50% + var(--ir-parallax-x, 0px)), calc(-50% + var(--ir-parallax-y, 0px))) scale(1); transition: transform 1150ms cubic-bezier(.16,1,.3,1), opacity 650ms ease, filter 650ms ease; will-change: transform, opacity, filter; }
    #iron-reactor-overlay .ir-particle.is-arming { opacity: .46; filter: saturate(.8) brightness(.94) drop-shadow(0 0 18px rgb(96 231 255 / 38%)); }
    #iron-reactor-overlay .ir-particle.is-focused { opacity: .70; filter: saturate(.92) brightness(1.05) drop-shadow(0 0 22px rgb(96 231 255 / 52%)) drop-shadow(0 0 40px rgb(215 173 101 / 18%)); transform: translate(calc(-50% + var(--ir-parallax-x, 0px)), calc(-50% + var(--ir-parallax-y, 0px))) scale(1.34); }
    html[data-ir-state="focused"] #iron-reactor-overlay .ir-particle-halo { opacity: .48; transform: translate(calc(-50% + var(--ir-parallax-x, 0px)), calc(-50% + var(--ir-parallax-y, 0px))) scale(1.34); }
    @media (prefers-reduced-motion: reduce) { #iron-reactor-overlay .ir-particle, #iron-reactor-overlay .ir-particle-halo { transition: none; transform: translate(-50%, -50%) scale(1); } #iron-reactor-overlay .ir-particle.is-focused { opacity: .54; transform: translate(-50%, -50%) scale(1); } }
  `;

  const overlay = document.createElement("div");
  overlay.id = "iron-reactor-overlay";
  overlay.setAttribute("aria-hidden", "true");
  const halo = document.createElement("div");
  halo.className = "ir-particle-halo";
  const particle = document.createElement("img");
  particle.className = "ir-particle";
  particle.alt = "";
  particle.decoding = "async";
  particle.src = particleUrl;
  overlay.append(halo, particle);
  document.head.append(style);
  document.body.append(overlay);
  document.documentElement.dataset.ironReactorOverlay = "active";

  const interaction = window.IronReactorInteraction.install({
    root: document.documentElement,
    particle,
    holdMs: 480,
  });

  const cleanup = () => {
    interaction.cleanup();
    overlay.remove();
    style.remove();
    delete document.documentElement.dataset.ironReactorOverlay;
    delete window[STATE_KEY];
  };

  window[STATE_KEY] = { cleanup, particle, overlay, get state() { return interaction.state; } };
})();
