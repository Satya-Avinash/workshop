import React from 'react';
import { Camera, Search, History, ShieldCheck, Sparkles, Car } from 'lucide-react';

interface NavbarProps {
  activeTab: 'workspace' | 'rto' | 'history' | 'specs';
  setActiveTab: (tab: 'workspace' | 'rto' | 'history' | 'specs') => void;
  scanCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, scanCount }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('workspace')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-600 to-emerald-500 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Car className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-bold text-lg text-white tracking-tight">ANPR India AI</h1>
                <span className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Gemini 3.6
                </span>
              </div>
              <p className="text-xs text-slate-400">Indian Vehicle Number Plate Recognition Dataset</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('workspace')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'workspace'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700/80 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Plate Recognizer</span>
            </button>

            <button
              onClick={() => setActiveTab('rto')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'rto'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700/80 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>RTO Directory</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                activeTab === 'history'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700/80 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Scan Logs</span>
              {scanCount > 0 && (
                <span className="bg-indigo-500 text-white text-xs font-bold px-1.5 py-0.2 rounded-full min-w-[18px] text-center">
                  {scanCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('specs')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'specs'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700/80 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>HSRP Standards</span>
            </button>
          </nav>

          {/* Quick Info & Indian Flag Emblem */}
          <div className="flex items-center space-x-3">
            <div className="hidden lg:flex items-center space-x-1.5 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>ALPR / OCR System</span>
            </div>

            {/* Tricolor Stripe Badge */}
            <div className="flex h-6 w-9 rounded overflow-hidden border border-slate-700 shadow-sm">
              <div className="w-1/3 bg-[#FF9933]"></div>
              <div className="w-1/3 bg-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full border border-[#000080]"></div>
              </div>
              <div className="w-1/3 bg-[#128807]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="md:hidden flex border-t border-slate-800 bg-slate-950/80 px-2 py-1.5 justify-around text-xs">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`flex flex-col items-center py-1 px-3 rounded ${
            activeTab === 'workspace' ? 'text-amber-400 font-medium' : 'text-slate-400'
          }`}
        >
          <Camera className="w-4 h-4 mb-0.5" />
          <span>Recognizer</span>
        </button>
        <button
          onClick={() => setActiveTab('rto')}
          className={`flex flex-col items-center py-1 px-3 rounded ${
            activeTab === 'rto' ? 'text-amber-400 font-medium' : 'text-slate-400'
          }`}
        >
          <Search className="w-4 h-4 mb-0.5" />
          <span>RTO Lookup</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center py-1 px-3 rounded relative ${
            activeTab === 'history' ? 'text-amber-400 font-medium' : 'text-slate-400'
          }`}
        >
          <History className="w-4 h-4 mb-0.5" />
          <span>Logs ({scanCount})</span>
        </button>
        <button
          onClick={() => setActiveTab('specs')}
          className={`flex flex-col items-center py-1 px-3 rounded ${
            activeTab === 'specs' ? 'text-amber-400 font-medium' : 'text-slate-400'
          }`}
        >
          <ShieldCheck className="w-4 h-4 mb-0.5" />
          <span>HSRP</span>
        </button>
      </div>
    </header>
  );
};
