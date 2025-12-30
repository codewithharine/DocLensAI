
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import DocumentInput from './components/DocumentInput';
import AnalysisView from './components/AnalysisView';
import Auth from './components/Auth';
import HistoryList from './components/HistoryList';
import LandingPage from './components/LandingPage';
import ChatBot from './components/ChatBot';
import { AppState, AnalysisResult, User, StoredAnalysis } from './types';
import { analyzeDocument } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.HOME);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [guestHistory, setGuestHistory] = useState<StoredAnalysis[]>([]);

  // Persistence logic
  useEffect(() => {
    // Load active user
    const savedUser = localStorage.getItem('doclens_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    // Load guest history
    const savedGuestHistory = localStorage.getItem('doclens_guest_history');
    if (savedGuestHistory) {
      setGuestHistory(JSON.parse(savedGuestHistory));
    }
  }, []);

  const saveToHistory = useCallback((analysis: AnalysisResult) => {
    const newEntry: StoredAnalysis = {
      ...analysis,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };

    if (user) {
      const updatedUser = {
        ...user,
        history: [...user.history, newEntry]
      };
      setUser(updatedUser);
      localStorage.setItem('doclens_user', JSON.stringify(updatedUser));
      localStorage.setItem(`doclens_db_${user.email}`, JSON.stringify(updatedUser));
    } else {
      const updatedGuestHistory = [...guestHistory, newEntry];
      setGuestHistory(updatedGuestHistory);
      localStorage.setItem('doclens_guest_history', JSON.stringify(updatedGuestHistory));
    }
  }, [user, guestHistory]);

  const handleAnalyze = async (text?: string, file?: { data: string, mimeType: string }, language: string = 'English') => {
    if (!user) {
      setState(AppState.AUTH);
      return;
    }

    setState(AppState.LOADING);
    setError(null);
    try {
      const analysis = await analyzeDocument(text, file, language);
      setResult(analysis);
      setState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Analysis failed. Please try again.');
      setState(AppState.ERROR);
    }
  };

  const handleAuth = (email: string) => {
    const newUser: User = {
      id: email,
      email,
      history: []
    };
    const stored = localStorage.getItem(`doclens_db_${email}`);
    const activeUser = stored ? JSON.parse(stored) : newUser;
    
    setUser(activeUser);
    localStorage.setItem('doclens_user', JSON.stringify(activeUser));
    setState(AppState.IDLE);
  };

  const handleLogout = () => {
    if (user) {
      localStorage.setItem(`doclens_db_${user.email}`, JSON.stringify(user));
    }
    setUser(null);
    localStorage.removeItem('doclens_user');
    setState(AppState.HOME);
  };

  const handleReset = () => {
    if (!user) {
      setState(AppState.AUTH);
      return;
    }
    setState(AppState.IDLE);
    setResult(null);
    setError(null);
  };

  const navigateToHistory = () => {
    if (!user) {
      setState(AppState.AUTH);
      return;
    }
    setState(AppState.HISTORY);
  };

  const navigateToAuth = () => setState(AppState.AUTH);
  const navigateToHome = () => setState(AppState.HOME);
  
  const handleStartReview = () => {
    if (user) {
      setState(AppState.IDLE);
    } else {
      setState(AppState.AUTH);
    }
  };

  const showChat = state !== AppState.HOME && state !== AppState.AUTH;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header 
        user={user} 
        onLogout={handleLogout} 
        onLoginClick={navigateToAuth}
        onHistoryClick={navigateToHistory}
        onHomeClick={navigateToHome}
      />
      
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 md:py-12">
        {state === AppState.HOME && (
          <LandingPage onStart={handleStartReview} />
        )}

        {state === AppState.IDLE && user && (
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                Contracts Simplified. <br/> <span className="text-blue-600">Rights Protected.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Upload a document or paste text. DocLens AI will extract key terms, identify red flags, and provide a clear risk score in your preferred language.
              </p>
            </div>
            <DocumentInput onAnalyze={handleAnalyze} isLoading={false} />
          </div>
        )}

        {state === AppState.AUTH && (
          <Auth onAuth={handleAuth} onCancel={navigateToHome} />
        )}

        {state === AppState.HISTORY && user && (
          <HistoryList 
            history={user.history} 
            onSelect={(item) => {
              setResult(item);
              setState(AppState.SUCCESS);
            }}
            onNew={handleStartReview}
          />
        )}

        {state === AppState.LOADING && (
          <div className="flex flex-col items-center justify-center py-24 space-y-6">
            <div className="w-20 h-20 relative">
              <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">Processing Your Document...</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">
                Extracting text via OCR, identifying red flags, and calculating risk levels.
              </p>
            </div>
          </div>
        )}

        {state === AppState.SUCCESS && result && (
          <AnalysisView 
            result={result} 
            onReset={handleReset} 
            onSave={saveToHistory}
            isSaved={!!(user?.history || []).find(h => h.title === result.title)}
          />
        )}

        {state === AppState.ERROR && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-12 text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Analysis Halted</h2>
              <p className="text-slate-600">{error}</p>
            </div>
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      {showChat && <ChatBot currentAnalysis={result} />}

      <footer className="py-12 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center space-x-6 text-sm font-semibold text-slate-400">
            <a href="#" className="hover:text-blue-600">Terms of Use</a>
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Help Center</a>
          </div>
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} DocLens AI. Powered by Advanced Gemini Reasoning.
          </p>
          <div className="max-w-2xl mx-auto px-4 py-3 bg-slate-50 rounded-xl">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Disclaimer</p>
            <p className="text-xs text-slate-400 mt-1">
              DocLens AI is an educational tool for document analysis and clause explanation. It does not provide legal advice. Always consult with a qualified attorney for legal matters.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
