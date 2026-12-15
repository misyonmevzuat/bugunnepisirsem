import React from 'react';
import { Recipe } from '../types/recipe';
import { Sparkles, Clock, Flame, ChefHat, RotateCcw, Heart, ArrowRight, Shuffle } from 'lucide-react';

interface DailyMenuSectionProps {
  mainDish: Recipe;
  dessert: Recipe;
  appetizer: Recipe;
  totalCalories: number;
  onSelectRecipe: (recipe: Recipe) => void;
  onToggleFavorite: (recipe: Recipe) => void;
  isFavorite: (id: string) => boolean;
  onRefreshDailyMenu: () => void;
  onChangeSingleDish?: (type: 'main' | 'dessert' | 'appetizer') => void;
  changingDishType?: 'main' | 'dessert' | 'appetizer' | null;
  isLoading: boolean;
}

export const DailyMenuSection: React.FC<DailyMenuSectionProps> = ({
  mainDish,
  dessert,
  appetizer,
  totalCalories,
  onSelectRecipe,
  onToggleFavorite,
  isFavorite,
  onRefreshDailyMenu,
  onChangeSingleDish,
  changingDishType,
  isLoading,
}) => {
  const dailyDishes = [
    { key: 'main' as const, type: '🍲 1. Ana Yemek', recipe: mainDish, badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    { key: 'dessert' as const, type: '🍮 2. Tatlı', recipe: dessert, badgeColor: 'bg-amber-100 text-amber-800 border-amber-300' },
    { key: 'appetizer' as const, type: appetizer?.category === 'salata' ? '🥗 3. Salata' : '🥗 3. Meze', recipe: appetizer, badgeColor: 'bg-teal-100 text-teal-800 border-teal-300' },
  ];

  return (
    <section className="relative overflow-hidden rounded-3xl glass-card p-4 sm:p-6 border-2 border-emerald-200/80 shadow-md neon-glow-sm">

      {/* Section Header */}
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GÜNÜN MENÜSÜ</span>
            </span>
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
              {isLoading ? 'Menü Yenileniyor...' : '✨ Dengeli 3 Lezzet Menüsü'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
            Bugünün 3 Özel Menü Önerisi
          </h2>
          <p className="text-sm text-gray-600 mt-0.5">
            Geleneksel mutfağımızın birbiriyle ahenk içinde 1 Ana Yemek, 1 Tatlı ve 1 Mezesi; tam ölçülü tarifleri ve kalori değerleriyle hazır.
          </p>
        </div>

        {/* Total Calories Badge & "Yemeği Değiştir" Button */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Menü Toplamı */}
          <div className="flex items-center space-x-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-300/80 shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <Flame className="w-4 h-4 text-emerald-600 fill-emerald-500" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Menü Toplamı</div>
              <div className="text-sm font-extrabold text-emerald-700">
                {isLoading ? 'Hesaplanıyor...' : `${totalCalories} kcal`}
              </div>
            </div>
          </div>

          {/* Yemeği Değiştir Butonu */}
          <button
            onClick={onRefreshDailyMenu}
            disabled={isLoading}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold text-emerald-950 bg-emerald-300/70 hover:bg-emerald-300 border border-emerald-400/80 shadow-xs transition-all active:scale-95 disabled:opacity-50 neon-glow-sm cursor-pointer"
            title="Menüdeki yemekleri değiştir"
          >
            <RotateCcw className={`w-4 h-4 text-emerald-800 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Değiştiriliyor...' : 'Yemeği Değiştir'}</span>
          </button>
        </div>
      </div>

      {/* Loading Skeleton State or 3 Dishes Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/90 border border-emerald-200/60 p-4 shadow-xs flex flex-col space-y-3.5 animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="h-5 w-28 bg-emerald-100 rounded-full" />
                <div className="h-6 w-6 bg-gray-100 rounded-full" />
              </div>
              <div className="h-40 rounded-xl bg-gradient-to-tr from-emerald-100/70 via-teal-100/50 to-emerald-50 flex items-center justify-center">
                <ChefHat className="w-8 h-8 text-emerald-400 animate-bounce opacity-60" />
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-emerald-100/80 rounded-md w-3/4" />
                <div className="h-3 bg-gray-100 rounded-md w-full" />
                <div className="h-3 bg-gray-100 rounded-md w-2/3" />
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="h-4 w-16 bg-gray-100 rounded-md" />
                <div className="h-4 w-20 bg-emerald-100 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
          {dailyDishes.map(({ key, type, recipe, badgeColor }) => {
            if (!recipe) return null;
            const favorite = isFavorite(recipe.id);
            const isThisDishChanging = changingDishType === key;

            return (
              <div
                key={recipe.id}
                className="group relative flex flex-col rounded-2xl bg-white/90 border border-emerald-200/90 hover:border-emerald-400 p-4 shadow-xs hover:shadow-lg transition-all duration-300 glass-card-hover"
              >
                {/* Type Tag, Single Dish Swap, & Favorite Button */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${badgeColor}`}>
                    {type}
                  </span>

                  <div className="flex items-center space-x-1">
                    {onChangeSingleDish && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onChangeSingleDish(key);
                        }}
                        disabled={isThisDishChanging || isLoading}
                        className="p-1.5 rounded-full hover:bg-emerald-100 text-emerald-700 transition-colors"
                        title="Sadece bu yemeği değiştir"
                      >
                        <RotateCcw className={`w-3.5 h-3.5 ${isThisDishChanging ? 'animate-spin' : ''}`} />
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(recipe);
                      }}
                      className="p-1.5 rounded-full hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors"
                      aria-label="Favoriye Ekle"
                    >
                      <Heart className={`w-4 h-4 ${favorite ? 'text-rose-500 fill-rose-500' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Recipe Image (Full 4:3 unobstructed view with rounded corners & edge shadow) */}
                <div
                  className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-3.5 bg-emerald-950/5 cursor-pointer shadow-[0_8px_24px_-4px_rgba(6,78,59,0.2),0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-emerald-200/70"
                  onClick={() => onSelectRecipe(recipe)}
                >
                  {recipe.imageUrl ? (
                    <img
                      src={recipe.imageUrl}
                      alt={recipe.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-emerald-100 to-teal-100 text-emerald-700">
                      <ChefHat className="w-10 h-10 opacity-60" />
                      <span className="text-[11px] font-bold text-emerald-800 mt-1">Türk Mutfağı</span>
                    </div>
                  )}
                </div>

                {/* Title, Origin & Description */}
                <div className="cursor-pointer" onClick={() => onSelectRecipe(recipe)}>
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-1 tabular-nums">
                    <span className="truncate">
                      {recipe.cuisine === 'turkish' ? '🇹🇷 ' : '🌍 '}
                      {recipe.cuisineOrigin}
                    </span>
                    <span className="flex items-center space-x-1 font-bold text-emerald-700 shrink-0 ml-2">
                      <Flame className="w-3.5 h-3.5 text-emerald-600 fill-emerald-500" />
                      <span>{recipe.nutrition.calories} kcal</span>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                    {recipe.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {recipe.description}
                  </p>
                </div>

                {/* Metrics & Action */}
                <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between tabular-nums">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      <span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes} dk</span>
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="font-medium text-emerald-700">{recipe.difficulty}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRecipe(recipe)}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 group-hover:translate-x-0.5 transition-transform cursor-pointer"
                  >
                    <span>Tarifi Gör</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
