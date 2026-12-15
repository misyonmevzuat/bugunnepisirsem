import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Recipe } from '../types/recipe';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Clock,
  Heart,
  Shuffle,
  ChefHat,
  BookOpen,
  ArrowRight,
  Layers,
  LayoutGrid,
  Lightbulb,
  SlidersHorizontal
} from 'lucide-react';

interface SwipeCardDeckProps {
  recipes: Recipe[];
  categoryTitle: string;
  categoryIcon: React.ReactNode;
  onSelectRecipe: (recipe: Recipe) => void;
  onToggleFavorite: (recipe: Recipe) => void;
  isFavorite: (id: string) => boolean;
}

export const SwipeCardDeck: React.FC<SwipeCardDeckProps> = ({
  recipes,
  categoryTitle,
  categoryIcon,
  onSelectRecipe,
  onToggleFavorite,
  isFavorite,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'swipe' | 'grid'>('swipe');

  const gestureRef = useRef<{
    startX: number | null;
    startY: number | null;
    currentX: number | null;
    currentY: number | null;
    isDragging: boolean;
  }>({
    startX: null,
    startY: null,
    currentX: null,
    currentY: null,
    isDragging: false,
  });

  const thumbnailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentIndex(0);
  }, [categoryTitle, recipes.length]);

  const totalCount = recipes.length;
  const safeIndex = totalCount > 0 ? Math.min(currentIndex, totalCount - 1) : 0;
  const currentRecipe = recipes[safeIndex];

  const handleNext = useCallback(() => {
    if (totalCount === 0) return;
    setCurrentIndex((prev) => (prev + 1) % totalCount);
  }, [totalCount]);

  const handlePrev = useCallback(() => {
    if (totalCount === 0) return;
    setCurrentIndex((prev) => (prev - 1 + totalCount) % totalCount);
  }, [totalCount]);

  const handleRandom = () => {
    if (totalCount <= 1) return;
    let nextIdx = safeIndex;
    while (nextIdx === safeIndex) {
      nextIdx = Math.floor(Math.random() * totalCount);
    }
    setCurrentIndex(nextIdx);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'swipe') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.targetTouches[0];
    if (!touch) return;
    gestureRef.current.startX = touch.clientX;
    gestureRef.current.startY = touch.clientY;
    gestureRef.current.currentX = touch.clientX;
    gestureRef.current.currentY = touch.clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.targetTouches[0];
    if (!touch) return;
    gestureRef.current.currentX = touch.clientX;
    gestureRef.current.currentY = touch.clientY;
  };

  const handleTouchEnd = () => {
    const { startX, startY, currentX, currentY } = gestureRef.current;
    if (startX !== null && currentX !== null && startY !== null && currentY !== null) {
      const diffX = startX - currentX;
      const diffY = startY - currentY;
      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.25) {
        if (diffX > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    gestureRef.current.startX = null;
    gestureRef.current.startY = null;
    gestureRef.current.currentX = null;
    gestureRef.current.currentY = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    gestureRef.current.isDragging = true;
    gestureRef.current.startX = e.clientX;
    gestureRef.current.startY = e.clientY;
    gestureRef.current.currentX = e.clientX;
    gestureRef.current.currentY = e.clientY;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!gestureRef.current.isDragging) return;
    gestureRef.current.currentX = e.clientX;
    gestureRef.current.currentY = e.clientY;
  };

  const handleMouseUp = () => {
    if (!gestureRef.current.isDragging) return;
    const { startX, currentX } = gestureRef.current;
    if (startX !== null && currentX !== null) {
      const diff = startX - currentX;
      if (diff > 45) {
        handleNext();
      } else if (diff < -45) {
        handlePrev();
      }
    }
    gestureRef.current.isDragging = false;
    gestureRef.current.startX = null;
    gestureRef.current.startY = null;
    gestureRef.current.currentX = null;
    gestureRef.current.currentY = null;
  };

  useEffect(() => {
    if (thumbnailsRef.current) {
      const container = thumbnailsRef.current;
      const activeEl = container.children[safeIndex] as HTMLElement | undefined;
      if (activeEl) {
        const scrollTarget = Math.max(0, activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2);
        requestAnimationFrame(() => {
          container.scrollLeft = scrollTarget;
        });
      }
    }
  }, [safeIndex]);

  if (!currentRecipe || totalCount === 0) {
    return (
      <div className="text-center py-12 p-8 rounded-3xl glass-card border border-emerald-200">
        <p className="text-gray-600 font-semibold">Bu kategoride gösterilecek tarif bulunamadı.</p>
      </div>
    );
  }

  const favorite = isFavorite(currentRecipe.id);
  const totalTime = currentRecipe.prepTimeMinutes + currentRecipe.cookTimeMinutes;

  return (
    <div className="space-y-4 w-full">
      {/* Top Deck Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 sm:p-5 rounded-2xl glass-card border border-emerald-300/80 shadow-xs w-full max-w-full">
        <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md neon-glow-sm shrink-0">
            {categoryIcon}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h3 className="text-base sm:text-xl font-extrabold text-gray-900 truncate">
                {categoryTitle}
              </h3>
              <span className="px-2 sm:px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-black bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-2xs shrink-0 tabular-nums">
                {totalCount} Çeşit
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 hidden xs:block">
              Kartları sağa-sola kaydırarak veya aşağıdaki numaralardan seçerek gezinin.
            </p>
          </div>
        </div>

        {/* View Toggle & Random Jump */}
        <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
          <button
            type="button"
            onClick={handleRandom}
            className="flex items-center space-x-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-extrabold text-emerald-900 bg-emerald-100/90 hover:bg-emerald-200 border border-emerald-300 transition-colors shadow-2xs cursor-pointer active:scale-95 whitespace-nowrap shrink-0"
            title="Rastgele tarif seç"
          >
            <Shuffle className="w-3.5 h-3.5 text-emerald-700" />
            <span>Rastgele</span>
          </button>

          <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200">
            <button
              type="button"
              onClick={() => setViewMode('swipe')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center space-x-1 cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                viewMode === 'swipe'
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Kartları Sağa-Sola Kaydır"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Kart ({safeIndex + 1}/{totalCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center space-x-1 cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'grid'
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Tüm Kartları Izgara Olarak Gör"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Izgara</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'swipe' ? (
        /* ======================== FULL-WIDTH SWIPE CARD MODE ======================== */
        <div className="relative w-full">
          {/* Main Wide Card spanning left to right across the full container */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="relative p-3.5 sm:p-5 rounded-3xl glass-card overflow-hidden border-2 border-emerald-400/90 shadow-xl neon-glow-md select-none w-full bg-emerald-50/35 touch-pan-y"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch gap-4 sm:gap-5">
              {/* Uncropped Full 4:3 Photo Panel framed inside card with rounded corners & edge shadow */}
              <div className="md:col-span-7 flex items-center justify-center">
                <div
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group bg-emerald-950/5 shadow-[0_12px_30px_-6px_rgba(6,78,59,0.24),0_4px_14px_-2px_rgba(0,0,0,0.14)] ring-1 ring-emerald-200/80"
                  onClick={() => onSelectRecipe(currentRecipe)}
                >
                  {currentRecipe.imageUrl ? (
                    <img
                      src={currentRecipe.imageUrl}
                      alt={currentRecipe.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-emerald-800 via-teal-800 to-emerald-950 text-emerald-200">
                      <ChefHat className="w-16 h-16 opacity-60" />
                      <span className="text-xs font-bold mt-2">{currentRecipe.cuisineOrigin}</span>
                    </div>
                  )}

                  {/* Minimal Top-Right Favorite Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(currentRecipe);
                    }}
                    className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-gray-700 hover:text-rose-500 shadow-lg flex items-center justify-center transition-transform active:scale-90 cursor-pointer z-20"
                    title="Favorilere Ekle / Çıkar"
                    aria-label="Favorilere Ekle veya Çıkar"
                  >
                    <Heart className={`w-5 h-5 ${favorite ? 'text-rose-500 fill-rose-500' : ''}`} />
                  </button>

                  {/* Left / Right Navigation Arrows on Photo Edges */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-emerald-950 flex items-center justify-center shadow-xl border-2 border-emerald-300 hover:scale-105 active:scale-95 transition-all z-20 cursor-pointer"
                    title="Önceki Tarif (Sol Ok)"
                    aria-label="Önceki Tarif"
                  >
                    <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-emerald-950 flex items-center justify-center shadow-xl border-2 border-emerald-300 hover:scale-105 active:scale-95 transition-all z-20 cursor-pointer"
                    title="Sonraki Tarif (Sağ Ok)"
                    aria-label="Sonraki Tarif"
                  >
                    <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Recipe Details Panel styled as a matching rounded inner card */}
              <div className="md:col-span-5 rounded-2xl p-5 sm:p-6 flex flex-col justify-start space-y-3.5 bg-white shadow-[0_12px_30px_-6px_rgba(6,78,59,0.16),0_4px_14px_-2px_rgba(0,0,0,0.08)] ring-1 ring-emerald-200/80">
                <div className="space-y-3">
                  {/* Unboxed Typographic Metadata Line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-gray-500 tabular-nums">
                    <span className="text-emerald-800 font-bold">
                      {currentRecipe.cuisine === 'turkish' ? '🇹🇷 ' : '🌍 '}
                      {currentRecipe.cuisineOrigin}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 font-bold">
                      Kart {safeIndex + 1} / {totalCount}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentRecipe.difficulty}</span>
                  </div>

                  {/* Dish Title */}
                  <h3
                    onClick={() => onSelectRecipe(currentRecipe)}
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    {currentRecipe.title}
                  </h3>

                  {/* Key Metrics Row */}
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold tabular-nums">
                    <span className="inline-flex items-center space-x-1.5 text-emerald-700">
                      <Flame className="w-4 h-4 fill-emerald-500 text-emerald-600" />
                      <span>{currentRecipe.nutrition.calories} kcal / porsiyon</span>
                    </span>
                    <span className="inline-flex items-center space-x-1.5 text-gray-600">
                      <Clock className="w-4 h-4 text-teal-600" />
                      <span>{totalTime} dk · {currentRecipe.servings} Kişilik</span>
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {currentRecipe.description}
                  </p>

                  {/* Nutritional Macros Breakdown */}
                  <div className="grid grid-cols-4 gap-2 p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-center tabular-nums">
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">Protein</span>
                      <span className="text-sm font-extrabold text-emerald-800">{currentRecipe.nutrition.protein}g</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">Karb</span>
                      <span className="text-sm font-extrabold text-teal-800">{currentRecipe.nutrition.carbs}g</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">Yağ</span>
                      <span className="text-sm font-extrabold text-amber-700">{currentRecipe.nutrition.fat}g</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-gray-500 block">Lif</span>
                      <span className="text-sm font-extrabold text-lime-700">{currentRecipe.nutrition.fiber || 3}g</span>
                    </div>
                  </div>

                  {/* Ingredients Preview */}
                  <div>
                    <span className="text-xs font-bold text-gray-700 block mb-1.5">
                      Öne Çıkan Malzemeler ({currentRecipe.ingredients.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentRecipe.ingredients.slice(0, 5).map((ing, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold border bg-white border-gray-200 text-gray-700"
                        >
                          {ing.name} ({ing.amount})
                        </span>
                      ))}
                      {currentRecipe.ingredients.length > 5 && (
                        <span className="px-2 py-1 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200">
                          +{currentRecipe.ingredients.length - 5} daha
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Chef Tip */}
                  {currentRecipe.tips && currentRecipe.tips.length > 0 && (
                    <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 flex items-start space-x-2">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">
                        <strong className="font-extrabold">Şefin İpucu:</strong> {currentRecipe.tips[0]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Primary Action Button */}
                <div className="mt-auto pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectRecipe(currentRecipe)}
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm sm:text-base flex items-center justify-center space-x-2 shadow-md transition-all active:scale-98 cursor-pointer neon-glow-sm"
                  >
                    <BookOpen className="w-5 h-5 shrink-0" />
                    <span>Detaylı Tarifi &amp; Adımları Gör</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Scrub Range Slider */}
          <div className="mt-3.5 p-3.5 rounded-2xl glass-card border border-emerald-200 flex flex-col gap-2 w-full">
            <div className="flex items-center justify-between text-xs font-bold text-gray-700 tabular-nums">
              <span className="flex items-center space-x-1.5 text-emerald-800">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
                <span>Hızlı Kart Kaydırıcı</span>
              </span>
              <span className="text-emerald-700 font-extrabold">
                {safeIndex + 1} / {totalCount}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={totalCount - 1}
              value={safeIndex}
              onChange={(e) => setCurrentIndex(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer h-2 bg-emerald-100 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-gray-500 font-semibold px-1">
              <span className="truncate max-w-[45%]">1. {recipes[0]?.title}</span>
              <span className="truncate max-w-[45%] text-right">{totalCount}. {recipes[totalCount - 1]?.title}</span>
            </div>
          </div>

          {/* Bottom Thumbnail Strip for Fast Jumping */}
          <div
            ref={thumbnailsRef}
            className="mt-2.5 flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-emerald-300 w-full max-w-full touch-pan-x"
          >
            {recipes.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentIndex(idx);
                  }}
                  className={`shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md scale-105'
                      : 'bg-white hover:bg-emerald-50 text-gray-700 border-emerald-200'
                  }`}
                >
                  <span className="text-[10px] opacity-75 tabular-nums">{idx + 1}.</span>
                  <span className="max-w-[140px] truncate">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* ======================== GRID MODE (FULL 4:3 UNCROPPED IMAGES) ======================== */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe, index) => {
            const fav = isFavorite(recipe.id);
            return (
              <div
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="perf-card group relative flex flex-col rounded-2xl glass-card overflow-hidden cursor-pointer transition-all duration-300 glass-card-hover border border-emerald-300/80 hover:border-emerald-500 hover:shadow-lg bg-white"
              >
                <div className="p-3 pb-0">
                  <div className="relative aspect-[4/3] w-full rounded-xl bg-emerald-950/5 overflow-hidden shadow-[0_8px_22px_-4px_rgba(6,78,59,0.2),0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-emerald-200/70">
                    {recipe.imageUrl ? (
                      <img
                        src={recipe.imageUrl}
                        alt={recipe.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-emerald-800 via-teal-800 to-emerald-950 text-emerald-200">
                        <ChefHat className="w-12 h-12 opacity-60" />
                        <span className="text-xs font-bold mt-1">{recipe.cuisineOrigin}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(recipe);
                      }}
                      className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/95 text-gray-500 hover:text-rose-500 shadow-sm cursor-pointer transition-transform active:scale-90"
                      aria-label="Favoriye Ekle"
                    >
                      <Heart className={`w-4 h-4 ${fav ? 'text-rose-500 fill-rose-500' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-start space-y-3 bg-white">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-1 tabular-nums">
                      <span className="text-emerald-800 font-bold truncate">
                        #{index + 1} · {recipe.cuisineOrigin}
                      </span>
                      <span className="inline-flex items-center space-x-1 text-emerald-700 font-bold shrink-0 ml-2">
                        <Flame className="w-3.5 h-3.5 fill-emerald-500" />
                        <span>{recipe.nutrition.calories} kcal</span>
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-gray-900 group-hover:text-emerald-700 line-clamp-1">
                      {recipe.title}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                      {recipe.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {recipe.ingredients.slice(0, 3).map((ing, i) => (
                      <span key={i} className="text-[11px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                        {ing.name}
                      </span>
                    ))}
                    {recipe.ingredients.length > 3 && (
                      <span className="text-[11px] text-emerald-700 font-bold">
                        +{recipe.ingredients.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between tabular-nums">
                    <span className="text-xs text-gray-500 font-medium">
                      {recipe.prepTimeMinutes + recipe.cookTimeMinutes} dk · {recipe.servings} Kişilik · {recipe.difficulty}
                    </span>
                    <span className="text-xs font-black text-emerald-700 flex items-center space-x-1 group-hover:translate-x-1 transition-transform shrink-0 ml-2">
                      <span>Tarifi Gör</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
