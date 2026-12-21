(() => {
  "use strict";

  const demo = document.querySelector(".demo");
  const canvas = document.getElementById("signal");
  const video = document.getElementById("demo-video");
  const motionToggle = document.getElementById("motion-toggle");
  const soundToggle = document.getElementById("sound-toggle");
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  /* ---------- Menu ---------- */
  if (menuBtn && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    menuBtn.addEventListener("click", () => {
      setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1020) setMenu(false);
    });
  }

  /* ---------- Motion state ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let running = !reduce.matches;
  let videoVisible = true;
  let rafId = null;
  let lastFrame = 0;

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
      motionToggle.textContent = backgroundRun ? "Pause motion" : "Play motion";
      motionToggle.setAttribute("aria-pressed", String(backgroundRun));
    }
  };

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
      soundToggle.textContent = soundOn ? "Sound on" : "Sound off";
      soundToggle.setAttribute("aria-pressed", String(soundOn));
    });
  }

  if (video) {
    video.muted = true;
    video.addEventListener("error", () => {
      if (motionToggle) motionToggle.hidden = true;
      if (soundToggle) soundToggle.hidden = true;
    });
  }

  if ("IntersectionObserver" in window && demo) {
    const observer = new IntersectionObserver((entries) => {
      videoVisible = entries[0].isIntersecting;
      syncMotion();
    }, { threshold: 0.1 });
    observer.observe(demo);
  }

  document.addEventListener("visibilitychange", syncMotion);

  /* ---------- Halftone + heat field ---------- */
  let ctx = null;
  let width = 0;
  let height = 0;
  let dpr = 1;

  const pointer = {
    x: 0.72,
    y: 0.34,
    tx: 0.72,
    ty: 0.34,
  };

  const TAU = Math.PI * 2;

  const resizeCanvas = () => {
    if (!canvas || !ctx) return;

    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = (time) => {
    if (!ctx) return;

    const t = time / 1000;
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    const base = ctx.createLinearGradient(0, 0, width, height);
    base.addColorStop(0, "#0A207F");
    base.addColorStop(0.5, "#061247");
    base.addColorStop(1, "#020617");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(
      width * 0.76, height * 0.16, 0,
      width * 0.76, height * 0.16, width * 0.72
    );
    glow.addColorStop(0, "rgba(45, 104, 255, 0.5)");
    glow.addColorStop(0.46, "rgba(25, 62, 200, 0.18)");
    glow.addColorStop(1, "rgba(2, 6, 23, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const sources = [
      { x: pointer.x, y: pointer.y, r: 0.26 },
      { x: 0.22 + 0.06 * Math.sin(t * 0.13), y: 0.72 + 0.05 * Math.cos(t * 0.17), r: 0.29 },
      { x: 0.9 + 0.05 * Math.sin(t * 0.11 + 1.3), y: 0.2 + 0.05 * Math.cos(t * 0.19), r: 0.24 },
    ];

    const gap = 12;

    ctx.fillStyle = "#80B6FF";
    for (let y = -gap; y < height + gap; y += gap) {
      for (let x = -gap; x < width + gap; x += gap) {
        const nx = x / width;
        const ny = y / height;

        const n = 0.5
          + 0.22 * Math.sin(nx * 8 + t * 0.22)
          + 0.18 * Math.sin(ny * 11 - t * 0.17 + nx * 3)
          + 0.10 * Math.sin((nx + ny) * 17 + t * 0.3);

        let heat = 0;
        for (const source of sources) {
          const dx = nx - source.x;
          const dy = ny - source.y;
          heat += Math.exp(-(dx * dx + dy * dy) / (source.r * source.r));
        }
        heat = Math.min(1, heat);

        const radius = gap * (0.08 + 0.36 * Math.max(0, Math.min(1, n)) + 0.13 * heat);
        ctx.globalAlpha = 0.3 + 0.4 * Math.max(0, Math.min(1, n));
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, TAU);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    ctx.save();
    ctx.globalCompositeOperation = "screen";

    for (const source of sources) {
      const sx = source.x * width;
      const sy = source.y * height;
      const radius = Math.max(width, height) * source.r;
      const heat = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius);
      heat.addColorStop(0, "rgba(255, 92, 48, 0.64)");
      heat.addColorStop(0.3, "rgba(255, 168, 75, 0.28)");
      heat.addColorStop(0.62, "rgba(255, 92, 48, 0.08)");
      heat.addColorStop(1, "rgba(255, 92, 48, 0)");
      ctx.fillStyle = heat;
      ctx.fillRect(0, 0, width, height);
    }

    ctx.restore();

    const scanY = ((t * 58) % (height + 180)) - 90;
    const scan = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
    scan.addColorStop(0, "rgba(122, 242, 255, 0)");
    scan.addColorStop(0.5, "rgba(122, 242, 255, 0.075)");
    scan.addColorStop(1, "rgba(122, 242, 255, 0)");
    ctx.fillStyle = scan;
    ctx.fillRect(0, scanY - 24, width, 48);
  };

  const loop = (now) => {
    rafId = window.requestAnimationFrame(loop);
    if (now - lastFrame < 32) return;
    lastFrame = now;
    draw(now);
  };

  const startCanvas = () => {
    if (!ctx || rafId !== null) return;
    rafId = window.requestAnimationFrame(loop);
  };

  const stopCanvas = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  if (canvas) {
    ctx = canvas.getContext("2d", { alpha: false });
    if (ctx) {
      resizeCanvas();

      window.addEventListener("resize", () => {
        resizeCanvas();
        if (rafId === null) draw(performance.now());
      });

      window.addEventListener("pointermove", (event) => {
        pointer.tx = Math.min(1, Math.max(0, event.clientX / width));
        pointer.ty = Math.min(1, Math.max(0, event.clientY / height));
      });

      draw(performance.now());
    }
  }

  syncMotion();
})();
