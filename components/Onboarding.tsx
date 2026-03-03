
import React, { useState } from 'react';
import { StatType } from '../types';
import { CHARACTERS, STAT_ICONS } from '../constants';

interface OnboardingProps {
  onComplete: (name: string, characterId: string, activeStats: StatType[]) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [charId, setCharId] = useState(CHARACTERS[0].id);
  const [selectedStats, setSelectedStats] = useState<StatType[]>([]);

  const toggleStat = (stat: StatType) => {
    if (selectedStats.includes(stat)) {
      setSelectedStats(selectedStats.filter(s => s !== stat));
    } else {
      if (selectedStats.length < 5) {
        setSelectedStats([...selectedStats, stat]);
      }
    }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else if (selectedStats.length > 0) {
      onComplete(name, charId, selectedStats);
    }
  };

  return (
    <div className="space-y-10">
      {step === 1 && (
        <div className="space-y-8 text-center">
          <h1 className="text-xs uppercase font-bold">NEW_ENTRY</h1>
          <p className="text-2xs uppercase">INPUT_ENTITY_NAME</p>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="[NAME]"
            className="pixel-input text-center"
            autoFocus
          />
          <button 
            disabled={!name.trim()}
            onClick={handleNext}
            className="pixel-button w-full uppercase text-xs font-bold"
          >
            CONFIRM
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8 text-center">
          <h1 className="text-xs uppercase font-bold">SELECT_VESSEL</h1>
          <div className="grid grid-cols-2 gap-4">
            {CHARACTERS.map(c => (
              <button 
                key={c.id}
                onClick={() => setCharId(c.id)}
                className={`pixel-border p-3 transition-all ${charId === c.id ? 'bg-amber-100 border-amber-500 scale-105' : 'bg-white'}`}
              >
                <div className="w-full h-24 flex items-center justify-center mb-3">
                    <img src={c.imageUrl} alt={c.name} className="max-w-full max-h-full object-contain pixelated" />
                </div>
                <p className="text-2xs uppercase font-bold">{c.name}</p>
              </button>
            ))}
          </div>
          <button 
            onClick={handleNext}
            className="pixel-button w-full uppercase text-xs font-bold"
          >
            SELECT
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8 text-center">
          <h1 className="text-xs uppercase font-bold">ACTIVATE_SECTORS</h1>
          <p className="text-2xs uppercase">CHOOSE INITIAL FOCUS</p>
          <div className="grid grid-cols-1 gap-3">
            {Object.values(StatType).map(stat => (
              <button 
                key={stat}
                onClick={() => toggleStat(stat)}
                className={`flex items-center justify-between p-4 border-4 border-black transition-all ${
                  selectedStats.includes(stat) ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                <span className="flex items-center gap-3">
                  <img src={STAT_ICONS[stat]} alt="" className={`w-6 h-6 object-contain ${selectedStats.includes(stat) ? 'invert' : ''}`} />
                  <span className="text-2xs uppercase">{stat}</span>
                </span>
                {selectedStats.includes(stat) && <span className="text-2xs">[ACTIVE]</span>}
              </button>
            ))}
          </div>
          <button 
            disabled={selectedStats.length === 0}
            onClick={handleNext}
            className="pixel-button w-full uppercase text-xs font-bold"
          >
            BOOT_SEQUENCE
          </button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
