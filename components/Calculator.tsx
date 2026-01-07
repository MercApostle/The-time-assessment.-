
import React from 'react';
import { AuditInputs, AuditResults } from '../types';
import { COLORS } from '../constants';

interface CalculatorProps {
  inputs: AuditInputs;
  setInputs: (inputs: AuditInputs) => void;
  results: AuditResults;
}

const Calculator: React.FC<CalculatorProps> = ({ inputs, setInputs, results }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs({
      ...inputs,
      [name]: (name === 'gender' || name === 'stressLevel') ? value : Number(value)
    });
  };

  const inputClass = "w-full bg-zinc-900 border border-zinc-600 p-4 text-white font-bold focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all font-mono text-base";
  const labelClass = "block text-xs uppercase tracking-[0.2em] text-zinc-300 mb-2 font-black font-mono";

  return (
    <div id="calculator" className="py-32 bg-black border-y border-zinc-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          <div>
            <h2 className="text-4xl font-black mb-12 flex items-center gap-4 font-mono text-white">
              <span className="w-10 h-10 bg-red-500 flex items-center justify-center text-black text-lg font-black">01</span>
              ACTUARIAL DATA
            </h2>
            
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className={labelClass}>Current Biological Age</label>
                  <input type="number" name="currentAge" value={inputs.currentAge} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Biological Gender</label>
                  <select name="gender" value={inputs.gender} onChange={handleChange} className={inputClass}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-800">
                <div>
                  <label className={labelClass}>Daily Stress Level</label>
                  <select name="stressLevel" value={inputs.stressLevel} onChange={handleChange} className={inputClass}>
                    <option value="low">Low (Sustainable)</option>
                    <option value="moderate">Moderate (Standard)</option>
                    <option value="high">High (Survival Mode)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Hours Sitting / Day</label>
                  <input type="number" name="sittingHours" value={inputs.sittingHours} onChange={handleChange} className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Sleep Hours / Night</label>
                <input type="number" name="sleepHours" value={inputs.sleepHours} onChange={handleChange} className={inputClass} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-800">
                <div>
                  <label className={labelClass}>Manual "Bleed" Hours / Week</label>
                  <input type="number" name="manualHoursPerWeek" value={inputs.manualHoursPerWeek} onChange={handleChange} className={inputClass} />
                  <p className="text-xs text-zinc-400 mt-2 font-bold font-mono uppercase">// Repetitive non-strategic tasks</p>
                </div>
                <div>
                  <label className={labelClass}>Target Hourly Value ($)</label>
                  <input type="number" name="hourlyValue" value={inputs.hourlyValue} onChange={handleChange} className={inputClass} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/50 p-10 border-2 border-zinc-700 rounded-sm">
            <h2 className="text-4xl font-black mb-12 flex items-center gap-4 font-mono text-white">
              <span className="w-10 h-10 bg-[#4CFF88] flex items-center justify-center text-black text-lg font-black">02</span>
              THE LIFE LEDGER
            </h2>

            <div className="space-y-10">
              <div className="grid grid-cols-2 gap-6 border-b border-zinc-700 pb-8">
                <div>
                  <p className={labelClass}>Predicted Lifespan</p>
                  <p className="text-4xl font-mono font-black text-white">{results.predictedAge.toFixed(1)} <span className="text-sm text-zinc-400">YRS</span></p>
                </div>
                <div className="text-right">
                  <p className={labelClass}>Active Prime Remaining</p>
                  <p className="text-4xl font-mono font-black text-[#4CFF88]">{results.yearsUntilEndActive.toFixed(1)} <span className="text-sm text-zinc-400">YRS</span></p>
                </div>
              </div>

              <div className="bg-red-950/30 border-2 border-red-500/50 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl font-mono rotate-12">BLEED</div>
                <p className="text-red-500 text-xs uppercase tracking-[0.3em] font-black mb-3 font-mono">⚠️ THE SYSTEM BLEED</p>
                <p className="text-5xl font-mono font-black mb-2 text-white">{results.yearsWastedTotal.toFixed(1)} <span className="text-xl">YEARS</span></p>
                <p className="text-sm text-zinc-200 font-bold font-mono leading-tight">Projected biological time consumed by manual administration over your remaining prime.</p>
              </div>

              <div>
                <p className={labelClass}>Projected Financial Leak</p>
                <p className="text-6xl font-mono font-black text-red-500 leading-none">
                  ${Math.floor(results.moneyLostTotal).toLocaleString()}
                </p>
                <p className="text-xs text-zinc-300 mt-4 font-black font-mono uppercase tracking-tighter">// Economic cost of current system inefficiency</p>
              </div>

              <div className="pt-8 border-t border-zinc-700">
                <p className={labelClass}>Active Life Waste Ratio: <span className="text-white">{(results.wasteRatio * 100).toFixed(1)}%</span></p>
                <div className="w-full bg-zinc-800 h-4 mt-3 rounded-full overflow-hidden">
                  <div className="h-full bg-red-600 rounded-full" style={{ width: `${Math.min(results.wasteRatio * 100, 100)}%` }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Calculator;
