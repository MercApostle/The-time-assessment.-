
import React, { useState, useMemo, useEffect } from 'react';
import { AuditInputs, AuditResults } from './types';
import { INITIAL_INPUTS, COLORS, ACTIVE_LIFE_CAP } from './constants';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import LifeBar from './components/LifeBar';
import Services from './components/Services';
import { getSystemizationAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<AuditInputs>(() => {
    const saved = localStorage.getItem('auditInputs_v2');
    return saved ? JSON.parse(saved) : INITIAL_INPUTS;
  });

  const [aiAdvice, setAiAdvice] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const GOOGLE_CAL_LINK = "https://calendar.app.google/VLA3Mc6BbD2MFTCU8";

  useEffect(() => {
    localStorage.setItem('auditInputs_v2', JSON.stringify(inputs));
  }, [inputs]);

  const results = useMemo<AuditResults>(() => {
    const { currentAge, gender, stressLevel, manualHoursPerWeek, hourlyValue, sittingHours, sleepHours } = inputs;
    const genderBaseline = gender === 'female' ? 81 : 76;
    let predictedAge = genderBaseline;
    if (stressLevel === 'high') predictedAge -= 2.8; 
    if (sittingHours > 8) predictedAge -= 2.0;       
    if (sleepHours < 6) predictedAge -= 1.5;         
    const activeAgeCap = Math.min(predictedAge, ACTIVE_LIFE_CAP);
    const yearsUntilEndActive = Math.max(0, activeAgeCap - currentAge);
    const totalDaysRemaining = yearsUntilEndActive * 365.25;
    const weeklyWakingHours = 168 - (sleepHours * 7);
    const wasteRatio = manualHoursPerWeek / weeklyWakingHours;
    const yearsWastedTotal = yearsUntilEndActive * wasteRatio;
    const daysWastedTotal = yearsWastedTotal * 365.25;
    const yearsSleepingTotal = yearsUntilEndActive * (sleepHours / 24);
    const yearsFreedomTotal = Math.max(0, yearsUntilEndActive - yearsWastedTotal - yearsSleepingTotal);
    const moneyLostTotal = manualHoursPerWeek * 52 * yearsUntilEndActive * hourlyValue;

    return {
      predictedAge, activeAgeCap, yearsUntilEndActive, totalDaysRemaining,
      daysWastedTotal, yearsWastedTotal, yearsSleepingTotal, yearsFreedomTotal,
      moneyLostTotal, wasteRatio
    };
  }, [inputs]);

  const endActiveDate = useMemo(() => {
    const now = new Date();
    const targetDate = new Date();
    targetDate.setFullYear(now.getFullYear() + results.yearsUntilEndActive);
    return targetDate;
  }, [results.yearsUntilEndActive]);

  const handleAuditScroll = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGetAdvice = async () => {
    setIsAiLoading(true);
    const advice = await getSystemizationAdvice(results);
    setAiAdvice(advice);
    setIsAiLoading(false);
  };

  const handleCopyAdvice = () => {
    const textToCopy = `TIME ASSET AUDIT SUMMARY\n\n${aiAdvice}\n\nReclaim your prime: ${window.location.href}`;
    navigator.clipboard.writeText(textToCopy);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div className="bg-[#121212] min-h-screen text-white selection:bg-red-500 selection:text-white">
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-zinc-800 px-8 py-6 flex justify-between items-center">
        <div className="font-mono font-black tracking-tighter text-2xl">
          THE TIME <span className="text-red-500">ASSET</span>
        </div>
        <div className="hidden md:flex gap-10 text-xs font-black font-mono tracking-widest text-zinc-300">
          <a href="#calculator" className="hover:text-red-500 transition-colors uppercase">// THE_AUDIT</a>
          <a href="#services" className="hover:text-red-500 transition-colors uppercase">// PROTOCOLS</a>
          <a href="#contact" className="hover:text-red-500 transition-colors uppercase">// CONTACT</a>
        </div>
      </nav>

      <Hero endDate={endActiveDate} onCtaClick={handleAuditScroll} />

      <section className="max-w-6xl mx-auto px-4 py-32 border-t border-zinc-800 relative">
        <div className="scanline"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-black mb-8 tracking-tight uppercase leading-tight">Time Affluence</h2>
            <p className="text-zinc-100 mb-8 text-xl leading-relaxed font-bold font-mono">
              Wealth is not the digits in your ledger. It is the sovereignty over your remaining prime. High-net-worth individuals trade money for time; entrepreneurs trade time for money.
            </p>
            <p className="text-red-500 font-black text-2xl uppercase font-mono tracking-tighter">
              WE FLIP THE SCRIPT.
            </p>
          </div>
          <div className="border-l-4 border-red-500 pl-10">
            <h2 className="text-5xl font-black mb-8 tracking-tight uppercase leading-tight">The 21% Bleed</h2>
            <p className="text-zinc-100 mb-8 text-xl leading-relaxed font-bold font-mono">
              The average SMB owner loses 21.8 hours per week to "system friction." Over a 30-year career, that is 4.7 full biological years of conscious life deleted.
            </p>
            <p className="text-zinc-400 font-black font-mono text-sm uppercase tracking-widest">
              Source: Actuarial Efficiency Research.
            </p>
          </div>
        </div>
      </section>

      <Calculator inputs={inputs} setInputs={setInputs} results={results} />
      
      <LifeBar results={results} />

      <section className="py-32 bg-black overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <div className="p-12 border-2 border-zinc-700 bg-zinc-900/30 rounded-sm shadow-2xl relative">
            <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12">
              <div>
                <h3 className="text-3xl font-black font-mono uppercase tracking-tighter text-white">Actuarial Assessment</h3>
                <p className="text-zinc-300 text-sm font-bold font-mono tracking-tight mt-2 uppercase">// Execute algorithmic analysis via Gemini 3 Flash</p>
              </div>
              <button 
                onClick={handleGetAdvice}
                disabled={isAiLoading}
                className="px-10 py-5 bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 font-black font-mono text-sm transition-all uppercase text-white shadow-lg transform active:scale-95"
              >
                {isAiLoading ? 'Analyzing Ledger...' : '[Execute Audit]'}
              </button>
            </div>

            {aiAdvice && (
              <div className="relative group">
                <div className="mt-10 p-8 bg-zinc-950 border-2 border-red-500/30 font-mono text-base text-zinc-100 leading-relaxed whitespace-pre-wrap border-l-8 border-l-red-600 shadow-inner">
                  {aiAdvice}
                </div>
                <button 
                  onClick={handleCopyAdvice}
                  className="absolute top-4 right-4 text-[10px] font-mono font-black text-zinc-500 hover:text-red-500 uppercase tracking-widest transition-colors"
                >
                  {copyFeedback ? '[ COPIED ]' : '[ COPY_RESULT ]'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Services />

      <section id="contact" className="py-40 px-4 text-center bg-black border-t border-zinc-900 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-red-950/20 via-transparent to-transparent pointer-events-none"></div>
        <p className="font-black font-mono text-red-500 text-sm mb-6 uppercase tracking-[0.5em] animate-pulse">// MEMENTO MORI //</p>
        <h2 className="text-6xl md:text-8xl font-black mb-16 tracking-tighter uppercase leading-none">BUY BACK <br />YOUR <span className="text-red-500 underline decoration-4 underline-offset-8">LIFE.</span></h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-zinc-200 mb-16 text-xl md:text-2xl font-black font-mono leading-relaxed">
            Stop sacrificing your biological prime for digital administration. 
            Deploy the "10-Hour Buyback" protocol today.
          </p>
          <a 
            href={GOOGLE_CAL_LINK} 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-16 py-8 bg-white text-black font-black font-mono text-lg hover:bg-[#4CFF88] transition-all transform hover:scale-105 uppercase shadow-2xl relative z-10"
          >
            [Start Buyback Protocol]
          </a>
        </div>
      </section>

      <footer className="py-16 border-t border-zinc-800 bg-black text-center text-xs font-black font-mono tracking-[0.2em] text-zinc-400">
        <p>&copy; {new Date().getFullYear()} THE TIME ASSET HUB // ACTUARIAL PRODUCTIVITY CONSULTING // ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  );
};

export default App;
