
import React, { useState, useRef } from 'react';

interface DocumentInputProps {
  onAnalyze: (text?: string, file?: { data: string, mimeType: string }, language?: string) => void;
  isLoading: boolean;
}

const LANGUAGES = [
  { code: 'English', name: 'English' },
  { code: 'Spanish', name: 'Español' },
  { code: 'French', name: 'Français' },
  { code: 'German', name: 'Deutsch' },
  { code: 'Chinese', name: '中文' },
  { code: 'Hindi', name: 'हिन्दी' },
  { code: 'Arabic', name: 'العربية' },
  { code: 'Portuguese', name: 'Português' }
];

const DocumentInput: React.FC<DocumentInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [selectedFile, setSelectedFile] = useState<{ data: string, mimeType: string, name: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (file.type === 'text/plain' || file.type === 'text/markdown') {
        setText(result);
        setSelectedFile(null);
      } else {
        // Base64 for images and PDFs
        const base64Data = result.split(',')[1];
        setSelectedFile({
          data: base64Data,
          mimeType: file.type,
          name: file.name
        });
        setText('');
      }
    };

    if (file.type === 'text/plain' || file.type === 'text/markdown') {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (text.trim() || selectedFile) {
      onAnalyze(text || undefined, selectedFile || undefined, selectedLanguage);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold text-slate-900">Document Review</h2>
          <p className="text-slate-500 text-sm">Upload a PDF, Image, or Paste Text.</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-slate-600">Output Language:</label>
          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {selectedFile ? (
          <div className="w-full h-64 flex flex-col items-center justify-center bg-blue-50 border-2 border-dashed border-blue-200 rounded-xl space-y-4">
            <div className="p-4 bg-blue-100 rounded-2xl text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="font-bold text-blue-900">{selectedFile.name}</p>
              <p className="text-xs text-blue-500 uppercase tracking-wider font-semibold">{selectedFile.mimeType}</p>
            </div>
            <button 
              onClick={removeFile}
              className="px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Remove File
            </button>
          </div>
        ) : (
          <textarea
            className="w-full h-64 p-4 text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Paste document text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        )}

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-6">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700 font-bold transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Upload PDF / Image</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".txt,.md,.pdf,.png,.jpg,.jpeg"
              onChange={handleFileUpload}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={isLoading || (!text.trim() && !selectedFile)}
            className={`w-full sm:w-auto px-10 py-3.5 bg-blue-600 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-100 ${
              isLoading || (!text.trim() && !selectedFile) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700 hover:-translate-y-0.5 active:scale-95'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing & Reading...</span>
              </span>
            ) : (
              'Start Intelligent Review'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentInput;
