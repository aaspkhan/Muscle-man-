import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import Timetable from './components/Timetable';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const ThreeDBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);
    resize();

    // Configuration
    const particleCount = Math.min(Math.floor(width / 15), 100); 
    const particles: Particle[] = [];
    
    // Updated vibrant color palette for Zinc background
    const colors = ['#f97316', '#e4e4e7', '#ffffff', '#fb7185']; // Orange, Zinc-200, White, Rose

    class Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      size: number;
      color: string;

      constructor(isNew = false) {
        // Spread wider than screen to account for perspective
        this.x = (Math.random() - 0.5) * width * 3; 
        this.y = (Math.random() - 0.5) * height * 3;
        // If new, start at far back, otherwise random depth
        this.z = isNew ? 1500 : Math.random() * 1500; 
        
        // Slight drift
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        // Move towards camera
        this.vz = Math.random() * 3 + 2; 
        
        this.size = Math.random() * 2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.z -= this.vz;
        this.x += this.vx;
        this.y += this.vy;

        // Reset if passed camera (z < 1) or drifts too far
        if (this.z < 1) {
          this.z = 1500;
          this.x = (Math.random() - 0.5) * width * 3;
          this.y = (Math.random() - 0.5) * height * 3;
        }
      }

      draw() {
        if (!ctx) return;
        const perspective = 300;
        const scale = perspective / (perspective + this.z);
        const sx = width / 2 + this.x * scale;
        const sy = height / 2 + this.y * scale;

        // Optimization: Don't draw if off screen
        if (sx < -50 || sx > width + 50 || sy < -50 || sy > height + 50) return null;

        ctx.beginPath();
        ctx.arc(sx, sy, this.size * scale * 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        // Fade in/out based on depth
        const alpha = Math.min(1, scale * 1.5);
        ctx.globalAlpha = alpha;
        
        ctx.fill();
        ctx.globalAlpha = 1;

        return { x: sx, y: sy, scale, alpha, color: this.color };
      }
    }

    // Init
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let animationFrameId: number;

    const animate = () => {
      if (!ctx) return;
      // Clear with transparency to show gradient behind
      ctx.clearRect(0, 0, width, height);
      
      const points: any[] = [];
      
      particles.forEach(p => {
        p.update();
        const point = p.draw();
        if (point) points.push(point);
      });

      // Connections (The Mesh Effect)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < points.length; i++) {
        // Only connect to nearby points to form mesh
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connection distance scales with depth perspective
          const connectDist = 120 * points[i].scale;

          if (dist < connectDist) {
            // Opacity based on distance and particle depth
            const opacity = (1 - dist / connectDist) * points[i].alpha * 0.2;
            
            // Use gradient stroke for a cool effect, or fallback to point color
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`; 
            
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 bg-gradient-to-br from-slate-900 via-slate-900 to-black pointer-events-none" />;
};

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand selection:text-white relative overflow-x-hidden">
      <ThreeDBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Programs />
          <Trainers />
          <Timetable />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;