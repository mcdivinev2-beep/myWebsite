import { ArrowUp, ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export function BackToTop() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const calculateScrollProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', calculateScrollProgress);
    return () => window.removeEventListener('scroll', calculateScrollProgress);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-2">
      {/* Progress Circle */}
      <div className="relative">
        <svg className="w-16 h-16 transform -rotate-90">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="rgba(0, 119, 182, 0.2)"
            strokeWidth="4"
            fill="none"
          />
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="#0077B6"
            strokeWidth="4"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 28}`}
            strokeDashoffset={`${2 * Math.PI * 28 * (1 - scrollProgress / 100)}`}
            className="transition-all duration-300"
          />
        </svg>
        <button
          onClick={scrollToTop}
          className="absolute inset-0 m-auto w-12 h-12 bg-[#0077B6] text-white rounded-full shadow-2xl hover:bg-[#023E8A] transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
          aria-label="Back to top"
        >
          <ChevronUp className="w-6 h-6 group-hover:animate-bounce" />
        </button>
      </div>

      {/* Scroll Percentage */}
      <div className="bg-[#023E8A] text-white text-xs px-2 py-1 rounded-full text-center shadow-lg">
        {Math.round(scrollProgress)}%
      </div>
    </div>
  );
}
