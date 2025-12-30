
export interface AnalysisResult {
  title: string;
  briefExplanation: string;
  yourRights: string[];
  yourObligations: string[];
  risksAndCriticalClauses: string[];
  precautionsNextSteps: string[];
  negotiationHints: string[];
  clarificationPoints: string[];
  practicalImpact: string;
  // New features
  riskScore: 'Low' | 'Medium' | 'High';
  riskJustification: string;
  redFlags: string[];
  language: string;
}

export interface StoredAnalysis extends AnalysisResult {
  id: string;
  timestamp: number;
}

export interface User {
  id: string;
  email: string;
  history: StoredAnalysis[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum AppState {
  HOME = 'HOME',
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  AUTH = 'AUTH',
  HISTORY = 'HISTORY'
}
