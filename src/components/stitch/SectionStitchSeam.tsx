import { useEffect, useRef } from 'react';

function seededJitter(index: number, salt: number): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return (x - Math.floor(x) - 0.5) * 2;
}

interface SectionStitchSeamProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Costura galoneira industrial em container `sticky top-0 h-screen` dentro da seção.
 * Conforme o usuário rola pela seção `#qualidade`, a agulha metálica permanece visível
 * e vai costurando ponto a ponto para baixo em tempo real.
 */
export function SectionStitchSeam({ containerRef }: SectionStitchSeamProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = containerRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 54;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let smoothProgress = 0;
    let lastDrawn = -1;

    const resize = () => {
      const isMobile = window.innerWidth <= 768;
      width = isMobile ? 28 : 54;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawn = -1;
    };

    const drawTwistedStrand = (
      x1: number,
      y1: number,
      cpx: number,
      cpy: number,
      x2: number,
      y2: number,
      baseColor: string,
      shadowColor: string,
      highlightColor: string,
      lineW: number
    ) => {
      ctx.lineCap = 'round';
      ctx.strokeStyle = shadowColor;
      ctx.lineWidth = lineW + 0.9;
      ctx.beginPath();
      ctx.moveTo(x1 + 0.75, y1 + 1.0);
      ctx.quadraticCurveTo(cpx + 0.75, cpy + 1.0, x2 + 0.75, y2 + 1.0);
      ctx.stroke();

      ctx.strokeStyle = baseColor;
      ctx.lineWidth = lineW;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cpx, cpy, x2, y2);
      ctx.stroke();

      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = Math.max(0.4, lineW * 0.28);
      ctx.beginPath();
      ctx.moveTo(x1 - 0.35, y1 - 0.35);
      ctx.quadraticCurveTo(cpx - 0.3, cpy - 0.35, x2 - 0.35, y2 - 0.35);
      ctx.stroke();
    };

    const draw = (progress: number) => {
      const isMobile = width <= 30;
      const cx = width * 0.5;
      const halfSpan = isMobile ? 5.2 : 9.8;
      const pitch = isMobile ? 10.5 : 13;

      const startY = 84;
      const endY = height - 48;
      const totalSpan = Math.max(180, endY - startY);

      const clamped = Math.min(1, Math.max(0, progress));
      const activeY = startY + totalSpan * clamped;

      ctx.clearRect(0, 0, width, height);

      if (clamped < 0.005) return;

      const leftX = cx - halfSpan;
      const rightX = cx + halfSpan;

      // Pontos-guia sutis abaixo da agulha
      if (clamped < 0.99) {
        const gCount = Math.floor((endY - activeY) / (pitch * 2));
        for (let g = 1; g <= gCount; g += 1) {
          const gy = activeY + g * pitch * 2;
          ctx.fillStyle = 'rgba(244, 243, 239, 0.14)';
          ctx.beginPath();
          ctx.arc(leftX, gy, 0.9, 0, Math.PI * 2);
          ctx.arc(rightX, gy, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Travete inicial (arremate vermelho)
      drawTwistedStrand(
        leftX - 1.5,
        startY,
        cx,
        startY - 1.2,
        rightX + 1.5,
        startY,
        '#f24347',
        'rgba(0,0,0,0.65)',
        'rgba(255,195,198,0.55)',
        isMobile ? 1.8 : 2.6
      );

      const count = Math.floor((activeY - startY) / pitch);

      // 1) Furos elípticos
      for (let i = 0; i <= count; i += 1) {
        const sy = startY + i * pitch;
        const jL = seededJitter(i, 1) * 0.45;
        const jR = seededJitter(i, 2) * 0.45;
        for (const x of [leftX + jL, rightX + jR]) {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.92)';
          ctx.beginPath();
          ctx.ellipse(x, sy, isMobile ? 1.1 : 1.55, isMobile ? 1.6 : 2.15, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
          ctx.beginPath();
          ctx.ellipse(x, sy + 1.45, isMobile ? 0.9 : 1.25, 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2) Trama trançada cinza
      for (let i = 0; i < count; i += 1) {
        const sy1 = startY + i * pitch;
        const sy2 = sy1 + pitch;
        const midY = (sy1 + sy2) * 0.5;
        const j1 = seededJitter(i, 3) * 0.7;
        const j2 = seededJitter(i, 4) * 0.7;
        const jL1 = seededJitter(i, 1) * 0.45;
        const jR1 = seededJitter(i, 2) * 0.45;
        const jL2 = seededJitter(i + 1, 1) * 0.45;
        const jR2 = seededJitter(i + 1, 2) * 0.45;
        const looperW = isMobile ? 1.15 : 1.85;

        drawTwistedStrand(
          leftX + jL1,
          sy1,
          cx + j1,
          midY - 2.6,
          rightX + jR2,
          sy2,
          '#8e8a8d',
          'rgba(0,0,0,0.68)',
          'rgba(244,243,239,0.52)',
          looperW
        );
        drawTwistedStrand(
          rightX + jR1,
          sy1,
          cx - j2,
          midY + 2.4,
          leftX + jL2,
          sy2,
          '#a8a4a7',
          'rgba(0,0,0,0.68)',
          'rgba(244,243,239,0.48)',
          looperW * 0.92
        );
      }

      // 3) Pesponto duplo externo vermelho
      for (let i = 0; i < count; i += 1) {
        const sy1 = startY + i * pitch + 0.5;
        const sy2 = sy1 + pitch - 1.0;
        const jL1 = seededJitter(i, 1) * 0.45;
        const jR1 = seededJitter(i, 2) * 0.45;
        const jL2 = seededJitter(i + 1, 1) * 0.45;
        const jR2 = seededJitter(i + 1, 2) * 0.45;
        const stitchW = isMobile ? 1.6 : 2.45;

        drawTwistedStrand(
          leftX + jL1,
          sy1,
          leftX + seededJitter(i, 5) * 0.6,
          (sy1 + sy2) * 0.5,
          leftX + jL2,
          sy2,
          '#f24347',
          'rgba(0,0,0,0.7)',
          'rgba(255,198,200,0.62)',
          stitchW
        );
        drawTwistedStrand(
          rightX + jR1,
          sy1,
          rightX + seededJitter(i, 6) * 0.6,
          (sy1 + sy2) * 0.5,
          rightX + jR2,
          sy2,
          '#f24347',
          'rgba(0,0,0,0.7)',
          'rgba(255,198,200,0.62)',
          stitchW
        );
      }

      // 4) Agulha metálica viva + linha Bézier na ponta ativa
      const plunge = Math.sin(clamped * 42) * (isMobile ? 1.8 : 2.8);
      const tipY = activeY + plunge;
      const nLen = isMobile ? 28 : 42;
      const nW = isMobile ? 1.8 : 2.7;
      const angle = 0.34;
      const eyeLocalY = -nLen * 0.8;
      const eyeX = cx - Math.sin(angle) * eyeLocalY;
      const eyeY = tipY + Math.cos(angle) * eyeLocalY;
      const lastY = startY + count * pitch;

      ctx.strokeStyle = '#f24347';
      ctx.lineWidth = isMobile ? 1.1 : 1.55;
      ctx.beginPath();
      ctx.moveTo(rightX, lastY);
      ctx.bezierCurveTo(rightX + (isMobile ? 6 : 14), tipY - 2, eyeX + 8, eyeY + 8, eyeX, eyeY);
      ctx.stroke();

      ctx.strokeStyle = '#b8b4b7';
      ctx.lineWidth = isMobile ? 0.95 : 1.3;
      ctx.beginPath();
      ctx.moveTo(leftX, lastY);
      ctx.bezierCurveTo(leftX - (isMobile ? 3 : 8), tipY + 3, cx + 3, eyeY + 10, eyeX, eyeY);
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, tipY);
      ctx.rotate(angle);

      ctx.fillStyle = 'rgba(0,0,0,0.62)';
      ctx.beginPath();
      ctx.moveTo(2, 2.5);
      ctx.quadraticCurveTo(nW + 2.4, -nLen * 0.56, 2.6, -nLen + 2);
      ctx.quadraticCurveTo(-nW + 2.4, -nLen * 0.56, 2, 2.5);
      ctx.fill();

      const grad = ctx.createLinearGradient(-nW, -nLen, nW, 0);
      grad.addColorStop(0, '#f4f4f5');
      grad.addColorStop(0.45, '#b8b8be');
      grad.addColorStop(1, '#52525b');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(nW, -nLen * 0.62, 0.25, -nLen);
      ctx.quadraticCurveTo(-nW, -nLen * 0.62, 0, 0);
      ctx.fill();

      ctx.fillStyle = '#0d0c0c';
      ctx.beginPath();
      ctx.ellipse(0.1, -nLen * 0.8, isMobile ? 0.55 : 0.8, isMobile ? 2.3 : 3.6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const startTop = vh * 0.9;
      const endTop = -(rect.height - vh * 0.9);
      const span = Math.max(1, startTop - endTop);
      const raw = (startTop - rect.top) / span;
      const target = Math.min(1, Math.max(0, raw));

      smoothProgress += (target - smoothProgress) * 0.14;

      if (Math.abs(smoothProgress - lastDrawn) > 0.0008) {
        draw(smoothProgress);
        lastDrawn = smoothProgress;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    resize();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1 z-20 md:left-3 lg:left-6"
    >
      <div className="sticky top-0 h-screen">
        <canvas ref={canvasRef} className="block" />
      </div>
    </div>
  );
}
