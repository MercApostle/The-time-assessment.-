
import React, { useState, useEffect, useCallback } from 'react';
import { COLORS } from '../constants';

interface HeroProps {
  endDate: Date;
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ endDate, onCtaClick }) => {
  const [timeLeft, setTimeLeft] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    ms: 0
  });

  const calculateTimeLeft = useCallback(() => {
    const now = new Date();
    const difference = endDate.getTime() - now.getTime();

    if (difference <= 0) {
      return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0, ms: 0 };
    }

    const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365.25));
    const days = Math.floor((difference / (1000 * 60 * 60 * 24)) % 365.25);
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);
    const ms = Math.floor((difference % 1000) / 10);

    return { years, days, hours, minutes, seconds, ms };
  }, [endDate]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 40);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/30 via-black to-black"></div>
      </div>

      <div className="z-10 max-w-5xl mx-auto">
        <p className="uppercase tracking-[0.5em] text-sm mb-6 text-zinc-300 font-bold font-mono animate-pulse">
          // HIGH-PERFORMANCE WINDOW: ACTIVE
        </p>
        
        <h1 className="text-4xl md:text-8xl font-black mb-8 tracking-tighter text-white uppercase leading-none">
          YOU HAVE <br /> 
          <span style={{ color: COLORS.urgency }}>{timeLeft.years} YEARS REMAINING</span>
        </h1>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 mb-12 font-mono">
          {[
            { label: 'YRS', value: timeLeft.years },
            { label: 'DAY', value: timeLeft.days },
            { label: 'HRS', value: timeLeft.hours },
            { label: 'MIN', value: timeLeft.minutes },
            { label: 'SEC', value: timeLeft.seconds },
            { label: 'MS', value: timeLeft.ms, highlight: true }
          ].map((item, idx) => (
            <div key={idx} className={`p-2 md:p-6 border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm`}>
              <div className={`text-2xl md:text-5xl font-black ${item.highlight ? 'text-red-500' : 'text-white'}`}>
                {item.value.toString().padStart(2, '0')}
              </div>
              <div className="text-[10px] md:text-xs text-zinc-300 font-bold mt-2 uppercase tracking-widest">{item.label}</div>
            </div>
          ))}
        </div>

        <p className="text-xl md:text-3xl text-zinc-100 mb-12 max-w-3xl mx-auto leading-relaxed font-bold font-mono">
          Countdown to age 75. The end of your <span className="text-white underline decoration-red-500 underline-offset-8">Active Prime.</span>
        </p>

        <button 
          onClick={onCtaClick}
          className="group relative inline-flex items-center justify-center px-12 py-6 font-black text-black transition-all duration-200 bg-white font-mono hover:bg-[#FF4C4C] hover:text-white transform hover:scale-105"
        >
          <span className="relative uppercase">[AUDIT THE PRIME WINDOW]</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
