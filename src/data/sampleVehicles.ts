import { SampleVehicle } from '../types';

// SVG Data URIs representing high resolution Indian vehicle images with visible number plates
function createVehicleSvg(config: {
  bodyColor: string;
  vehicleName: string;
  plateText: string;
  plateBg: string;
  plateTextColor: string;
  isEv?: boolean;
  isCommercial?: boolean;
  isBH?: boolean;
}): string {
  const { bodyColor, vehicleName, plateText, plateBg, plateTextColor, isEv, isBH } = config;

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="50%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <linearGradient id="carBody" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${bodyColor}" />
      <stop offset="100%" stop-color="#111" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Environment -->
  <rect width="1200" height="800" fill="url(#bg)" />
  <ellipse cx="600" cy="720" rx="550" ry="60" fill="#000" opacity="0.6" />
  
  <!-- Indian City Street Backdrop Lights -->
  <circle cx="150" cy="200" r="100" fill="#f59e0b" opacity="0.08" />
  <circle cx="1050" cy="220" r="120" fill="#3b82f6" opacity="0.08" />
  <line x1="0" y1="650" x2="1200" y2="650" stroke="#334155" stroke-width="4" />

  <!-- Vehicle Silhouette / Front Fascia -->
  <g id="vehicle">
    <!-- Main Hood / Windshield -->
    <path d="M 300 360 Q 600 240 900 360 L 980 500 L 220 500 Z" fill="#1e293b" opacity="0.95" />
    <path d="M 350 350 Q 600 270 850 350 L 890 440 L 310 440 Z" fill="#020617" opacity="0.85" stroke="#38bdf8" stroke-width="1.5" />
    
    <!-- Vehicle Body Front -->
    <path d="M 180 480 Q 600 450 1020 480 L 1060 620 Q 600 660 140 620 Z" fill="url(#carBody)" stroke="#475569" stroke-width="2" />
    
    <!-- Grille & Air Vents -->
    <rect x="380" y="520" width="440" height="55" rx="8" fill="#090d16" stroke="#334155" stroke-width="2" />
    <line x1="380" y1="538" x2="820" y2="538" stroke="#1e293b" stroke-width="3" />
    <line x1="380" y1="556" x2="820" y2="556" stroke="#1e293b" stroke-width="3" />
    
    <!-- Brand Logo Badge -->
    <circle cx="600" cy="505" r="16" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
    <path d="M 592 505 L 608 505 M 600 497 L 600 513" stroke="#020617" stroke-width="3" />

    <!-- Headlights -->
    <polygon points="210,500 340,500 320,545 200,530" fill="#fef08a" opacity="0.9" filter="url(#glow)" />
    <polygon points="990,500 860,500 880,545 1000,530" fill="#fef08a" opacity="0.9" filter="url(#glow)" />

    <!-- Bumper & Number Plate Housing -->
    <rect x="420" y="585" width="360" height="85" rx="8" fill="#000" stroke="#334155" stroke-width="3" />
    
    <!-- Indian Number Plate (Standard HSRP Box) -->
    <g id="numberPlate">
      <!-- Outer Plate Background -->
      <rect x="430" y="595" width="340" height="65" rx="6" fill="${plateBg}" stroke="#000" stroke-width="3" />
      
      <!-- HSRP Blue IND Strip on Left -->
      <rect x="432" y="597" width="30" height="61" fill="#1d4ed8" rx="2" />
      
      <!-- Ashoka Chakra Symbol & IND Tag -->
      <circle cx="447" cy="612" r="6" fill="none" stroke="#fff" stroke-width="1.2" />
      <text x="447" y="642" font-family="Arial, sans-serif" font-weight="900" font-size="11" fill="#fff" text-anchor="middle">IND</text>
      
      ${isEv ? `<text x="447" y="652" font-family="Arial" font-size="7" fill="#86efac" text-anchor="middle">⚡</text>` : ''}

      <!-- License Plate Registration Number -->
      <text x="610" y="642" font-family="'Courier New', monospace, sans-serif" font-weight="900" font-size="34" fill="${plateTextColor}" letter-spacing="4" text-anchor="middle">${plateText}</text>
    </g>
  </g>

  <!-- Overlay Information Card on Image -->
  <rect x="30" y="30" width="380" height="90" rx="12" fill="#0f172a" opacity="0.85" stroke="#334155" />
  <text x="50" y="65" font-family="sans-serif" font-weight="bold" font-size="20" fill="#f8fafc">${vehicleName}</text>
  <text x="50" y="95" font-family="sans-serif" font-size="14" fill="#94a3b8">Sample Indian Registration Dataset #${isBH ? 'BH-NATIONAL' : 'RTO-STD'}</text>
</svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_VEHICLES: SampleVehicle[] = [
  {
    id: 'sample-mh12',
    title: 'Maharashtra Private SUV (MH 12 AB 1234)',
    category: 'Private (White)',
    state: 'Maharashtra',
    plateNumber: 'MH 12 AB 1234',
    imageUrl: createVehicleSvg({
      bodyColor: '#1e3a8a',
      vehicleName: 'Tata Harrier (Blue SUV)',
      plateText: 'MH 12 AB 1234',
      plateBg: '#ffffff',
      plateTextColor: '#000000'
    }),
    description: 'Standard High Security Registration Plate (HSRP) for Private Vehicle registered at Pune RTO (MH-12).',
    vehicleType: 'SUV / Passenger Car',
    precomputedResult: {
      scanId: 'sample-mh12-scan',
      timestamp: new Date().toISOString(),
      imageUrl: '',
      imageFileName: 'pune_harrier_mh12.jpg',
      detectedPlates: [
        {
          id: 'p1',
          plateText: 'MH 12 AB 1234',
          rawText: 'MH12AB1234',
          formattedStandard: 'MH-12-AB-1234',
          plateCategory: 'Private (White)',
          plateColor: 'White Background',
          textColor: 'Black Text',
          confidenceScore: 98.4,
          boundingBox: { ymin: 740, xmin: 358, ymax: 825, xmax: 641 },
          stateCode: 'MH',
          stateName: 'Maharashtra',
          districtRTOCode: '12',
          districtRTOName: 'Pune (Central RTO)',
          seriesCode: 'AB',
          numberDigits: '1234',
          isValidFormat: true,
          formatDescription: 'Standard State 10-Digit (SS DD AL NNNN)',
          hsrpVerified: {
            hasLaserCode: true,
            hasChromiumHologram: true,
            hasStandardFont: true,
            hasIndBadge: true
          },
          characterSegmentation: [
            { char: 'M', type: 'State', confidence: 99.2 },
            { char: 'H', type: 'State', confidence: 99.5 },
            { char: '1', type: 'District', confidence: 98.9 },
            { char: '2', type: 'District', confidence: 98.7 },
            { char: 'A', type: 'Series', confidence: 97.8 },
            { char: 'B', type: 'Series', confidence: 98.1 },
            { char: '1', type: 'Number', confidence: 99.0 },
            { char: '2', type: 'Number', confidence: 99.1 },
            { char: '3', type: 'Number', confidence: 98.6 },
            { char: '4', type: 'Number', confidence: 98.8 }
          ],
          notes: ['Chromium Ashoka Chakra Hologram detected', 'IND blue strip present on left border', 'Compliant with Motor Vehicles Act Rule 50']
        }
      ],
      vehicleContext: {
        vehicleType: 'Car / SUV',
        vehicleColor: 'Deep Metallic Blue',
        estimatedMakeModel: 'Tata Harrier SUV',
        confidence: 96.5
      },
      overallQuality: 'High',
      processingTimeMs: 340,
      summary: 'Successfully extracted registration MH-12-AB-1234 (Pune RTO, Maharashtra). HSRP rules fully verified.'
    }
  },
  {
    id: 'sample-ka05ev',
    title: 'Karnataka Electric Vehicle (KA 05 EV 9876)',
    category: 'Electric Vehicle (Green)',
    state: 'Karnataka',
    plateNumber: 'KA 05 EV 9876',
    imageUrl: createVehicleSvg({
      bodyColor: '#059669',
      vehicleName: 'Mahindra XUV400 EV',
      plateText: 'KA 05 EV 9876',
      plateBg: '#15803d',
      plateTextColor: '#ffffff',
      isEv: true
    }),
    description: 'Electric Vehicle Green License Plate registered at Bengaluru South RTO (KA-05) with white lettering.',
    vehicleType: 'Electric Car / SUV',
    precomputedResult: {
      scanId: 'sample-ka05ev-scan',
      timestamp: new Date().toISOString(),
      imageUrl: '',
      imageFileName: 'bengaluru_ev_ka05.jpg',
      detectedPlates: [
        {
          id: 'p2',
          plateText: 'KA 05 EV 9876',
          rawText: 'KA05EV9876',
          formattedStandard: 'KA-05-EV-9876',
          plateCategory: 'Electric Vehicle (Green)',
          plateColor: 'Green Background',
          textColor: 'White Text',
          confidenceScore: 97.9,
          boundingBox: { ymin: 740, xmin: 358, ymax: 825, xmax: 641 },
          stateCode: 'KA',
          stateName: 'Karnataka',
          districtRTOCode: '05',
          districtRTOName: 'Bengaluru South (Jayanagar RTO)',
          seriesCode: 'EV',
          numberDigits: '9876',
          isValidFormat: true,
          formatDescription: 'EV State Green Plate (SS DD EV NNNN)',
          hsrpVerified: {
            hasLaserCode: true,
            hasChromiumHologram: true,
            hasStandardFont: true,
            hasIndBadge: true
          },
          characterSegmentation: [
            { char: 'K', type: 'State', confidence: 99.1 },
            { char: 'A', type: 'State', confidence: 99.0 },
            { char: '0', type: 'District', confidence: 98.4 },
            { char: '5', type: 'District', confidence: 98.2 },
            { char: 'E', type: 'Series', confidence: 97.5 },
            { char: 'V', type: 'Series', confidence: 97.9 },
            { char: '9', type: 'Number', confidence: 98.9 },
            { char: '8', type: 'Number', confidence: 98.7 },
            { char: '7', type: 'Number', confidence: 98.5 },
            { char: '6', type: 'Number', confidence: 98.8 }
          ],
          notes: ['Mandatory Green background for Zero Emission EV', 'IND tag present', 'RTO Jayanagar, Bengaluru']
        }
      ],
      vehicleContext: {
        vehicleType: 'Car / SUV',
        vehicleColor: 'Emerald Green',
        estimatedMakeModel: 'Mahindra XUV400 EV',
        confidence: 95.8
      },
      overallQuality: 'High',
      processingTimeMs: 310,
      summary: 'Extracted KA-05-EV-9876 (Bengaluru South RTO). Validated zero-emission EV green plate format.'
    }
  },
  {
    id: 'sample-dl01c',
    title: 'Delhi Commercial Taxi (DL 01 C 5555)',
    category: 'Commercial (Yellow)',
    state: 'Delhi',
    plateNumber: 'DL 01 C 5555',
    imageUrl: createVehicleSvg({
      bodyColor: '#eab308',
      vehicleName: 'Maruti Suzuki Dzire Tour Taxi',
      plateText: 'DL 01 C 5555',
      plateBg: '#facc15',
      plateTextColor: '#000000',
      isCommercial: true
    }),
    description: 'Yellow Commercial Vehicle Plate registered under Delhi North Mall Road RTO (DL-01).',
    vehicleType: 'Commercial Taxi / Cab',
    precomputedResult: {
      scanId: 'sample-dl01c-scan',
      timestamp: new Date().toISOString(),
      imageUrl: '',
      imageFileName: 'delhi_taxi_dl01.jpg',
      detectedPlates: [
        {
          id: 'p3',
          plateText: 'DL 01 C 5555',
          rawText: 'DL01C5555',
          formattedStandard: 'DL-01-C-5555',
          plateCategory: 'Commercial (Yellow)',
          plateColor: 'Yellow Background',
          textColor: 'Black Text',
          confidenceScore: 99.1,
          boundingBox: { ymin: 740, xmin: 358, ymax: 825, xmax: 641 },
          stateCode: 'DL',
          stateName: 'Delhi',
          districtRTOCode: '01',
          districtRTOName: 'Delhi North (Mall Road RTO)',
          seriesCode: 'C',
          numberDigits: '5555',
          isValidFormat: true,
          formatDescription: 'Commercial Yellow Plate (SS DD C NNNN)',
          hsrpVerified: {
            hasLaserCode: true,
            hasChromiumHologram: true,
            hasStandardFont: true,
            hasIndBadge: true
          },
          characterSegmentation: [
            { char: 'D', type: 'State', confidence: 99.6 },
            { char: 'L', type: 'State', confidence: 99.7 },
            { char: '0', type: 'District', confidence: 99.1 },
            { char: '1', type: 'District', confidence: 99.0 },
            { char: 'C', type: 'Series', confidence: 98.9 },
            { char: '5', type: 'Number', confidence: 99.2 },
            { char: '5', type: 'Number', confidence: 99.3 },
            { char: '5', type: 'Number', confidence: 99.1 },
            { char: '5', type: 'Number', confidence: 99.4 }
          ],
          notes: ['Yellow background commercial taxi permit', 'Standard 4-digit repeating number 5555']
        }
      ],
      vehicleContext: {
        vehicleType: 'Auto Rickshaw / Taxi / Sedan',
        vehicleColor: 'Yellow & Black',
        estimatedMakeModel: 'Maruti Suzuki Dzire Tour',
        confidence: 97.2
      },
      overallQuality: 'High',
      processingTimeMs: 290,
      summary: 'Extracted DL-01-C-5555 (Delhi Mall Road RTO). Verified commercial taxi permit class.'
    }
  },
  {
    id: 'sample-bh22',
    title: 'Bharat Series National Plate (BH 22 AB 7890)',
    category: 'Bharat (BH) Series',
    state: 'Pan-India',
    plateNumber: 'BH 22 AB 7890',
    imageUrl: createVehicleSvg({
      bodyColor: '#475569',
      vehicleName: 'Mahindra Thar (Grey 4x4)',
      plateText: '22 BH 7890 AB',
      plateBg: '#ffffff',
      plateTextColor: '#000000',
      isBH: true
    }),
    description: 'Bharat (BH) Series National Registration (Format: YY BH NNNN XX) for defense and transferable employees.',
    vehicleType: 'Passenger SUV',
    precomputedResult: {
      scanId: 'sample-bh22-scan',
      timestamp: new Date().toISOString(),
      imageUrl: '',
      imageFileName: 'thar_bh_series.jpg',
      detectedPlates: [
        {
          id: 'p4',
          plateText: '22 BH 7890 AB',
          rawText: '22BH7890AB',
          formattedStandard: '22-BH-7890-AB',
          plateCategory: 'Bharat (BH) Series',
          plateColor: 'White Background',
          textColor: 'Black Text',
          confidenceScore: 98.7,
          boundingBox: { ymin: 740, xmin: 358, ymax: 825, xmax: 641 },
          stateCode: 'BH',
          stateName: 'Bharat Series (National)',
          districtRTOCode: '22',
          districtRTOName: 'Registered Year 2022 (Pan-India MoRTH)',
          seriesCode: 'BH',
          numberDigits: '7890',
          isValidFormat: true,
          formatDescription: 'BH Series (Format: YY BH NNNN XX)',
          hsrpVerified: {
            hasLaserCode: true,
            hasChromiumHologram: true,
            hasStandardFont: true,
            hasIndBadge: true
          },
          characterSegmentation: [
            { char: '2', type: 'BH-Year', confidence: 99.1 },
            { char: '2', type: 'BH-Year', confidence: 99.3 },
            { char: 'B', type: 'BH-Tag', confidence: 99.0 },
            { char: 'H', type: 'BH-Tag', confidence: 99.2 },
            { char: '7', type: 'Number', confidence: 98.8 },
            { char: '8', type: 'Number', confidence: 98.9 },
            { char: '9', type: 'Number', confidence: 98.5 },
            { char: '0', type: 'Number', confidence: 98.6 },
            { char: 'A', type: 'Series', confidence: 98.1 },
            { char: 'B', type: 'Series', confidence: 98.2 }
          ],
          notes: ['Pan-India transferable BH plate', 'No state re-registration required during inter-state transfers']
        }
      ],
      vehicleContext: {
        vehicleType: 'Car / SUV',
        vehicleColor: 'Stealth Charcoal Grey',
        estimatedMakeModel: 'Mahindra Thar 4x4',
        confidence: 96.1
      },
      overallQuality: 'High',
      processingTimeMs: 320,
      summary: 'Extracted 22-BH-7890-AB. Validated Bharat Series National Registration format.'
    }
  }
];
