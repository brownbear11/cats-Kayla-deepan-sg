import React from 'react';
import { CatBreed } from '../types';
import { Scale, Plus, X, ShieldCheck } from 'lucide-react';

interface BreedComparisonProps {
  breeds: CatBreed[];
  compareList: string[];
  onToggleCompare: (breedId: string) => void;
  onClearCompare: () => void;
  onSelectBreed: (breed: CatBreed) => void;
}

export const BreedComparison: React.FC<BreedComparisonProps> = ({
  breeds,
  compareList,
  onToggleCompare,
  onClearCompare,
  onSelectBreed,
}) => {
  const comparedBreeds = breeds.filter((b) => compareList.includes(b.id));
  const availableToAdd = breeds.filter((b) => !compareList.includes(b.id));

  const traitsToCompare = [
    { key: 'affection', label: 'Affection Level' },
    { key: 'activityLevel', label: 'Activity & Energy' },
    { key: 'intelligence', label: 'Intelligence Rating' },
    { key: 'groomingNeed', label: 'Grooming Commitment' },
    { key: 'vocalness', label: 'Vocal Expression' },
    { key: 'shedding', label: 'Shedding Intensity' },
    { key: 'childFriendly', label: 'Child Friendliness' },
    { key: 'dogFriendly', label: 'Dog Adaptability' },
  ] as const;

  const rowClass = 'min-h-14 flex items-center border-t border-[#1A1A1A]/10';

  return (
    <div className="space-y-8">
      <div className="bg-[#EFEEE8] border border-[#1A1A1A]/10 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#A59F8E] text-[10px] font-bold uppercase tracking-[0.25em] mb-1">
            <Scale className="w-4 h-4 text-[#1A1A1A]" /> Comparative Analysis Engine
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A]">Breed Comparison Matrix</h2>
          <p className="text-[#1A1A1A]/80 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
            Side-by-side evaluation of physical traits, temperaments, care demands, and genetics across selected breeds.
          </p>
        </div>

        {comparedBreeds.length > 0 && (
          <button
            id="clear-comparison-btn"
            onClick={onClearCompare}
            className="px-4 py-2 rounded-xl bg-white hover:bg-[#F9F8F4] text-[#1A1A1A] border border-[#1A1A1A]/20 text-xs font-bold uppercase tracking-wider transition-all"
          >
            Clear Matrix
          </button>
        )}
      </div>

      {comparedBreeds.length === 0 ? (
        <div className="text-center py-16 bg-[#EFEEE8] rounded-3xl border border-[#1A1A1A]/10 space-y-4">
          <Scale className="w-10 h-10 text-[#A59F8E] mx-auto" />
          <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">No Breeds Staged for Comparison</h3>
          <p className="text-[#1A1A1A]/70 text-xs max-w-md mx-auto leading-relaxed">
            Select cat breeds using the selector below or click the scale icon on any breed card in the Archive.
          </p>
          <div className="max-w-xs mx-auto pt-2">
            <select
              onChange={(e) => e.target.value && onToggleCompare(e.target.value)}
              defaultValue=""
              className="w-full bg-white border border-[#1A1A1A]/20 rounded-xl px-4 py-2.5 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#1A1A1A]"
            >
              <option value="" disabled>+ Stage Breed for Matrix...</option>
              {breeds.map((b) => (
                <option key={b.id} value={b.id}>{b.name} ({b.origin})</option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {comparedBreeds.length < 3 && availableToAdd.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-[#EFEEE8] p-3 rounded-2xl border border-[#1A1A1A]/10">
              <span className="text-xs text-[#1A1A1A] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Plus className="w-4 h-4" /> Add Breed to Matrix:
              </span>
              <select
                onChange={(e) => e.target.value && onToggleCompare(e.target.value)}
                defaultValue=""
                className="bg-white border border-[#1A1A1A]/20 rounded-xl px-3 py-2 text-[#1A1A1A] text-xs font-semibold focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
              >
                <option value="" disabled>Select breed...</option>
                {availableToAdd.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
          )}

          <div className="bg-white border border-[#1A1A1A]/10 rounded-3xl overflow-hidden shadow-xl overflow-x-auto">
            <div
              className="grid min-w-[760px]"
              style={{ gridTemplateColumns: `220px repeat(${comparedBreeds.length}, minmax(260px, 1fr))` }}
            >
              <div className="bg-[#EFEEE8] border-r border-[#1A1A1A]/10">
                <div className="h-52 p-6 flex items-end font-serif font-bold text-lg text-[#1A1A1A]">Attribute Index</div>
                {['Origin', 'Lifespan', 'Weight', 'Coat Type', 'Hypoallergenic'].map((label) => (
                  <div key={label} className={`${rowClass} px-6 text-[10px] text-[#A59F8E] font-bold uppercase tracking-[0.2em]`}>
                    {label}
                  </div>
                ))}
                {traitsToCompare.map((trait) => (
                  <div key={trait.key} className={`${rowClass} px-6 text-[10px] text-[#A59F8E] font-bold uppercase tracking-[0.2em]`}>
                    {trait.label}
                  </div>
                ))}
              </div>

              {comparedBreeds.map((breed) => (
                <div key={breed.id} className="border-r last:border-r-0 border-[#1A1A1A]/10">
                  <div className="h-52 p-6">
                    <div className="relative h-full rounded-2xl overflow-hidden bg-[#E5E2D9] group">
                      <img
                        src={breed.coverImage}
                        alt={breed.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                      <button
                        onClick={() => onToggleCompare(breed.id)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 text-[#1A1A1A] hover:bg-white"
                        title="Remove from comparison"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <h3 onClick={() => onSelectBreed(breed)} className="font-serif text-2xl font-bold hover:underline cursor-pointer">
                          {breed.name}
                        </h3>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-white/80">
                          {breed.originFlag} {breed.origin}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`${rowClass} px-6 text-xs font-semibold`}>{breed.origin}</div>
                  <div className={`${rowClass} px-6 text-xs font-semibold`}>{breed.lifespan}</div>
                  <div className={`${rowClass} px-6 text-xs font-semibold`}>{breed.weight}</div>
                  <div className={`${rowClass} px-6 text-xs font-semibold`}>{breed.coatType}</div>
                  <div className={`${rowClass} px-6 text-xs font-semibold`}>
                    {breed.hypoallergenic ? (
                      <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Yes</span>
                    ) : 'No'}
                  </div>

                  {traitsToCompare.map((trait) => {
                    const val = breed[trait.key] as number;
                    return (
                      <div key={trait.key} className={`${rowClass} px-6`}>
                        <div className="w-full flex items-center gap-3">
                          <div className="h-1.5 flex-1 bg-[#E5E2D9] rounded-full overflow-hidden">
                            <div className="h-full bg-[#1A1A1A] rounded-full" style={{ width: `${(val / 5) * 100}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-[#1A1A1A]/60 w-6 text-right">{val}/5</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
