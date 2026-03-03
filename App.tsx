
import React, { useState, useEffect } from 'react';
import { 
  PlayerProfile, 
  AppView, 
  StatType, 
  StatData, 
  Task, 
  AppState 
} from './types';
import { 
  CHARACTERS 
} from './constants';
import { generateId, isSameWeek } from './utils';
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import StatDetail from './components/StatDetail';
import Inventory from './components/Inventory';
import Layout from './components/Layout';
import StatsConfig from './components/StatsConfig';

const STORAGE_KEY = 'lumos_console_data';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          profile: parsed,
          activeStatType: null,
          view: parsed.isOnboarded ? 'home' : 'onboarding'
        };
      } catch (e) {
        console.error("Failed to parse saved state", e);
      }
    }

    const initialProfile: PlayerProfile = {
      name: '',
      characterId: CHARACTERS[0].id,
      stats: Object.values(StatType).reduce((acc, type) => {
        acc[type] = {
          type,
          xp: 0,
          tasks: [],
          isActive: false
        };
        return acc;
      }, {} as Record<StatType, StatData>),
      inventory: ["Upgrade OS", "Clean Registry", "Optimise Focus"],
      isOnboarded: false,
      lastBonusCheckAt: Date.now()
    };

    return {
      profile: initialProfile,
      activeStatType: null,
      view: 'onboarding'
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profile));
  }, [state.profile]);

  const handleOnboardingComplete = (name: string, characterId: string, activeStats: StatType[]) => {
    setState(prev => {
      const newStats = { ...prev.profile.stats };
      activeStats.forEach(type => {
        newStats[type].isActive = true;
      });

      return {
        ...prev,
        view: 'home',
        profile: {
          ...prev.profile,
          name,
          characterId,
          stats: newStats,
          isOnboarded: true
        }
      };
    });
  };

  const toggleTask = (statType: StatType, taskId: string) => {
    setState(prev => {
      const stat = prev.profile.stats[statType];
      const taskIndex = stat.tasks.findIndex(t => t.id === taskId);
      if (taskIndex === -1) return prev;

      const updatedTasks = [...stat.tasks];
      const task = updatedTasks[taskIndex];
      const newlyCompleted = !task.completed;
      
      updatedTasks[taskIndex] = {
        ...task,
        completed: newlyCompleted,
        completedAt: newlyCompleted ? Date.now() : undefined
      };

      let xpGain = newlyCompleted ? 1 : -1;
      let lastBonusAwardedAt = stat.lastBonusAwardedAt;

      const allDone = updatedTasks.length > 0 && updatedTasks.every(t => t.completed);
      const bonusNotGivenThisWeek = !lastBonusAwardedAt || !isSameWeek(lastBonusAwardedAt, Date.now());

      if (newlyCompleted && allDone && bonusNotGivenThisWeek) {
        xpGain += 10;
        lastBonusAwardedAt = Date.now();
      }

      const updatedProfile = {
        ...prev.profile,
        stats: {
          ...prev.profile.stats,
          [statType]: {
            ...stat,
            tasks: updatedTasks,
            xp: Math.max(0, stat.xp + xpGain),
            lastBonusAwardedAt
          }
        }
      };

      return { ...prev, profile: updatedProfile };
    });
  };

  const addTask = (statType: StatType, text: string) => {
    setState(prev => {
      const stat = prev.profile.stats[statType];
      if (stat.tasks.length >= 5) return prev;
      
      const allCompleted = stat.tasks.every(t => t.completed);
      if (!allCompleted && stat.tasks.length > 0) return prev;

      const newTask: Task = {
        id: generateId(),
        text,
        completed: false,
        createdAt: Date.now()
      };

      const updatedProfile = {
        ...prev.profile,
        stats: {
          ...prev.profile.stats,
          [statType]: {
            ...stat,
            tasks: [...stat.tasks, newTask]
          }
        }
      };

      return { ...prev, profile: updatedProfile };
    });
  };

  const toggleStatActive = (statType: StatType) => {
    setState(prev => {
      const current = prev.profile.stats[statType].isActive;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          stats: {
            ...prev.profile.stats,
            [statType]: { ...prev.profile.stats[statType], isActive: !current }
          }
        }
      };
    });
  };

  const navigateTo = (view: AppView, statType: StatType | null = null) => {
    setState(prev => ({ ...prev, view, activeStatType: statType }));
  };

  const renderContent = () => {
    switch (state.view) {
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'home':
        return (
          <Home 
            profile={state.profile} 
            onStatClick={(type) => navigateTo('stat-detail', type)} 
            onConfigClick={() => navigateTo('stats-config')}
          />
        );
      case 'stat-detail':
        if (!state.activeStatType) return null;
        return (
          <StatDetail 
            stat={state.profile.stats[state.activeStatType]} 
            onBack={() => navigateTo('home')}
            onToggleTask={toggleTask}
            onAddTask={addTask}
          />
        );
      case 'inventory':
        return (
          <Inventory 
            items={state.profile.inventory} 
            onBack={() => navigateTo('home')}
          />
        );
      case 'stats-config':
        return (
          <StatsConfig 
            stats={state.profile.stats}
            onToggle={toggleStatActive}
            onBack={() => navigateTo('home')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout 
      profile={state.profile} 
      currentView={state.view} 
      onHomeClick={() => navigateTo('home')}
      onInventoryClick={() => navigateTo('inventory')}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
