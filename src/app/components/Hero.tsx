import { useEffect, useRef, useState } from 'react';
import { GraduationCap, BookOpen, Star, Sparkles } from 'lucide-react';

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Welcome to My Story';

  useEffect(() => {
    // Typing animation
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    // Trigger initial animation
    setTimeout(() => {
      const heroContent = document.querySelector('.hero-content');
      heroContent?.classList.add('visible');
    }, 100);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = `rgba(${Math.random() * 100}, ${Math.random() * 150 + 100}, ${
          Math.random() * 100 + 150
        }, ${Math.random() * 0.5 + 0.3})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas!.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas!.height || this.y < 0) this.speedY *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((particleA, indexA) => {
        particles.slice(indexA + 1).forEach((particleB) => {
          const dx = particleA.x - particleB.x;
          const dy = particleA.y - particleB.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(0, 119, 182, ${0.2 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particleA.x, particleA.y);
            ctx.lineTo(particleB.x, particleB.y);
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full dark:opacity-50"
      />
      
      {/* Floating Icons */}
      <div className="absolute top-20 left-10 animate-float">
        <GraduationCap className="w-12 h-12 text-[#0077B6] opacity-30 dark:opacity-20" />
      </div>
      <div className="absolute top-40 right-20 animate-float-delayed">
        <BookOpen className="w-10 h-10 text-[#023E8A] opacity-30 dark:opacity-20" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float">
        <Star className="w-8 h-8 text-[#0077B6] opacity-30 dark:opacity-20" />
      </div>
      <div className="absolute bottom-60 right-10 animate-float-delayed">
        <Sparkles className="w-10 h-10 text-[#023E8A] opacity-30 dark:opacity-20" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto hero-content opacity-0 transition-all duration-1000">
        {/* Typing Animation */}
        <div className="mb-4">
          <p className="text-2xl md:text-3xl text-[#0077B6] dark:text-[#4CB5F5] font-semibold">
            {typedText}
            <span className="animate-pulse">|</span>
          </p>
        </div>

        <div className="animate-on-scroll opacity-0 transition-all duration-1000">
          <h1 className="text-5xl md:text-7xl font-bold text-[#023E8A] dark:text-white mb-6 leading-tight">
            My Educational Journey
          </h1>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-16 bg-[#0077B6] rounded-full"></div>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300">
              Princess Magda R. Canoy
            </p>
            <div className="h-1 w-16 bg-[#0077B6] rounded-full"></div>
          </div>
          <p className="text-lg md:text-xl text-[#0077B6] dark:text-[#4CB5F5] mb-8 flex items-center justify-center gap-2">
            <GraduationCap className="w-6 h-6" />
            Holy Child's Academy, Pagadian City
          </p>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            From my very first day stepping into the classroom to the person I am today,
            this is the story of my growth, challenges, achievements, and the lessons
            that shaped me along the way.
          </p>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-3xl mx-auto mb-12">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-[#0077B6] mb-2">10+</div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-300">Years Learning</div>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-[#0077B6] mb-2">100+</div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-300">Lessons Learned</div>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-[#0077B6] mb-2">∞</div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-300">Memories Made</div>
            </div>
          </div>

          <button
            onClick={() => {
              const aboutSection = document.getElementById('about');
              aboutSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-[#0077B6] text-white rounded-full hover:bg-[#023E8A] transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            Explore My Journey
          </button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#0077B6] dark:border-[#4CB5F5] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-[#0077B6] dark:bg-[#4CB5F5] rounded-full" />
        </div>
      </div>
    </section>
  );
}
