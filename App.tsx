import React, { useEffect, useRef, useState } from 'react';
import { LayoutGrid, ChevronDown, Microscope } from 'lucide-react';
import { MythSelection } from './components/MythSelection';
import { ResearchLab } from './components/ResearchLab';
import { SourceChecker } from './components/SourceChecker';
import { PosterStudio } from './components/PosterStudio';
import { AppStep, Myth, ResearchState, GroundingSource, EvaluatedSource, PosterDraft, Verdict } from './types';
import './style.css';

const INITIAL_STATE: ResearchState = {
  selectedMyth: null,
  searchResults: [],
  evaluatedSources: [],
  finalConclusion: '',
  verdict: null,
};

const STEPS = [
  { key: AppStep.SELECTION, label: 'Kies' },
  { key: AppStep.RESEARCH, label: 'Verzamel' },
  { key: AppStep.EVALUATION, label: 'Check' },
  { key: AppStep.POSTER, label: 'Maak poster' },
];

const SCHOOL_APPS = [
  ['AI-werkplaats', 'https://citadel-ai-werkplaats.netlify.app/'],
  ['Internet Detective', 'https://internet-detective.netlify.app/'],
  ['Boekenkiezer', 'https://boekenkiezerds.netlify.app/'],
  ['Voedselfabels', 'https://voedselfabels.netlify.app/'],
  ['Biologie Bingo', 'https://bingovertering.netlify.app/'],
  ['Mens & Natuur', 'https://mens-en-natuur.nl/'],
];

const App: React.FC = () => {
  const [step, setStep] = useState(AppStep.SELECTION);
  const [research, setResearch] = useState<ResearchState>(INITIAL_STATE);
  const [poster, setPoster] = useState<PosterDraft>({ headline: '', facts: ['', '', ''], tip: '', label: '' });
  const [showConclusion, setShowConclusion] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo({ top: 0 });
    mainRef.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (menuRef.current?.open && !menuRef.current.contains(event.target)) menuRef.current.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  const reset = () => {
    setResearch(INITIAL_STATE);
    setStep(AppStep.SELECTION);
  };
  const select = (myth: Myth) => {
    setResearch({ ...INITIAL_STATE, selectedMyth: myth });
    setPoster({ headline: myth.title, facts: ['', '', ''], tip: '', label: '' });
    setStep(AppStep.RESEARCH);
  };
  const researchComplete = (sources: GroundingSource[]) => {
    setResearch(previous => {
      const changed = previous.searchResults.some((source, i) => sources[i]?.url !== source.url);
      return { ...previous, searchResults: sources, finalConclusion: changed ? '' : previous.finalConclusion, verdict: changed ? null : previous.verdict };
    });
    setShowConclusion(false);
    setStep(AppStep.EVALUATION);
  };
  const evaluationComplete = (evaluated: EvaluatedSource[], finalConclusion: string, verdict: Verdict) => {
    setResearch(previous => ({ ...previous, evaluatedSources: evaluated, finalConclusion, verdict }));
    setStep(AppStep.POSTER);
  };

  const current = STEPS.findIndex(item => item.key === step);

  return (
    <div className="app-shell">
      <a className="skip" href="#inhoud">Naar de inhoud</a>
      <header className="site-header">
        <div className="shell header-layout">
          <div className="brand"><span className="brand-icon"><Microscope size={23} aria-hidden="true" /></span><span>Voedselfabels<small>BRONNENLAB</small></span></div>
          <details className="school-menu" ref={menuRef} onKeyDown={event => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
              event.stopPropagation();
            }
          }}>
            <summary><LayoutGrid size={17} aria-hidden="true" /> Schoolapps <ChevronDown size={16} aria-hidden="true" /></summary>
            <nav aria-label="Schoolapps"><ul>{SCHOOL_APPS.map(([title, href]) =>
              <li key={title}><a href={href} aria-current={title === 'Voedselfabels' ? 'page' : undefined}>{title}</a></li>)}</ul></nav>
          </details>
        </div>
      </header>
      <nav className="progress-wrap" aria-label="Stappen in het onderzoek">
        <ol className="shell progress">{STEPS.map((item, index) => (
          <li key={item.key} aria-current={index === current ? 'step' : undefined} className={index < current ? 'done' : ''}>
            <span className="step-number">{index + 1}</span><span>{item.label}</span>
          </li>
        ))}</ol>
      </nav>
      <main id="inhoud" className="shell main" ref={mainRef}>
        {step === AppStep.SELECTION && <MythSelection onSelect={select} />}
        {step === AppStep.RESEARCH && research.selectedMyth && (
          <ResearchLab myth={research.selectedMyth} initialSources={research.searchResults} onContinue={researchComplete} onBack={reset} />
        )}
        {step === AppStep.EVALUATION && research.selectedMyth && (
          <SourceChecker selectedSources={research.searchResults} mythTitle={research.selectedMyth.title} onComplete={evaluationComplete}
            initialEvaluations={research.evaluatedSources} showConclusion={showConclusion} initialConclusion={research.finalConclusion} initialVerdict={research.verdict}
            onBack={(evaluated, finalConclusion, verdict) => {
              setResearch(previous => ({ ...previous, evaluatedSources: evaluated, finalConclusion, verdict }));
              setStep(AppStep.RESEARCH);
            }} />
        )}
        {step === AppStep.POSTER && <PosterStudio state={research} draft={poster} onDraftChange={setPoster} onReset={reset} onBack={() => { setShowConclusion(true); setStep(AppStep.EVALUATION); }} />}
      </main>
      <footer className="site-footer"><div className="shell">Lesmateriaal · Onderzoek uitspraken, geef geen persoonlijk voedingsadvies. Je werk wordt niet online opgeslagen.</div></footer>
    </div>
  );
};
export default App;
