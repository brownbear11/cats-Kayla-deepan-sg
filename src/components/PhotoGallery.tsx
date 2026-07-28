import React, { useState } from 'react';
import { GalleryPhoto, CatBreed } from '../types';
import { Image, X, Heart, ExternalLink, ZoomIn } from 'lucide-react';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  breeds: CatBreed[];
  onSelectBreed: (breed: CatBreed) => void;
  favorites: string[];
  onToggleFavorite: (breedId: string) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  breeds,
  onSelectBreed,
  favorites,
  onToggleFavorite,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const categories = ['All', 'Fluffy Giants', 'Sleek & Elegant', 'Exotic & Unique', 'Cute & Cozy'];

  const filteredPhotos = photos.filter(
    (photo) => activeCategory === 'All' || photo.category === activeCategory
  );

  return (
    <div className="space-y-8">
      {/* Editorial Gallery Header */}
      <div className="bg-[#EFEEE8] border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-[#A59F8E] text-[10px] font-bold uppercase tracking-[0.25em]">
          <Image className="w-4 h-4 text-[#1A1A1A]" /> Exhibition / Fine Photography
        </div>
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A]">Feline Visual Archive</h2>
          <p className="text-[#1A1A1A]/80 text-sm max-w-2xl leading-relaxed mt-1">
            An curated photographic portfolio documenting feline elegance, coats, facial structures, and living portraits.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`gallery-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'bg-white border border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F9F8F4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Photos Masonry/Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => {
          const isFav = favorites.includes(photo.breedId);

          return (
            <div
              key={photo.id}
              id={`gallery-card-${photo.id}`}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative rounded-2xl overflow-hidden bg-[#E5E2D9] border border-[#1A1A1A]/10 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer h-80"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-black/20 opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Top Badge & Favorite */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#1A1A1A]/80 backdrop-blur-md text-white border border-white/20">
                  {photo.category}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(photo.breedId);
                  }}
                  className="p-2 rounded-full bg-white/80 backdrop-blur-md text-[#1A1A1A] hover:bg-white transition-all"
                  title="Favorite Breed"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${isFav ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]/60'}`}
                  />
                </button>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1 text-white">
                <span className="font-serif text-lg font-bold flex items-center justify-between">
                  <span>{photo.breedName}</span>
                  <ZoomIn className="w-4 h-4 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
                <p className="text-xs text-white/80 line-clamp-2 leading-snug">
                  {photo.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/90 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-[#F9F8F4] border border-[#1A1A1A]/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            {/* Close Button */}
            <button
              id="close-lightbox-btn"
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-[#1A1A1A] hover:bg-white border border-[#1A1A1A]/20 transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Photo View */}
            <div className="flex-1 bg-[#1A1A1A] flex items-center justify-center min-h-[300px] md:min-h-[450px]">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            {/* Side Detail Panel */}
            <div className="w-full md:w-80 p-6 sm:p-8 bg-[#EFEEE8] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A] text-white inline-block">
                  {selectedPhoto.category}
                </span>

                <h3 className="font-serif text-3xl font-bold text-[#1A1A1A]">{selectedPhoto.breedName}</h3>
                <p className="text-[#1A1A1A]/80 text-xs leading-relaxed">{selectedPhoto.caption}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#1A1A1A]/10">
                <button
                  id={`lightbox-view-breed-${selectedPhoto.breedId}`}
                  onClick={() => {
                    const b = breeds.find((x) => x.id === selectedPhoto.breedId);
                    if (b) {
                      setSelectedPhoto(null);
                      onSelectBreed(b);
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/80 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Open Breed Dossier</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="w-full py-2.5 rounded-xl bg-white text-[#1A1A1A] border border-[#1A1A1A]/20 text-xs font-bold uppercase tracking-wider hover:bg-[#F9F8F4]"
                >
                  Close Exhibit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
