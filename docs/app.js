(() => {
  "use strict";

  const canvas = document.getElementById("signal");
  const video = document.getElementById("demo-video");
  const media = document.querySelector(".media");
  const soundToggle = document.getElementById("sound-toggle");
  const motionToggle = document.getElementById("motion-toggle");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let running = !reduce.matches;
  let videoVisible = true;
  let rafId = null;
  let lastFrame = 0;
  let width = 1;
  let height = 1;
  let dpr = 1;
  let ctx = null;

  const startCanvas = () => {
    if (!ctx || rafId !== null) return;
    rafId = window.requestAnimationFrame(loop);
  };

  const stopCanvas = () => {
    if (rafId === null) return;
    window.cancelAnimationFrame(rafId);
    rafId = null;
  };

  const syncMotion = () => {
    const backgroundRun = running && !document.hidden;
    const videoRun = running && videoVisible && !document.hidden;

    if (video) {
      if (videoRun) {
        const play = video.play();
        if (play && typeof play.catch === "function") play.catch(() => {});
      } else {
        video.pause();
      }
    }

    if (backgroundRun) startCanvas();
    else stopCanvas();

    if (motionToggle) {
      const label = backgroundRun ? "Pause motion" : "Play motion";
      motionToggle.setAttribute("aria-pressed", String(backgroundRun));
      motionToggle.setAttribute("aria-label", label);
      motionToggle.setAttribute("title", label);
    }
  };

  const loop = (now) => {
    rafId = window.requestAnimationFrame(loop);
    if (now - lastFrame < 32) return;
    lastFrame = now;
    drawBackground(now);
  };

  const drawBackground = (now) => {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    window.FalsityField.draw(ctx, width, height, now);
  };

  const resizeCanvas = () => {
    if (!canvas) return;
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackground(performance.now());
    }
  };

  if (canvas && window.FalsityField) {
    ctx = canvas.getContext("2d", { alpha: false });
    if (ctx) {
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);
      drawBackground(performance.now());
    }
  }

  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      running = !running;
      syncMotion();
    });
  }

  if (soundToggle && video) {
    soundToggle.addEventListener("click", () => {
      video.muted = !video.muted;
      const soundOn = !video.muted;
      const label = soundOn ? "Sound on" : "Sound off";
      soundToggle.setAttribute("aria-pressed", String(soundOn));
      soundToggle.setAttribute("aria-label", label);
      soundToggle.setAttribute("title", label);
    });
  }

  if (video) {
    video.muted = true;
    video.addEventListener("error", () => {
      if (soundToggle) soundToggle.hidden = true;
      if (motionToggle) motionToggle.hidden = true;
    });
  }

  if ("IntersectionObserver" in window && media) {
    const observer = new IntersectionObserver((entries) => {
      videoVisible = entries[0].isIntersecting;
      syncMotion();
    }, { threshold: 0.1 });
    observer.observe(media);
  }

  document.addEventListener("visibilitychange", syncMotion);

  syncMotion();
})();
