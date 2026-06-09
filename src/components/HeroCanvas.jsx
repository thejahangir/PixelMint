import React, { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let width, height;
    let particles = [];
    const particleCount = 180;
    const connectionDistance = 85;
    const sphereRadius = 180;

    // Mouse and Rotation state
    let mouse = { x: null, y: null, radius: 120, targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let rotation = { x: 0, y: 0, targetX: 0.002, targetY: 0.003 };

    function resize() {
      const parent = canvas.parentElement;
      width = parent.clientWidth;
      height = parent.clientHeight || 500;
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    class Particle {
      constructor() {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        
        this.x = sphereRadius * Math.sin(phi) * Math.cos(theta);
        this.y = sphereRadius * Math.sin(phi) * Math.sin(theta);
        this.z = sphereRadius * Math.cos(phi);
        
        this.baseX = this.x;
        this.baseY = this.y;
        this.baseZ = this.z;

        this.size = Math.random() * 2 + 1.5;
        this.offsetSpeed = Math.random() * 0.02 + 0.005;
        this.offsetAngle = Math.random() * Math.PI * 2;
        
        const rand = Math.random();
        if (rand < 0.4) this.color = '#EA229D'; // Pink
        else if (rand < 0.8) this.color = '#1800AD'; // Blue
        else this.color = '#E3170A'; // Red-orange
        
        this.projectedX = 0;
        this.projectedY = 0;
        this.projectedZ = 0;
      }

      update() {
        this.offsetAngle += this.offsetSpeed;
        const morphFactor = 1 + Math.sin(this.offsetAngle) * 0.08;
        
        let tx = this.baseX * morphFactor;
        let ty = this.baseY * morphFactor;
        let tz = this.baseZ * morphFactor;

        // Apply Rotations
        let rx = tx * Math.cos(rotation.y) + tz * Math.sin(rotation.y);
        let rz = -tx * Math.sin(rotation.y) + tz * Math.cos(rotation.y);
        
        let ry = ty * Math.cos(rotation.x) - rz * Math.sin(rotation.x);
        let finalZ = ty * Math.sin(rotation.x) + rz * Math.cos(rotation.x);

        // Projection
        const fov = 400;
        const scale = fov / (fov + finalZ);
        const centerX = width / 2;
        const centerY = height / 2;
        
        let px = rx * scale + centerX;
        let py = ry * scale + centerY;

        // Mouse warping
        if (mouse.x !== null) {
          const dx = px - mouse.currentX;
          const dy = py - mouse.currentY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const pushX = (dx / dist) * force * 35;
            const pushY = (dy / dist) * force * 35;
            px += pushX;
            py += pushY;
          }
        }

        this.projectedX = px;
        this.projectedY = py;
        this.projectedZ = finalZ;
      }

      draw() {
        const alpha = Math.max(0.15, ((this.projectedZ + sphereRadius) / (sphereRadius * 2)));
        ctx.beginPath();
        ctx.arc(this.projectedX, this.projectedY, this.size * (alpha + 0.5), 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.projectedX - p2.projectedX;
          const dy = p1.projectedY - p2.projectedY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < connectionDistance) {
            const alphaDepth = Math.min(
              Math.max(0.05, ((p1.projectedZ + sphereRadius) / (sphereRadius * 2))),
              Math.max(0.05, ((p2.projectedZ + sphereRadius) / (sphereRadius * 2)))
            );
            const alphaProximity = (connectionDistance - dist) / connectionDistance;
            const finalAlpha = alphaDepth * alphaProximity * 0.35;
            
            ctx.beginPath();
            ctx.moveTo(p1.projectedX, p1.projectedY);
            ctx.lineTo(p2.projectedX, p2.projectedY);
            
            const grad = ctx.createLinearGradient(p1.projectedX, p1.projectedY, p2.projectedX, p2.projectedY);
            grad.addColorStop(0, p1.color);
            grad.addColorStop(1, p2.color);
            
            ctx.strokeStyle = grad;
            ctx.globalAlpha = finalAlpha;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      rotation.x += rotation.targetX;
      rotation.y += rotation.targetY;
      
      rotation.targetX += (0.0015 - rotation.targetX) * 0.05;
      rotation.targetY += (0.002 - rotation.targetY) * 0.05;

      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.1;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.1;

      particles.sort((a, b) => b.projectedZ - a.projectedZ);

      particles.forEach(p => p.update());
      drawConnections();
      particles.forEach(p => p.draw());

      animationId = requestAnimationFrame(animate);
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.x = mouse.targetX;
      mouse.y = mouse.targetY;

      rotation.targetX = (e.clientY - rect.top - height / 2) * 0.00003;
      rotation.targetY = (e.clientX - rect.left - width / 2) * 0.00003;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    // Listeners & init
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    resize();
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 2 }} />;
}
