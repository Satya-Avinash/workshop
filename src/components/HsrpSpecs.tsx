import React from 'react';
import { ShieldCheck, Sparkles, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

export const HsrpSpecs: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Indian Motor Vehicles Act Specification Reference</span>
        </div>
        <h2 className="text-2xl font-black text-white">High Security Registration Plate (HSRP) & Dataset Guide</h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
          High Security Registration Plates (HSRP) were made mandatory by the Ministry of Road Transport and Highways (MoRTH) under Rule 50 of the Central Motor Vehicles Rules (CMVR). This dataset and recognition system enforces all standard HSRP security markers, color schemes, and font characteristics.
        </p>
      </div>

      {/* Grid of HSRP Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* HSRP Visual Elements Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>HSRP Mandatory Security Elements</span>
          </h3>

          <ul className="space-y-3 text-xs text-slate-300">
            <li className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">1. Chromium-Based Ashoka Chakra Hologram</span>
                <span className="text-slate-400">A 20mm x 20mm hot-stamped chromium hologram containing the Ashoka Chakra embedded on the top-left corner.</span>
              </div>
            </li>

            <li className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">2. Blue IND Country Identification Badge</span>
                <span className="text-slate-400">High-intensity retro-reflective blue strip on the left margin printed with 'IND' in white font.</span>
              </div>
            </li>

            <li className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">3. Laser-Etched 10-Digit Identification PIN</span>
                <span className="text-slate-400">Unique laser-etched serial code linked to the VAHAN national vehicle register.</span>
              </div>
            </li>

            <li className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">4. Anti-Tampering Non-Reusable Snap Lock</span>
                <span className="text-slate-400">Plates are permanently riveted onto vehicle bumpers using non-removable snap locks.</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Color Code Matrix */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Vehicle Plate Classification Matrix</span>
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between bg-white text-black p-3 rounded-xl font-bold border border-slate-300">
              <span>Private Vehicles</span>
              <span className="font-mono">White BG / Black Text</span>
            </div>

            <div className="flex items-center justify-between bg-amber-400 text-black p-3 rounded-xl font-bold border border-amber-500">
              <span>Commercial Cabs / Trucks</span>
              <span className="font-mono">Yellow BG / Black Text</span>
            </div>

            <div className="flex items-center justify-between bg-emerald-700 text-white p-3 rounded-xl font-bold border border-emerald-600">
              <span>Electric Vehicles (EV)</span>
              <span className="font-mono">Green BG / White Text</span>
            </div>

            <div className="flex items-center justify-between bg-slate-950 text-amber-400 p-3 rounded-xl font-bold border border-slate-800">
              <span>Rental / Self-Drive Cabs</span>
              <span className="font-mono">Black BG / Yellow Text</span>
            </div>

            <div className="flex items-center justify-between bg-sky-400 text-white p-3 rounded-xl font-bold border border-sky-300">
              <span>Diplomatic Missions</span>
              <span className="font-mono">Light Blue BG / White Text</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bharat Series Highlight */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-800/40 rounded-2xl p-5 space-y-2 text-xs text-indigo-200">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>Bharat (BH) Series National Registration Format</span>
        </div>
        <p className="leading-relaxed text-slate-300">
          Introduced by MoRTH in 2021, the Bharat (BH) Series follows a national format: <strong className="text-amber-300 font-mono">[YY] BH [4-Digits] [XX]</strong> (e.g. 22 BH 1234 AB). Vehicle owners under government, defense, or multi-state private organizations with BH series registration do not need to re-register when relocating across state borders.
        </p>
      </div>
    </div>
  );
};
