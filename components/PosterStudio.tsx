import React, { useState, useRef } from 'react';
import { ArrowLeft, Download, FileText, RefreshCw } from 'lucide-react';
import { PosterDraft, ResearchState } from '../types';
import { toPng } from 'html-to-image';

interface PosterStudioProps {
  state: ResearchState;
  draft: PosterDraft;
  onDraftChange: React.Dispatch<React.SetStateAction<PosterDraft>>;
  onReset: () => void;
  onBack: () => void;
}

export const PosterStudio: React.FC<PosterStudioProps> = ({ state, draft, onDraftChange, onReset, onBack }) => {
  const { headline, facts, tip, label } = draft;
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const poster = useRef<HTMLDivElement>(null);
  const verdict = state.verdict === 'FACT' ? 'Klopt' : state.verdict === 'FICTION' ? 'Klopt niet' : 'Niet zo simpel';

  const download = async () => {
    if (!poster.current || downloading) return;
    setDownloading(true); setMessage('');
    try {
      const data = await toPng(poster.current, { pixelRatio: 2, backgroundColor: '#f5efdf' });
      const link = document.createElement('a');
      link.download = 'voedselfabel-poster.png';
      link.href = data;
      document.body.append(link); link.click(); link.remove();
      setMessage('Je poster is gedownload.');
    } catch {
      setMessage('Opslaan lukte niet. Probeer het nog eens of maak een screenshot van je poster.');
    } finally { setDownloading(false); }
  };

  return (
    <section className="work-step">
      <button type="button" className="quiet back-link" onClick={onBack}><ArrowLeft size={17} aria-hidden="true" /> Terug naar je conclusie</button>
      <p className="eyebrow">Stap 4 van 4</p>
      <h1 tabIndex={-1}>Maak je poster</h1>
      <p className="lead compact">Je conclusie en twee bronnen staan al op je poster. Maak hem af met bewijs in je eigen woorden.</p>
      <div className="poster-grid">
        <div className="panel poster-form">
          <h2><FileText size={21} aria-hidden="true" /> Vul je poster aan</h2>
          <label>Titel<input maxLength={78} value={headline} onChange={event => onDraftChange({ ...draft, headline: event.target.value })} /></label>
          <fieldset>
            <legend>Wat heb je ontdekt? <span className="subtle">(maximaal 3 korte zinnen)</span></legend>
            {facts.map((item,index) => <label key={index}><span className="sr-only">Bewijszin {index + 1}</span><input maxLength={110} value={item} placeholder={'Bewijszin ' + (index + 1)} onChange={event => onDraftChange({ ...draft, facts: facts.map((entry,i) => i === index ? event.target.value : entry) })} /></label>)}
          </fieldset>
          <label>Een tip om online informatie te checken <span className="subtle">(optioneel)</span><textarea rows={2} maxLength={110} value={tip} onChange={event => onDraftChange({ ...draft, tip: event.target.value })} /></label>
          <label>Groep of beginletters <span className="subtle">(optioneel)</span><input maxLength={30} value={label} onChange={event => onDraftChange({ ...draft, label: event.target.value })} placeholder="Bijv. Groep 2" /></label>
          <details className="poster-notes"><summary>Bekijk je bronnotities</summary><ul className="note-list">{state.evaluatedSources.map(source => <li key={source.url}><strong>{source.title}</strong><p>{source.notes || 'Geen notitie gemaakt.'}</p></li>)}</ul></details>
        </div>
        <div className="preview-wrap">
          <p className="eyebrow">Voorbeeld</p>
          <div ref={poster} className="poster-sheet">
            <div className="poster-top"><span>BRONNENLAB · VOEDING</span><strong className={'verdict-badge verdict-' + state.verdict}>{verdict}</strong></div>
            <h2>{headline.trim() || 'Ontmasker de voedselfabel'}</h2>
            <div className="poster-conclusion"><strong>Onze conclusie</strong><p>{state.finalConclusion}</p></div>
            {facts.some(fact => fact.trim()) && <ul className="poster-evidence">{facts.filter(fact => fact.trim()).map((fact, index) => <li key={index}>{fact}</li>)}</ul>}
            {tip.trim() && <p className="poster-tip"><strong>Onze tip:</strong> {tip}</p>}
            <div className="poster-sources"><strong>Onze bronnen</strong><ol>{state.evaluatedSources.map(source => <li key={source.url}><b>{source.title}</b><span>{new URL(source.url).hostname.replace(/^www\./, '')}</span></li>)}</ol></div>
            {label.trim() && <p className="poster-signature">{label}</p>}
          </div>
          <div className="button-row poster-actions"><button type="button" className="primary" onClick={download} disabled={downloading}><Download size={18} aria-hidden="true" /> {downloading ? 'Poster maken…' : 'Download poster (PNG)'}</button></div>
          <p role="status" className={message ? 'notice' : 'sr-only'}>{message}</p>
          {confirmReset ? <div className="callout reset-confirm"><div><strong>Opnieuw beginnen?</strong><p>Sla je poster eerst op. Je antwoorden verdwijnen als je opnieuw begint.</p><div className="button-row"><button type="button" className="quiet" onClick={onReset}>Ja, begin opnieuw</button><button type="button" className="quiet" onClick={() => setConfirmReset(false)}>Annuleren</button></div></div></div>
            : <button type="button" className="quiet" onClick={() => setConfirmReset(true)} disabled={downloading}><RefreshCw size={17} aria-hidden="true" /> Nieuwe missie</button>}
        </div>
      </div>
    </section>
  );
};
