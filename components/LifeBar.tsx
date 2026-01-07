
import React from 'react';
import { AuditResults } from '../types';
import { COLORS } from '../constants';

interface LifeBarProps {
  results: AuditResults;
}

const LifeBar: React.FC<LifeBarProps> = ({ results }) => {
  const { yearsUntilEndActive, yearsWastedTotal, yearsSleepingTotal, yearsFreedomTotal } = results;
  
  const total = yearsUntilEndActive;
  const sleepPercent = (yearsSleepingTotal / total) * 100;
  const wastePercent = (yearsWastedTotal / total) * 100;
  const freedomPercent = (yearsFreedomTotal / total) * 100;

  return (
    <div className="py-32 bg-[#121212] border-b border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-sm font-black mb-16 uppercase tracking-[0.5em] font-mono text-zinc-300">// THE LIFE LEDGER VISUALIZATION</h3>
        
        <div className="relative h-28 w-full bg-zinc-900 flex border-2 border-zinc-700 overflow-hidden shadow-2xl rounded-sm">
          {/* Freedom Bucket (Green) */}
          <div 
            style={{ width: `${freedomPercent}%` }} 
            className="h-full bg-[#4CFF88] relative group transition-all duration-700 flex items-center justify-center border-r border-black/10"
          >
             <span className="font-mono text-black font-black text-xs opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">Pure Freedom</span>
          </div>

          {/* Waste Bucket (Red) */}
          <div 
            style={{ width: `${wastePercent}%` }} 
            className="h-full bg-[#FF4C4C] relative group transition-all duration-700 animate-pulse flex items-center justify-center border-x border-black/20"
          >
             <span className="font-mono text-white font-black text-xs opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">System Tax</span>
          </div>
          
          {/* Sleep Bucket (Grey) */}
          <div 
            style={{ width: `${sleepPercent}%` }} 
            className="h-full bg-[#444444] relative group transition-all duration-700 flex items-center justify-center border-l border-black/10"
          >
             <span className="font-mono text-zinc-200 font-black text-xs opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">Maintenance</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 font-mono">
          <div className="text-left border-l-4 border-[#4CFF88] pl-6">
            <div className="text-[#4CFF88] font-black mb-2 uppercase text-sm tracking-widest">Discretionary Freedom</div>
            <p className="text-4xl font-black mb-2 text-white">{yearsFreedomTotal.toFixed(1)} <span className="text-xs text-zinc-400">YRS</span></p>
            <p className="text-zinc-200 text-sm leading-tight font-bold">High-value strategy, legacy, and true autonomy.</p>
          </div>
          <div className="text-left border-l-4 border-[#FF4C4C] pl-6">
            <div className="text-[#FF4C4C] font-black mb-2 uppercase text-sm tracking-widest">System Tax (Waste)</div>
            <p className="text-4xl font-black mb-2 text-white">{yearsWastedTotal.toFixed(1)} <span className="text-xs text-zinc-400">YRS</span></p>
            <p className="text-zinc-200 text-sm leading-tight font-bold">Years deleted by manual repetitive labor.</p>
          </div>
          <div className="text-left border-l-4 border-[#444444] pl-6">
            <div className="text-zinc-300 font-black mb-2 uppercase text-sm tracking-widest">Maintenance Window</div>
            <p className="text-4xl font-black mb-2 text-white">{yearsSleepingTotal.toFixed(1)} <span className="text-xs text-zinc-400">YRS</span></p>
            <p className="text-zinc-200 text-sm leading-tight font-bold">Unavoidable biological sleep requirements.</p>
          </div>
        </div>

        <div className="mt-24 p-12 border-2 border-zinc-700 bg-zinc-900/40 max-w-3xl mx-auto italic text-white font-mono text-lg leading-relaxed shadow-xl">
           "Wealth isn't the number in your bank account. <br />
           It's the <span className="text-red-500 font-black underline decoration-2 underline-offset-8">number on this clock.</span>"
        </div>
      </div>
    </div>
  );
};

export default LifeBar;
