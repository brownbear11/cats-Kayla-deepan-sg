import React from 'react';
import { CatBreed } from '../types';
import { X, Heart, ChevronRight, Trash2 } from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  breeds: CatBreed[];
  onSelectBreed: (breed: CatBreed) => void;
  onToggleFavorite: (breedId: string) => void;
  onClearAllFavorites: () => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  breeds,
  onSelectBreed,
  onToggleFavorite,
  onClearAllFavorites,
}) => {
  if (!isOpen) return null;

  const favoriteBreeds = breeds.filter((b) => favorites.includes(b.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-[#F9F8F4] border-l border-[#1A1A1A]/20 h-full flex flex-col shadow-2xl text-[#1A1A1A]">
        {/* Header */}
        <div className="p-6 border-b border-[#1A1A1A]/10 flex items-center justify-between bg-[#EFEEE8]">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-[#1A1A1A] fill-[#1A1A1A]" />
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Saved Portfolio</h3>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#1A1A1A] text-white">
              {favoriteBreeds.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F9F8F4] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {favoriteBreeds.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Heart className="w-10 h-10 text-[#A59F8E] mx-auto" />
              <p className="text-[#1A1A1A]/60 text-xs font-medium">You haven't bookmarked any cat breeds in your portfolio yet.</p>
            </div>
          ) : (
            favoriteBreeds.map((breed) => (
              <div
                key={breed.id}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#1A1A1A] transition-all group shadow-sm"
              >
                <img
                  src={breed.coverImage}
                  alt={breed.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover bg-[#EFEEE8]"
                />

                <div className="flex-1 min-w-0">
                  <h4
                    onClick={() => {
                      onClose();
                      onSelectBreed(breed);
                    }}
                    className="font-serif font-bold text-lg text-[#1A1A1A] truncate hover:underline cursor-pointer"
                  >
                    {breed.name}
                  </h4>
                  <p className="text-[11px] text-[#A59F8E] font-bold uppercase tracking-wider">
                    {breed.originFlag} {breed.origin} • {breed.coatType}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onToggleFavorite(breed.id)}
                    className="p-2 text-[#1A1A1A]/40 hover:text-rose-600 transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onSelectBreed(breed);
                    }}
                    className="p-2 text-[#1A1A1A] hover:opacity-70 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {favoriteBreeds.length > 0 && (
          <div className="p-4 border-t border-[#1A1A1A]/10 bg-[#EFEEE8] flex justify-between items-center">
            <button
              onClick={onClearAllFavorites}
              className="text-xs font-bold uppercase tracking-wider text-rose-700 hover:underline"
            >
              Clear Portfolio
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A]/80 transition-all"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
