import React, { useState, useMemo } from 'react';
import { CatBreed } from '../types';
import { Search, Filter, Heart, Scale, ShieldCheck, ChevronRight, RefreshCw, Cat } from 'lucide-react';

interface BreedExplorerProps {
  breeds: CatBreed[];
  onSelectBreed: (breed: CatBreed) => void;
  favorites: string[];
  onToggleFavorite: (breedId: string) => void;
  compareList: string[];
  onToggleCompare: (breedId: string) => void;
  onOpenCompareView: () => void;
}

export const BreedExplorer: React.FC<BreedExplorerProps> = ({
  breeds,
  onSelectBreed,
  favorites,
  onToggleFavorite,
  compareList,
  onToggleCompare,
  onOpenCompareView,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedCoat, setSelectedCoat] = useState<string>('all');
  const [selectedTemperament, setSelectedTemperament] = useState<string>('all');
  const [hypoallergenicOnly, setHypoallergenicOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popularity' | 'name' | 'activity' | 'intelligence'>('popularity');
  const [showFilters, setShowFilters] = useState(false);

  // Extract all unique temperaments for filter options
  const allTemperaments = useMemo(() => {
    const set = new Set<string>();
    breeds.forEach((b) => b.temperament.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [breeds]);

  // Filter & Sort Breeds
  const filteredBreeds = useMemo(() => {
    return breeds
      .filter((breed) => {
        const matchesSearch =
          breed.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          breed.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          breed.temperament.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesSize = selectedSize === 'all' || breed.size === selectedSize;
        const matchesCoat = selectedCoat === 'all' || breed.coatType === selectedCoat;
        const matchesTemperament =
          selectedTemperament === 'all' || breed.temperament.includes(selectedTemperament);
        const matchesHypo = !hypoallergenicOnly || breed.hypoallergenic;

        return matchesSearch && matchesSize && matchesCoat && matchesTemperament && matchesHypo;
      })
      .sort((a, b) => {
        if (sortBy === 'popularity') return a.popularRank - b.popularRank;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'activity') return b.activityLevel - a.activityLevel;
        if (sortBy === 'intelligence') return b.intelligence - a.intelligence;
        return 0;
      });
  }, [breeds, searchQuery, selectedSize, selectedCoat, selectedTemperament, hypoallergenicOnly, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSize('all');
    setSelectedCoat('all');
    setSelectedTemperament('all');
    setHypoallergenicOnly(false);
    setSortBy('popularity');
  };

  return (
    <div className="space-y-10">
      {/* Editorial Magazine Hero Column Banner */}
      <div className="relative border-b border-[#1A1A1A]/10 pb-8 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Text Header */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 pr-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A59F8E] mb-3 block">
                Feline Encyclopaedia / Vol. I
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.92] tracking-tighter text-[#1A1A1A]">
                Kayla's <br />
                <span className="italic font-serif font-normal">Cat</span> <br />
                Archive
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed max-w-xl">
              An curated architectural registry of world domestic cat breeds. Discover heritage genetics, behavioral characteristics, grooming needs, and intelligence metrics.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 bg-[#1A1A1A] text-white text-[9px] uppercase tracking-wider rounded-full">
                42 Registered Breeds
              </span>
              <span className="px-3 py-1 border border-[#1A1A1A]/20 text-[9px] uppercase tracking-wider rounded-full text-[#1A1A1A]/80">
                Verified Genetics
              </span>
              <span className="px-3 py-1 border border-[#1A1A1A]/20 text-[9px] uppercase tracking-wider rounded-full text-[#1A1A1A]/80">
                AI Matchmaker
              </span>
            </div>
          </div>

          {/* Right Hero Feature Box */}
          <div className="lg:col-span-5 relative bg-[#EFE0E4] rounded-2xl lg:rounded-tr-[100px] overflow-hidden p-6 flex flex-col justify-between border border-[#1A1A1A]/10 min-h-[260px]">
            <img
              src="/src/assets/images/cat_hero_banner_1785206267670.jpg"
              alt="Maine Coon Feature"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-85 mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-white/90 bg-[#1A1A1A]/70 px-2.5 py-1 rounded-full backdrop-blur-sm">
                Spotlight Breed
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-white/70">
                #01 POPULAR
              </span>
            </div>

            <div className="relative z-10 space-y-1 text-white">
              <span className="text-xs font-serif italic text-[#E5E2D9]">United States</span>
              <h3 className="font-serif text-3xl font-bold">Maine Coon</h3>
              <p className="text-xs text-white/80 line-clamp-2">
                "Gentle giants" with distinctive shaggy water-resistant coats and tufted ears.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Search & Filter Bar */}
      <div className="bg-[#F5E5E9] border border-[#1A1A1A]/10 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/50" />
            <input
              type="text"
              id="breed-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by breed name, origin (e.g. Siam, Egypt), or character..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1A1A1A]/15 text-[#1A1A1A] placeholder-[#1A1A1A]/40 focus:outline-none focus:border-[#1A1A1A] text-xs font-medium transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Controls: Filter Toggle & Sort Selector */}
          <div className="flex items-center gap-3">
            <button
              id="toggle-filters-btn"
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider border transition-all ${
                showFilters || selectedSize !== 'all' || selectedCoat !== 'all' || selectedTemperament !== 'all' || hypoallergenicOnly
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-white border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F9F8F4]'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filter Matrix</span>
            </button>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 bg-white border border-[#1A1A1A]/15 rounded-xl px-3 py-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A59F8E]">Sort:</span>
              <select
                id="breed-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-[#1A1A1A] text-xs focus:outline-none font-semibold cursor-pointer"
              >
                <option value="popularity">Popularity Index</option>
                <option value="name">Alphabetical (A-Z)</option>
                <option value="activity">Energy & Activity</option>
                <option value="intelligence">Intelligence Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expandable Filter Drawer */}
        {showFilters && (
          <div className="pt-4 border-t border-[#1A1A1A]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-[#A59F8E] mb-1.5">
                Physical Size
              </label>
              <select
                id="filter-size"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3 py-2 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="all">All Sizes</option>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
                <option value="Extra Large">Extra Large</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-[#A59F8E] mb-1.5">
                Coat Type
              </label>
              <select
                id="filter-coat"
                value={selectedCoat}
                onChange={(e) => setSelectedCoat(e.target.value)}
                className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3 py-2 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="all">All Coat Types</option>
                <option value="Short">Short Hair</option>
                <option value="Medium">Medium Hair</option>
                <option value="Long">Long Hair</option>
                <option value="Hairless">Hairless</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-[#A59F8E] mb-1.5">
                Temperament Focus
              </label>
              <select
                id="filter-temperament"
                value={selectedTemperament}
                onChange={(e) => setSelectedTemperament(e.target.value)}
                className="w-full bg-white border border-[#1A1A1A]/15 rounded-xl px-3 py-2 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="all">All Temperaments</option>
                {allTemperaments.map((temp) => (
                  <option key={temp} value={temp}>
                    {temp}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-end gap-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] cursor-pointer py-2">
                <input
                  type="checkbox"
                  id="filter-hypoallergenic"
                  checked={hypoallergenicOnly}
                  onChange={(e) => setHypoallergenicOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1A1A1A] focus:ring-[#1A1A1A]"
                />
                <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
                <span>Hypoallergenic Only</span>
              </label>

              <button
                id="reset-filters-btn"
                onClick={resetFilters}
                className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#A59F8E] hover:text-[#1A1A1A] transition-colors py-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset All Filters</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Compare Floating Bar */}
      {compareList.length > 0 && (
        <div className="sticky top-20 z-30 bg-[#1A1A1A] text-white p-3.5 rounded-2xl shadow-2xl flex items-center justify-between border border-[#1A1A1A]">
          <div className="flex items-center gap-3">
            <Scale className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {compareList.length} Breed{compareList.length > 1 ? 's' : ''} Staged for Comparison
            </span>
          </div>
          <button
            id="view-comparison-btn"
            onClick={onOpenCompareView}
            className="px-4 py-1.5 bg-[#EFEEE8] text-[#1A1A1A] hover:bg-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
          >
            Launch Matrix →
          </button>
        </div>
      )}

      {/* Breeds Card Grid */}
      <div>
        <div className="flex items-center justify-between mb-6 border-b border-[#1A1A1A]/10 pb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A59F8E]">
            Indexed Breeds ({filteredBreeds.length})
          </span>
          <span className="text-xs font-serif italic text-[#1A1A1A]/60">
            Sorted by {sortBy}
          </span>
        </div>

        {filteredBreeds.length === 0 ? (
          <div className="text-center py-16 bg-[#EFEEE8] rounded-2xl border border-[#1A1A1A]/10 space-y-3">
            <Cat className="w-10 h-10 text-[#A59F8E] mx-auto" />
            <p className="text-[#1A1A1A] font-serif text-lg italic">No feline records match your current filter parameters.</p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A]/80 transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBreeds.map((breed) => {
              const isFav = favorites.includes(breed.id);
              const isComp = compareList.includes(breed.id);

              return (
                <div
                  key={breed.id}
                  id={`breed-card-${breed.id}`}
                  className="group bg-white border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Image Header */}
                  <div className="relative h-60 overflow-hidden bg-[#E5E2D9]">
                    <img
                      src={breed.coverImage}
                      alt={breed.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-black/20" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A]/80 backdrop-blur-md text-white border border-white/20 flex items-center gap-1">
                        <span>{breed.originFlag}</span>
                        <span>{breed.origin}</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          id={`compare-toggle-${breed.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleCompare(breed.id);
                          }}
                          className={`p-2 rounded-full backdrop-blur-md transition-all ${
                            isComp
                              ? 'bg-[#1A1A1A] text-white font-bold'
                              : 'bg-white/80 text-[#1A1A1A] hover:bg-white'
                          }`}
                          title={isComp ? 'Remove from Compare' : 'Add to Compare'}
                        >
                          <Scale className="w-3.5 h-3.5" />
                        </button>

                        <button
                          id={`favorite-toggle-${breed.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(breed.id);
                          }}
                          className="p-2 rounded-full bg-white/80 backdrop-blur-md text-[#1A1A1A] hover:bg-white transition-all"
                          title="Bookmark Favorite"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 transition-colors ${
                              isFav ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]/60'
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#1A1A1A] text-white">
                        {breed.coatType} Coat
                      </span>
                      {breed.hypoallergenic && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/90 text-[#1A1A1A] flex items-center gap-1 border border-[#1A1A1A]/10">
                          <ShieldCheck className="w-3 h-3" /> Hypoallergenic
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A59F8E]">
                          Rank #{breed.popularRank}
                        </span>
                        <span className="text-xs font-serif italic text-[#1A1A1A]/60">
                          {breed.lifespan}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] group-hover:italic transition-all">
                        {breed.name}
                      </h3>
                      <p className="text-xs text-[#1A1A1A]/75 line-clamp-2 leading-relaxed">
                        {breed.description}
                      </p>
                    </div>

                    {/* Temperament Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {breed.temperament.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[#EFEEE8] text-[#1A1A1A] text-[10px] font-semibold uppercase tracking-wider border border-[#1A1A1A]/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Key Metrics Mini Bars */}
                    <div className="grid grid-cols-2 gap-3 text-xs border-t border-[#1A1A1A]/10 pt-4 text-[#1A1A1A]/70">
                      <div>
                        <span className="block text-[9px] text-[#A59F8E] uppercase font-bold tracking-wider">
                          Activity Level
                        </span>
                        <div className="flex gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <div
                              key={lvl}
                              className={`h-1 flex-1 rounded-full ${
                                lvl <= breed.activityLevel ? 'bg-[#1A1A1A]' : 'bg-[#E5E2D9]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[9px] text-[#A59F8E] uppercase font-bold tracking-wider">
                          Intelligence
                        </span>
                        <div className="flex gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <div
                              key={lvl}
                              className={`h-1 flex-1 rounded-full ${
                                lvl <= breed.intelligence ? 'bg-[#1A1A1A]' : 'bg-[#E5E2D9]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Action */}
                    <button
                      id={`open-breed-modal-${breed.id}`}
                      onClick={() => onSelectBreed(breed)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#1A1A1A]/20 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white text-xs font-bold uppercase tracking-widest transition-all"
                    >
                      <span>Examine Dossier</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
