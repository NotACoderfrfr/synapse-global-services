import React, { useEffect, useRef } from "react";

export const InteractiveParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse coords
    const mouse = { x: -1000, y: -1000 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Particle structure representation
    class SynapseNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseRadius: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.baseRadius = Math.random() * 2.2 + 0.8;
        this.color = Math.random() > 0.5 ? "rgba(226, 184, 87, 0.4)" : "rgba(234, 179, 8, 0.25)";
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Gentle interactive pull / swirl around mouse
        if (mouse.x !== -1000) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const pullForce = (220 - dist) / 220;
            // Guide towards mouse gently
            this.x += (dx / dist) * pullForce * 0.7;
            this.y += (dy / dist) * pullForce * 0.7;
          }
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        // Dynamic pulsate radius when near mouse
        let radius = this.baseRadius;
        if (mouse.x !== -1000) {
          const dist = Math.hypot(mouse.x - this.x, mouse.y - this.y);
          if (dist < 150) {
            radius *= (1 + (150 - dist) / 100);
          }
        }
        c.arc(this.x, this.y, radius, 0, Math.PI * 2);
        c.fillStyle = this.color;
        c.fill();
      }
    }

    const synapseParticles: SynapseNode[] = Array.from({ length: 60 }, () => new SynapseNode());

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Line connecting synapses
      for (let i = 0; i < synapseParticles.length; i++) {
        for (let j = i + 1; j < synapseParticles.length; j++) {
          const dx = synapseParticles[i].x - synapseParticles[j].x;
          const dy = synapseParticles[i].y - synapseParticles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < 140) {
            const opacityMultiplier = mouse.x !== -1000 ? 1.6 : 1.0;
            const alpha = ((140 - dist) / 140) * 0.14 * opacityMultiplier;
            ctx.beginPath();
            ctx.moveTo(synapseParticles[i].x, synapseParticles[i].y);
            ctx.lineTo(synapseParticles[j].x, synapseParticles[j].y);
            // Dynamic colorful synapses
            const gradient = ctx.createLinearGradient(
              synapseParticles[i].x,
              synapseParticles[i].y,
              synapseParticles[j].x,
              synapseParticles[j].y
            );
            gradient.addColorStop(0, `rgba(226, 184, 87, ${alpha * 0.85})`);
            gradient.addColorStop(1, `rgba(234, 179, 8, ${alpha * 0.6})`);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Update & Draw
      synapseParticles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.75, mixBlendMode: "screen" }}
    />
  );
};
