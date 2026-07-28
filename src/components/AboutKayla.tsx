import React from 'react';
import { Cat, Heart, Sparkles, Camera, PawPrint } from 'lucide-react';
import kaylaBee from '../assets/about/kayla-bee.svg';
import kaylaCandid from '../assets/about/kayla-candid.svg';

export const AboutKayla: React.FC = () => (
  <div className="space-y-10">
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
        <img src={kaylaBee} alt="Kayla in a bee costume" className="absolute inset-0 w-full h-full object-cover" />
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
        <div><span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#A59F8E]">Photo Journal</span><h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1">Moments from Kayla's world</h2></div>
        <Camera className="w-6 h-6 hidden sm:block" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 auto-rows-[260px]">
        <figure className="sm:col-span-1 lg:col-span-5 lg:row-span-2 relative overflow-hidden rounded-3xl bg-[#E5E2D9]">
          <img src={kaylaCandid} alt="Kayla on an outing" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <figcaption className="absolute bottom-0 p-5 text-white font-serif text-2xl font-bold">Curious wherever she goes</figcaption>
        </figure>
        <figure className="lg:col-span-4 relative overflow-hidden rounded-3xl bg-[#F5E5E9]">
          <img src={kaylaBee} alt="Kayla dressed as a bee" className="absolute inset-0 w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <figcaption className="absolute bottom-0 p-5 text-white text-sm font-semibold">A little imagination goes a long way.</figcaption>
        </figure>
        <div className="lg:col-span-3 rounded-3xl bg-[#EFEEE8] border border-[#1A1A1A]/10 p-6 flex flex-col justify-between"><PawPrint className="w-7 h-7" /><p className="font-serif text-2xl font-bold leading-tight">Always ready for the next animal encounter.</p></div>
        <figure className="lg:col-span-3 relative overflow-hidden rounded-3xl bg-[#E5E2D9]"><img src={kaylaCandid} alt="A candid moment" className="absolute inset-0 w-full h-full object-cover scale-110" /></figure>
        <div className="lg:col-span-4 rounded-3xl bg-[#1A1A1A] text-white p-7 flex flex-col justify-end"><span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-bold">Curator's Note</span><p className="font-serif text-2xl sm:text-3xl font-bold mt-2 leading-tight">Every cat has its own story.</p></div>
      </div>
    </section>
  </div>
);
