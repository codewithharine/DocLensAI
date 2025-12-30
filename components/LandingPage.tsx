
import React, { useRef } from 'react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const aboutRef = useRef<HTMLElement>(null);

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-24 pb-12 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="text-center space-y-8 pt-8">
        <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-bold tracking-wide uppercase mb-4">
          Meet your legal translator
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Contracts don't have to be <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            intimidating.
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          DocLens AI uses advanced intelligence to transform dense legal jargon into clear, actionable advice. Know exactly what you're signing.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onStart}
            className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 text-lg hover:-translate-y-1 active:scale-95"
          >
            Start Your First Review
          </button>
          <button 
            onClick={scrollToAbout}
            className="px-10 py-4 bg-white text-slate-700 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all text-lg active:scale-95"
          >
            How it Works
          </button>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        ref={aboutRef}
        className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center scroll-mt-24"
      >
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Why DocLens AI?</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Every day, we agree to terms, policies, and contracts without truly understanding the implications. DocLens AI was built to level the playing field. 
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our tool analyzes documents from a human-first perspective, highlighting what matters to you—not just the lawyers. We provide the context and confidence you need to manage your legal life.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
              <div className="text-blue-600 font-bold text-2xl mb-1">90%</div>
              <div className="text-sm text-slate-500 font-medium">Faster comprehension</div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
              <div className="text-blue-600 font-bold text-2xl mb-1">0</div>
              <div className="text-sm text-slate-500 font-medium">Legal jargon left unexplained</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="bg-white p-4 rounded-xl shadow-md border border-slate-100 transform -rotate-2 max-w-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="h-2 w-24 bg-slate-100 rounded"></div>
              </div>
              <p className="text-xs text-slate-400">Clause 14.2: ...exclusive jurisdiction of the courts of... shall apply to any dispute arising...</p>
            </div>
            <div className="bg-blue-600 p-4 rounded-xl shadow-lg transform rotate-2 max-w-sm ml-auto">
              <p className="text-sm text-white font-medium">"If you have a problem, you have to travel to another country to handle it in court."</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">Key Features</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Everything you need to navigate legal complexity with ease.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Instant Clarity</h3>
            <p className="text-slate-600">Get a plain-English summary of rights and obligations within seconds of uploading.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Risk Identification</h3>
            <p className="text-slate-600">We automatically flag hidden penalties, automatic renewals, and data privacy concerns.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:shadow-xl transition-all duration-300 group">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Negotiation Hints</h3>
            <p className="text-slate-600">Receive strategic suggestions on how to ask for fairer terms and better protection.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
