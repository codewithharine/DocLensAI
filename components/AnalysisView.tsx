
import React, { useState } from 'react';
import { AnalysisResult } from '../types';

interface AnalysisViewProps {
  result: AnalysisResult;
  onReset: () => void;
  onSave: (result: AnalysisResult) => void;
  isSaved?: boolean;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, onReset, onSave, isSaved: initialIsSaved }) => {
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = () => {
    onSave(result);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 3000);
  };

  const handleDownloadReport = () => {
    window.print();
  };

  const getRiskColor = (score: string) => {
    switch(score) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 print:space-y-4 print:animate-none">
      {/* Action Bar - Hidden in print */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm sticky top-20 z-40 print:hidden">
        <div className="flex items-center space-x-2">
          <button 
            onClick={onReset}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back</span>
          </button>
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button 
            onClick={handleDownloadReport}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download Report</span>
          </button>
          <button 
            onClick={handleSave}
            disabled={justSaved || initialIsSaved}
            className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
              justSaved || initialIsSaved 
                ? 'bg-green-100 text-green-700 cursor-default' 
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100 active:scale-95'
            }`}
          >
            {justSaved || initialIsSaved ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Saved</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
                <span>Save Analysis</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div id="analysis-report" className="space-y-8 print:block">
        {/* Risk Score Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-blue-600 p-6">
              <h1 className="text-2xl font-bold text-white">{result.title}</h1>
              <p className="text-blue-100 mt-1">Review Language: {result.language}</p>
            </div>
            <div className="p-6 md:p-8">
               <h3 className="text-lg font-bold text-slate-900 mb-2">Analysis Summary</h3>
               <p className="text-slate-600 leading-relaxed">{result.briefExplanation}</p>
            </div>
          </div>

          <div className={`rounded-2xl border p-8 flex flex-col items-center justify-center text-center space-y-4 ${getRiskColor(result.riskScore)} shadow-sm`}>
            <span className="text-xs font-bold uppercase tracking-widest opacity-70">Overall Risk Score</span>
            <div className="text-5xl font-black">{result.riskScore}</div>
            <p className="text-sm font-medium leading-relaxed opacity-90">{result.riskJustification}</p>
          </div>
        </div>

        {/* Red Flags - Critical Visibility */}
        {result.redFlags.length > 0 && (
          <section className="bg-red-50 border border-red-200 rounded-2xl p-6 md:p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-red-600 rounded-lg text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-7h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-red-900">Important Red Flags</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.redFlags.map((flag, i) => (
                <div key={i} className="flex items-start space-x-3 bg-white/60 p-4 rounded-xl border border-red-100 shadow-sm">
                  <span className="text-red-500 font-bold">⚠️</span>
                  <span className="text-sm font-bold text-red-950">{flag}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Rights & Obligations */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Your Rights</h3>
            </div>
            <ul className="space-y-3">
              {result.yourRights.map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-slate-600">
                  <span className="text-green-500 mt-1">•</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Your Obligations</h3>
            </div>
            <ul className="space-y-3">
              {result.yourObligations.map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-slate-600">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Practical Impact & Negotiation */}
          <section className="bg-blue-900 text-white rounded-2xl shadow-lg p-6 md:p-8">
             <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-blue-800 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Practical Impact</h3>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">{result.practicalImpact}</p>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Negotiation Tips</h3>
            </div>
            <ul className="space-y-3">
              {result.negotiationHints.map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-slate-600">
                  <span className="text-indigo-500 font-bold">💡</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-8 text-center space-y-4 print:hidden">
        <h3 className="text-lg font-semibold text-white">Need another look?</h3>
        <button
          onClick={onReset}
          className="px-8 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-xl"
        >
          Review Another Document
        </button>
      </div>

      <style>{`
        @media print {
          body * { visibility: hidden; }
          #analysis-report, #analysis-report * { visibility: visible; }
          #analysis-report { 
            position: absolute; 
            left: 0; 
            top: 0; 
            width: 100%;
            padding: 20px;
          }
          .bg-slate-50 { background-color: white !important; }
        }
      `}</style>
    </div>
  );
};

export default AnalysisView;
