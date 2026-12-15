import React from 'react';
import { Search, Flame, Filter, X } from 'lucide-react';

interface SearchAndFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCuisine: 'all' | 'turkish' | 'world';
  onCuisineChange: (cuisine: 'all' | 'turkish' | 'world') => void;
  calorieFilter: 'all' | 'low' | 'medium' | 'high';
  onCalorieFilterChange: (filter: 'all' | 'low' | 'medium' | 'high') => void;
  sortBy: 'recommended' | 'calories' | 'time';
  onSortByChange: (sort: 'recommended' | 'calories' | 'time') => void;
}

export const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({
  searchTerm,
  onSearchChange,
  selectedCuisine,
  onCuisineChange,
  calorieFilter,
  onCalorieFilterChange,
  sortBy,
  onSortByChange,
}) => {
  return (
    <div className="flex flex-col space-y-4">
      <div className="relative flex-1">
        <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Yemek, tatlı, meze veya salata ara... (örn: Beyti, Baklava, Çoban Salata)"
          className="w-full pl-11 pr-10 py-3 rounded-2xl border border-emerald-200 bg-white/95 focus:outline-hidden focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 text-sm shadow-xs placeholder-gray-400"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded-full"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-gray-400 font-bold uppercase tracking-wider text-[10px] mr-1">
            Mutfak:
          </span>
          <button
            type="button"
            onClick={() => onCuisineChange('all')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all border cursor-pointer ${
              selectedCuisine === 'all'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-gray-600 hover:bg-emerald-50 border-gray-200'
            }`}
          >
            Tüm Lezzetler
          </button>
          <button
            type="button"
            onClick={() => onCuisineChange('turkish')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all border cursor-pointer ${
              selectedCuisine === 'turkish'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-gray-600 hover:bg-emerald-50 border-gray-200'
            }`}
          >
            🇹🇷 Türk Mutfağı
          </button>
          <button
            type="button"
            onClick={() => onCuisineChange('world')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all border cursor-pointer ${
              selectedCuisine === 'world'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-gray-600 hover:bg-emerald-50 border-gray-200'
            }`}
          >
            🌍 Dünya Mutfağı
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-gray-200">
            <Flame className="w-3.5 h-3.5 text-emerald-600" />
            <select
              value={calorieFilter}
              onChange={(e) => onCalorieFilterChange(e.target.value as any)}
              className="bg-transparent font-semibold text-gray-700 text-xs focus:outline-hidden cursor-pointer"
            >
              <option value="all">Tüm Kaloriler</option>
              <option value="low">Düşük Kalori (&lt;250 kcal)</option>
              <option value="medium">Orta Kalori (250-450 kcal)</option>
              <option value="high">Yüksek Kalori (&gt;450 kcal)</option>
            </select>
          </div>

          <div className="flex items-center space-x-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-gray-200">
            <Filter className="w-3.5 h-3.5 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as any)}
              className="bg-transparent font-semibold text-gray-700 text-xs focus:outline-hidden cursor-pointer"
            >
              <option value="recommended">Varsayılan Sıralama</option>
              <option value="calories">En Düşük Kalori</option>
              <option value="time">En Hızlı Hazırlanan</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
