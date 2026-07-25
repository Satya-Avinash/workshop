import React, { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, RefreshCw, Eye, Target, AlertCircle } from 'lucide-react';
import { DetectedPlate } from '../types';

interface PlateCanvasProps {
  imageUrl: string;
  detectedPlates: DetectedPlate[];
  selectedPlateId?: string;
  onSelectPlate?: (plateId: string) => void;
  isLoading?: boolean;
}

export const PlateCanvas: React.FC<PlateCanvasProps> = ({
  imageUrl,
  detectedPlates,
  selectedPlateId,
  onSelectPlate,
  isLoading
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [hoveredPlateId, setHoveredPlateId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full min-h-[420px]">
      {/* Header Toolbar */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between text-xs text-slate-300 z-10 backdrop-blur-sm">
        <div className="flex items-center space-x-2">
          <Target className="w-4 h-4 text-amber-400" />
          <span className="font-medium text-slate-200">Vehicle Image Viewport & Bounding Box Overlays</span>
          {detectedPlates.length > 0 && (
            <span className="bg-amber-500/10 border border-amber-500/30 text-amber-300 px-2 py-0.5 rounded-full font-semibold">
              {detectedPlates.length} Plate{detectedPlates.length > 1 ? 's' : ''} Detected
            </span>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-1">
          <button
            onClick={handleZoomOut}
            title="Zoom Out"
            className="p-1.5 hover:bg-slate-800 rounded-md text-slate-300 hover:text-white transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="px-2 font-mono text-slate-400 font-semibold">{Math.round(zoom * 100)}%</span>
          <button
            onClick={handleZoomIn}
            title="Zoom In"
            className="p-1.5 hover:bg-slate-800 rounded-md text-slate-300 hover:text-white transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            title="Reset Zoom"
            className="p-1.5 hover:bg-slate-800 rounded-md text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Image Container */}
      <div
        ref={containerRef}
        className="relative flex-1 bg-slate-950 flex items-center justify-center p-4 overflow-auto min-h-[350px] select-none"
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-16 text-slate-400">
            <div className="relative w-16 h-16">
              <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Eye className="w-6 h-6 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-200">Scanning Vehicle & License Plate...</p>
              <p className="text-xs text-slate-400">Gemini 3.6 Flash Computer Vision OCR Pipeline</p>
            </div>
          </div>
        ) : imageUrl ? (
          <div
            className="relative transition-transform duration-200 ease-out max-w-full flex items-center justify-center"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          >
            {/* The Image */}
            <img
              src={imageUrl}
              alt="Vehicle preview"
              className="max-h-[500px] w-auto object-contain rounded-lg shadow-lg border border-slate-800/80"
            />

            {/* Render Bounding Boxes */}
            {detectedPlates.map((plate, idx) => {
              const { ymin, xmin, ymax, xmax } = plate.boundingBox;

              // Convert normalized coordinates (0-1000 scale or percentage)
              const top = `${ymin / 10}%`;
              const left = `${xmin / 10}%`;
              const width = `${(xmax - xmin) / 10}%`;
              const height = `${(ymax - ymin) / 10}%`;

              const isSelected = selectedPlateId === plate.id;
              const isHovered = hoveredPlateId === plate.id;

              return (
                <div
                  key={plate.id || idx}
                  onClick={() => onSelectPlate && onSelectPlate(plate.id)}
                  onMouseEnter={() => setHoveredPlateId(plate.id)}
                  onMouseLeave={() => setHoveredPlateId(null)}
                  style={{ top, left, width, height }}
                  className={`absolute cursor-pointer border-2 transition-all duration-150 rounded ${
                    isSelected
                      ? 'border-amber-400 bg-amber-400/20 shadow-[0_0_20px_rgba(251,191,36,0.6)] z-20'
                      : isHovered
                      ? 'border-indigo-400 bg-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-15'
                      : 'border-emerald-400/90 bg-emerald-500/10 z-10'
                  }`}
                >
                  {/* Bounding Box Corner Reticles */}
                  <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-amber-300"></div>
                  <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-amber-300"></div>
                  <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-amber-300"></div>
                  <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-amber-300"></div>

                  {/* Label tag above bounding box */}
                  <div
                    className={`absolute -top-7 left-0 px-2 py-0.5 rounded text-[11px] font-bold font-mono whitespace-nowrap shadow flex items-center gap-1 ${
                      isSelected
                        ? 'bg-amber-400 text-black'
                        : 'bg-slate-900/90 text-emerald-400 border border-emerald-500/40'
                    }`}
                  >
                    <span>{plate.formattedStandard || plate.plateText}</span>
                    <span className="opacity-75">({plate.confidenceScore.toFixed(0)}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-slate-600" />
            <p className="text-sm">No vehicle image loaded. Upload a photo or pick a sample above.</p>
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div className="bg-slate-900/60 border-t border-slate-800/80 px-4 py-2 text-[11px] text-slate-400 flex items-center justify-between">
        <span>Click bounding box overlay to inspect registration details</span>
        <span>Standard Indian ALPR Coordinates (0-1000 Normalized)</span>
      </div>
    </div>
  );
};
