
import React, { useState } from 'react';
import { StatData, StatType, Task } from '../types';
import { STAT_ICONS } from '../constants';
import { isSameWeek } from '../utils';

interface StatDetailProps {
  stat: StatData;
  onBack: () => void;
  onToggleTask: (statType: StatType, taskId: string) => void;
  onAddTask: (statType: StatType, text: string) => void;
}

const StatDetail: React.FC<StatDetailProps> = ({ stat, onBack, onToggleTask, onAddTask }) => {
  const [newTaskText, setNewTaskText] = useState('');
  
  const allTasksCompleted = stat.tasks.length > 0 && stat.tasks.every(t => t.completed);
  // Input logic: Lock if tasks exist and aren't all done.
  const canAddTask = (stat.tasks.length === 0 || allTasksCompleted) && stat.tasks.length < 5;
  const bonusEarnedThisWeek = stat.lastBonusAwardedAt && isSameWeek(stat.lastBonusAwardedAt, Date.now()) && allTasksCompleted;

  const playLevelUpSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(261.63, audioCtx.currentTime); // C4
      oscillator.frequency.exponentialRampToValueAtTime(523.25, audioCtx.currentTime + 0.1); // C5
      
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.2);
    } catch (e) {
      console.warn("Audio blocked.");
    }
  };

  const handleToggle = (taskId: string, currentStatus: boolean) => {
    if (!currentStatus) playLevelUpSound();
    onToggleTask(stat.type, taskId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim() && canAddTask) {
      onAddTask(stat.type, newTaskText.trim());
      setNewTaskText('');
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
      <section className="pixel-border p-4 bg-gray-50 flex items-center gap-4">
        <div className="bg-white border-4 border-black w-14 h-14 flex items-center justify-center p-2 shrink-0">
          <img src={STAT_ICONS[stat.type]} alt="" className="w-full h-full object-contain" />
        </div>
        <div className="flex-1">
          <h2 className="text-xs uppercase font-bold">{stat.type}</h2>
          <div className="mt-2 space-y-1">
            <p className="text-2xs font-bold uppercase tracking-tighter">XP: {stat.xp}</p>
            <div className="xp-bar w-full">
              <div 
                className="xp-fill" 
                style={{ width: `${Math.min(100, (stat.tasks.filter(t => t.completed).length / Math.max(1, stat.tasks.length)) * 100)}%` }} 
              />
            </div>
          </div>
        </div>
      </section>

      {bonusEarnedThisWeek && (
        <div className="bg-green-100 border-4 border-green-500 p-3 text-center">
          <p className="text-2xs font-bold text-green-700 uppercase">WEEKLY_BONUS! +10XP</p>
        </div>
      )}

      <section className="space-y-4">
        <h3 className="text-xs uppercase border-b-4 border-black pb-2">QUEST_LOG</h3>
        <div className="space-y-4">
          {stat.tasks.map(task => (
            <div 
              key={task.id}
              onClick={() => handleToggle(task.id, task.completed)}
              className={`pixel-border p-4 flex items-center gap-4 cursor-pointer transition-colors ${
                task.completed ? 'bg-gray-200 opacity-60' : 'hover:bg-amber-50'
              }`}
            >
              <div className={`w-8 h-8 border-4 border-black flex items-center justify-center shrink-0 ${task.completed ? 'bg-black' : 'bg-white'}`}>
                {task.completed && <div className="w-4 h-4 bg-green-400" />}
              </div>
              <span className={`flex-1 text-2xs uppercase leading-relaxed ${task.completed ? 'line-through' : ''}`}>
                {task.text}
              </span>
            </div>
          ))}

          {stat.tasks.length === 0 && (
            <div className="py-10 text-center border-4 border-dashed border-black/10">
              <p className="text-2xs text-black/40 uppercase">NO ACTIVE QUESTS</p>
            </div>
          )}
        </div>
      </section>

      {canAddTask ? (
        <section className="pt-4 border-t-4 border-black">
           <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="ADD QUEST..."
              className="pixel-input uppercase"
              autoFocus
            />
            <button 
              type="submit"
              disabled={!newTaskText.trim()}
              className="pixel-button w-full text-xs font-bold disabled:opacity-30"
            >
              COMMIT
            </button>
          </form>
        </section>
      ) : stat.tasks.length > 0 && !allTasksCompleted ? (
        <div className="p-4 bg-black text-white text-center">
          <p className="text-2xs uppercase tracking-widest leading-loose">
            LOG LOCKED: FINISH CURRENT QUESTS TO ADD MORE
          </p>
        </div>
      ) : null}

      <button 
        onClick={onBack}
        className="w-full text-xs uppercase hover:underline py-4"
      >
        [B] BACK_TO_MENU
      </button>
    </div>
  );
};

export default StatDetail;
