import React from 'react';
import { Recipe } from '../types/recipe';
import { Clock, Flame, Heart, ArrowRight, ChefHat } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (recipe: Recipe) => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  isFavorite,
  onToggleFavorite,
  onSelectRecipe,
}) => {
  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <div
      onClick={() => onSelectRecipe(recipe)}
      className="group relative flex flex-col rounded-2xl glass-card overflow-hidden cursor-pointer transition-all duration-300 glass-card-hover border border-emerald-200/80 hover:border-emerald-400/90 hover:shadow-lg"
    >
      {/* Top Image / Banner */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[4/3] w-full rounded-xl bg-emerald-950/5 overflow-hidden shadow-[0_8px_22px_-4px_rgba(6,78,59,0.2),0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-emerald-200/70">
          {recipe.imageUrl ? (
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-emerald-100 via-teal-100 to-emerald-50 text-emerald-700">
              <ChefHat className="w-12 h-12 opacity-50" />
              <span className="text-xs font-bold text-emerald-800 mt-1">{recipe.cuisineOrigin}</span>
            </div>
          )}

          {/* Favorite Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe);
            }}
            className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/95 hover:bg-white text-gray-500 hover:text-rose-500 shadow-sm transition-transform active:scale-90"
            aria-label="Favori"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'text-rose-500 fill-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-start">
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-1 tabular-nums">
            <span className="truncate">
              {recipe.cuisine === 'turkish' ? '🇹🇷 ' : '🌍 '}
              {recipe.cuisineOrigin}
            </span>
            <div className="flex items-center space-x-2 shrink-0 ml-2">
              <span className="inline-flex items-center space-x-1 font-bold text-emerald-700">
                <Flame className="w-3.5 h-3.5 text-emerald-600 fill-emerald-500" />
                <span>{recipe.nutrition.calories} kcal</span>
              </span>
              <span className="inline-flex items-center space-x-1 text-gray-500">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                <span>{totalTime} dk</span>
              </span>
            </div>
          </div>

          <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
            {recipe.title}
          </h3>

          <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
            {recipe.description}
          </p>

          {/* Nutrition Macros Breakdown Bar */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-emerald-50/50 border border-emerald-100/80 text-[11px]">
            <div className="text-center">
              <span className="text-gray-400 block text-[9px] uppercase font-bold">Protein</span>
              <span className="font-extrabold text-emerald-800">{recipe.nutrition.protein}g</span>
            </div>
            <div className="text-center border-x border-emerald-100">
              <span className="text-gray-400 block text-[9px] uppercase font-bold">Karb</span>
              <span className="font-extrabold text-teal-800">{recipe.nutrition.carbs}g</span>
            </div>
            <div className="text-center">
              <span className="text-gray-400 block text-[9px] uppercase font-bold">Yağ</span>
              <span className="font-extrabold text-emerald-700">{recipe.nutrition.fat}g</span>
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-gray-100 text-gray-600">
              {recipe.difficulty}
            </span>
            <span className="text-xs text-gray-400">
              {recipe.servings} Kişilik
            </span>
          </div>

          <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 group-hover:text-emerald-800 group-hover:translate-x-1 transition-transform">
            <span>Tarifi Oku</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
