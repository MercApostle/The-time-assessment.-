
import React from 'react';
import { COLORS } from '../constants';

const Services: React.FC = () => {
  const services = [
    {
      id: '01',
      title: 'SYSTEMIZATION',
      description: 'The "Single Source of Truth" protocol. We map every process in your business to eliminate decision fatigue and knowledge silos permanently.',
      icon: '◈'
    },
    {
      id: '02',
      title: 'AUTOMATION',
      description: 'Digital Labor replacing Manual Labor. Custom API integrations and workflows that handle repetitive tasks while you sleep or scale.',
      icon: '⚡'
    },
    {
      id: '03',
      title: 'OPTIMIZATION',
      description: 'Increasing your ROT (Return on Time). We audit your existing tech stack to squeeze every second of efficiency from your daily operations.',
      icon: '⚛'
    }
  ];

  return (
    <section id="services" className="py-32 px-4 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black mb-20 tracking-tighter text-center uppercase">
          STOP THE <span style={{ color: COLORS.urgency }}>BLEED.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800">
          {services.map((service) => (
            <div key={service.id} className="bg-black p-12 hover:bg-zinc-900 transition-all group border border-zinc-900">
              <div className="text-5xl mb-8 text-zinc-500 group-hover:text-red-500 transition-colors">
                {service.icon}
              </div>
              <div className="text-xs font-black font-mono text-zinc-400 mb-3 uppercase tracking-[0.2em]">{service.id} // CORE_PROTOCOL</div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-white">{service.title}</h3>
              <p className="text-zinc-200 leading-relaxed text-base font-bold">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
