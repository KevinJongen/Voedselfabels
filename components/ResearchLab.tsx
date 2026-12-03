import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Link2, Plus, Search } from 'lucide-react';
import { GroundingSource, Myth } from '../types';
import { STARTERS, cleanSourceURL, sourceKey } from '../services/researchData';

interface ResearchLabProps {
  myth: Myth;
  initialSources: GroundingSource[];
  onContinue: (sources: GroundingSource[]) => void;
  onBack: () => void;
}

export const ResearchLab: React.FC<ResearchLabProps> = ({ myth, initialSources, onContinue, onBack }) => {
  const starters = STARTERS[myth.id] ?? [];
  const [sources, setSources] = useState<GroundingSource[]>(() => [
    ...starters,
    ...initialSources.filter(source => !starters.some(starter => sourceKey(starter.url) === sourceKey(source.url))),
  ]);
  const [chosen, setChosen] = useState(initialSources);
  const [adding, setAdding] = useState(false);
  const [confirmBack, setConfirmBack] = useState(false);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [notice, setNotice] = useState<{ text: string; error?: boolean }>();

  const toggle = (source: GroundingSource) => {
    const key = sourceKey(source.url);
    if (chosen.some(item => sourceKey(item.url) === key)) {
      setChosen(chosen.filter(item => sourceKey(item.url) !== key));
      setNotice(undefined);
    } else if (chosen.length < 2) {
      setChosen([...chosen, source]);
      setNotice(undefined);
    } else {
      setNotice({ text: 'Je hebt al twee bronnen. Klik bij één gekozen bron op ‘Gekozen’ om te wisselen.', error: true });
    }
  };

  const add = (event: React.FormEvent) => {
    event.preventDefault();
    const href = cleanSourceURL(url);
    if (!title.trim() || !href) { setNotice({ text: 'Vul een titel en een geldig webadres in, bijvoorbeeld voorbeelden.nl/artikel.', error: true }); return; }
    if (sources.some(source => sourceKey(source.url) === sourceKey(href))) { setNotice({ text: 'Deze link staat al in je lijst. Je kunt die bron hieronder kiezen.', error: true }); return; }
    const source = { title: title.trim(), url: href, snippet: 'Zelf gevonden' };
    setSources([...sources, source]);
    if (chosen.length < 2) setChosen([...chosen, source]);
    setTitle(''); setUrl(''); setAdding(false);
    setNotice({ text: chosen.length < 2 ? 'Bron toegevoegd en gekozen.' : 'Bron toegevoegd. Maak eerst één plek vrij als je hem wilt gebruiken.' });
  };

  return (
    <section className="work-step">
      <button type="button" className="quiet back-link" onClick={() => chosen.length || initialSources.length ? setConfirmBack(true) : onBack()}><ArrowLeft size={17} aria-hidden="true" /> Terug naar de missies</button>
      {confirmBack && <div className="callout confirm-back" role="region" aria-label="Andere missie kiezen"><div><strong>Andere missie kiezen?</strong><p>Je bronkeuze en notities van deze missie worden gewist.</p><div className="button-row"><button type="button" className="quiet" onClick={onBack}>Ja, kies een andere missie</button><button type="button" className="quiet" onClick={() => setConfirmBack(false)}>Annuleren</button></div></div></div>}
      <p className="eyebrow">Stap 2 van 4</p>
      <h1 tabIndex={-1}>Verzamel twee bronnen</h1>
      <blockquote>‘{myth.title}’</blockquote>
      <p className="lead compact">Open een bron en kijk of die helpt bij deze uitspraak. Gebruik de startlinks of voeg je eigen vondst toe.</p>
      {initialSources.length > 0 && <p className="subtle">Wissel je een bron? Check dan daarna of je conclusie en poster nog passen.</p>}
      <div className="callout"><Search size={20} aria-hidden="true" /><div><strong>Waar let je op?</strong><p>{myth.question}</p></div></div>
      <div className="section-title split"><div><h2>Startlinks</h2><p>Probeer twee verschillende afzenders te kiezen.</p></div><span className="selection-count" aria-live="polite">{chosen.length} van 2 gekozen</span></div>
      <div className="source-list">
        {sources.map(source => {
          const selected = chosen.some(item => sourceKey(item.url) === sourceKey(source.url));
          return <article className={'source-row ' + (selected ? 'selected' : '')} key={sourceKey(source.url)}>
            <div className="source-icon"><Link2 size={21} aria-hidden="true" /></div>
            <div className="source-meta"><h3>{source.title}</h3><p>{source.snippet}</p><a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={'Open bron: ' + source.title + ' (nieuw tabblad)'}>Open bron <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (nieuw tabblad)</span></a></div>
            <button type="button" className="pick" aria-pressed={selected} aria-label={(selected ? 'Gekozen: ' : 'Kies als bron: ') + source.title} onClick={() => toggle(source)}>
              {selected ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}{selected ? 'Gekozen' : 'Kies bron'}
            </button>
          </article>;
        })}
      </div>
      <div className="panel own-source">
        <h2>Zelf iets gevonden?</h2>
        <p>Zoekterm om te proberen: <strong>{myth.search}</strong></p>
        {adding ? (
          <form onSubmit={add} className="add-form">
            <label>Titel van de bron<input maxLength={100} value={title} onChange={event => setTitle(event.target.value)} required autoFocus /></label>
            <label>Link naar de bron<input inputMode="url" maxLength={400} value={url} onChange={event => setUrl(event.target.value)} required placeholder="www.voorbeeld.nl/artikel" /></label>
            <div className="button-row"><button type="submit" className="primary">Voeg bron toe</button><button type="button" className="quiet" onClick={() => { setAdding(false); setNotice(undefined); }}>Annuleren</button></div>
          </form>
        ) : <button type="button" className="quiet" onClick={() => { setAdding(true); setNotice(undefined); }}><Plus size={17} aria-hidden="true" /> Voeg een bron toe</button>}
        <p role="status" aria-live="polite" className={notice?.error ? 'notice error' : notice ? 'notice' : 'sr-only'}>{notice?.text}</p>
      </div>
      <div className="actions-footer">
        {chosen.length < 2 && <p>Kies eerst twee bronnen om verder te gaan.</p>}
        <button type="button" className="primary" disabled={chosen.length !== 2} onClick={() => onContinue(chosen)}>Check de bronnen <ArrowRight size={17} aria-hidden="true" /></button>
      </div>
    </section>
  );
};
