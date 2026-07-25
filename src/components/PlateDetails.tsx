import React, { useState } from 'react';
import { 
  CheckCircle2, XCircle, Copy, Check, MapPin, 
  ShieldCheck, Car, FileText, Download, AlertTriangle, Layers
} from 'lucide-react';
import { DetectedPlate, VehicleContext } from '../types';
import { PlateCard } from './PlateCard';

interface PlateDetailsProps {
  plate: DetectedPlate;
  vehicleContext: VehicleContext;
  overallQuality: string;
  summary: string;
}

export const PlateDetails: React.FC<PlateDetailsProps> = ({
  plate,
  vehicleContext,
  summary
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(plate.formattedStandard || plate.plateText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ plate, vehicleContext, summary }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ANPR_Scan_${plate.plateText.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-6 text-slate-200 shadow-xl">
      {/* Top Header & Copy Button */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Detected License Plate</span>
          <h2 className="text-xl font-bold text-white mt-0.5 flex items-center gap-2">
            <span>{plate.formattedStandard || plate.plateText}</span>
            {plate.isValidFormat ? (
              <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Valid Format
              </span>
            ) : (
              <span className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                <AlertTriangle className="w-3.5 h-3.5" /> Non-Standard
              </span>
            )}
          </h2>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium rounded-lg transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handleDownloadJSON}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg transition-colors"
            title="Download JSON Report"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Realistic License Plate Card Display */}
      <div>
        <PlateCard plate={plate} size="lg" />
      </div>

      {/* Summary Banner */}
      {summary && (
        <div className="bg-indigo-950/40 border border-indigo-800/40 p-3 rounded-xl text-xs text-indigo-200 leading-relaxed flex items-start space-x-2">
          <FileText className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <span>{summary}</span>
        </div>
      )}

      {/* Character Segmentation Breakdown */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-300 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-400" /> Character-by-Character OCR Breakdown
          </span>
          <span className="text-slate-400 font-mono text-[11px]">Indian FE-Schrift Font Check</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-10 gap-1.5">
          {plate.characterSegmentation.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-center flex flex-col items-center justify-between hover:border-amber-500/50 transition-colors"
            >
              <span className="text-xs text-slate-400 uppercase font-mono text-[9px] truncate w-full">{item.type}</span>
              <span className="text-xl font-mono font-black text-white my-1">{item.char}</span>
              <span className="text-[10px] font-semibold text-emerald-400">{item.confidence}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* RTO & State Origin Breakdown Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-medium text-amber-400">
              <MapPin className="w-3.5 h-3.5" /> State & RTO Division
            </span>
            <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-white">{plate.stateCode}-{plate.districtRTOCode}</span>
          </div>

          <div>
            <h3 className="font-bold text-white text-base">{plate.stateName}</h3>
            <p className="text-xs text-slate-300 mt-0.5">{plate.districtRTOName}</p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 text-xs text-slate-400">
            <div>
              <span>Series Code: </span>
              <span className="font-semibold text-slate-200">{plate.seriesCode || 'N/A'}</span>
            </div>
            <div>
              <span>Reg Number: </span>
              <span className="font-semibold text-slate-200">{plate.numberDigits}</span>
            </div>
          </div>
        </div>

        {/* Vehicle Class Context */}
        <div className="bg-slate-950 border border-slate-800/90 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-medium text-amber-400">
              <Car className="w-3.5 h-3.5" /> Vehicle Context
            </span>
            <span className="font-semibold text-emerald-400">{vehicleContext.confidence}% Match</span>
          </div>

          <div>
            <h3 className="font-bold text-white text-base">{vehicleContext.estimatedMakeModel || 'Automobile'}</h3>
            <p className="text-xs text-slate-300 mt-0.5">{vehicleContext.vehicleType} • {vehicleContext.vehicleColor}</p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 text-xs text-slate-400">
            <span>Plate Class: </span>
            <span className="font-semibold text-amber-300">{plate.plateCategory}</span>
          </div>
        </div>
      </div>

      {/* High Security Registration Plate (HSRP) Verification Rules */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>HSRP Security Specification Audit</span>
          </h4>
          <span className="text-[11px] text-slate-400">Rule 50 Motor Vehicles Act</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="flex items-center space-x-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
            {plate.hsrpVerified.hasIndBadge ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-slate-500 shrink-0" />
            )}
            <span className="text-slate-300">IND Tag</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
            {plate.hsrpVerified.hasChromiumHologram ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-slate-500 shrink-0" />
            )}
            <span className="text-slate-300">Ashoka Hologram</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
            {plate.hsrpVerified.hasStandardFont ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-slate-500 shrink-0" />
            )}
            <span className="text-slate-300">FE-Schrift Font</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
            {plate.hsrpVerified.hasLaserCode ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-slate-500 shrink-0" />
            )}
            <span className="text-slate-300">Laser PIN Code</span>
          </div>
        </div>

        {/* Notes & Observations */}
        {plate.notes && plate.notes.length > 0 && (
          <div className="pt-2 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <span className="font-semibold text-slate-300">System Observations:</span>
            <ul className="list-disc list-inside space-y-0.5 text-slate-400 pl-1">
              {plate.notes.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
