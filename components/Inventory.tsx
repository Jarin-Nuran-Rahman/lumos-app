
import React from 'react';

interface InventoryProps {
  items: string[];
  onBack: () => void;
}

const Inventory: React.FC<InventoryProps> = ({ items, onBack }) => {
  return (
    <div className="space-y-8">
      <section className="text-center space-y-4">
        <h2 className="text-xs uppercase font-bold">STORAGE_BIN.LOG</h2>
        <p className="text-2xs uppercase border-b-4 border-black pb-2">Pending Objectives</p>
      </section>

      <section className="space-y-4">
        {items.map((item, idx) => (
          <div 
            key={idx} 
            className="pixel-border p-4 bg-gray-50 flex items-center gap-4"
          >
            <div className="w-3 h-3 bg-black shrink-0" />
            <span className="text-2xs uppercase leading-relaxed">{item}</span>
          </div>
        ))}

        {items.length === 0 && (
          <div className="py-20 text-center border-4 border-dashed border-black/10">
             <p className="text-2xs text-black/40 uppercase">CACHE_EMPTY</p>
          </div>
        )}
      </section>

      <button 
        onClick={onBack}
        className="w-full text-xs uppercase hover:underline py-4"
      >
        [B] BACK_TO_MENU
      </button>
    </div>
  );
};

export default Inventory;
