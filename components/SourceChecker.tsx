import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ExternalLink, HelpCircle, ScanSearch } from 'lucide-react';
import { GroundingSource, EvaluatedSource, Verdict } from '../types';
import { sourceKey } from '../services/researchData';

interface SourceCheckerProps {
  selectedSources: GroundingSource[];
  initialEvaluations: EvaluatedSource[];
  initialConclusion: string;
  initialVerdict: Verdict | null;
  showConclusion: boolean;
  onComplete: (evaluated: EvaluatedSource[], conclusion: string, verdict: Verdict) => void;
  onBack: (evaluated: EvaluatedSource[], conclusion: string, verdict: Verdict | null) => void;
  mythTitle: string;
}

const criteria = [
  { key: 'authorCheck', title: 'Wie zegt dit?', body: 'Ik heb gevonden wie de tekst maakte en wat diegene van dit onderwerp weet.' },
  { key: 'commercialCheck', title: 'Waarom staat dit online?', body: 'Ik heb gekeken of de bron wil uitleggen, overtuigen of iets verkopen.' },
  { key: 'evidenceCheck', title: 'Welk bewijs staat erbij?', body: 'Ik heb gekeken of er een onderzoek of een controleerbare verwijzing staat.' },
] as const;

const prompts = [
  {
    question: 'Een filmpje zegt: “Bij mij werkte het.” Wat doe je?',
    answers: ['Ik zoek ook onderzoek bij meer mensen.', 'Ik neem het over; het werkte immers één keer.', 'Ik kijk alleen of de video veel likes heeft.'],
    correct: 0,
    feedback: 'Eén ervaring kan echt zijn, maar vertelt nog niet of iets ook bij anderen werkt.',
  },
  {
    question: 'Een site legt iets uit én verkoopt het product. Wat is slim?',
    answers: ['Ik vertrouw alles als de pagina er netjes uitziet.', 'Ik vergelijk de uitleg met een bron die het product niet verkoopt.', 'Ik tel de reacties en volg de meerderheid.'],
    correct: 1,
    feedback: 'De verkoper heeft belang bij de verkoop. Een andere afzender helpt om de belofte te controleren.',
  },
];

const verdicts: { value: Verdict; label: string }[] = [
  { value: 'FACT', label: 'Klopt' }, { value: 'FICTION', label: 'Klopt niet' }, { value: 'NUANCED', label: 'Niet zo simpel' },
];

export const SourceChecker: React.FC<SourceCheckerProps> = ({ selectedSources, initialEvaluations, initialConclusion, initialVerdict, showConclusion, onBack, onComplete, mythTitle }) => {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<'sources' | 'conclusion'>(showConclusion ? 'conclusion' : 'sources');
  const [evaluations, setEvaluations] = useState<EvaluatedSource[]>(() => selectedSources.map(source => {
    const saved = initialEvaluations.find(item => sourceKey(item.url) === sourceKey(source.url));
    return saved ? { ...saved, ...source } : { ...source, authorCheck: false, commercialCheck: false, evidenceCheck: false, judgment: null, notes: '' };
  }));
  const [conclusion, setConclusion] = useState(initialConclusion);
  const [verdict, setVerdict] = useState<Verdict | null>(initialVerdict);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const source = evaluations[active];

  useLayoutEffect(() => {
    if (!moved.current) { moved.current = true; return; }
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [active, phase]);
  function update(patch: Partial<EvaluatedSource>) { setEvaluations(current => current.map((item, index) => index === active ? { ...item, ...patch } : item)); }
  if (!source) return <button className="quiet" onClick={() => onBack(evaluations, conclusion, verdict)}>Terug naar de bronnen</button>;

  const checked = evaluations.filter(item => item.judgment !== null).length;
  return (
    <section className="work-step">
      <button type="button" className="quiet back-link" onClick={() => {
        if (phase === 'conclusion') { setPhase('sources'); setActive(evaluations.length - 1); }
        else if (active > 0) { setActive(active - 1); }
        else onBack(evaluations, conclusion, verdict);
      }}><ArrowLeft size={17} aria-hidden="true" /> {phase === 'conclusion' ? 'Terug naar de broncheck' : active > 0 ? 'Vorige bron' : 'Bronnen wijzigen'}</button>
      <p className="eyebrow">Stap 3 van 4</p>
      <h1 tabIndex={-1} ref={heading}>{phase === 'sources' ? 'Check je bronnen' : 'Trek je conclusie'}</h1>
      <blockquote>‘{mythTitle}’</blockquote>
      {phase === 'sources' ? (
        <>
          <div className="section-title split">
            <div><h2>Bron {active + 1} van {evaluations.length}</h2><p>{checked} van {evaluations.length} beoordeeld</p></div>
            <div className="source-tabs" aria-label="Kies een bron om te bekijken">{evaluations.map((item, index) => (
              <button type="button" key={item.url} className="quiet" aria-pressed={index === active} onClick={() => { setActive(index); }}>Bron {index + 1}</button>
            ))}</div>
          </div>
          <div className="check-grid">
            <article className="panel read-source">
              <span className="myth-icon icon-apple"><ScanSearch size={22} aria-hidden="true" /></span>
              <h3>{source.title}</h3>
              <p>{source.snippet}</p>
              <a className="source-open" href={source.url} target="_blank" rel="noopener noreferrer" aria-label={'Open bron: ' + source.title + ' (nieuw tabblad)'}>Open bron <ExternalLink size={16} aria-hidden="true" /><span className="sr-only"> (nieuw tabblad)</span></a>
              <label>Wat zegt deze bron over de uitspraak?
                <textarea rows={4} maxLength={420} value={source.notes} onChange={event => update({ notes: event.target.value })} placeholder="Noteer één zin in je eigen woorden. Als het er niet staat, schrijf dat op." />
              </label>
            </article>
            <div className="panel">
              <h3>Drie dingen om te checken</h3>
              <p>Vink aan wat je hebt nagekeken. Het zijn geen punten: jij kiest of de bron bruikbaar is voor jouw vraag.</p>
              <div className="check-list">{criteria.map(item => (
                <label key={item.key}><input type="checkbox" checked={source[item.key]} onChange={event => update({ [item.key]: event.target.checked })} /><span><strong>{item.title}</strong><small>{item.body}</small></span></label>
              ))}</div>
              <fieldset className="judgment">
                <legend>Wat vind jij van deze bron voor je onderzoek?</legend>
                <div className="choice-row">
                  {([['use','Bruikbaar'],['doubt','Ik twijfel']] as const).map(([value,label]) =>
                    <label className="choice" key={value}><input name="source-judgment" type="radio" checked={source.judgment === value} onChange={() => update({ judgment: value })} /><span>{label}</span></label>)}
                </div>
              </fieldset>
            </div>
          </div>
          <details className="panel practice">
            <summary><HelpCircle size={20} aria-hidden="true" /> Oefen eerst met 2 snelle vragen <ChevronDown className="summary-chevron" size={16} aria-hidden="true" /></summary>
            {prompts.map((prompt, index) => (
              <fieldset className="practice-question" key={prompt.question}>
                <legend>{index + 1}. {prompt.question}</legend>
                <div className="practice-answers">{prompt.answers.map((answer, answerIndex) => (
                  <button type="button" key={answer} className="quiet" aria-pressed={answers[index] === answerIndex} onClick={() => setAnswers(current => ({ ...current, [index]: answerIndex }))}>{answer}</button>
                ))}</div>
                <p role="status" className={answers[index] === undefined ? 'sr-only' : 'notice'}>{answers[index] === undefined ? '' : (answers[index] === prompt.correct ? 'Goed. ' : 'Kijk nog eens. ') + prompt.feedback}</p>
              </fieldset>
            ))}
          </details>
          <div className="actions-footer">
            {!source.judgment && <p>Kies eerst ‘Bruikbaar’ of ‘Ik twijfel’.</p>}
            <button type="button" className="primary" disabled={!source.judgment} onClick={() => {
              const next = evaluations.findIndex((item, index) => index > active && !item.judgment);
              const incomplete = evaluations.findIndex(item => !item.judgment);
              if (next >= 0) setActive(next);
              else if (incomplete >= 0) setActive(incomplete);
              else setPhase('conclusion');

            }}>{checked === evaluations.length ? 'Schrijf je conclusie' : 'Volgende bron'} <ArrowRight size={17} aria-hidden="true" /></button>
          </div>
        </>
      ) : (
        <div className="conclusion-grid">
          <div className="panel">
            <h2><BookOpen size={20} aria-hidden="true" /> Wat zeggen je bronnen?</h2>
            <ol className="note-list">{evaluations.map(item => (
              <li key={item.url}><strong>{item.title}</strong><span>{item.judgment === 'use' ? 'Bruikbaar' : 'Ik twijfel'}</span><p>{item.notes || 'Geen notitie gemaakt.'}</p></li>
            ))}</ol>
          </div>
          <form className="panel" onSubmit={event => { event.preventDefault(); if (verdict && conclusion.trim()) onComplete(evaluations, conclusion.trim(), verdict); }}>
            <fieldset className="judgment">
              <legend>Wat is je oordeel over de uitspraak?</legend>
              <div className="choice-row">{verdicts.map(option => <label key={option.value} className="choice">
                <input type="radio" name="verdict" checked={verdict === option.value} onChange={() => setVerdict(option.value)} /><span>{option.label}</span>
              </label>)}</div>
            </fieldset>
            <label>Leg uit waarom
              <textarea rows={5} maxLength={360} required value={conclusion} onChange={event => setConclusion(event.target.value)} placeholder="Ik denk dat de uitspraak …, omdat bron 1 … en bron 2 …" />
            </label>
            <p className="subtle">Noem wat je bronnen zeggen. Je mag ook uitleggen wat nog onzeker is.</p>
            <button type="submit" className="primary" disabled={!conclusion.trim() || !verdict}>Maak je poster <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
        </div>
      )}
    </section>
  );
};
