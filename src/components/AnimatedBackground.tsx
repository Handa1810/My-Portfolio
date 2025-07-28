import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
}

interface FloatingShape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  type: 'triangle' | 'square' | 'circle';
  opacity: number;
}

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const shapesRef = useRef<FloatingShape[]>([]);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas background to black immediately
    canvas.style.backgroundColor = '#000000';

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Ensure black background after resize
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const createParticles = () => {
      const particles: Particle[] = [];
      const numParticles = Math.floor((canvas.width * canvas.height) / 8000);
      
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.6 + 0.2,
          hue: Math.random() * 60 + 180, // Blue to cyan range
        });
      }
      
      particlesRef.current = particles;
    };

    const createFloatingShapes = () => {
      const shapes: FloatingShape[] = [];
      const numShapes = 6;
      const shapeTypes: ('triangle' | 'square' | 'circle')[] = ['triangle', 'square', 'circle'];
      
      for (let i = 0; i < numShapes; i++) {
        shapes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: Math.random() * 30 + 15,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.01,
          type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
          opacity: Math.random() * 0.08 + 0.02,
        });
      }
      
      shapesRef.current = shapes;
    };

    const drawParticle = (particle: Particle, time: number) => {
      const wave = Math.sin(time * 0.0008 + particle.x * 0.008) * 8;
      const currentY = particle.y + wave;
      
      // Create gradient for particle
      const gradient = ctx.createRadialGradient(
        particle.x, currentY, 0,
        particle.x, currentY, particle.size * 2
      );
      gradient.addColorStop(0, `hsla(${particle.hue}, 70%, 80%, ${particle.opacity})`);
      gradient.addColorStop(1, `hsla(${particle.hue}, 70%, 80%, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(particle.x, currentY, particle.size, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawShape = (shape: FloatingShape) => {
      ctx.save();
      ctx.translate(shape.x, shape.y);
      ctx.rotate(shape.rotation);
      ctx.globalAlpha = shape.opacity;
      
      const gradient = ctx.createLinearGradient(-shape.size/2, -shape.size/2, shape.size/2, shape.size/2);
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.4)');
      gradient.addColorStop(1, 'rgba(147, 197, 253, 0.4)');
      
      ctx.fillStyle = gradient;
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
      ctx.lineWidth = 1;
      
      switch (shape.type) {
        case 'circle':
          ctx.beginPath();
          ctx.arc(0, 0, shape.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          break;
        case 'square':
          ctx.fillRect(-shape.size/2, -shape.size/2, shape.size, shape.size);
          ctx.strokeRect(-shape.size/2, -shape.size/2, shape.size, shape.size);
          break;
        case 'triangle':
          ctx.beginPath();
          ctx.moveTo(0, -shape.size/2);
          ctx.lineTo(-shape.size/2, shape.size/2);
          ctx.lineTo(shape.size/2, shape.size/2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
      }
      
      ctx.restore();
    };

    const drawWaveLines = (time: number) => {
      const numWaves = 2;
      
      for (let i = 0; i < numWaves; i++) {
        ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 - i * 0.05})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        
        const amplitude = 40 + i * 15;
        const frequency = 0.0015 + i * 0.0003;
        const phase = time * 0.0008 + i * Math.PI / 4;
        
        for (let x = 0; x <= canvas.width; x += 8) {
          const y = canvas.height / 2 + Math.sin(x * frequency + phase) * amplitude + i * 80;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      }
    };

    const updateParticles = () => {
      const particles = particlesRef.current;
      
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        
        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));
        
        // Slowly change hue for color shifting effect
        particle.hue += 0.05;
        if (particle.hue > 240) particle.hue = 180;
      });
    };

    const updateShapes = () => {
      const shapes = shapesRef.current;
      
      shapes.forEach(shape => {
        shape.x += shape.vx;
        shape.y += shape.vy;
        shape.rotation += shape.rotationSpeed;
        
        if (shape.x < -shape.size || shape.x > canvas.width + shape.size) shape.vx *= -1;
        if (shape.y < -shape.size || shape.y > canvas.height + shape.size) shape.vy *= -1;
        
        shape.x = Math.max(-shape.size, Math.min(canvas.width + shape.size, shape.x));
        shape.y = Math.max(-shape.size, Math.min(canvas.height + shape.size, shape.y));
      });
    };

    const animate = () => {
      timeRef.current += 16;
      
      // Clear canvas with solid black - no transparency to prevent flashing
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw wave lines
      drawWaveLines(timeRef.current);
      
      // Draw and update particles
      updateParticles();
      particlesRef.current.forEach(particle => drawParticle(particle, timeRef.current));
      
      // Draw and update floating shapes
      updateShapes();
      shapesRef.current.forEach(shape => drawShape(shape));
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Initialize everything
    resizeCanvas();
    createParticles();
    createFloatingShapes();
    
    // Start animation after a small delay to ensure everything is ready
    setTimeout(() => {
      animate();
    }, 100);

    const handleResize = () => {
      resizeCanvas();
      createParticles();
      createFloatingShapes();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ 
        zIndex: 1,
        backgroundColor: '#000000'
      }}
    />
  );
};

export default AnimatedBackground;