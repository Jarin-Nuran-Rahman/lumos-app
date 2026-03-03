
import React from 'react';
import { PlayerProfile, StatType, StatData } from '../types';
import { CHARACTERS, STAT_ICONS, MOTTO } from '../constants';
import { getGreeting } from '../utils';

interface HomeProps {
  profile: PlayerProfile;
  onStatClick: (type: StatType) => void;
  onConfigClick: () => void;
}

const Home: React.FC<HomeProps> = ({ profile, onStatClick, onConfigClick }) => {
  const greeting = getGreeting(profile.name);
  const character = CHARACTERS.find(c => c.id === profile.characterId) || CHARACTERS[0];
  // Explicitly cast to StatData[] to avoid 'unknown' type inference errors
  const activeStats = (Object.values(profile.stats) as StatData[]).filter(s => s.isActive);

  return (
    <div className="space-y-10">
      <section className="text-center space-y-4">
        <h2 className="text-xs uppercase font-bold">{greeting}!</h2>
        <div className="bg-black text-white p-3 text-2xs inline-block uppercase tracking-widest">
          "{MOTTO}"
        </div>
      </section>

      <section className="flex justify-center">
        <div className="pixel-border p-3 bg-white w-40 h-40 flex flex-col items-center justify-center">
          <img 
            src={character.imageUrl} 
            alt={character.name} 
            className="w-full h-full object-contain pixelated"
          />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-center border-b-4 border-black pb-2">
          <h3 className="text-xs uppercase">SELECT_STAT</h3>
          <button onClick={onConfigClick} className="text-2xs uppercase text-blue-600 hover:underline">[MANAGE]</button>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {activeStats.map(stat => (
            <button 
              key={stat.type}
              onClick={() => onStatClick(stat.type)}
              className="pixel-button w-full text-left flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img src={STAT_ICONS[stat.type]} alt="" className="w-8 h-8 object-contain" />
                <div>
                  <h3 className="text-xs uppercase font-bold">{stat.type}</h3>
                  <p className="text-2xs mt-1 opacity-60">XP: {stat.xp}</p>
                </div>
              </div>
              <div className="text-xs">>></div>
            </button>
          ))}
          
          {activeStats.length === 0 && (
            <div className="text-center py-6 border-4 border-dashed border-black/10">
              <p className="text-2xs text-black/40 uppercase">NO ACTIVE SECTORS</p>
              <button onClick={onConfigClick} className="text-2xs uppercase text-blue-600 underline mt-2">Activate Now</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
