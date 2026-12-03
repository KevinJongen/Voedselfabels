export enum AppStep {
  SELECTION = 'SELECTION',
  RESEARCH = 'RESEARCH',
  EVALUATION = 'EVALUATION',
  POSTER = 'POSTER',
}
export type Verdict = 'FACT' | 'FICTION' | 'NUANCED';
export type SourceVerdict = 'use' | 'doubt';

export interface Myth {
  id: string;
  title: string;
  category: string;
  question: string;
  search: string;
  icon: 'drink' | 'leaf' | 'clock' | 'chocolate' | 'oil' | 'apple';
}

export interface GroundingSource {
  title: string;
  url: string;
  snippet?: string;
}

export interface EvaluatedSource extends GroundingSource {
  authorCheck: boolean;
  commercialCheck: boolean;
  evidenceCheck: boolean;
  judgment: SourceVerdict | null;
  notes: string;
}

export interface PosterDraft { headline: string; facts: string[]; tip: string; label: string }

export interface ResearchState {
  selectedMyth: Myth | null;
  searchResults: GroundingSource[];
  evaluatedSources: EvaluatedSource[];
  finalConclusion: string;
  verdict: Verdict | null;
}
