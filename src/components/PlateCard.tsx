import React from 'react';
import { Shield, Zap, Sparkles } from 'lucide-react';
import { DetectedPlate } from '../types';

interface PlateCardProps {
  plate: DetectedPlate;
  size?: 'sm' | 'md' | 'lg';
  showHsrpMeta?: boolean;
}

export const PlateCard: React.FC<PlateCardProps> = ({ plate, size = 'md', showHsrpMeta = true }) => {
  const {
    plateText,
    plateCategory,
    confidenceScore,
    hsrpVerified,
    formattedStandard
  } = plate;

  // Determine colors based on plateCategory
  const getStyles = () => {
    switch (plateCategory) {
      case 'Commercial (Yellow)':
        return {
          bg: 'bg-amber-400 border-amber-500',
          textColor: 'text-black',
          subText: 'Yellow Commercial Permit',
          accent: 'border-black'
        };
      case 'Electric Vehicle (Green)':
        return {
          bg: 'bg-emerald-700 border-emerald-600',
          textColor: 'text-white',
          subText: 'Zero-Emission Green EV',
          accent: 'border-white'
        };
      case 'Rental / Self-Drive (Black)':
        return {
          bg: 'bg-slate-950 border-slate-800',
          textColor: 'text-amber-400',
          subText: 'Black Commercial Rental',
          accent: 'border-amber-400'
        };
      case 'Diplomatic (Light Blue)':
        return {
          bg: 'bg-sky-400 border-sky-300',
          textColor: 'text-white',
          subText: 'Diplomatic Mission',
          accent: 'border-white'
        };
      case 'Defense / Military':
        return {
          bg: 'bg-emerald-950 border-emerald-900',
          textColor: 'text-amber-300',
          subText: 'Armed Forces Arrow Format',
          accent: 'border-amber-300'
        };
      case 'Temporary / Dealer (Red)':
        return {
          bg: 'bg-red-600 border-red-500',
          textColor: 'text-white',
          subText: 'Temporary Registration',
          accent: 'border-white'
        };
      case 'Bharat (BH) Series':
        return {
          bg: 'bg-slate-50 border-slate-300',
          textColor: 'text-slate-950',
          subText: 'BH Pan-India National Series',
          accent: 'border-slate-900'
        };
      case 'Private (White)':
      default:
        return {
          bg: 'bg-white border-slate-300',
          textColor: 'text-slate-950',
          subText: 'Private Vehicle (White)',
          accent: 'border-slate-950'
        };
    }
  };

  const style = getStyles();

  // Size scaling
  const sizeClasses = {
    sm: 'p-2 min-h-[50px] text-lg',
    md: 'p-3 min-h-[70px] text-2xl',
    lg: 'p-4 min-h-[90px] text-3xl sm:text-4xl'
  }[size];

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {/* High Security License Plate Container */}
      <div
        className={`relative w-full rounded-xl border-4 ${style.bg} ${style.textColor} ${sizeClasses} font-mono font-black tracking-widest shadow-lg flex items-center justify-between overflow-hidden transition-all transform hover:scale-[1.01]`}
        style={{
          boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.4), inset 0 0 10px rgba(0,0,0,0.05)'
        }}
      >
        {/* HSRP Blue IND Left Strip */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-10 bg-blue-700 flex flex-col items-center justify-between py-1.5 border-r border-blue-900/40 text-white z-10">
          {/* Chromium Hologram Simulation */}
          <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-cyan-300 via-amber-200 to-indigo-300 border border-white/60 flex items-center justify-center text-[7px] text-black font-bold shadow-inner">
            <Sparkles className="w-2.5 h-2.5 text-blue-900" />
          </div>

          {/* IND Text */}
          <span className="font-extrabold text-[10px] sm:text-xs tracking-tight text-white drop-shadow">
            IND
          </span>

          {/* EV icon or Ashoka Wheel */}
          {plateCategory === 'Electric Vehicle (Green)' ? (
            <Zap className="w-3 h-3 text-emerald-300 fill-emerald-300" />
          ) : (
            <div className="w-3.5 h-3.5 rounded-full border border-white/80 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          )}
        </div>

        {/* Plate Number Text */}
        <div className="pl-10 sm:pl-12 pr-3 w-full flex items-center justify-center text-center select-all cursor-pointer font-black" style={{ fontFamily: "'DIN 1451', 'Courier New', monospace, sans-serif" }}>
          <span>{formattedStandard || plateText}</span>
        </div>

        {/* HSRP Security Stamp Top Right */}
        <div className="absolute right-2 top-1 opacity-25 pointer-events-none">
          <Shield className="w-4 h-4" />
        </div>
      </div>

      {/* Sub-meta status bar */}
      {showHsrpMeta && (
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <div className="flex items-center space-x-1.5">
            <span className={`w-2 h-2 rounded-full ${hsrpVerified?.hasIndBadge ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            <span className="text-slate-300 font-medium">{style.subText}</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Match Confidence:</span>
            <span className="font-semibold text-emerald-400">{confidenceScore.toFixed(1)}%</span>
          </div>
        </div>
      )}
    </div>
  );
};
