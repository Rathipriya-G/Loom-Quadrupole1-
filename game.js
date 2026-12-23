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

  function drawReadyScreen() {
    drawBackground();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#e6edf7";
    ctx.font = "600 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("G1464: Loom Quadrupole", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 20);

    ctx.fillStyle = "#9aa7c7";
    ctx.font = "400 16px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      "Project initialized (Phase 01). Press Esc to return to Start.",
      LOGICAL_WIDTH / 2,
      LOGICAL_HEIGHT / 2 + 20
    );
  }

  function render() {
    if (currentState === STATE.START) {
      drawStartScreen();
    } else {
      drawReadyScreen();
    }
  }

  function startGame() {
    if (currentState === STATE.START) {
      currentState = STATE.READY;
      hoveredStartButton = false;
      canvas.style.cursor = "default";
      render();
    }
  }

  canvas.addEventListener("mousemove", (event) => {
    if (currentState !== STATE.START) {
      return;
    }
    const point = getCanvasPoint(event);
    const isHovered = isPointInButton(point, startButton);
    if (isHovered !== hoveredStartButton) {
      hoveredStartButton = isHovered;
      canvas.style.cursor = isHovered ? "pointer" : "default";
      render();
    }
  });

  canvas.addEventListener("click", (event) => {
    if (currentState !== STATE.START) {
      return;
    }
    const point = getCanvasPoint(event);
    if (isPointInButton(point, startButton)) {
      startGame();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (currentState === STATE.START && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      startGame();
    } else if (currentState === STATE.READY && event.key === "Escape") {
      currentState = STATE.START;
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
