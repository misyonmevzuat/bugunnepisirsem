import React from 'react';
import { RecipeCategory } from '../types/recipe';
import { Utensils, Cake, ChefHat, Salad } from 'lucide-react';

interface CategoryTabsProps {
  activeTab: RecipeCategory;
  onTabChange: (tab: RecipeCategory) => void;
  counts: {
    yemek: number;
    tatli: number;
    meze: number;
    salata: number;
  };
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeTab,
  onTabChange,
  counts,
}) => {
  const tabs: Array<{
    id: RecipeCategory;
    label: string;
    description: string;
    icon: React.ReactNode;
    count: number;
  }> = [
    {
      id: 'yemek',
      label: 'Yemekler',
      description: 'Ana Yemek, Tencere & Çorbalar',
      icon: <Utensils className="w-5 h-5" />,
      count: counts.yemek,
    },
    {
      id: 'tatli',
      label: 'Tatlı Çeşitleri',
      description: 'Sütlü, Şerbetli & Dünya Tatlıları',
      icon: <Cake className="w-5 h-5" />,
      count: counts.tatli,
    },
    {
      id: 'meze',
      label: 'Mezeler',
      description: 'Soğuk & Sıcak Mezeler',
      icon: <ChefHat className="w-5 h-5" />,
      count: counts.meze,
    },
    {
      id: 'salata',
      label: 'Salatalar',
      description: 'Taze, Doyurucu & Mevsim Salataları',
      icon: <Salad className="w-5 h-5" />,
      count: counts.salata,
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 p-1.5 rounded-2xl bg-emerald-100/55 border border-emerald-200/80">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center justify-between p-3 sm:p-4 rounded-xl font-bold transition-all duration-300 text-left cursor-pointer ${
                isActive
                  ? 'bg-white text-emerald-900 shadow-md border border-emerald-300/80 neon-glow-sm'
                  : 'hover:bg-white/60 text-gray-600 hover:text-emerald-800 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {tab.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold truncate">
                    {tab.label}
                  </div>
                  <div className="text-[11px] font-normal text-gray-500 hidden xl:block truncate">
                    {tab.description}
                  </div>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-xs font-extrabold transition-colors shrink-0 ml-1 ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {tab.count}
              </span>

              {isActive && (
                <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
