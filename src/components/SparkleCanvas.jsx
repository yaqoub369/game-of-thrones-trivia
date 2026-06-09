'use client';
import { useEffect, useRef, useCallback } from 'react';

let particles = [];

function drawStar(cx, cy, r, ctx) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i * 4 * Math.PI / 5) - Math.PI / 2;
    const b = a + 2 * Math.PI / 5;
    if (i === 0) ctx.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    else         ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    ctx.lineTo(cx + (r * 0.4) * Math.cos(b), cy + (r * 0.4) * Math.sin(b));
  }
  ctx.closePath();
}

export function triggerSparkle(rect, count, colors) {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 5;
    particles.push({
      x: cx + (Math.random() - 0.5) * rect.width * 0.6,
      y: cy + (Math.random() - 0.5) * rect.height * 0.6,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      alpha: 1,
      size: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() < 0.4 ? 'star' : 'circle',
      decay: 0.018 + Math.random() * 0.012,
      gravity: 0.12 + Math.random() * 0.08,
    });
  }
}

export function triggerSigilBurst(rect, sigil) {
  const count = 6;
  for (let i = 0; i < count; i++) {
    const startX = rect.left + rect.width / 2 + (Math.random() - 0.5) * rect.width;
    const startY = rect.top  + rect.height / 2;
    const tx = (Math.random() - 0.5) * 160;
    const ty = -(80 + Math.random() * 120);
    const size = 1.4 + Math.random() * 1.4;
    const dur  = 900 + Math.random() * 500;
    const delay = i * 80;

    const el = document.createElement('div');
    el.textContent = sigil;
    Object.assign(el.style, {
      position: 'fixed',
      left: startX + 'px',
      top:  startY + 'px',
      fontSize: size + 'rem',
      pointerEvents: 'none',
      zIndex: 10000,
      filter: 'drop-shadow(0 0 8px gold)',
      transition: `transform ${dur}ms ease-out, opacity ${dur}ms ease-out`,
      transform: 'translate(0,0) scale(1)',
      opacity: 1,
      userSelect: 'none',
    });
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.transform = `translate(${tx}px, ${ty}px) scale(0.4)`;
      el.style.opacity = '0';
    }, delay + 30);
    setTimeout(() => el.remove(), delay + dur + 100);
  }
}

export default function SparkleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    let rafId;
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter(p => p.alpha > 0.01);
      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        if (p.shape === 'star') {
          drawStar(p.x, p.y, p.size, ctx);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        p.x  += p.vx;
        p.y  += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.98;
        p.alpha -= p.decay;
        p.size  *= 0.98;
      }
      rafId = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas id="sparkle-canvas" ref={canvasRef} />;
}
