import React, { useState, useEffect } from 'react';
import { CatBreed } from './types';
import { CAT_BREEDS, GALLERY_PHOTOS } from './data/catBreeds';
import { STATIC_QUIZ_QUESTIONS } from './data/quizQuestions';
import { Navbar } from './components/Navbar';
import { BreedExplorer } from './components/BreedExplorer';
import { BreedDetailModal } from './components/BreedDetailModal';
import { PhotoGallery } from './components/PhotoGallery';
import { BreedComparison } from './components/BreedComparison';
import { AboutKayla } from './components/AboutKayla';
import { QuizSection } from './components/QuizSection';
import { AskCatAI } from './components/AskCatAI';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { Heart, ShieldCheck, Sparkles } from 'lucide-react';

type AppTab = 'explorer' | 'gallery' | 'compare' | 'about' | 'quiz' | 'ask';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('explorer');
  const [selectedBreed, setSelectedBreed] = useState<CatBreed | null>(null);
  const [askAboutBreedName, setAskAboutBreedName] = useState<string>('');

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('purrfect_cat_favorites');
      return saved ? JSON.parse(saved) : ['maine-coon', 'siamese'];
    } catch {
      return ['maine-coon', 'siamese'];
    }
  });

  const [compareList, setCompareList] = useState<string[]>(['maine-coon', 'siamese']);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('purrfect_cat_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const toggleFavorite = (breedId: string) => {
    setFavorites((prev) =>
      prev.includes(breedId) ? prev.filter((id) => id !== breedId) : [...prev, breedId]
    );
  };

  const toggleCompare = (breedId: string) => {
    setCompareList((prev) => {
      if (prev.includes(breedId)) return prev.filter((id) => id !== breedId);
      if (prev.length >= 3) return [...prev.slice(1), breedId];
      return [...prev, breedId];
    });
  };

  const handleAskAboutBreed = (breedName: string) => {
    setAskAboutBreedName(breedName);
    setActiveTab('ask');
  };

  return (
    <div className="min-h-screen bg-[#FAF0F3] text-[#1A1A1A] flex flex-col selection:bg-[#1A1A1A] selection:text-white font-sans">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'explorer' && (
          <BreedExplorer
            breeds={CAT_BREEDS}
            onSelectBreed={setSelectedBreed}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            compareList={compareList}
            onToggleCompare={toggleCompare}
            onOpenCompareView={() => setActiveTab('compare')}
          />
        )}

        {activeTab === 'gallery' && (
          <PhotoGallery
            photos={GALLERY_PHOTOS}
            breeds={CAT_BREEDS}
            onSelectBreed={setSelectedBreed}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {activeTab === 'compare' && (
          <BreedComparison
            breeds={CAT_BREEDS}
            compareList={compareList}
            onToggleCompare={toggleCompare}
            onClearCompare={() => setCompareList([])}
            onSelectBreed={setSelectedBreed}
          />
        )}

        {activeTab === 'about' && <AboutKayla />}

        {activeTab === 'quiz' && (
          <QuizSection
            staticQuestions={STATIC_QUIZ_QUESTIONS}
            breeds={CAT_BREEDS}
            onSelectBreed={setSelectedBreed}
          />
        )}

        {activeTab === 'ask' && (
          <AskCatAI breeds={CAT_BREEDS} initialBreedQuestion={askAboutBreedName} />
        )}
      </main>

      <BreedDetailModal
        breed={selectedBreed}
        onClose={() => setSelectedBreed(null)}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        compareList={compareList}
        onToggleCompare={toggleCompare}
        onAskAboutBreed={handleAskAboutBreed}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        breeds={CAT_BREEDS}
        onSelectBreed={setSelectedBreed}
        onToggleFavorite={toggleFavorite}
        onClearAllFavorites={() => setFavorites([])}
      />

      <footer className="mt-16 border-t border-[#1A1A1A]/10 bg-[#F5E5E9] py-12 text-[#1A1A1A]/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#1A1A1A]">Kayla's Cat Studio</span>
            <span className="text-[#1A1A1A]/50 hidden sm:inline">|</span>
            <span className="font-semibold uppercase tracking-wider text-[11px] text-[#A59F8E]">The Editorial Feline Archive & Quiz Journal</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]/70">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#1A1A1A]" /> Verified Genetics</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-[#1A1A1A]" /> AI Assisted</span>
            <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-[#1A1A1A]" /> Feline Portfolio</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
