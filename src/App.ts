import { axialToPixel, createHexGrid } from "./game/hexEngine";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px;">
      <h1 style="margin:0;font-size:18px;">Hex Territory Wars</h1>
      <div style="font-size:12px;color:#94a3b8;">Click a hex to capture it for Blue.</div>
      <canvas id="hex-canvas" width="560" height="420" style="border:1px solid #1e293b;border-radius:10px;"></canvas>
    </div>
  `;

  const canvas = root.querySelector<HTMLCanvasElement>("#hex-canvas")!;
  const ctx = canvas.getContext("2d")!;
  const cells = createHexGrid(3);
  const size = 34;

  const draw = () => {
    ctx.clearRect(0, 0, 560, 420);
    for (const c of cells) {
      const [px, py] = axialToPixel(c.q, c.r, size, 280, 210);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 180) * (60 * i - 30);
        const vx = px + size * 0.92 * Math.cos(a);
        const vy = py + size * 0.92 * Math.sin(a);
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fillStyle = c.owner === 1 ? "#0284c7" : c.owner === 2 ? "#e11d48" : "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.stroke();
    }
  };

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (const c of cells) {
      const [px, py] = axialToPixel(c.q, c.r, size, 280, 210);
      if (Math.hypot(mx - px, my - py) < size * 0.8) {
        c.owner = 1;
        break;
      }
    }
    draw();
  });

  draw();
}
