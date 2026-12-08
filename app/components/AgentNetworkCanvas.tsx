"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isHub: boolean;
}

interface DataPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  hue: "violet" | "cyan";
}

export function AgentNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReduced = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];
    let packets: DataPacket[] = [];
    let isVisible = true;
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    const initNetwork = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const count = isMobile ? 24 : 54;

      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: i % 6 === 0 ? 3.2 : 1.9,
        isHub: i % 6 === 0,
      }));

      const packetCount = isMobile ? 6 : 14;
      packets = Array.from({ length: packetCount }, (_, i) => ({
        fromIdx: i % count,
        toIdx: (i + 3) % count,
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.01,
        hue: i % 2 === 0 ? "cyan" : "violet",
      }));
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 125 : 165;

      if (animate) {
        for (const node of nodes) {
          if (mouse.active) {
            const dx = mouse.x - node.x;
            const dy = mouse.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 190) {
              const force = (190 - dist) / 190;
              node.vx += (dx / dist) * force * 0.018;
              node.vy += (dy / dist) * force * 0.018;
            }
          }

          node.vx *= 0.992;
          node.vy *= 0.992;

          // Keep gentle baseline drift
          const speed = Math.hypot(node.vx, node.vy);
          if (speed < 0.16) {
            node.vx += (Math.random() - 0.5) * 0.04;
            node.vy += (Math.random() - 0.5) * 0.04;
          } else if (speed > 1.1) {
            node.vx = (node.vx / speed) * 1.1;
            node.vy = (node.vy / speed) * 1.1;
          }

          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0) {
            node.x = 0;
            node.vx *= -1;
          } else if (node.x > width) {
            node.x = width;
            node.vx *= -1;
          }
          if (node.y < 0) {
            node.y = 0;
            node.vy *= -1;
          } else if (node.y > height) {
            node.y = height;
            node.vy *= -1;
          }
        }
      }

      // Edges
      const activePairs: Array<[number, number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isHub || b.isHub
                ? `rgba(124, 92, 255, ${alpha * 1.35})`
                : `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = a.isHub || b.isHub ? 1.1 : 0.75;
            ctx.stroke();
            activePairs.push([i, j, dist]);
          }
        }
      }

      // Mouse connection threads
      if (mouse.active) {
        for (const node of nodes) {
          const dist = Math.hypot(mouse.x - node.x, mouse.y - node.y);
          if (dist < 170) {
            const alpha = (1 - dist / 170) * 0.35;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Data packets pulsing along connected edges
      if (animate && activePairs.length > 0) {
        for (const packet of packets) {
          packet.progress += packet.speed;
          if (packet.progress >= 1) {
            const pair =
              activePairs[Math.floor(Math.random() * activePairs.length)];
            packet.fromIdx = pair[0];
            packet.toIdx = pair[1];
            packet.progress = 0;
          }

          const from = nodes[packet.fromIdx];
          const to = nodes[packet.toIdx];
          if (!from || !to) continue;
          const dist = Math.hypot(from.x - to.x, from.y - to.y);
          if (dist > maxDist * 1.15) continue;

          const px = from.x + (to.x - from.x) * packet.progress;
          const py = from.y + (to.y - from.y) * packet.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fillStyle =
            packet.hue === "cyan"
              ? "rgba(34, 211, 238, 0.95)"
              : "rgba(124, 92, 255, 0.95)";
          ctx.shadowColor =
            packet.hue === "cyan" ? "#22D3EE" : "#7C5CFF";
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Nodes
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.isHub
          ? "rgba(124, 92, 255, 0.85)"
          : "rgba(34, 211, 238, 0.55)";
        ctx.fill();

        if (node.isHub) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 4, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(124, 92, 255, 0.28)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReduced) return;
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (prefersReduced) {
        drawFrame(false);
        return;
      }
      if (isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    initNetwork();
    startLoop();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => {
      initNetwork();
      if (prefersReduced) drawFrame(false);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 &&
        mouse.x <= rect.width &&
        mouse.y >= 0 &&
        mouse.y <= rect.height;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      startLoop();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
