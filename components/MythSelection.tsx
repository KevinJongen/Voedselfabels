import React from 'react';
import { Apple, ArrowRight, Clock3, Droplets, GlassWater, Leaf, SearchCheck, Cookie } from 'lucide-react';
import { Myth } from '../types';
import { MYTHS } from '../services/researchData';

const ICONS = { drink: GlassWater, leaf: Leaf, clock: Clock3, chocolate: Cookie, oil: Droplets, apple: Apple };

export const MythSelection: React.FC<{ onSelect: (myth: Myth) => void }> = ({ onSelect }) => (
  <>
    <section className="hero">
      <div>
        <p className="eyebrow">Bronnenlab · Voeding</p>
        <h1 tabIndex={-1}>Ontmasker de <em>voedselfabel</em></h1>
        <p className="lead">Kies een uitspraak, vergelijk twee bronnen en maak een poster. Jij legt uit wat je bronnen zeggen en wat je nog niet zeker weet.</p>
        <div className="hero-tags"><span>6 onderzoeksmissies</span><span>Geen account nodig</span></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 330 226" fill="none">
          <defs><pattern id="grid" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#8f75bf"/></pattern></defs>
          <circle cx="164" cy="115" r="91" fill="url(#grid)" opacity=".55"/>
          <path d="M253 42l8 13 14 2-10 10 2 14-14-6-12 6 2-14-10-10 14-2z" fill="#f3c679"/>
          <path d="m61 141 11 1-3-10m200 23 10 11 9-12" stroke="#d4b8ff" stroke-width="2.5" stroke-linecap="round"/>
          <g transform="rotate(-13 146 113)">
            <rect x="96" y="44" width="107" height="132" rx="13" fill="#bba7f5"/>
            <rect x="89" y="36" width="107" height="132" rx="13" fill="#fff3d8"/>
            <path d="M116 66h49m-49 14h35m-35 47h47m-47 15h34" stroke="#7b648a" stroke-width="4" stroke-linecap="round"/>
            <circle cx="109" cy="105" r="7" fill="#6a41c0"/>
            <path d="m106 105 2 2 4-4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M122 105h38" stroke="#7b648a" stroke-width="4" stroke-linecap="round"/>
          </g>
          <g transform="rotate(-36 216 132)">
            <rect x="212" y="146" width="15" height="52" rx="7.5" fill="#69d0aa"/>
            <circle cx="219" cy="120" r="32" fill="#d2ffe9" fill-opacity=".92" stroke="#69d0aa" stroke-width="8"/>
            <path d="m208 125 8 7 15-17" stroke="#275f54" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>
      </div>
    </section>
    <section aria-labelledby="missies">
      <div className="section-title"><span className="section-icon"><SearchCheck size={18} aria-hidden="true" /></span><div><h2 id="missies">Kies je missie</h2><p>Dit zijn uitspraken om te controleren, geen feiten.</p></div></div>
      <div className="myth-grid">
        {MYTHS.map(myth => {
          const Icon = ICONS[myth.icon];
          return <button key={myth.id} onClick={() => onSelect(myth)} className="myth-card" aria-label={'Onderzoek: ' + myth.title}>
            <span className={'myth-icon icon-' + myth.icon}><Icon size={22} aria-hidden="true" /></span>
            <span className="myth-category">{myth.category}</span>
            <strong>‘{myth.title}’</strong>
            <span className="myth-action">Start onderzoek <ArrowRight size={17} aria-hidden="true" /></span>
          </button>;
        })}
      </div>
    </section>
  </>
);
