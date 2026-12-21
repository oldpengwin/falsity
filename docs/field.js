/* The moving field shared by the site and the film end card. */
(() => {
  "use strict";

  const TAU = Math.PI * 2;

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smoothstep = (a, b, v) => {
    const t = clamp01((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  const draw = (ctx, width, height, time) => {
    const t = time / 1000;

    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#030817";
    ctx.fillRect(0, 0, width, height);

    const top = ctx.createRadialGradient(
      width * 0.78, height * 0.16, 0,
      width * 0.78, height * 0.16, Math.max(width, height) * 0.95
    );
    top.addColorStop(0, "rgba(24, 67, 201, 0.72)");
    top.addColorStop(0.42, "rgba(11, 31, 108, 0.26)");
    top.addColorStop(1, "rgba(3, 8, 23, 0)");
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, width, height);

    const low = ctx.createRadialGradient(
      width * 0.96, height * 0.9, 0,
      width * 0.96, height * 0.9, Math.max(width, height) * 0.6
    );
    low.addColorStop(0, "rgba(0, 104, 255, 0.2)");
    low.addColorStop(1, "rgba(3, 8, 23, 0)");
    ctx.fillStyle = low;
    ctx.fillRect(0, 0, width, height);

    /* Halftone wave. The field is mostly on the right and lower edge; the
       left stays quiet behind the type. */
    const gap = Math.max(18, Math.min(width, height) / 48);
    ctx.fillStyle = "#4D8FFF";

    for (let y = -gap; y < height + gap; y += gap) {
      for (let x = -gap; x < width + gap; x += gap) {
        const nx = x / width;
        const ny = y / height;

        const phase = nx * 8.5 + ny * 4.0 + t * 1.05
          + Math.sin(ny * 5.5 - t * 0.36) * 1.25;
        const phase2 = nx * 3.0 - ny * 6.5 - t * 0.58;
        const wave = 0.5 + 0.5 * Math.sin(phase);
        const wave2 = 0.5 + 0.5 * Math.sin(phase2);
        const energy = Math.pow(0.68 * wave + 0.32 * wave2, 2.15);

        const right = smoothstep(0.3, 0.92, nx);
        const lowEdge = smoothstep(0.22, 1.05, ny);
        const mask = Math.max(right, lowEdge * 0.46);

        const alpha = 0.035 + 0.5 * energy * mask;
        const radius = gap * (0.045 + 0.36 * energy * (0.35 + 0.65 * mask));

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, TAU);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    /* A thermal ribbon crossing the right side. It is the only warm colour. */
    ctx.save();
    ctx.globalCompositeOperation = "screen";

    for (let i = 0; i < 9; i += 1) {
      const p = i / 8;
      const bx = width * (0.52 + 0.5 * p)
        + Math.sin(t * 0.33 + i * 0.74) * width * 0.024;
      const by = height * (0.5 + 0.26 * Math.sin(p * Math.PI * 1.55 + t * 0.28))
        + Math.cos(t * 0.24 + i * 0.5) * height * 0.024;
      const radius = width * (0.09 + 0.075 * Math.sin(p * Math.PI));
      const heat = ctx.createRadialGradient(bx, by, 0, bx, by, radius);
      heat.addColorStop(0, "rgba(255, 82, 38, 0.38)");
      heat.addColorStop(0.46, "rgba(255, 154, 58, 0.16)");
      heat.addColorStop(1, "rgba(255, 82, 38, 0)");
      ctx.fillStyle = heat;
      ctx.fillRect(0, 0, width, height);
    }

    const scanY = ((t * 0.07) % 1) * height;
    const scan = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
    scan.addColorStop(0, "rgba(120, 238, 255, 0)");
    scan.addColorStop(0.5, "rgba(120, 238, 255, 0.055)");
    scan.addColorStop(1, "rgba(120, 238, 255, 0)");
    ctx.fillStyle = scan;
    ctx.fillRect(0, scanY - 40, width, 80);

    ctx.restore();
    ctx.restore();
  };

  window.FalsityField = { draw };
})();
