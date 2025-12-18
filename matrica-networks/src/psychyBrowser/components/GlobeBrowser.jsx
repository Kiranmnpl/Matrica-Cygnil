import React, { useEffect, useRef } from "react";
import "./GlobeBrowser.css";

export default function GlobeBrowser() {
  const canvasRef = useRef(null);
  const map1Ref = useRef(null);
  const map2Ref = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.size = 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.fillStyle = "rgba(0,150,255,0.8)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let particles = [];
    for (let i = 0; i < 100; i++) particles.push(new Particle());

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          let dx = particles[i].x - particles[j].x;
          let dy = particles[i].y - particles[j].y;
          let dist = dx * dx + dy * dy;

          if (dist < 200 * 200) {
            ctx.strokeStyle = `rgba(0,150,255,${1 - dist / 40000})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    let rafId;
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      drawLines();
      rafId = requestAnimationFrame(animateParticles);
    }

    animateParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let speed = 0.4;
    const map1 = map1Ref.current;
    const map2 = map2Ref.current;
    if (!map1 || !map2) return;

    let pos1 = 0;
    let pos2 = -800;
    let raf;

    function rotateEarth() {
      pos1 += speed;
      pos2 += speed;

      if (pos1 >= 800) pos1 = -800;
      if (pos2 >= 800) pos2 = -800;

      map1.setAttribute("x", pos1);
      map2.setAttribute("x", pos2);

      raf = requestAnimationFrame(rotateEarth);
    }

    rotateEarth();

    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="globe-root">
      <canvas id="particleCanvas" ref={canvasRef} className="globe-canvas" />

      <div id="globeContainer" className="globe-container">
        <svg viewBox="0 0 500 500" className="globe-svg">
          <defs>
            <filter id="outer-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="20" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <radialGradient id="earth-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1a6fb3" />
              <stop offset="70%" stopColor="#0b355d" />
              <stop offset="100%" stopColor="#000814" />
            </radialGradient>

            <clipPath id="earth-clip">
              <circle cx="250" cy="250" r="200" />
            </clipPath>
          </defs>

          <circle cx="250" cy="250" r="200" fill="url(#earth-gradient)" filter="url(#outer-glow)" />

          <g id="mapGroup" clipPath="url(#earth-clip)" opacity="0.55">
            <image
              ref={map1Ref}
              id="map1"
              href="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
              x="0"
              y="50"
              width="800"
              height="400"
            />

            <image
              ref={map2Ref}
              id="map2"
              href="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
              x="-800"
              y="50"
              width="800"
              height="400"
            />
          </g>

          <circle cx="250" cy="250" r="200" fill="none" stroke="rgba(0,200,255,0.55)" strokeWidth="4" />
        </svg>
      </div>
    </div>
  );
}
