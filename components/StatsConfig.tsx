
import React from 'react';
import { StatType, StatData } from '../types';
import { STAT_ICONS } from '../constants';

interface StatsConfigProps {
  stats: Record<StatType, StatData>;
  onToggle: (type: StatType) => void;
  onBack: () => void;
}

const StatsConfig: React.FC<StatsConfigProps> = ({ stats, onToggle, onBack }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <section className="text-center space-y-4">
        <h2 className="text-xs uppercase font-bold">CONFIGURE_SECTORS</h2>
        <p className="text-2xs uppercase border-b-4 border-black pb-2">Toggle focus areas</p>
      </section>

      <div className="grid grid-cols-1 gap-4">
        {Object.values(StatType).map(type => (
          <button 
            key={type}
            onClick={() => onToggle(type)}
            className={`pixel-border p-4 flex items-center justify-between transition-all ${stats[type].isActive ? 'bg-amber-50 border-amber-500' : 'bg-white opacity-50'}`}
          >
            <div className="flex items-center gap-4">
              <img src={STAT_ICONS[type]} alt="" className="w-8 h-8 object-contain" />
              <span className="text-xs uppercase font-bold">{type}</span>
            </div>
            <span className="text-xs font-bold">{stats[type].isActive ? '[ON]' : '[OFF]'}</span>
          </button>
        ))}
      </div>

      <button 
        onClick={onBack}
        className="pixel-button w-full uppercase text-xs font-bold mt-8"
      >
        SAVE_CONFIG
      </button>
    </div>
  );
};

export default StatsConfig;
