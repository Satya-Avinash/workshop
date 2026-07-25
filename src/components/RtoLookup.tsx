import React, { useState } from 'react';
import { SAMPLE_RTO_DIRECTORY, INDIAN_STATES } from '../data/rtoData';
import { Search, MapPin, Building, Filter, CheckCircle } from 'lucide-react';

export const RtoLookup: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('ALL');

  const filteredRtos = SAMPLE_RTO_DIRECTORY.filter(item => {
    const matchesSearch = 
      item.fullCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.rtoLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.stateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.region.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesState = selectedState === 'ALL' || item.stateCode === selectedState;

    return matchesSearch && matchesState;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="relative z-10 space-y-2 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
            <Building className="w-3.5 h-3.5" />
            <span>Ministry of Road Transport & Highways (MoRTH) Reference</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Indian RTO Code Directory</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Search registration codes across Indian States and Union Territories. Translate State Prefix (e.g. MH, DL, KA) and District Numbers (e.g. 01, 12) directly to their official RTO locations.
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by code (e.g., MH-12, DL-01, KA-05), city name (e.g. Pune, Bengaluru, Delhi) or state..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="ALL">All States & Union Territories</option>
            {Object.entries(INDIAN_STATES).map(([code, name]) => (
              <option key={code} value={code}>
                {code} - {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* RTO Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredRtos.map((rto) => (
          <div
            key={rto.fullCode}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 transition-all hover:scale-[1.01] space-y-2 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-amber-400 text-lg bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-lg">
                {rto.fullCode}
              </span>
              <span className="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded">{rto.region}</span>
            </div>

            <div>
              <h4 className="font-bold text-white text-base flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>{rto.rtoLocation}</span>
              </h4>
              <p className="text-xs text-slate-400 mt-1">{rto.stateName}</p>
            </div>
          </div>
        ))}

        {filteredRtos.length === 0 && (
          <div className="col-span-full bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-2">
            <CheckCircle className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="font-semibold text-slate-200">No RTO records found matching "{searchQuery}"</p>
            <p className="text-xs text-slate-500">Try searching for state code prefixes like MH, DL, KA, TN, UP or city names like Pune, Mumbai, Delhi.</p>
          </div>
        )}
      </div>
    </div>
  );
};
