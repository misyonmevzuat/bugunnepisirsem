import React, { useState } from 'react';
import { Recipe } from '../types/recipe';
import { X, Heart, Flame, Clock, Trash2, ChefHat } from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Recipe[];
  onRemoveFavorite: (id: string) => void;
  onClearAllFavorites: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onClearAllFavorites,
  onSelectRecipe,
}) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'yemek' | 'tatli' | 'meze' | 'salata'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isOpen) return null;

  const filteredFavorites = favorites.filter((r) => {
    if (filterCategory === 'all') return true;
    return r.category === filterCategory;
  });

  const totalCalories = filteredFavorites.reduce((sum, r) => sum + r.nutrition.calories, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-emerald-200 animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-5 border-b border-emerald-100 flex items-center justify-between bg-gradient-to-r from-emerald-50 via-teal-50 to-white">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-gray-900">
                Favori Tariflerim
              </h3>
              <p className="text-xs text-gray-500">
                {favorites.length} kayıtlı tarif bulunuyor
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Total Calories & Filter Pills */}
        <div className="p-4 border-b border-gray-100 space-y-3 bg-white">
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-emerald-600 fill-emerald-500" />
              <span className="text-xs font-bold text-gray-700">Seçilenlerin Toplam Kalorisi:</span>
            </div>
            <span className="text-sm font-extrabold text-emerald-800">{totalCalories} kcal</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-1.5 text-xs">
              <button
                onClick={() => setFilterCategory('all')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  filterCategory === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Tümü
              </button>
              <button
                onClick={() => setFilterCategory('yemek')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  filterCategory === 'yemek'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Yemek
              </button>
              <button
                onClick={() => setFilterCategory('tatli')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  filterCategory === 'tatli'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Tatlı
              </button>
              <button
                onClick={() => setFilterCategory('meze')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  filterCategory === 'meze'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Meze
              </button>
              <button
                onClick={() => setFilterCategory('salata')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  filterCategory === 'salata'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Salata
              </button>
            </div>

            {favorites.length > 0 && (
              confirmClear ? (
                <div className="flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllFavorites();
                      setConfirmClear(false);
                    }}
                    className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                  >
                    Evet, Sil
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2 py-1 rounded-lg bg-gray-100 text-gray-600 text-[11px] font-bold cursor-pointer"
                  >
                    İptal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="text-xs text-rose-500 hover:text-rose-700 font-bold transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Temizle</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Favorites List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredFavorites.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <Heart className="w-12 h-12 stroke-[1.5] text-gray-300 mb-3" />
              <p className="text-sm font-bold text-gray-600">Henüz favori tarif eklemediniz</p>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">
                Beğendiğiniz yemek tariflerinin üzerindeki kalp simgesine tıklayarak buraya kaydedebilirsiniz.
              </p>
            </div>
          ) : (
            filteredFavorites.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => {
                  onSelectRecipe(recipe);
                  onClose();
                }}
                className="group p-3 rounded-2xl bg-white border border-gray-200 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all cursor-pointer flex gap-3"
              >
                <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden shrink-0 relative">
                  {recipe.imageUrl ? (
                    <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-600">
                      <ChefHat className="w-6 h-6" />
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                        {recipe.cuisineOrigin}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveFavorite(recipe.id);
                        }}
                        className="p-1 text-gray-400 hover:text-rose-500 rounded-lg transition-colors"
                        title="Favorilerden Kaldır"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {recipe.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                    <span className="font-bold text-emerald-800 flex items-center space-x-1">
                      <Flame className="w-3 h-3 text-emerald-600 fill-emerald-500" />
                      <span>{recipe.nutrition.calories} kcal</span>
                    </span>
                    <span className="text-[11px] font-semibold text-gray-400">
                      {recipe.prepTimeMinutes + recipe.cookTimeMinutes} dk
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
