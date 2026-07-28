import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: 'explorer' | 'gallery' | 'compare' | 'quiz' | 'ask';
  setActiveTab: (tab: 'explorer' | 'gallery' | 'compare' | 'quiz' | 'ask') => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount,
  onOpenFavorites,
}) => {
  const navItems = [
    { id: 'explorer', label: 'Encyclopaedia' },
    { id: 'gallery', label: 'Galleries' },
    { id: 'compare', label: 'Comparison' },
    { id: 'quiz', label: 'Quizzes' },
    { id: 'ask', label: 'Ask Meow AI' },
  ] as const;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF0F3]/90 backdrop-blur-md border-b border-[#1A1A1A]/10 text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Branding */}
          <div
            onClick={() => setActiveTab('explorer')}
            className="flex items-center gap-3 cursor-pointer group"
            id="app-header-logo"
          >
            <span className="font-serif italic text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] group-hover:opacity-80 transition-opacity">
              Kayla's Cat Studio
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#A59F8E] pl-2 border-l border-[#1A1A1A]/10">
              Feline Archives
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`text-xs font-semibold uppercase tracking-widest transition-all py-1.5 relative ${
                    isActive
                      ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A]'
                      : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                  }`}
                >
                  {item.id === 'ask' ? (
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      {item.label}
                    </span>
                  ) : (
                    item.label
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Favorites & Lang Pill */}
          <div className="flex items-center gap-4">
            <button
              id="favorites-button"
              onClick={onOpenFavorites}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#1A1A1A]/20 hover:border-[#1A1A1A] hover:bg-white/60 transition-all text-[#1A1A1A] text-xs font-semibold tracking-wider uppercase"
              title="Saved Favorites"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  favoritesCount > 0 ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]/60'
                }`}
              />
              <span className="hidden sm:inline text-[11px]">Saved</span>
              {favoritesCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#1A1A1A] text-white font-bold">
                  {favoritesCount}
                </span>
              )}
            </button>

            <div className="hidden lg:flex w-8 h-8 rounded-full border border-[#1A1A1A]/20 items-center justify-center text-[10px] font-bold tracking-wider text-[#1A1A1A]/70">
              EN
            </div>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="md:hidden flex items-center justify-around border-t border-[#1A1A1A]/10 py-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-[11px] uppercase tracking-wider font-semibold px-2 py-1 transition-colors ${
                  isActive
                    ? 'text-[#1A1A1A] font-bold border-b border-[#1A1A1A]'
                    : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                }`}
              >
                {item.label.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

