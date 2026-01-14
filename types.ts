
export enum AppView {
  SPLASH = 'SPLASH',
  ASSESSMENT = 'ASSESSMENT',
  SUGGESTIONS = 'SUGGESTIONS',
  RIVER = 'RIVER'
}

export interface WordPair {
  id: string;
  left: string;
  right: string;
  gradient: {
    start: string;
    end: string;
    angle: number;
  };
}

export interface AssessmentState {
  [key: string]: number; // value from 0 to 100
}

export interface RestSuggestion {
  title: string;
  source: string;
  action: string;
  quote: string;
  energyLevel: string;
}

export interface HistoryRecord {
  id: string;
  date: string;
  label: string;
  values: AssessmentState;
  color: string;
}
