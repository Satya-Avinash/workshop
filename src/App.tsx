import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { PlateCanvas } from './components/PlateCanvas';
import { PlateDetails } from './components/PlateDetails';
import { SampleGallery } from './components/SampleGallery';
import { RtoLookup } from './components/RtoLookup';
import { HistoryLog } from './components/HistoryLog';
import { HsrpSpecs } from './components/HsrpSpecs';
import { SAMPLE_VEHICLES } from './data/sampleVehicles';
import { RecognitionResult, SampleVehicle } from './types';
import { Upload, Camera, AlertCircle, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'workspace' | 'rto' | 'history' | 'specs'>('workspace');
  
  // Active Scan State
  const [currentResult, setCurrentResult] = useState<RecognitionResult | null>(SAMPLE_VEHICLES[0].precomputedResult);
  const [selectedPlateId, setSelectedPlateId] = useState<string | undefined>(SAMPLE_VEHICLES[0].precomputedResult.primaryPlate?.id);
  const [selectedSampleId, setSelectedSampleId] = useState<string | undefined>(SAMPLE_VEHICLES[0].id);
  const [currentImageUrl, setCurrentImageUrl] = useState<string>(SAMPLE_VEHICLES[0].imageUrl);
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Scan History
  const [history, setHistory] = useState<RecognitionResult[]>([]);

  // Webcam capture state
  const [isWebcamOpen, setIsWebcamOpen] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load sample history on boot
  useEffect(() => {
    const saved = localStorage.getItem('anpr_scan_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed loading saved history", e);
      }
    } else {
      // Seed with sample initial results
      const initialHistory = SAMPLE_VEHICLES.map(s => s.precomputedResult);
      setHistory(initialHistory);
    }
  }, []);

  const saveToHistory = (newResult: RecognitionResult) => {
    setHistory(prev => {
      const updated = [newResult, ...prev.filter(p => p.scanId !== newResult.scanId)].slice(0, 50);
      localStorage.setItem('anpr_scan_history', JSON.stringify(updated));
      return updated;
    });
  };

  // Perform License Plate Recognition API Call
  const handleProcessImage = async (base64Image: string, fileName?: string) => {
    setIsLoading(true);
    setError(null);
    setSelectedSampleId(undefined);

    try {
      setCurrentImageUrl(base64Image);

      const response = await fetch('/api/recognize-plate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Image,
          mimeType: 'image/jpeg',
          fileName: fileName || 'upload_vehicle.jpg'
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed recognizing license plate.`);
      }

      const data: RecognitionResult = await response.json();
      setCurrentResult(data);
      if (data.detectedPlates && data.detectedPlates.length > 0) {
        setSelectedPlateId(data.detectedPlates[0].id);
      }
      saveToHistory(data);
    } catch (err: any) {
      console.error("Plate recognition failed:", err);
      setError(err.message || "Failed to process image. Please try another vehicle photo.");
    } finally {
      setIsLoading(false);
    }
  };

  // Upload file event
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        handleProcessImage(base64, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  // Drag and Drop support
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        if (base64) {
          handleProcessImage(base64, file.name);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Select Sample Vehicle
  const handleSelectSample = (sample: SampleVehicle) => {
    setSelectedSampleId(sample.id);
    setCurrentImageUrl(sample.imageUrl);
    setCurrentResult(sample.precomputedResult);
    if (sample.precomputedResult.primaryPlate) {
      setSelectedPlateId(sample.precomputedResult.primaryPlate.id);
    }
  };

  // Webcam Capture
  const startWebcam = async () => {
    setIsWebcamOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      setError("Unable to access camera. Please allow camera permissions or upload an image file.");
      setIsWebcamOpen(false);
    }
  };

  const captureWebcamPhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 1280;
    canvas.height = videoRef.current.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      stopWebcam();
      handleProcessImage(dataUrl, 'webcam_capture.jpg');
    }
  };

  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsWebcamOpen(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('anpr_scan_history');
  };

  // Get active plate details
  const activePlate = currentResult?.detectedPlates?.find(p => p.id === selectedPlateId) || currentResult?.primaryPlate;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        scanCount={history.length}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeTab === 'workspace' && (
          <div className="space-y-6">
            {/* Top Sample Gallery Bar */}
            <SampleGallery
              onSelectSample={handleSelectSample}
              selectedSampleId={selectedSampleId}
            />

            {/* Upload & Controls Toolbar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start space-x-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">ANPR Computer Vision</span>
                  <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                    Indian Vehicle Plate Dataset
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white">Upload New Vehicle Photo for AI Recognition</h2>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all transform hover:scale-[1.02]"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Vehicle Image</span>
                </button>

                <button
                  onClick={startWebcam}
                  className="flex items-center justify-center space-x-2 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs rounded-xl transition-all"
                  title="Scan with Camera"
                >
                  <Camera className="w-4 h-4 text-emerald-400" />
                  <span className="hidden sm:inline">Webcam Scan</span>
                </button>
              </div>
            </div>

            {/* Webcam Modal overlay if active */}
            {isWebcamOpen && (
              <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-base flex items-center gap-2">
                      <Camera className="w-4 h-4 text-amber-400" /> Live Vehicle Camera Scan
                    </h3>
                    <button onClick={stopWebcam} className="text-slate-400 hover:text-white text-sm">✕ Close</button>
                  </div>

                  <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-800">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  </div>

                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={stopWebcam}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={captureWebcamPhoto}
                      className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-amber-500/20"
                    >
                      Capture Photo & Scan
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Drag and Drop Zone Notice */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="border-2 border-dashed border-slate-800 hover:border-slate-700/80 rounded-2xl p-3 text-center text-xs text-slate-400 transition-colors"
            >
              <span>Drag & Drop any Indian vehicle photo here to start automated license plate extraction</span>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="bg-red-950/40 border border-red-800/60 p-4 rounded-xl text-xs text-red-300 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
                <button onClick={() => setError(null)} className="text-red-400 hover:text-red-200">Dismiss</button>
              </div>
            )}

            {/* Main Recognition Workspace Dual-Pane View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Image Canvas Viewport */}
              <div className="lg:col-span-7">
                <PlateCanvas
                  imageUrl={currentImageUrl}
                  detectedPlates={currentResult?.detectedPlates || []}
                  selectedPlateId={selectedPlateId}
                  onSelectPlate={(id) => setSelectedPlateId(id)}
                  isLoading={isLoading}
                />
              </div>

              {/* Right Column: Plate Analysis & Details Panel */}
              <div className="lg:col-span-5">
                {activePlate && currentResult ? (
                  <PlateDetails
                    plate={activePlate}
                    vehicleContext={currentResult.vehicleContext}
                    overallQuality={currentResult.overallQuality}
                    summary={currentResult.summary}
                  />
                ) : (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3 shadow-xl">
                    <Sparkles className="w-10 h-10 text-slate-600 mx-auto" />
                    <p className="font-semibold text-slate-200">No License Plate Selected</p>
                    <p className="text-xs text-slate-500">Upload a vehicle image or select a sample above to view character extraction and state RTO breakdown.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: RTO Code Directory */}
        {activeTab === 'rto' && <RtoLookup />}

        {/* Tab 3: Historical Scan Audit Logs */}
        {activeTab === 'history' && (
          <HistoryLog
            scans={history}
            onSelectScan={(scan) => {
              setCurrentResult(scan);
              setCurrentImageUrl(scan.imageUrl);
              if (scan.primaryPlate) setSelectedPlateId(scan.primaryPlate.id);
              setActiveTab('workspace');
            }}
            onClearHistory={clearHistory}
          />
        )}

        {/* Tab 4: HSRP Standards & Dataset Reference */}
        {activeTab === 'specs' && <HsrpSpecs />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-slate-400 text-xs mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-medium text-slate-300">Indian Vehicle Number Plate Recognition AI</span>
          </div>
          <p className="text-slate-400">
            Automated License Plate Recognition (ANPR / ALPR) • High Security Registration Plate (HSRP) Compliant
          </p>
        </div>
      </footer>
    </div>
  );
}
