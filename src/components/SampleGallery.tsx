import React from 'react';
import { SAMPLE_VEHICLES } from '../data/sampleVehicles';
import { SampleVehicle } from '../types';
import { Sparkles, Car } from 'lucide-react';

interface SampleGalleryProps {
  onSelectSample: (sample: SampleVehicle) => void;
  selectedSampleId?: string;
}

export const SampleGallery: React.FC<SampleGalleryProps> = ({ onSelectSample, selectedSampleId }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-bold text-slate-200">Indian Vehicle License Plate Dataset Samples</h3>
        </div>
        <span className="text-xs text-slate-400">Click any vehicle to test AI detection</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {SAMPLE_VEHICLES.map((sample) => {
          const isSelected = selectedSampleId === sample.id;
          return (
            <div
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className={`group relative bg-slate-950 border rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-amber-400 ring-2 ring-amber-400/20 shadow-lg scale-[1.02]'
                  : 'border-slate-800 hover:border-slate-700 hover:scale-[1.01]'
              }`}
            >
              {/* Image Preview Thumbnail */}
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden flex items-center justify-center">
                <img
                  src={sample.imageUrl}
                  alt={sample.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Category Badge overlay */}
                <div className="absolute top-2 left-2 bg-slate-950/80 backdrop-blur-sm border border-slate-700 text-[10px] font-bold text-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Car className="w-2.5 h-2.5" />
                  <span>{sample.state}</span>
                </div>
              </div>

              {/* Sample Info */}
              <div className="p-2.5 space-y-1">
                <p className="text-xs font-bold font-mono text-white truncate">{sample.plateNumber}</p>
                <p className="text-[11px] text-slate-400 truncate">{sample.category}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
