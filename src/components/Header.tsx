import React from 'react';
import { Utensils, Heart } from 'lucide-react';
import { InfoTab } from './InfoCenterModal';

interface HeaderProps {
  onScrollToDailyMenu: () => void;
  onOpenInfoTab: (tab: InfoTab) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onScrollToDailyMenu,
  onOpenInfoTab,
}) => {
  return (
    <header className="sticky top-2 sm:top-3 z-40 w-full max-w-full mx-auto px-3 sm:px-6 lg:px-8">
      <div className="rounded-2xl sm:rounded-3xl bg-white/98 border border-emerald-200/80 shadow-md px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 md:gap-4 w-full">
        {/* Zone 1: Brand Logo & Single-line Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-2 min-w-0 shrink-0"
        >
          <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-xl overflow-hidden shadow-md shadow-emerald-600/20 border border-emerald-200 shrink-0 bg-emerald-600">
            <img
              src="/assets/aistudio/icon_317ac630.png"
              alt="Bugün Ne Pişirsem ikonu"
              className="w-full h-full object-cover scale-[1.22]"
            />
          </div>
          <span className="text-base lg:text-xl font-black tracking-tight text-gray-900 whitespace-nowrap shrink-0">
            Bugün Ne Pişirsem
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-3 text-xs lg:text-sm font-semibold text-gray-600">
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onOpenInfoTab('request')}
            className="hover:text-emerald-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Yemek Tarifi İste
          </button>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onOpenInfoTab('contact')}
            className="hover:text-emerald-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bize Ulaşın
          </button>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onOpenInfoTab('disclaimer')}
            className="hover:text-emerald-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sorumluluk Reddi
          </button>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" aria-hidden="true" />
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onScrollToDailyMenu}
            className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 lg:px-4 lg:py-2 rounded-xl text-xs lg:text-sm font-bold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300/80 transition-all cursor-pointer shadow-2xs active:scale-95 whitespace-nowrap shrink-0"
            title="Günün 3 menü önerisine git"
          >
            <Utensils className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Günün Menüsü</span>
          </button>
        </div>
      </div>
    </header>
  );
};
