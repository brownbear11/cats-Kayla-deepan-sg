import React, { useState } from 'react';
import { CatBreed } from '../types';
import { X, Heart, Scale, Sparkles, ShieldCheck, Info, HeartPulse, BookOpen, Check, Globe } from 'lucide-react';

interface BreedDetailModalProps {
  breed: CatBreed | null;
  onClose: () => void;
  favorites: string[];
  onToggleFavorite: (breedId: string) => void;
  compareList: string[];
  onToggleCompare: (breedId: string) => void;
  onAskAboutBreed: (breedName: string) => void;
}

export const BreedDetailModal: React.FC<BreedDetailModalProps> = ({
  breed,
  onClose,
  favorites,
  onToggleFavorite,
  compareList,
  onToggleCompare,
  onAskAboutBreed,
}) => {
  if (!breed) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'care' | 'facts'>('overview');

  const isFav = favorites.includes(breed.id);
  const isComp = compareList.includes(breed.id);

  const traitMeters = [
    { label: 'Affection Level', value: breed.affection },
    { label: 'Activity Level', value: breed.activityLevel },
    { label: 'Intelligence Rating', value: breed.intelligence },
    { label: 'Grooming Commitment', value: breed.groomingNeed },
    { label: 'Vocal Expression', value: breed.vocalness },
    { label: 'Shedding Intensity', value: breed.shedding },
    { label: 'Child Friendliness', value: breed.childFriendly },
    { label: 'Dog Adaptability', value: breed.dogFriendly },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1A1A]/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div
        id="breed-detail-dialog"
        className="relative w-full max-w-4xl bg-[#F9F8F4] border border-[#1A1A1A]/20 rounded-3xl shadow-2xl overflow-hidden text-[#1A1A1A] my-8 flex flex-col max-h-[90vh]"
      >
        {/* Top Header Bar */}
        <div className="p-5 sm:p-6 border-b border-[#1A1A1A]/10 flex items-center justify-between bg-[#EFEEE8] sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{breed.originFlag}</span>
            <div>
              <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#A59F8E] block">
                Breed Record
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1A1A1A]">{breed.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(breed.id)}
              className={`p-2.5 rounded-full border transition-all ${
                isFav
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-white border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#F9F8F4]'
              }`}
              title="Favorite"
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={() => onToggleCompare(breed.id)}
              className={`p-2.5 rounded-full border transition-all ${
                isComp
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-white border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#F9F8F4]'
              }`}
              title="Compare"
            >
              <Scale className="w-4 h-4" />
            </button>

            <button
              id="close-modal-btn"
              onClick={onClose}
              className="p-2.5 rounded-full bg-white border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#EFEEE8] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Main Hero Photo Viewer */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-[#E5E2D9] border border-[#1A1A1A]/10">
              <img
                src={breed.gallery[activeImageIndex] || breed.coverImage}
                alt={breed.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>

            {/* Thumbnails */}
            {breed.gallery.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {breed.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImageIndex === idx ? 'border-[#1A1A1A] opacity-100 scale-105' : 'border-[#1A1A1A]/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Data Sheet Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#EFEEE8] p-5 rounded-2xl border border-[#1A1A1A]/10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A59F8E] block mb-1">Origin</span>
              <p className="text-sm font-semibold text-[#1A1A1A]">{breed.origin}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A59F8E] block mb-1">Lifespan</span>
              <p className="text-sm font-semibold text-[#1A1A1A]">{breed.lifespan}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A59F8E] block mb-1">Weight</span>
              <p className="text-sm font-semibold text-[#1A1A1A]">{breed.weight}</p>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A59F8E] block mb-1">Hypoallergenic</span>
              <p className="text-sm font-semibold text-[#1A1A1A] flex items-center gap-1">
                {breed.hypoallergenic ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" /> Yes
                  </>
                ) : (
                  'No'
                )}
              </p>
            </div>
          </div>

          {/* Temperament Tags */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A59F8E] mb-2.5">
              Temperament & Character Traits
            </h4>
            <div className="flex flex-wrap gap-2">
              {breed.temperament.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#1A1A1A] text-white text-[10px] uppercase tracking-wider font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Trait Rating Meters */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A59F8E] mb-3">
              Behavioral & Physical Ratings
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-[#1A1A1A]/10">
              {traitMeters.map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#1A1A1A]">{m.label}</span>
                    <span className="font-bold text-[#A59F8E]">{m.value}/5</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#E5E2D9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1A1A1A] rounded-full transition-all duration-500"
                      style={{ width: `${(m.value / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detail Tabs */}
          <div className="space-y-4">
            <div className="flex border-b border-[#1A1A1A]/10 gap-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-2.5 text-xs uppercase tracking-widest font-bold transition-all border-b-2 ${
                  activeTab === 'overview'
                    ? 'border-[#1A1A1A] text-[#1A1A1A]'
                    : 'border-transparent text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`}
              >
                Overview & History
              </button>

              <button
                onClick={() => setActiveTab('care')}
                className={`pb-2.5 text-xs uppercase tracking-widest font-bold transition-all border-b-2 ${
                  activeTab === 'care'
                    ? 'border-[#1A1A1A] text-[#1A1A1A]'
                    : 'border-transparent text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`}
              >
                Care & Health
              </button>

              <button
                onClick={() => setActiveTab('facts')}
                className={`pb-2.5 text-xs uppercase tracking-widest font-bold transition-all border-b-2 ${
                  activeTab === 'facts'
                    ? 'border-[#1A1A1A] text-[#1A1A1A]'
                    : 'border-transparent text-[#1A1A1A]/40 hover:text-[#1A1A1A]'
                }`}
              >
                Fun Trivia ({breed.funFacts.length})
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'overview' && (
              <div className="space-y-4 text-[#1A1A1A]/85 text-sm leading-relaxed animate-fadeIn">
                <p className="bg-[#EFEEE8] p-5 rounded-2xl border border-[#1A1A1A]/10 font-serif text-base italic text-[#1A1A1A]">
                  "{breed.description}"
                </p>
                <div>
                  <h5 className="font-serif text-xl font-bold text-[#1A1A1A] mb-1.5 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#1A1A1A]" /> Breed Origin & Lineage
                  </h5>
                  <p>{breed.history}</p>
                </div>
              </div>
            )}

            {activeTab === 'care' && (
              <div className="space-y-4 text-sm animate-fadeIn">
                <div>
                  <h5 className="font-serif text-xl font-bold text-[#1A1A1A] mb-2.5 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#1A1A1A]" /> Grooming & Dietary Guidelines
                  </h5>
                  <ul className="space-y-2">
                    {breed.careTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[#1A1A1A]/85 bg-white p-3.5 rounded-xl border border-[#1A1A1A]/10">
                        <Check className="w-4 h-4 text-[#1A1A1A] flex-shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-serif text-xl font-bold text-[#1A1A1A] mb-2.5 flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-[#1A1A1A]" /> Health & Genetics
                  </h5>
                  <ul className="space-y-2">
                    {breed.healthTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[#1A1A1A]/85 bg-white p-3.5 rounded-xl border border-[#1A1A1A]/10">
                        <Info className="w-4 h-4 text-[#A59F8E] flex-shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'facts' && (
              <div className="space-y-3 animate-fadeIn">
                {breed.funFacts.map((fact, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#EFEEE8] border border-[#1A1A1A]/10 text-[#1A1A1A] text-xs font-medium flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-[#1A1A1A] flex-shrink-0 mt-0.5" />
                    <span>{fact}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Bar */}
        <div className="p-5 border-t border-[#1A1A1A]/10 bg-[#EFEEE8] flex items-center justify-between">
          <button
            id={`ask-ai-about-${breed.id}`}
            onClick={() => {
              onClose();
              onAskAboutBreed(breed.name);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A]/80 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Consult Meow AI on {breed.name}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white border border-[#1A1A1A]/20 hover:bg-[#F9F8F4] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
