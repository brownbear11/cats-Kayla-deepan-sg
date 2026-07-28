import React from 'react';
import { Cat, Heart, Sparkles, Camera, PawPrint } from 'lucide-react';
import kaylaBee from '../assets/about/kayla-bee-costume.jpg';
import kaylaMeal from '../assets/about/kayla-indian-meal.jpg';
import kaylaDrink from '../assets/about/kayla-blue-drink.jpg';
import kaylaTrampoline from '../assets/about/kayla-trampoline.jpg';
import kaylaCapybara from '../assets/about/kayla-capybara.jpg';
import kaylaSnake from '../assets/about/kayla-snake-exhibit.jpg';
import kaylaPortrait from '../assets/about/kayla-portrait.jpg';
import kaylaCatWall from '../assets/about/kayla-cat-wall.jpg';
import kaylaCatCafe from '../assets/about/kayla-cat-cafe.jpg';

const journalPhotos = [
  { src: kaylaCatCafe, alt: 'Kayla beside a fluffy cat at a cat cafe', caption: 'The moment that inspired the studio.' },
  { src: kaylaTrampoline, alt: 'Kayla jumping on a trampoline', caption: 'Always moving, always exploring.' },
  { src: kaylaCapybara, alt: 'Kayla spotting a capybara', caption: 'Every animal encounter becomes a new story.' },
  { src: kaylaCatWall, alt: 'Kayla standing beneath portraits of cats', caption: 'A gallery made for a true cat admirer.' },
  { src: kaylaSnake, alt: 'Kayla at a wildlife exhibit', caption: 'Curiosity goes beyond cats.' },
  { src: kaylaMeal, alt: 'Kayla enjoying an Indian meal', caption: 'Good adventures deserve good food.' },
  { src: kaylaDrink, alt: 'Kayla with a bright blue drink', caption: 'A colourful pause between adventures.' },
  { src: kaylaPortrait, alt: 'Kayla in a blue dress', caption: 'Creative, expressive and full of personality.' },
] as const;

export const AboutKayla: React.FC = () => (
  <div className="space-y-10 sm:space-y-14">
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#1A1A1A]/10 pb-10">
      <div className="lg:col-span-7 bg-[#EFEEE8] rounded-3xl p-7 sm:p-10 flex flex-col justify-between min-h-[420px]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A59F8E] block mb-4">The Curator / Personal Notes</span>
          <h1 className="font-serif text-5xl sm:text-7xl leading-[0.9] tracking-tight">Meet <span className="italic font-normal">Kayla</span></h1>
        </div>
        <div className="max-w-2xl space-y-5 mt-10">
          <p className="text-base sm:text-lg leading-relaxed text-[#1A1A1A]/80">
            Kayla is the curious cat lover behind Kayla's Cat Studio. She enjoys discovering animals, taking photographs and learning what makes every cat breed special.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Cat admirer', 'Animal explorer', 'Creative thinker', 'Studio curator'].map((label) => (
              <span key={label} className="px-3 py-1.5 rounded-full border border-[#1A1A1A]/15 bg-white text-[10px] uppercase tracking-wider font-bold">{label}</span>
            ))}
          </div>
        </div>
      </div>

      <figure className="lg:col-span-5 relative min-h-[420px] overflow-hidden rounded-3xl bg-[#F5E5E9]">
        <img src={kaylaBee} alt="Kayla in a bee costume" className="absolute inset-0 w-full h-full object-cover object-top" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
        <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold">Portrait No. 01</span>
          <p className="font-serif text-3xl font-bold mt-1">Bright, curious and full of ideas.</p>
        </figcaption>
      </figure>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <article className="rounded-3xl border border-[#1A1A1A]/10 bg-white p-6 space-y-4"><Cat className="w-6 h-6" /><h2 className="font-serif text-2xl font-bold">Why cats?</h2><p className="text-sm leading-relaxed text-[#1A1A1A]/70">Their personalities are never all the same. Some are calm, some playful, and some behave like tiny royalty.</p></article>
      <article className="rounded-3xl border border-[#1A1A1A]/10 bg-[#F5E5E9] p-6 space-y-4"><Sparkles className="w-6 h-6" /><h2 className="font-serif text-2xl font-bold">Why this studio?</h2><p className="text-sm leading-relaxed text-[#1A1A1A]/70">To turn curiosity into a playful archive where families can explore breeds, compare traits and ask questions.</p></article>
      <article className="rounded-3xl border border-[#1A1A1A]/10 bg-[#1A1A1A] text-white p-6 space-y-4"><Heart className="w-6 h-6" /><h2 className="font-serif text-2xl font-bold">Favourite part</h2><p className="text-sm leading-relaxed text-white/70">Meeting animals in real life and discovering what makes each one unique.</p></article>
    </section>

    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-[#1A1A1A]/10 pb-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A59F8E]">Photo Journal</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1">Moments from Kayla's world</h2>
        </div>
        <Camera className="w-6 h-6 hidden sm:block" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 auto-rows-[250px] sm:auto-rows-[280px]">
        {journalPhotos.map((photo, index) => {
          const spanClass = index === 0
            ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2'
            : index === 1
              ? 'lg:col-span-5 lg:row-span-2'
              : index % 3 === 0
                ? 'lg:col-span-5'
                : index % 3 === 1
                  ? 'lg:col-span-4'
                  : 'lg:col-span-3';

          return (
            <figure key={photo.src} className={`${spanClass} group relative overflow-hidden rounded-3xl bg-[#E5E2D9]`}>
              <img src={photo.src} alt={photo.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-white/70">Journal {String(index + 1).padStart(2, '0')}</span>
                <p className="font-serif text-xl sm:text-2xl font-bold mt-1 leading-tight">{photo.caption}</p>
              </figcaption>
            </figure>
          );
        })}

        <div className="sm:col-span-2 lg:col-span-12 rounded-3xl bg-[#1A1A1A] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-bold">Curator's Note</span>
            <p className="font-serif text-3xl sm:text-4xl font-bold mt-2 leading-tight">Every cat has its own story.</p>
          </div>
          <PawPrint className="w-9 h-9 text-white/70" />
        </div>
      </div>
    </section>
  </div>
);
