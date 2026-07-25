export type PlateCategory = 
  | 'Private (White)'
  | 'Commercial (Yellow)'
  | 'Electric Vehicle (Green)'
  | 'Rental / Self-Drive (Black)'
  | 'Diplomatic (Light Blue)'
  | 'Bharat (BH) Series'
  | 'Defense / Military'
  | 'Temporary / Dealer (Red)'
  | 'Vintage Vehicle';

export interface BoundingBox {
  ymin: number; // 0-1000 scale from Gemini or percentage
  xmin: number;
  ymax: number;
  xmax: number;
}

export interface CharacterDetail {
  char: string;
  type: 'State' | 'District' | 'Series' | 'Number' | 'BH-Year' | 'BH-Tag' | 'Other';
  confidence: number;
}

export interface DetectedPlate {
  id: string;
  plateText: string;
  rawText: string;
  formattedStandard: string;
  plateCategory: PlateCategory;
  plateColor: string;
  textColor: string;
  confidenceScore: number;
  boundingBox: BoundingBox;
  stateCode: string;
  stateName: string;
  districtRTOCode: string;
  districtRTOName: string;
  seriesCode: string;
  numberDigits: string;
  isValidFormat: boolean;
  formatDescription: string;
  hsrpVerified: {
    hasLaserCode: boolean;
    hasChromiumHologram: boolean;
    hasStandardFont: boolean;
    hasIndBadge: boolean;
  };
  characterSegmentation: CharacterDetail[];
  notes: string[];
}

export interface VehicleContext {
  vehicleType: string;
  vehicleColor: string;
  estimatedMakeModel: string;
  confidence: number;
}

export interface RecognitionResult {
  scanId: string;
  timestamp: string;
  imageUrl: string;
  imageFileName?: string;
  detectedPlates: DetectedPlate[];
  primaryPlate?: DetectedPlate;
  vehicleContext: VehicleContext;
  overallQuality: 'High' | 'Medium' | 'Low / Blurry';
  processingTimeMs: number;
  summary: string;
}

export interface RTORecord {
  stateCode: string;
  stateName: string;
  rtoCode: string;
  fullCode: string;
  rtoLocation: string;
  region: string;
}

export interface SampleVehicle {
  id: string;
  title: string;
  category: PlateCategory;
  state: string;
  plateNumber: string;
  imageUrl: string;
  description: string;
  vehicleType: string;
  precomputedResult: RecognitionResult;
}
