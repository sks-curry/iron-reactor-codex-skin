(() => {
  "use strict";

  const api = {
    install({ root = document.documentElement, particle, status, holdMs = 480 } = {}) {
      if (!(particle instanceof Element)) throw new TypeError("particle element is required");

      let holdTimer = 0;
      let frame = 0;
    let state = "";
      let lastPointer = null;
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;

      const setState = (next) => {
        if (state === next) return;
        state = next;
        root.dataset.irState = next;
        particle.classList.toggle("is-arming", next === "arming");
        particle.classList.toggle("is-focused", next === "focused");
        if (status) status.textContent = next.toUpperCase();
      };

      const clearHold = () => {
        if (holdTimer) window.clearTimeout(holdTimer);
        holdTimer = 0;
      };

      const hitTest = (clientX, clientY) => {
        const rect = particle.getBoundingClientRect();
        if (!rect.width || !rect.height) return false;
        const x = (clientX - (rect.left + rect.width / 2)) / (rect.width * 0.37);
        const y = (clientY - (rect.top + rect.height / 2)) / (rect.height * 0.46);
        return x * x + y * y <= 1;
      };

      const updateParallax = (clientX, clientY) => {
        if (reducedMotion?.matches) return;
        const x = Math.max(-1, Math.min(1, clientX / window.innerWidth * 2 - 1));
        const y = Math.max(-1, Math.min(1, clientY / window.innerHeight * 2 - 1));
        root.style.setProperty("--ir-parallax-x", `${(x * 7).toFixed(2)}px`);
        root.style.setProperty("--ir-parallax-y", `${(y * 4).toFixed(2)}px`);
      };

      const processPointer = () => {
        frame = 0;
        if (!lastPointer) return;
        updateParallax(lastPointer.clientX, lastPointer.clientY);
        const inside = hitTest(lastPointer.clientX, lastPointer.clientY);
        if (!inside) {
          clearHold();
          setState("idle");
          return;
        }
        if (state === "idle") {
          setState("arming");
          clearHold();
          holdTimer = window.setTimeout(() => {
            holdTimer = 0;
            if (lastPointer && hitTest(lastPointer.clientX, lastPointer.clientY)) setState("focused");
          }, holdMs);
        }
      };

      const onPointerMove = (event) => {
        lastPointer = event;
        if (!frame) frame = window.requestAnimationFrame(processPointer);
      };

      const onPointerLeave = () => {
        lastPointer = null;
        clearHold();
        setState("idle");
      };

      document.addEventListener("pointermove", onPointerMove, { passive: true, capture: true });
      document.addEventListener("pointerleave", onPointerLeave, { passive: true });
      window.addEventListener("blur", onPointerLeave, { passive: true });
      setState("idle");

      return {
        get state() { return state; },
        cleanup() {
          clearHold();
          if (frame) window.cancelAnimationFrame(frame);
          document.removeEventListener("pointermove", onPointerMove, { capture: true });
          document.removeEventListener("pointerleave", onPointerLeave);
          window.removeEventListener("blur", onPointerLeave);
          particle.classList.remove("is-arming", "is-focused");
          delete root.dataset.irState;
          root.style.removeProperty("--ir-parallax-x");
          root.style.removeProperty("--ir-parallax-y");
        },
      };
    },
  };

  window.IronReactorInteraction = api;
})();
