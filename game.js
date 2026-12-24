(() => {
  "use strict";

  const LOGICAL_WIDTH = 960;
  const LOGICAL_HEIGHT = 640;

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const STATE = {
    START: "start",
    READY: "ready",
  };

  let currentState = STATE.START;
  let hoveredStartButton = false;

  const startButton = {
    x: LOGICAL_WIDTH / 2 - 110,
    y: LOGICAL_HEIGHT / 2 + 56,
    width: 220,
    height: 54,
    radius: 10,
  };

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = LOGICAL_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getCanvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_WIDTH / rect.width;
    const scaleY = LOGICAL_HEIGHT / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  function isPointInButton(point, btn) {
    return (
      point.x >= btn.x &&
      point.x <= btn.x + btn.width &&
      point.y >= btn.y &&
      point.y <= btn.y + btn.height
    );
  }

  function drawRoundedRect(x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawBackground() {
    ctx.fillStyle = "#111625";
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle background grid
    ctx.strokeStyle = "rgba(120, 148, 214, 0.08)";
    ctx.lineWidth = 1;
    const gridSize = 40;

    for (let x = gridSize; x < LOGICAL_WIDTH; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_HEIGHT);
      ctx.stroke();
    }

    for (let y = gridSize; y < LOGICAL_HEIGHT; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
      ctx.stroke();
    }
  }

  function drawStartScreen() {
    drawBackground();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Eyebrow label
    ctx.fillStyle = "#7aa2f7";
    ctx.font = "600 14px system-ui, -apple-system, sans-serif";
    ctx.fillText("G1464", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 110);

    // Game title
    ctx.fillStyle = "#e6edf7";
    ctx.font = "700 48px system-ui, -apple-system, sans-serif";
    ctx.fillText("LOOM QUADRUPOLE", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 60);

    // Subtitle
    ctx.fillStyle = "#9aa7c7";
    ctx.font = "400 18px system-ui, -apple-system, sans-serif";
    ctx.fillText("2D Physics Puzzle", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 10);

    // Start button
    drawRoundedRect(
      startButton.x,
      startButton.y,
      startButton.width,
      startButton.height,
      startButton.radius
    );
    ctx.fillStyle = hoveredStartButton ? "#4c7cf0" : "#3a66d8";
    ctx.fill();
    ctx.strokeStyle = "#7aa2f7";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      "START",
      startButton.x + startButton.width / 2,
      startButton.y + startButton.height / 2
    );

    // Controls hint
    ctx.fillStyle = "#6c7a9c";
    ctx.font = "400 13px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      "Click START or press Enter / Space",
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT / 2 + 140
    );
  }

  function drawLoftBackground() {
    // Deep loft backdrop gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    bgGrad.addColorStop(0, "#141824");
    bgGrad.addColorStop(0.55, "#1b2133");
    bgGrad.addColorStop(1, "#121521");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Distant timber rafters & loft beams (scenery layer)
    ctx.fillStyle = "#191e2e";
    ctx.fillRect(0, 0, LOGICAL_WIDTH, 44);
    ctx.fillStyle = "#22293d";
    ctx.fillRect(0, 44, LOGICAL_WIDTH, 8);

    // Angled roof trusses
    ctx.strokeStyle = "#232a3f";
    ctx.lineWidth = 10;
    for (let x = 80; x < LOGICAL_WIDTH; x += 220) {
      ctx.beginPath();
      ctx.moveTo(x, 44);
      ctx.lineTo(x + 60, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x + 110, 44);
      ctx.lineTo(x + 50, 0);
      ctx.stroke();
    }

    // Soft clerestory light shafts
    const lightGrad = ctx.createLinearGradient(180, 44, 340, 460);
    lightGrad.addColorStop(0, "rgba(255, 224, 178, 0.06)");
    lightGrad.addColorStop(1, "rgba(255, 224, 178, 0)");
    ctx.fillStyle = lightGrad;
    ctx.beginPath();
    ctx.moveTo(140, 44);
    ctx.lineTo(300, 44);
    ctx.lineTo(440, 520);
    ctx.lineTo(200, 520);
    ctx.closePath();
    ctx.fill();

    // Loft floorboards
    ctx.fillStyle = "#1a171c";
    ctx.fillRect(0, 548, LOGICAL_WIDTH, LOGICAL_HEIGHT - 548);
    ctx.strokeStyle = "#2a232b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 548);
    ctx.lineTo(LOGICAL_WIDTH, 548);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    for (let y = 568; y < LOGICAL_HEIGHT; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
      ctx.stroke();
    }
  }

  function drawLoomStructure() {
    // Main wooden loom frame (midground scenery)
    const loomX = 110;
    const loomY = 96;
    const loomW = 360;
    const loomH = 452;

    // Uprights
    ctx.fillStyle = "#3b2c26";
    ctx.fillRect(loomX, loomY, 22, loomH);
    ctx.fillRect(loomX + loomW - 22, loomY, 22, loomH);

    // Top & bottom crossbeams
    ctx.fillStyle = "#4a3730";
    ctx.fillRect(loomX - 10, loomY, loomW + 20, 20);
    ctx.fillRect(loomX - 10, loomY + loomH - 28, loomW + 20, 24);

    // Heddle bar
    ctx.fillStyle = "#5c453c";
    ctx.fillRect(loomX + 18, loomY + 135, loomW - 36, 10);

    // Warp threads (vertical tensioned threads)
    const warpStartX = loomX + 42;
    const warpEndX = loomX + loomW - 42;
    const warpCount = 16;
    const warpStep = (warpEndX - warpStartX) / (warpCount - 1);

    for (let i = 0; i < warpCount; i++) {
      const wx = warpStartX + i * warpStep;
      ctx.strokeStyle = i % 2 === 0 ? "rgba(229, 214, 188, 0.55)" : "rgba(196, 180, 154, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wx, loomY + 20);
      ctx.lineTo(wx, loomY + loomH - 28);
      ctx.stroke();
    }

    // Woven tapestry section (weft threads interlaced)
    const weaveTop = loomY + 210;
    const weaveRows = 14;
    const weftColors = ["#d97757", "#e6b86a", "#5aa9e6", "#d97757"];

    for (let r = 0; r < weaveRows; r++) {
      const wy = weaveTop + r * 11;
      ctx.strokeStyle = weftColors[r % weftColors.length];
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(warpStartX - 4, wy);
      ctx.lineTo(warpEndX + 4, wy);
      ctx.stroke();
    }
  }

  const TUBE_GEOMETRY = {
    p0: { x: 456, y: 260 },
    p1: { x: 510, y: 260 },
    p2: { x: 520, y: 210 },
    p3: { x: 580, y: 210 },
    INNER_RADIUS: 13,
    WALL_THICKNESS: 5,
    SAMPLE_COUNT: 32,
  };

  function evalCubicBezier(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return {
      x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
      y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
    };
  }

  function buildTubeSamples() {
    const samples = [];
    const { p0, p1, p2, p3, SAMPLE_COUNT } = TUBE_GEOMETRY;
    for (let i = 0; i <= SAMPLE_COUNT; i++) {
      const t = i / SAMPLE_COUNT;
      const pt = evalCubicBezier(p0, p1, p2, p3, t);
      samples.push({ x: pt.x, y: pt.y, t });
    }
    return samples;
  }

  const TUBE_SAMPLES = buildTubeSamples();

  function findClosestTubePoint(x, y) {
    let bestDistSq = Infinity;
    let best = { x: TUBE_SAMPLES[0].x, y: TUBE_SAMPLES[0].y, dist: 0, t: 0, tx: 1, ty: 0 };

    for (let i = 0; i < TUBE_SAMPLES.length - 1; i++) {
      const a = TUBE_SAMPLES[i];
      const b = TUBE_SAMPLES[i + 1];
      const abx = b.x - a.x;
      const aby = b.y - a.y;
      const lenSq = abx * abx + aby * aby;
      if (lenSq === 0) {
        continue;
      }
      const proj = clamp(((x - a.x) * abx + (y - a.y) * aby) / lenSq, 0, 1);
      const cx = a.x + abx * proj;
      const cy = a.y + aby * proj;
      const dx = x - cx;
      const dy = y - cy;
      const distSq = dx * dx + dy * dy;

      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        const len = Math.sqrt(lenSq);
        best = {
          x: cx,
          y: cy,
          dist: Math.sqrt(distSq),
          t: a.t + (b.t - a.t) * proj,
          tx: abx / len,
          ty: aby / len,
        };
      }
    }
    return best;
  }

  function strokeTubePolyline() {
    ctx.beginPath();
    ctx.moveTo(TUBE_SAMPLES[0].x, TUBE_SAMPLES[0].y);
    for (let i = 1; i < TUBE_SAMPLES.length; i++) {
      ctx.lineTo(TUBE_SAMPLES[i].x, TUBE_SAMPLES[i].y);
    }
    ctx.stroke();
  }

  function drawWindingTube() {
    // Winding tube rendered directly from TUBE_SAMPLES so visuals match collision geometry
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Outer casing
    ctx.strokeStyle = "#2b354f";
    ctx.lineWidth = (TUBE_GEOMETRY.INNER_RADIUS + TUBE_GEOMETRY.WALL_THICKNESS) * 2;
    strokeTubePolyline();

    // Inner allowed passage
    ctx.strokeStyle = "#101624";
    ctx.lineWidth = TUBE_GEOMETRY.INNER_RADIUS * 2;
    strokeTubePolyline();

    // Subtle glass highlight
    ctx.strokeStyle = "rgba(122, 162, 247, 0.18)";
    ctx.lineWidth = TUBE_GEOMETRY.INNER_RADIUS * 1.1;
    strokeTubePolyline();

    // Active thread passing through winding tube
    ctx.strokeStyle = "rgba(242, 193, 102, 0.55)";
    ctx.lineWidth = 2;
    strokeTubePolyline();
    ctx.restore();
  }

  const QUADRUPOLE_CONFIG = {
    CENTER_X: 665,
    CENTER_Y: 240,
    ACTIVE_RADIUS: 130,
    SWITCH_INTERVAL: 1.6,
    FIELD_STRENGTH: 190,
    MAX_ACCEL: 320,
    CONFIGS: [
      {
        name: "A",
        polarity: 1,
        poles: [
          { dx: -44, dy: -44, color: "#e06c75", label: "N" },
          { dx: 44, dy: -44, color: "#5aa9e6", label: "S" },
          { dx: -44, dy: 44, color: "#5aa9e6", label: "S" },
          { dx: 44, dy: 44, color: "#e06c75", label: "N" },
        ],
      },
      {
        name: "B",
        polarity: -1,
        poles: [
          { dx: -44, dy: -44, color: "#5aa9e6", label: "S" },
          { dx: 44, dy: -44, color: "#e06c75", label: "N" },
          { dx: -44, dy: 44, color: "#e06c75", label: "N" },
          { dx: 44, dy: 44, color: "#5aa9e6", label: "S" },
        ],
      },
    ],
  };

  const quadrupoleState = {
    activeConfig: 0,
    switchTimer: 0,
  };

  function drawQuadrupoleApparatus() {
    const cx = QUADRUPOLE_CONFIG.CENTER_X;
    const cy = QUADRUPOLE_CONFIG.CENTER_Y;
    const currentCfg = QUADRUPOLE_CONFIG.CONFIGS[quadrupoleState.activeConfig];

    // Subtle field reach indicator
    ctx.beginPath();
    ctx.arc(cx, cy, QUADRUPOLE_CONFIG.ACTIVE_RADIUS, 0, Math.PI * 2);
    ctx.strokeStyle =
      currentCfg.polarity > 0
        ? "rgba(224, 108, 117, 0.16)"
        : "rgba(90, 169, 230, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Interactive apparatus housing (high-contrast foreground)
    drawRoundedRect(cx - 86, cy - 86, 172, 172, 18);
    ctx.fillStyle = "#1f2840";
    ctx.fill();
    ctx.strokeStyle = currentCfg.polarity > 0 ? "#e06c75" : "#5aa9e6";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Four quadrupole poles (N / S alternating)
    for (const pole of currentCfg.poles) {
      ctx.beginPath();
      ctx.arc(cx + pole.dx, cy + pole.dy, 22, 0, Math.PI * 2);
      ctx.fillStyle = "#13192b";
      ctx.fill();
      ctx.strokeStyle = pole.color;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = pole.color;
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(pole.label, cx + pole.dx, cy + pole.dy);
    }

    // Center field ring
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(242, 193, 102, 0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Label with active configuration
    ctx.fillStyle = "#9aa7c7";
    ctx.font = "600 12px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`QUADRUPOLE [${currentCfg.name}]`, cx, cy + 104);

    // Clickable [1] A and [2] B configuration buttons
    const cfgButtons = [
      { index: 0, label: "[1] A", x: cx - 74, y: cy - 120, w: 66, h: 24, accent: "#e06c75" },
      { index: 1, label: "[2] B", x: cx + 8, y: cy - 120, w: 66, h: 24, accent: "#5aa9e6" },
    ];
    for (const btn of cfgButtons) {
      const isActive = quadrupoleState.activeConfig === btn.index;
      drawRoundedRect(btn.x, btn.y, btn.w, btn.h, 6);
      ctx.fillStyle = isActive ? btn.accent : "#182034";
      ctx.fill();
      ctx.strokeStyle = btn.accent;
      ctx.lineWidth = isActive ? 2 : 1;
      ctx.stroke();

      ctx.fillStyle = isActive ? "#0b0e17" : "#cfd8ea";
      ctx.font = "700 11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(btn.label, btn.x + btn.w / 2, btn.y + btn.h / 2);
    }
  }

  const CHUTE_CONFIG = {
    chutes: [
      {
        id: "A",
        label: "CHUTE A",
        x: 605,
        y: 365,
        width: 76,
        height: 155,
        accent: "#e06c75",
        entranceY: 375,
        entranceH: 20,
        exitY: 486,
        exitH: 26,
      },
      {
        id: "B",
        label: "CHUTE B",
        x: 725,
        y: 365,
        width: 76,
        height: 155,
        accent: "#5aa9e6",
        entranceY: 375,
        entranceH: 20,
        exitY: 486,
        exitH: 26,
      },
    ],
  };

  const stats = {
    supplied: 0,
    chuteA: 0,
    chuteB: 0,
    lost: 0,
  };

  function resetStats() {
    stats.supplied = 0;
    stats.chuteA = 0;
    stats.chuteB = 0;
    stats.lost = 0;
  }

  function drawOutputChutes() {
    for (const chute of CHUTE_CONFIG.chutes) {
      // Chute body
      drawRoundedRect(chute.x - chute.width / 2, chute.y, chute.width, chute.height, 10);
      ctx.fillStyle = "#1d2438";
      ctx.fill();
      ctx.strokeStyle = chute.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Visible entrance region
      ctx.fillStyle = "#0e1320";
      ctx.fillRect(chute.x - 26, chute.entranceY, 52, chute.entranceH);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 1;
      ctx.strokeRect(chute.x - 26, chute.entranceY, 52, chute.entranceH);

      // Visible exit region (destination)
      ctx.fillStyle = "rgba(15, 22, 38, 0.9)";
      ctx.fillRect(chute.x - 26, chute.exitY, 52, chute.exitH);
      ctx.strokeStyle = chute.accent;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(chute.x - 26, chute.exitY, 52, chute.exitH);

      // Per-chute counter inside chute
      const count = chute.id === "A" ? stats.chuteA : stats.chuteB;
      ctx.fillStyle = "#e6edf7";
      ctx.font = "700 18px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(count), chute.x, chute.y + 72);

      // Chute label
      ctx.fillStyle = "#cfd8ea";
      ctx.font = "600 11px system-ui, -apple-system, sans-serif";
      ctx.fillText(chute.label, chute.x, chute.y + chute.height + 16);
    }
  }

  const ION_CONFIG = {
    MAX_IONS: 24,
    MAX_TRAIL: 14,
    MAX_SPEED: 240,
    SPAWN_INTERVAL: 1.35,
    SPAWN_X: 582,
    SPAWN_Y: 210,
  };

  let ions = [];
  let spawnTimer = 0;
  let lastTimestamp = 0;
  let rafId = null;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function spawnIon() {
    if (ions.length >= ION_CONFIG.MAX_IONS) {
      return;
    }

    const charge = Math.random() < 0.5 ? 1 : -1;
    const radius = 6;
    const maxJitter = TUBE_GEOMETRY.INNER_RADIUS - radius - 1;
    const vx = 75 + Math.random() * 25;
    const vy = (Math.random() - 0.5) * 18;

    ions.push({
      x: TUBE_GEOMETRY.p0.x,
      y: TUBE_GEOMETRY.p0.y + (Math.random() - 0.5) * 2 * maxJitter,
      vx,
      vy,
      ax: 6,
      ay: 24,
      radius,
      charge,
      state: "active",
      inTube: true,
      enteredTube: true,
      exitedTube: false,
      counted: false,
      trail: [],
    });
    stats.supplied += 1;
  }

  function computeQuadrupoleForce(ion) {
    const dx = ion.x - QUADRUPOLE_CONFIG.CENTER_X;
    const dy = ion.y - QUADRUPOLE_CONFIG.CENTER_Y;
    const dist = Math.hypot(dx, dy);

    if (!Number.isFinite(dist) || dist > QUADRUPOLE_CONFIG.ACTIVE_RADIUS) {
      return { fx: 0, fy: 0 };
    }

    const falloff = 1 - dist / QUADRUPOLE_CONFIG.ACTIVE_RADIUS;
    const polarity = QUADRUPOLE_CONFIG.CONFIGS[quadrupoleState.activeConfig].polarity;
    const nx = dx / QUADRUPOLE_CONFIG.ACTIVE_RADIUS;
    const ny = dy / QUADRUPOLE_CONFIG.ACTIVE_RADIUS;

    const fx = clamp(
      ion.charge * polarity * -nx * QUADRUPOLE_CONFIG.FIELD_STRENGTH * falloff,
      -QUADRUPOLE_CONFIG.MAX_ACCEL,
      QUADRUPOLE_CONFIG.MAX_ACCEL
    );
    const fy = clamp(
      ion.charge * polarity * ny * QUADRUPOLE_CONFIG.FIELD_STRENGTH * falloff,
      -QUADRUPOLE_CONFIG.MAX_ACCEL,
      QUADRUPOLE_CONFIG.MAX_ACCEL
    );

    return {
      fx: Number.isFinite(fx) ? fx : 0,
      fy: Number.isFinite(fy) ? fy : 0,
    };
  }

  function updateIons(dt) {
    quadrupoleState.switchTimer += dt;
    if (quadrupoleState.switchTimer >= QUADRUPOLE_CONFIG.SWITCH_INTERVAL) {
      quadrupoleState.switchTimer = 0;
      quadrupoleState.activeConfig = quadrupoleState.activeConfig === 0 ? 1 : 0;
    }

    spawnTimer += dt;
    if (spawnTimer >= ION_CONFIG.SPAWN_INTERVAL) {
      spawnTimer = 0;
      spawnIon();
    }

    for (const ion of ions) {
      if (ion.state !== "active") {
        continue;
      }

      ion.trail.push({ x: ion.x, y: ion.y });
      if (ion.trail.length > ION_CONFIG.MAX_TRAIL) {
        ion.trail.shift();
      }

      if (ion.inTube) {
        const closest = findClosestTubePoint(ion.x, ion.y);

        // Gentle guidance along the tube tangent
        const guideAccel = 85;
        ion.vx += closest.tx * guideAccel * dt;
        ion.vy += closest.ty * guideAccel * dt;

        const speed = Math.hypot(ion.vx, ion.vy);
        if (speed > ION_CONFIG.MAX_SPEED) {
          const scale = ION_CONFIG.MAX_SPEED / speed;
          ion.vx *= scale;
          ion.vy *= scale;
        }

        ion.x += ion.vx * dt;
        ion.y += ion.vy * dt;

        // Re-check against tube walls after integration
        const postClosest = findClosestTubePoint(ion.x, ion.y);
        if (postClosest.t >= 0.98 && ion.x >= TUBE_GEOMETRY.p3.x - 2) {
          ion.inTube = false;
          ion.exitedTube = true;
        } else {
          const maxOffset = TUBE_GEOMETRY.INNER_RADIUS - ion.radius;
          if (postClosest.dist > maxOffset && postClosest.dist > 0) {
            const nx = (ion.x - postClosest.x) / postClosest.dist;
            const ny = (ion.y - postClosest.y) / postClosest.dist;
            ion.x = postClosest.x + nx * maxOffset;
            ion.y = postClosest.y + ny * maxOffset;

            const vDotN = ion.vx * nx + ion.vy * ny;
            if (vDotN > 0) {
              ion.vx -= 1.4 * vDotN * nx;
              ion.vy -= 1.4 * vDotN * ny;
            }
          }
        }
      } else {
        const { fx, fy } = computeQuadrupoleForce(ion);
        const totalAx = clamp(ion.ax + fx, -QUADRUPOLE_CONFIG.MAX_ACCEL, QUADRUPOLE_CONFIG.MAX_ACCEL);
        const totalAy = clamp(ion.ay + fy, -QUADRUPOLE_CONFIG.MAX_ACCEL, QUADRUPOLE_CONFIG.MAX_ACCEL);

        ion.vx += totalAx * dt;
        ion.vy += totalAy * dt;

        if (!Number.isFinite(ion.vx) || !Number.isFinite(ion.vy)) {
          ion.vx = 0;
          ion.vy = 0;
        }

        const speed = Math.hypot(ion.vx, ion.vy);
        if (speed > ION_CONFIG.MAX_SPEED) {
          const scale = ION_CONFIG.MAX_SPEED / speed;
          ion.vx *= scale;
          ion.vy *= scale;
        }

        ion.x += ion.vx * dt;
        ion.y += ion.vy * dt;

        // Check chute entrance & exit regions
        for (const chute of CHUTE_CONFIG.chutes) {
          const inX = Math.abs(ion.x - chute.x) <= 26;
          if (inX && ion.y >= chute.entranceY && ion.y <= chute.exitY + chute.exitH) {
            // Guide gently toward chute center
            ion.vx *= 0.9;
            if (ion.y >= chute.exitY && !ion.counted) {
              ion.counted = true;
              ion.state = "completed";
              if (chute.id === "A") {
                stats.chuteA += 1;
              } else {
                stats.chuteB += 1;
              }
              break;
            }
          }
        }
      }

      if (ion.state === "active" && (
        !Number.isFinite(ion.x) ||
        !Number.isFinite(ion.y) ||
        ion.x < -30 ||
        ion.x > LOGICAL_WIDTH + 30 ||
        ion.y < -30 ||
        ion.y > LOGICAL_HEIGHT + 30
      )) {
        ion.state = "lost";
        stats.lost += 1;
      }
    }

    ions = ions.filter((ion) => ion.state === "active");
  }

  function drawIons() {
    for (const ion of ions) {
      const baseRgb = ion.charge > 0 ? "224, 108, 117" : "90, 169, 230";

      // Subtle motion trail
      for (let i = 0; i < ion.trail.length; i++) {
        const pt = ion.trail[i];
        const alpha = ((i + 1) / ion.trail.length) * 0.35;
        const r = ion.radius * (0.35 + (i / ion.trail.length) * 0.45);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Outer glow
      ctx.beginPath();
      ctx.arc(ion.x, ion.y, ion.radius + 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseRgb}, 0.22)`;
      ctx.fill();

      // Ion core
      ctx.beginPath();
      ctx.arc(ion.x, ion.y, ion.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${baseRgb})`;
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  function drawReadyScreen() {
    drawLoftBackground();
    drawLoomStructure();
    drawWindingTube();
    drawQuadrupoleApparatus();
    drawOutputChutes();
    drawIons();

    // Subtle HUD header
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#e6edf7";
    ctx.font = "600 16px system-ui, -apple-system, sans-serif";
    ctx.fillText("G1464: Loom Quadrupole", 24, 22);

    ctx.fillStyle = "#9aa7c7";
    ctx.font = "600 12px system-ui, -apple-system, sans-serif";
    const sortedTotal = stats.chuteA + stats.chuteB;
    ctx.fillText(
      `Supplied: ${stats.supplied}  |  Chute A: ${stats.chuteA}  |  Chute B: ${stats.chuteB}  |  Sorted: ${sortedTotal}  |  Lost: ${stats.lost}`,
      24,
      44
    );

    ctx.textAlign = "right";
    ctx.fillStyle = "#9aa7c7";
    ctx.font = "400 13px system-ui, -apple-system, sans-serif";
    ctx.fillText("1 / 2 or Click Poles: Field A/B | F: Flip | Space: Spawn | Esc: Start", LOGICAL_WIDTH - 24, 22);
  }

  function render() {
    if (currentState === STATE.START) {
      drawStartScreen();
    } else {
      drawReadyScreen();
    }
  }

  function animationLoop(timestamp) {
    if (currentState !== STATE.READY) {
      rafId = null;
      return;
    }

    if (!lastTimestamp) {
      lastTimestamp = timestamp;
    }
    const dt = clamp((timestamp - lastTimestamp) / 1000, 0, 0.05);
    lastTimestamp = timestamp;

    updateIons(dt);
    render();

    rafId = window.requestAnimationFrame(animationLoop);
  }

  function startLoop() {
    if (rafId !== null) {
      return;
    }
    lastTimestamp = 0;
    rafId = window.requestAnimationFrame(animationLoop);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = 0;
  }

  function startGame() {
    if (currentState === STATE.START) {
      currentState = STATE.READY;
      hoveredStartButton = false;
      canvas.style.cursor = "default";
      ions = [];
      resetStats();
      spawnTimer = 0;
      spawnIon();
      render();
      startLoop();
    }
  }

  function isTextInputFocused() {
    const el = document.activeElement;
    if (!el) {
      return false;
    }
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  function setQuadrupoleConfig(index) {
    quadrupoleState.activeConfig = index === 1 ? 1 : 0;
    quadrupoleState.switchTimer = 0;
  }

  function isPointInQuadrupole(point) {
    const cx = QUADRUPOLE_CONFIG.CENTER_X;
    const cy = QUADRUPOLE_CONFIG.CENTER_Y;
    return (
      point.x >= cx - 86 &&
      point.x <= cx + 86 &&
      point.y >= cy - 86 &&
      point.y <= cy + 86
    );
  }

  function getClickedConfigButton(point) {
    const cx = QUADRUPOLE_CONFIG.CENTER_X;
    const cy = QUADRUPOLE_CONFIG.CENTER_Y;
    if (point.y >= cy - 120 && point.y <= cy - 96) {
      if (point.x >= cx - 74 && point.x <= cx - 8) {
        return 0;
      }
      if (point.x >= cx + 8 && point.x <= cx + 74) {
        return 1;
      }
    }
    return -1;
  }

  canvas.addEventListener("mousemove", (event) => {
    const point = getCanvasPoint(event);
    if (currentState === STATE.START) {
      const isHovered = isPointInButton(point, startButton);
      if (isHovered !== hoveredStartButton) {
        hoveredStartButton = isHovered;
        canvas.style.cursor = isHovered ? "pointer" : "default";
        render();
      }
    } else if (currentState === STATE.READY) {
      const overControl = isPointInQuadrupole(point) || getClickedConfigButton(point) !== -1;
      canvas.style.cursor = overControl ? "pointer" : "default";
    }
  });

  canvas.addEventListener("click", (event) => {
    const point = getCanvasPoint(event);
    if (currentState === STATE.START) {
      if (isPointInButton(point, startButton)) {
        startGame();
      }
      return;
    }
    if (currentState === STATE.READY) {
      const cfgIdx = getClickedConfigButton(point);
      if (cfgIdx !== -1) {
        setQuadrupoleConfig(cfgIdx);
        return;
      }
      if (isPointInQuadrupole(point)) {
        setQuadrupoleConfig(quadrupoleState.activeConfig === 0 ? 1 : 0);
      }
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.repeat || isTextInputFocused()) {
      return;
    }

    if (currentState === STATE.START && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      startGame();
    } else if (currentState === STATE.READY && event.key === " ") {
      event.preventDefault();
      spawnIon();
    } else if (currentState === STATE.READY && event.key === "1") {
      setQuadrupoleConfig(0);
    } else if (currentState === STATE.READY && event.key === "2") {
      setQuadrupoleConfig(1);
    } else if (currentState === STATE.READY && (event.key === "f" || event.key === "F")) {
      setQuadrupoleConfig(quadrupoleState.activeConfig === 0 ? 1 : 0);
    } else if (currentState === STATE.READY && event.key === "Escape") {
      stopLoop();
      currentState = STATE.START;
      canvas.style.cursor = "default";
      render();
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    render();
  });

  resizeCanvas();
  render();
})();
