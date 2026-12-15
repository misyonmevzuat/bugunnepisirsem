import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { Recipe, RecipeCategory } from './types/recipe';
import { INITIAL_RECIPES } from './data/recipes';
import { Header } from './components/Header';
import { DailyMenuSection } from './components/DailyMenuSection';
import { CategoryTabs } from './components/CategoryTabs';
import { SearchAndFilters } from './components/SearchAndFilters';
import { SwipeCardDeck } from './components/SwipeCardDeck';
import type { InfoTab } from './components/InfoCenterModal';
import { reklamlariBaslat, tiklamadaReklamKontrol } from './services/admob';
import { Utensils, ShoppingBag, ChefHat, CakeSlice, Salad, CheckCircle2, Heart } from 'lucide-react';

const RecipeDetailModal = lazy(() =>
  import('./components/RecipeDetailModal').then((m) => ({ default: m.RecipeDetailModal }))
);
const FavoritesDrawer = lazy(() =>
  import('./components/FavoritesDrawer').then((m) => ({ default: m.FavoritesDrawer }))
);
const ShoppingListModal = lazy(() =>
  import('./components/ShoppingListModal').then((m) => ({ default: m.ShoppingListModal }))
);
const InfoCenterModal = lazy(() =>
  import('./components/InfoCenterModal').then((m) => ({ default: m.InfoCenterModal }))
);

export default function App() {
  // All 330 curated recipes (100 Yemek, 100 Tatlı, 100 Meze, 30 Salata)
  const recipes = INITIAL_RECIPES;

  // 4 Category Tabs: 'yemek' | 'tatli' | 'meze' | 'salata'
  const [activeTab, setActiveTab] = useState<RecipeCategory>('yemek');

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState<'all' | 'turkish' | 'world'>('all');
  const [calorieFilter, setCalorieFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [sortBy, setSortBy] = useState<'recommended' | 'calories' | 'time'>('recommended');

  const defaultMain = useMemo(() => recipes.find((r) => r.category === 'yemek') || recipes[0], [recipes]);
  const defaultDessert = useMemo(() => recipes.find((r) => r.category === 'tatli') || recipes[0], [recipes]);
  const defaultAppetizer = useMemo(() => recipes.find((r) => r.category === 'meze') || recipes[0], [recipes]);

  // Daily 3 Meals state (Reconciled against latest curated recipes by id)
  const [dailyMainDish, setDailyMainDish] = useState<Recipe>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_daily_menu');
      if (saved) {
        const parsed = JSON.parse(saved);
        const id = parsed?.mainDish?.id;
        return (id && INITIAL_RECIPES.find((r) => r.id === id)) || defaultMain;
      }
    } catch {}
    return defaultMain;
  });

  const [dailyDessert, setDailyDessert] = useState<Recipe>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_daily_menu');
      if (saved) {
        const parsed = JSON.parse(saved);
        const id = parsed?.dessert?.id;
        return (id && INITIAL_RECIPES.find((r) => r.id === id)) || defaultDessert;
      }
    } catch {}
    return defaultDessert;
  });

  const [dailyAppetizer, setDailyAppetizer] = useState<Recipe>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_daily_menu');
      if (saved) {
        const parsed = JSON.parse(saved);
        const id = parsed?.appetizer?.id;
        return (id && INITIAL_RECIPES.find((r) => r.id === id)) || defaultAppetizer;
      }
    } catch {}
    return defaultAppetizer;
  });

  const [isDailyMenuLoading, setIsDailyMenuLoading] = useState(false);

  // Favorites state (Refresh curated recipes by id so stale localStorage entries get latest photos & details)
  const [favorites, setFavorites] = useState<Recipe[]>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_favs');
      if (!saved) return [defaultMain, defaultDessert];
      const parsed: Recipe[] = JSON.parse(saved);
      return parsed
        .map((fav) => INITIAL_RECIPES.find((r) => r.id === fav.id))
        .filter((r): r is Recipe => Boolean(r));
    } catch {
      return [defaultMain, defaultDessert];
    }
  });

  // Shopping list
  const [shoppingList, setShoppingList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bugun_ne_pisirsem_shopping');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals & Drawers
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isShoppingListOpen, setIsShoppingListOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [activeInfoTab, setActiveInfoTab] = useState<InfoTab>('request');
  const [notification, setNotification] = useState<string | null>(null);

  const handleOpenInfoTab = (tab: InfoTab) => {
    setActiveInfoTab(tab);
    setInfoModalOpen(true);
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      void reklamlariBaslat();
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Sync favorites & shopping list to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bugun_ne_pisirsem_favs', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('bugun_ne_pisirsem_shopping', JSON.stringify(shoppingList));
    } catch (e) {
      console.error(e);
    }
  }, [shoppingList]);

  // Toast notification helper
  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification((curr) => (curr === message ? null : curr));
    }, 3500);
  };

  // Toggle Favorite
  const handleToggleFavorite = (recipe: Recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((r) => r.id === recipe.id);
      if (exists) {
        showToast(`"${recipe.title}" favorilerden çıkarıldı.`);
        return prev.filter((r) => r.id !== recipe.id);
      } else {
        showToast(`"${recipe.title}" favorilere eklendi! ❤️`);
        return [...prev, recipe];
      }
    });
  };

  const isFavorite = (id: string) => favorites.some((r) => r.id === id);

  const handleRemoveFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((r) => r.id !== id));
  };

  const handleClearAllFavorites = () => {
    setFavorites([]);
    showToast('Tüm favoriler temizlendi.');
  };

  // Shopping list helpers
  const handleAddToShoppingList = (items: string[]) => {
    setShoppingList((prev) => {
      const newItems = items.filter((i) => !prev.includes(i));
      showToast(`${newItems.length} malzeme alışveriş listesine eklendi! 🛒`);
      return [...prev, ...newItems];
    });
    setIsShoppingListOpen(true);
  };

  const handleRemoveShoppingItem = (item: string) => {
    setShoppingList((prev) => prev.filter((i) => i !== item));
  };

  const handleClearShoppingList = () => {
    setShoppingList([]);
  };

  // Refresh Daily Menu: Instant 250ms animation from 330 curated recipes
  const handleRefreshDailyMenu = () => {
    void tiklamadaReklamKontrol();
    setIsDailyMenuLoading(true);
    const mains = recipes.filter((r) => r.category === 'yemek');
    const desserts = recipes.filter((r) => r.category === 'tatli');
    const apps = recipes.filter((r) => r.category === 'meze' || r.category === 'salata');

    const nextMain = mains[Math.floor(Math.random() * mains.length)] || defaultMain;
    const nextDessert = desserts[Math.floor(Math.random() * desserts.length)] || defaultDessert;
    const nextApp = apps[Math.floor(Math.random() * apps.length)] || defaultAppetizer;

    setTimeout(() => {
      setDailyMainDish(nextMain);
      setDailyDessert(nextDessert);
      setDailyAppetizer(nextApp);
      setIsDailyMenuLoading(false);
      showToast('Bugünün 3 yemek önerisi yenilendi! 🍲');

      try {
        localStorage.setItem(
          'bugun_ne_pisirsem_daily_menu',
          JSON.stringify({ mainDish: nextMain, dessert: nextDessert, appetizer: nextApp })
        );
      } catch {}
    }, 250);
  };

  // Change individual dish in the daily menu: Instant 200ms
  const [changingDishType, setChangingDishType] = useState<'main' | 'dessert' | 'appetizer' | null>(null);

  const handleChangeSingleDish = (type: 'main' | 'dessert' | 'appetizer') => {
    void tiklamadaReklamKontrol();
    setChangingDishType(type);
    const pool =
      type === 'main'
        ? recipes.filter((r) => r.category === 'yemek')
        : type === 'dessert'
        ? recipes.filter((r) => r.category === 'tatli')
        : recipes.filter((r) => r.category === 'meze' || r.category === 'salata');
    const label = type === 'main' ? 'Ana Yemek' : type === 'dessert' ? 'Tatlı' : 'Meze / Salata';
    const randomPick = pool[Math.floor(Math.random() * pool.length)];

    setTimeout(() => {
      if (randomPick) {
        if (type === 'main') setDailyMainDish(randomPick);
        else if (type === 'dessert') setDailyDessert(randomPick);
        else if (type === 'appetizer') setDailyAppetizer(randomPick);

        try {
          const nextMenu = {
            mainDish: type === 'main' ? randomPick : dailyMainDish,
            dessert: type === 'dessert' ? randomPick : dailyDessert,
            appetizer: type === 'appetizer' ? randomPick : dailyAppetizer,
          };
          localStorage.setItem('bugun_ne_pisirsem_daily_menu', JSON.stringify(nextMenu));
        } catch {}

        showToast(`Yeni ${label}: "${randomPick.title}" seçildi!`);
      }
      setChangingDishType(null);
    }, 200);
  };

  // Category counts
  const counts = useMemo(() => {
    return {
      yemek: recipes.filter((r) => r.category === 'yemek').length,
      tatli: recipes.filter((r) => r.category === 'tatli').length,
      meze: recipes.filter((r) => r.category === 'meze').length,
      salata: recipes.filter((r) => r.category === 'salata').length,
    };
  }, [recipes]);

  // Filter & Sort recipes for the active tab
  const filteredRecipes = useMemo(() => {
    return recipes
      .filter((r) => {
        if (r.category !== activeTab) return false;
        if (cuisineFilter === 'turkish' && r.cuisine !== 'turkish') return false;
        if (cuisineFilter === 'world' && r.cuisine !== 'world') return false;

        if (calorieFilter === 'low' && r.nutrition.calories >= 250) return false;
        if (calorieFilter === 'medium' && (r.nutrition.calories < 250 || r.nutrition.calories > 450)) return false;
        if (calorieFilter === 'high' && r.nutrition.calories <= 450) return false;

        if (searchTerm.trim()) {
          const query = searchTerm.toLowerCase();
          const matchTitle = r.title.toLowerCase().includes(query);
          const matchDesc = r.description.toLowerCase().includes(query);
          const matchOrigin = r.cuisineOrigin.toLowerCase().includes(query);
          const matchIng = r.ingredients.some((ing) => ing.name.toLowerCase().includes(query));
          if (!matchTitle && !matchDesc && !matchOrigin && !matchIng) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'calories') {
          return a.nutrition.calories - b.nutrition.calories;
        }
        if (sortBy === 'time') {
          const timeA = a.prepTimeMinutes + a.cookTimeMinutes;
          const timeB = b.prepTimeMinutes + b.cookTimeMinutes;
          return timeA - timeB;
        }
        return 0;
      });
  }, [recipes, activeTab, cuisineFilter, calorieFilter, searchTerm, sortBy]);

  const totalDailyCalories =
    (dailyMainDish?.nutrition?.calories || 0) +
    (dailyDessert?.nutrition?.calories || 0) +
    (dailyAppetizer?.nutrition?.calories || 0);

  const categoryTitle =
    activeTab === 'yemek'
      ? `${counts.yemek} Çeşit Ana Yemek & Çorba`
      : activeTab === 'tatli'
      ? `${counts.tatli} Çeşit Tatlı`
      : activeTab === 'meze'
      ? `${counts.meze} Çeşit Meze`
      : `${counts.salata} Çeşit Salata`;

  const categoryIcon =
    activeTab === 'yemek' ? (
      <Utensils className="w-5 h-5" />
    ) : activeTab === 'tatli' ? (
      <CakeSlice className="w-5 h-5" />
    ) : activeTab === 'meze' ? (
      <ChefHat className="w-5 h-5" />
    ) : (
      <Salad className="w-5 h-5" />
    );

  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-200 selection:text-emerald-950 w-full max-w-full overflow-x-clip pb-24">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-24 right-6 z-50 flex items-center space-x-2 px-4 py-3 rounded-2xl bg-emerald-900 text-white text-xs sm:text-sm font-bold shadow-xl border border-emerald-400/50 neon-glow-md animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Floating Shopping List Trigger Button */}
      {shoppingList.length > 0 && (
        <button
          onClick={() => setIsShoppingListOpen(true)}
          className="fixed bottom-24 left-6 z-40 flex items-center space-x-2 px-4 py-3 rounded-2xl bg-white text-emerald-900 font-extrabold text-xs sm:text-sm shadow-xl border border-emerald-300 hover:border-emerald-400 transition-all neon-glow-sm"
        >
          <ShoppingBag className="w-4 h-4 text-emerald-600" />
          <span>Alışveriş Listesi</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-xs">
            {shoppingList.length}
          </span>
        </button>
      )}

      {/* App Header */}
      <Header
        onScrollToDailyMenu={() => {
          document.getElementById('daily-menu-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenInfoTab={handleOpenInfoTab}
      />

      {/* Mobile Quick Tabs for Request, Contact & Disclaimer */}
      <div className="md:hidden w-full max-w-full mx-auto px-3 sm:px-6 pt-4">
        <div className="rounded-2xl bg-white/90 border border-emerald-200/80 shadow-xs px-3 py-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-gray-600">
          <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => handleOpenInfoTab('request')}
            className="hover:text-emerald-700 whitespace-nowrap cursor-pointer"
          >
            Yemek Tarifi İste
          </button>
          <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => handleOpenInfoTab('contact')}
            className="hover:text-emerald-700 whitespace-nowrap cursor-pointer"
          >
            Bize Ulaşın
          </button>
          <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => handleOpenInfoTab('disclaimer')}
            className="hover:text-emerald-700 whitespace-nowrap cursor-pointer"
          >
            Sorumluluk Reddi
          </button>
          <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
        </div>
      </div>

      {/* Main Container */}
      <main className="w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-5 pb-4 space-y-5 flex-1">
        {/* Section 1: Daily 3 Meals Recommendation (Günün Menüsü) */}
        <div id="daily-menu-section">
          <DailyMenuSection
            mainDish={dailyMainDish}
            dessert={dailyDessert}
            appetizer={dailyAppetizer}
            totalCalories={totalDailyCalories}
            onSelectRecipe={handleSelectRecipe}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite}
            onRefreshDailyMenu={handleRefreshDailyMenu}
            onChangeSingleDish={handleChangeSingleDish}
            changingDishType={changingDishType}
            isLoading={isDailyMenuLoading}
          />
        </div>

        {/* Section 2: 100 Yemek, 100 Tatlı, 100 Meze & 30 Salata Kartları */}
        <section id="recipes-section" className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Özel Tarif Koleksiyonu
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {counts.yemek} Yemek, {counts.tatli} Tatlı, {counts.meze} Meze & {counts.salata} Salata
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100/90 text-emerald-900 border border-emerald-300 shadow-2xs">
                <span>📚 {recipes.length} Hazır Özel Tarif</span>
              </span>
              <span className="text-xs text-gray-400">
                • {filteredRecipes.length} tarif listeleniyor
              </span>
            </div>
          </div>

          {/* 4 Tabs: Yemekler (100), Tatlı Çeşitleri (100), Mezeler (100), Salatalar (30) */}
          <CategoryTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            counts={counts}
          />

          {/* Kartlar: Sağa/Sola Kaydırma & Izgara Kart Decki */}
          <SwipeCardDeck
            recipes={filteredRecipes}
            categoryTitle={categoryTitle}
            categoryIcon={categoryIcon}
            onSelectRecipe={handleSelectRecipe}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite}
          />

          {/* Search, Cuisine toggles & Calorie Filters */}
          <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/95 border border-emerald-300/90 shadow-[0_0_26px_rgba(52,211,153,0.34),0_8px_24px_-4px_rgba(16,185,129,0.22)]">
            <SearchAndFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCuisine={cuisineFilter}
              onCuisineChange={setCuisineFilter}
              calorieFilter={calorieFilter}
              onCalorieFilterChange={setCalorieFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8 mt-3 mb-4 sm:mb-5">
        <div className="rounded-2xl sm:rounded-3xl bg-white/98 border border-emerald-300/90 shadow-[0_0_26px_rgba(52,211,153,0.34),0_8px_24px_-4px_rgba(16,185,129,0.22)] py-5 px-4 sm:px-6 text-center space-y-2">
          <div className="flex items-center justify-center space-x-2 text-emerald-800 font-extrabold text-base">
            <div className="w-6 h-6 rounded-lg overflow-hidden shadow-xs border border-emerald-200 shrink-0 bg-emerald-600">
              <img
                src="/assets/aistudio/icon_317ac630.png"
                alt="Bugün Ne Pişirsem ikonu"
                className="w-full h-full object-cover scale-[1.22]"
              />
            </div>
            <span>Bugün Ne Pişirsem!</span>
          </div>
          <p className="text-xs text-gray-500">
            Türk ve dünya mutfaklarından adım adım anlatımlı yemek, tatlı, meze ve salata tarifleri.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold text-emerald-700 pt-1">
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleOpenInfoTab('request')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Yemek Tarifi İste
            </button>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleOpenInfoTab('contact')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Bize Ulaşın
            </button>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleOpenInfoTab('disclaimer')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Sorumluluk Reddi
            </button>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        {/* Detailed Recipe Modal */}
        {selectedRecipe && (
          <RecipeDetailModal
            recipe={selectedRecipe}
            onClose={() => setSelectedRecipe(null)}
            isFavorite={isFavorite(selectedRecipe.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToShoppingList={handleAddToShoppingList}
          />
        )}

        {/* Favorites Drawer */}
        {isFavoritesOpen && (
          <FavoritesDrawer
            isOpen={isFavoritesOpen}
            onClose={() => setIsFavoritesOpen(false)}
            favorites={favorites}
            onRemoveFavorite={handleRemoveFavorite}
            onClearAllFavorites={handleClearAllFavorites}
            onSelectRecipe={handleSelectRecipe}
          />
        )}

        {/* Shopping List Modal */}
        {isShoppingListOpen && (
          <ShoppingListModal
            isOpen={isShoppingListOpen}
            onClose={() => setIsShoppingListOpen(false)}
            shoppingList={shoppingList}
            onRemoveItem={handleRemoveShoppingItem}
            onClearList={handleClearShoppingList}
          />
        )}

        {/* Yemek Tarifi İste, Bize Ulaşın & Sorumluluk Reddi Tabs Modal */}
        {infoModalOpen && (
          <InfoCenterModal
            isOpen={infoModalOpen}
            activeTab={activeInfoTab}
            onTabChange={setActiveInfoTab}
            onClose={() => setInfoModalOpen(false)}
            onNotify={showToast}
          />
        )}
      </Suspense>
    </div>
  );
}
