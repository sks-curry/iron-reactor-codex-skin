(() => {
  "use strict";

  const api = {
    install({ root = document.documentElement, particle, status, holdMs = 480, zones = [] } = {}) {
      if (!(particle instanceof Element)) throw new TypeError("particle element is required");

      let holdTimer = 0;
      let frame = 0;
      let state = "";
      let zone = "";
      let lastPointer = null;
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;
      const statusCopy = {
        idle: "MARK LINK · STANDBY",
        arming: "ARMOR SCAN · ACQUIRING",
        focused: "ARC REACTOR · ONLINE",
      };

      const setState = (next) => {
        if (state === next) return;
        state = next;
        root.dataset.irState = next;
        particle.classList.toggle("is-arming", next === "arming");
        particle.classList.toggle("is-focused", next === "focused");
        if (status) status.textContent = statusCopy[next] || next.toUpperCase();
      };

      const setZone = (next) => {
        if (zone === next) return;
        zone = next;
        if (next) root.dataset.irZone = next;
        else delete root.dataset.irZone;
      };

      const clearHold = () => {
        if (holdTimer) window.clearTimeout(holdTimer);
        holdTimer = 0;
      };

      const hitTest = (clientX, clientY) => {
        const rect = particle.getBoundingClientRect();
        if (!rect.width || !rect.height) return false;
        const x = (clientX - (rect.left + rect.width / 2)) / (rect.width * 0.37);
        const y = (clientY - (rect.top + rect.height / 2)) / (rect.height * 0.50);
        return x * x + y * y <= 1;
      };

      const updateParallax = (clientX, clientY) => {
        const motionFactor = reducedMotion?.matches ? 0.45 : 1;
        const x = Math.max(-1, Math.min(1, clientX / window.innerWidth * 2 - 1));
        const y = Math.max(-1, Math.min(1, clientY / window.innerHeight * 2 - 1));
        root.style.setProperty("--ir-parallax-x", `${(x * 7 * motionFactor).toFixed(2)}px`);
        root.style.setProperty("--ir-parallax-y", `${(y * 4 * motionFactor).toFixed(2)}px`);
        root.style.setProperty("--ir-rotate-y", `${(x * 5 * motionFactor).toFixed(2)}deg`);
        root.style.setProperty("--ir-rotate-x", `${(-y * 2 * motionFactor).toFixed(2)}deg`);
      };

      const updateZone = (clientX, clientY) => {
        const rect = particle.getBoundingClientRect();
        const px = (clientX - rect.left) / Math.max(1, rect.width);
        const py = (clientY - rect.top) / Math.max(1, rect.height);
        let nearest = null;
        let nearestScore = Infinity;
        for (const candidate of zones) {
          const dx = (px - candidate.x) / candidate.rx;
          const dy = (py - candidate.y) / candidate.ry;
          const score = dx * dx + dy * dy;
          if (score <= 1 && score < nearestScore) { nearest = candidate; nearestScore = score; }
        }
        setZone(nearest?.id || "");
      };

      const processPointer = () => {
        frame = 0;
        if (!lastPointer) return;
        updateParallax(lastPointer.clientX, lastPointer.clientY);
        const inside = hitTest(lastPointer.clientX, lastPointer.clientY);
        if (!inside) {
          clearHold();
          setZone("");
          setState("idle");
          return;
        }
        updateZone(lastPointer.clientX, lastPointer.clientY);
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
        setZone("");
        setState("idle");
      };

      document.addEventListener("pointermove", onPointerMove, { passive: true, capture: true });
      document.addEventListener("pointerleave", onPointerLeave, { passive: true });
      window.addEventListener("blur", onPointerLeave, { passive: true });
      setState("idle");

      return {
        get state() { return state; },
        get zone() { return zone; },
        cleanup() {
          clearHold();
          if (frame) window.cancelAnimationFrame(frame);
          document.removeEventListener("pointermove", onPointerMove, { capture: true });
          document.removeEventListener("pointerleave", onPointerLeave);
          window.removeEventListener("blur", onPointerLeave);
          particle.classList.remove("is-arming", "is-focused");
          delete root.dataset.irState;
          delete root.dataset.irZone;
          root.style.removeProperty("--ir-parallax-x");
          root.style.removeProperty("--ir-parallax-y");
          root.style.removeProperty("--ir-rotate-y");
          root.style.removeProperty("--ir-rotate-x");
        },
      };
    },
  };

  window.IronReactorInteraction = api;
})();
