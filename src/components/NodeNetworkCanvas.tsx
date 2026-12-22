import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  color: 'cyan' | 'violet';
  radius: number;
}

interface Pulse {
  from: number;
  to: number;
  progress: number;
  speed: number;
  color: string;
}

const NODE_LABELS: { label: string; color: 'cyan' | 'violet' }[] = [
  { label: 'LLM', color: 'violet' },
  { label: 'RAG', color: 'violet' },
  { label: 'MCP', color: 'violet' },
  { label: '.NET 10', color: 'cyan' },
  { label: 'CQRS', color: 'cyan' },
  { label: 'AZURE', color: 'cyan' },
  { label: 'AWS EKS', color: 'cyan' },
  { label: 'AGENTS', color: 'violet' },
  { label: 'VECTOR', color: 'violet' },
  { label: 'APIM', color: 'cyan' },
  { label: 'ADF', color: 'cyan' },
  { label: 'LAMBDA', color: 'violet' },
];

export function NodeNetworkCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -999, y: -999, active: false };

    let nodes: Node[] = [];
    const pulses: Pulse[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) {
        const safeHeight = Math.max(120, height - 48);
        nodes = NODE_LABELS.map((item, idx) => {
          const angle = (idx / NODE_LABELS.length) * Math.PI * 2;
          const rx = width * 0.31;
          const ry = safeHeight * 0.31;
          const jitterX = Math.sin(idx * 2.1) * 0.12 * width;
          const jitterY = Math.cos(idx * 1.7) * 0.1 * safeHeight;
          return {
            x: Math.min(width - 58, Math.max(30, width / 2 + Math.cos(angle) * rx + jitterX * 0.35)),
            y: Math.min(height - 62, Math.max(26, safeHeight / 2 + 8 + Math.sin(angle) * ry + jitterY * 0.35)),
            vx: (Math.random() - 0.5) * 0.36,
            vy: (Math.random() - 0.5) * 0.36,
            label: item.label,
            color: item.color,
            radius: item.color === 'violet' ? 4 : 3.5,
          };
        });
      }
    };

    const spawnPulse = () => {
      if (nodes.length < 2 || pulses.length >= 6) return;
      const from = Math.floor(Math.random() * nodes.length);
      let to = Math.floor(Math.random() * nodes.length);
      if (from === to) to = (to + 1) % nodes.length;
      const dx = nodes[from].x - nodes[to].x;
      const dy = nodes[from].y - nodes[to].y;
      if (Math.hypot(dx, dy) > Math.min(width, height) * 0.65) return;
      pulses.push({
        from,
        to,
        progress: 0,
        speed: 0.009 + Math.random() * 0.008,
        color: nodes[from].color === 'violet' ? '#7B61FF' : '#00F0FF',
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update node positions
      for (const node of nodes) {
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          const padLeft = 28;
          const padRight = 60;
          const padTop = 26;
          const padBottom = 60;
          if (node.x < padLeft || node.x > width - padRight) node.vx *= -1;
          if (node.y < padTop || node.y > height - padBottom) node.vy *= -1;
          node.x = Math.min(width - padRight, Math.max(padLeft, node.x));
          node.y = Math.min(height - padBottom, Math.max(padTop, node.y));

          // Subtle pointer attraction
          if (pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 35 && dist < 145) {
              node.x += (dx / dist) * 0.25;
              node.y += (dy / dist) * 0.25;
            }
          }
        }
      }

      // Draw edges
      const maxDist = Math.max(130, Math.min(width, height) * 0.44);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28;
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(
              0,
              a.color === 'cyan'
                ? `rgba(0, 240, 255, ${alpha})`
                : `rgba(123, 97, 255, ${alpha})`
            );
            grad.addColorStop(
              1,
              b.color === 'cyan'
                ? `rgba(0, 240, 255, ${alpha})`
                : `rgba(123, 97, 255, ${alpha})`
            );
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw animated signal pulses
      if (!prefersReducedMotion) {
        if (Math.random() < 0.06) spawnPulse();
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.progress += p.speed;
          if (p.progress >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const a = nodes[p.from];
          const b = nodes[p.to];
          const px = a.x + (b.x - a.x) * p.progress;
          const py = a.y + (b.y - a.y) * p.progress;
          ctx.beginPath();
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Draw nodes and crisp monospace labels
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textBaseline = 'middle';
      for (const node of nodes) {
        const hex = node.color === 'cyan' ? '#00F0FF' : '#7B61FF';

        // Outer halo
        ctx.beginPath();
        ctx.fillStyle =
          node.color === 'cyan'
            ? 'rgba(0, 240, 255, 0.14)'
            : 'rgba(123, 97, 255, 0.18)';
        ctx.arc(node.x, node.y, node.radius + 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.fillStyle = hex;
        ctx.shadowBlur = 10;
        ctx.shadowColor = hex;
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label
        ctx.fillStyle = 'rgba(244, 244, 246, 0.72)';
        ctx.fillText(node.label, node.x + 11, node.y);
      }

      animationId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const handleLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`h-full w-full ${className}`} />;
}
