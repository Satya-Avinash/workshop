import React, { useState } from 'react';
import { RecognitionResult } from '../types';
import { History, Download, Trash2, Search, ExternalLink, ShieldCheck } from 'lucide-react';
import { PlateCard } from './PlateCard';

interface HistoryLogProps {
  scans: RecognitionResult[];
  onSelectScan: (scan: RecognitionResult) => void;
  onClearHistory: () => void;
}

export const HistoryLog: React.FC<HistoryLogProps> = ({ scans, onSelectScan, onClearHistory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const filteredScans = scans.filter(scan => {
    const primary = scan.primaryPlate;
    if (!primary) return true;

    const matchesSearch =
      primary.plateText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      primary.stateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      primary.districtRTOName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (scan.imageFileName || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'ALL' || primary.plateCategory === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const exportCSV = () => {
    if (scans.length === 0) return;

    const headers = ['Timestamp', 'Plate Text', 'State', 'RTO Location', 'Category', 'Confidence', 'Vehicle Type'];
    const rows = scans.map(s => {
      const p = s.primaryPlate;
      return [
        s.timestamp,
        `"${p?.formattedStandard || p?.plateText || ''}"`,
        `"${p?.stateName || ''}"`,
        `"${p?.districtRTOName || ''}"`,
        `"${p?.plateCategory || ''}"`,
        p?.confidenceScore?.toFixed(1) || '0',
        `"${s.vehicleContext?.estimatedMakeModel || ''}"`
      ].join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `ANPR_Plate_Scans_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Detection Audit Log</h2>
            <p className="text-xs text-slate-400">{scans.length} Total License Plate Scan Records</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={exportCSV}
            disabled={scans.length === 0}
            className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium rounded-xl transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onClearHistory}
            disabled={scans.length === 0}
            className="p-2 bg-slate-800 hover:bg-red-950 hover:text-red-400 border border-slate-700 text-slate-400 rounded-xl transition-colors disabled:opacity-50"
            title="Clear History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search scans by plate number, state, or location..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
        >
          <option value="ALL">All Plate Categories</option>
          <option value="Private (White)">Private (White)</option>
          <option value="Commercial (Yellow)">Commercial (Yellow)</option>
          <option value="Electric Vehicle (Green)">Electric Vehicle (Green)</option>
          <option value="Rental / Self-Drive (Black)">Rental (Black)</option>
          <option value="Bharat (BH) Series">Bharat (BH) Series</option>
        </select>
      </div>

      {/* Log Entries */}
      <div className="space-y-3">
        {filteredScans.map((scan) => {
          const plate = scan.primaryPlate;
          if (!plate) return null;

          return (
            <div
              key={scan.scanId}
              onClick={() => onSelectScan(scan)}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 transition-all duration-200 cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md group"
            >
              {/* Left Plate Card Preview */}
              <div className="w-full md:w-72 shrink-0">
                <PlateCard plate={plate} size="sm" showHsrpMeta={false} />
              </div>

              {/* Middle Metadata */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center space-x-2 text-xs">
                  <span className="font-bold text-white">{plate.stateName}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300">{plate.districtRTOName}</span>
                </div>

                <p className="text-xs text-slate-400">
                  Vehicle: <span className="text-slate-200 font-medium">{scan.vehicleContext.estimatedMakeModel}</span> ({scan.vehicleContext.vehicleType})
                </p>

                <p className="text-[11px] text-slate-500">
                  Scanned: {new Date(scan.timestamp).toLocaleString()} • {scan.processingTimeMs}ms execution
                </p>
              </div>

              {/* Right Action */}
              <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-2 md:pt-0 border-slate-800">
                <div className="text-right">
                  <div className="text-xs font-semibold text-emerald-400 flex items-center justify-end gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{plate.confidenceScore.toFixed(1)}%</span>
                  </div>
                  <span className="text-[10px] text-slate-500 uppercase font-mono">{scan.overallQuality} Quality</span>
                </div>

                <div className="p-2 bg-slate-800 group-hover:bg-amber-500/20 group-hover:text-amber-400 rounded-xl text-slate-400 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}

        {filteredScans.length === 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500 space-y-2">
            <History className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-sm font-semibold text-slate-300">No scan logs found</p>
            <p className="text-xs text-slate-500">Perform a vehicle plate recognition scan or test with sample vehicles above.</p>
          </div>
        )}
      </div>
    </div>
  );
};
