import { RTORecord } from '../types';

export const INDIAN_STATES: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  BH: 'Bharat Series (National)',
  CG: 'Chhattisgarh',
  CH: 'Chandigarh',
  DD: 'Daman and Diu',
  DL: 'Delhi',
  DN: 'Dadra and Nagar Haveli',
  GA: 'Goa',
  GJ: 'Gujarat',
  HP: 'Himachal Pradesh',
  HR: 'Haryana',
  JH: 'Jharkhand',
  JK: 'Jammu and Kashmir',
  KA: 'Karnataka',
  KL: 'Kerala',
  LA: 'Ladakh',
  LD: 'Lakshadweep',
  MH: 'Maharashtra',
  ML: 'Meghalaya',
  MN: 'Manipur',
  MP: 'Madhya Pradesh',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TS: 'Telangana',
  TR: 'Tripura',
  UK: 'Uttarakhand',
  UP: 'Uttar Pradesh',
  WB: 'West Bengal'
};

export const SAMPLE_RTO_DIRECTORY: RTORecord[] = [
  // Maharashtra
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '01', fullCode: 'MH-01', rtoLocation: 'Mumbai (Central / Tardeo)', region: 'Mumbai Metro' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '02', fullCode: 'MH-02', rtoLocation: 'Mumbai (West / Andheri)', region: 'Mumbai Metro' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '03', fullCode: 'MH-03', rtoLocation: 'Mumbai (East / Wadala)', region: 'Mumbai Metro' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '04', fullCode: 'MH-04', rtoLocation: 'Thane', region: 'Konkan' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '12', fullCode: 'MH-12', rtoLocation: 'Pune', region: 'Western Maharashtra' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '14', fullCode: 'MH-14', rtoLocation: 'Pimpri-Chinchwad (PCMC)', region: 'Western Maharashtra' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '15', fullCode: 'MH-15', rtoLocation: 'Nashik', region: 'North Maharashtra' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '20', fullCode: 'MH-20', rtoLocation: 'Chhatrapati Sambhajinagar (Aurangabad)', region: 'Marathwada' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '31', fullCode: 'MH-31', rtoLocation: 'Nagpur', region: 'Vidarbha' },
  { stateCode: 'MH', stateName: 'Maharashtra', rtoCode: '43', fullCode: 'MH-43', rtoLocation: 'Navi Mumbai (Vashi)', region: 'Mumbai Metro' },

  // Delhi
  { stateCode: 'DL', stateName: 'Delhi', rtoCode: '01', fullCode: 'DL-01', rtoLocation: 'Delhi North (Mall Road)', region: 'NCR' },
  { stateCode: 'DL', stateName: 'Delhi', rtoCode: '03', fullCode: 'DL-03', rtoLocation: 'Delhi South (Sheikh Sarai)', region: 'NCR' },
  { stateCode: 'DL', stateName: 'Delhi', rtoCode: '04', fullCode: 'DL-04', rtoLocation: 'Delhi West (Janakpuri)', region: 'NCR' },
  { stateCode: 'DL', stateName: 'Delhi', rtoCode: '07', fullCode: 'DL-07', rtoLocation: 'Delhi East (Mayur Vihar)', region: 'NCR' },
  { stateCode: 'DL', stateName: 'Delhi', rtoCode: '10', fullCode: 'DL-10', rtoLocation: 'Delhi Central (Raja Garden)', region: 'NCR' },
  { stateCode: 'DL', stateName: 'Delhi', rtoCode: '12', fullCode: 'DL-12', rtoLocation: 'Delhi Vasant Vihar', region: 'NCR' },

  // Karnataka
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '01', fullCode: 'KA-01', rtoLocation: 'Bengaluru Central (Koramangala)', region: 'Bengaluru' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '02', fullCode: 'KA-02', rtoLocation: 'Bengaluru West (Rajajinagar)', region: 'Bengaluru' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '03', fullCode: 'KA-03', rtoLocation: 'Bengaluru East (Indiranagar)', region: 'Bengaluru' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '04', fullCode: 'KA-04', rtoLocation: 'Bengaluru North (Yelahanka)', region: 'Bengaluru' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '05', fullCode: 'KA-05', rtoLocation: 'Bengaluru South (Jayanagar)', region: 'Bengaluru' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '09', fullCode: 'KA-09', rtoLocation: 'Mysuru', region: 'Southern Karnataka' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '19', fullCode: 'KA-19', rtoLocation: 'Mangaluru', region: 'Coastal Karnataka' },
  { stateCode: 'KA', stateName: 'Karnataka', rtoCode: '53', fullCode: 'KA-53', rtoLocation: 'Bengaluru Krishnarajapuram (KR Puram)', region: 'Bengaluru' },

  // Tamil Nadu
  { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: '01', fullCode: 'TN-01', rtoLocation: 'Chennai Central', region: 'Chennai Metro' },
  { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: '07', fullCode: 'TN-07', rtoLocation: 'Chennai South (Thiruvanmiyur)', region: 'Chennai Metro' },
  { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: '09', fullCode: 'TN-09', rtoLocation: 'Chennai West (KK Nagar)', region: 'Chennai Metro' },
  { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: '37', fullCode: 'TN-37', rtoLocation: 'Coimbatore South', region: 'Western TN' },
  { stateCode: 'TN', stateName: 'Tamil Nadu', rtoCode: '58', fullCode: 'TN-58', rtoLocation: 'Madurai South', region: 'Southern TN' },

  // Telangana
  { stateCode: 'TS', stateName: 'Telangana', rtoCode: '07', fullCode: 'TS-07', rtoLocation: 'Hyderabad (Khairatabad)', region: 'Hyderabad' },
  { stateCode: 'TS', stateName: 'Telangana', rtoCode: '08', fullCode: 'TS-08', rtoLocation: 'Hyderabad (Uppal / Medchal-Malkajgiri)', region: 'Hyderabad' },
  { stateCode: 'TS', stateName: 'Telangana', rtoCode: '09', fullCode: 'TS-09', rtoLocation: 'Hyderabad Central', region: 'Hyderabad' },
  { stateCode: 'TS', stateName: 'Telangana', rtoCode: '10', fullCode: 'TS-10', rtoLocation: 'Secunderabad', region: 'Hyderabad' },

  // Uttar Pradesh
  { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: '14', fullCode: 'UP-14', rtoLocation: 'Ghaziabad', region: 'NCR West UP' },
  { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: '16', fullCode: 'UP-16', rtoLocation: 'Gautam Buddha Nagar (Noida)', region: 'NCR West UP' },
  { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: '32', fullCode: 'UP-32', rtoLocation: 'Lucknow', region: 'Central UP' },
  { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: '70', fullCode: 'UP-70', rtoLocation: 'Prayagraj (Allahabad)', region: 'Eastern UP' },
  { stateCode: 'UP', stateName: 'Uttar Pradesh', rtoCode: '80', fullCode: 'UP-80', rtoLocation: 'Agra', region: 'Western UP' },

  // Gujarat
  { stateCode: 'GJ', stateName: 'Gujarat', rtoCode: '01', fullCode: 'GJ-01', rtoLocation: 'Ahmedabad', region: 'Central Gujarat' },
  { stateCode: 'GJ', stateName: 'Gujarat', rtoCode: '05', fullCode: 'GJ-05', rtoLocation: 'Surat', region: 'South Gujarat' },
  { stateCode: 'GJ', stateName: 'Gujarat', rtoCode: '06', fullCode: 'GJ-06', rtoLocation: 'Vadodara', region: 'Central Gujarat' },
  { stateCode: 'GJ', stateName: 'Gujarat', rtoCode: '18', fullCode: 'GJ-18', rtoLocation: 'Gandhinagar', region: 'Central Gujarat' },

  // West Bengal
  { stateCode: 'WB', stateName: 'West Bengal', rtoCode: '02', fullCode: 'WB-02', rtoLocation: 'Kolkata (Beltala)', region: 'Kolkata' },
  { stateCode: 'WB', stateName: 'West Bengal', rtoCode: '20', fullCode: 'WB-20', rtoLocation: 'Alipore (South 24 Parganas)', region: 'South Bengal' },
  { stateCode: 'WB', stateName: 'West Bengal', rtoCode: '26', fullCode: 'WB-26', rtoLocation: 'Howrah', region: 'Kolkata Metro' },

  // Haryana
  { stateCode: 'HR', stateName: 'Haryana', rtoCode: '26', fullCode: 'HR-26', rtoLocation: 'Gurugram (North)', region: 'NCR Haryana' },
  { stateCode: 'HR', stateName: 'Haryana', rtoCode: '51', fullCode: 'HR-51', rtoLocation: 'Faridabad', region: 'NCR Haryana' },

  // Kerala
  { stateCode: 'KL', stateName: 'Kerala', rtoCode: '01', fullCode: 'KL-01', rtoLocation: 'Thiruvananthapuram', region: 'Southern Kerala' },
  { stateCode: 'KL', stateName: 'Kerala', rtoCode: '07', fullCode: 'KL-07', rtoLocation: 'Ernakulam (Kochi)', region: 'Central Kerala' },
  { stateCode: 'KL', stateName: 'Kerala', rtoCode: '11', fullCode: 'KL-11', rtoLocation: 'Kozhikode', region: 'Northern Kerala' },

  // BH Series
  { stateCode: 'BH', stateName: 'Bharat Series (National)', rtoCode: '00', fullCode: 'BH', rtoLocation: 'National Inter-State Registration', region: 'All India Pan-State' }
];

export function lookupRTO(stateCode: string, districtCode: string): { stateName: string; rtoLocation: string } {
  const cleanState = (stateCode || '').trim().toUpperCase();
  const cleanDistrict = (districtCode || '').trim().padStart(2, '0');

  if (cleanState === 'BH') {
    return { stateName: 'Bharat Series (National)', rtoLocation: 'Pan-India Defense/Govt/Pvt Transferable Registration' };
  }

  const stateName = INDIAN_STATES[cleanState] || 'Unknown State / Union Territory';
  
  const found = SAMPLE_RTO_DIRECTORY.find(
    item => item.stateCode === cleanState && item.rtoCode === cleanDistrict
  );

  if (found) {
    return { stateName: found.stateName, rtoLocation: found.rtoLocation };
  }

  if (stateName !== 'Unknown State / Union Territory') {
    return { stateName, rtoLocation: `District RTO Code #${cleanDistrict} (${stateName})` };
  }

  return { stateName, rtoLocation: 'Unknown RTO Division' };
}
