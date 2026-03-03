
import React from 'react';
import { PlayerProfile, AppView } from '../types';

interface LayoutProps {
  profile: PlayerProfile;
  currentView: AppView;
  onHomeClick: () => void;
  onInventoryClick: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ profile, currentView, onHomeClick, onInventoryClick, children }) => {
  const isSetup = currentView === 'onboarding';

  return (
    <div className="max-w-xl mx-auto flex flex-col min-h-[90vh]">
      <div className="pixel-border flex flex-col flex-1 bg-white overflow-hidden">
        <header className="border-b-4 border-black bg-black p-4 flex justify-between items-center text-white shrink-0">
          <button 
            onClick={profile.isOnboarded ? onHomeClick : undefined}
            className="text-xs uppercase hover:text-amber-400 transition-colors"
          >
            {isSetup ? 'INITIALIZING' : 'LUMOS_CONSOLE'}
          </button>
          
          {profile.isOnboarded && !isSetup && (
            <div className="flex gap-4">
               <button onClick={onHomeClick} className={`text-2xs uppercase ${currentView === 'home' ? 'text-amber-400' : 'hover:text-amber-200'}`}>[HOME]</button>
               <button onClick={onInventoryClick} className={`text-2xs uppercase ${currentView === 'inventory' ? 'text-amber-400' : 'hover:text-amber-200'}`}>[BAG]</button>
            </div>
          )}
        </header>

        <main className="flex-1 p-6 md:p-8 overflow-y-auto custom-scrollbar bg-white">
          {children}
        </main>
      </div>
      
      <footer className="text-center pt-6 opacity-40">
         <p className="text-2xs text-white uppercase tracking-widest">SYSTEM_VERSION_0.1 // PRESS_ANY_KEY</p>
      </footer>
    </div>
  );
};

export default Layout;
