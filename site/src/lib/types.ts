export type Stage = 'booked' | 'pickup' | 'inspection' | 'claim' | 'repair' | 'qc' | 'ready' | 'delivered';

export type ServiceId =
  | 'periodic'
  | 'repairs'
  | 'bodyshop'
  | 'insurance'
  | 'alignment'
  | 'polishing'
  | 'tyres'
  | 'pickup';

export type Fuel = 'Petrol' | 'Diesel' | 'CNG' | 'EV';

export interface EstimateItem {
  label: string;
  amount: number;
  status: 'needed' | 'soon' | 'ok';
  /** Paid by the insurer (cashless claim) */
  covered?: boolean;
}

export interface WaMessage {
  id: string;
  at: string; // ISO
  from: 'qmc' | 'customer';
  template?: string; // WhatsApp template name (business-initiated messages)
  text: string;
  buttons?: string[];
}

export interface Job {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; whatsappOptIn: boolean };
  car: { make: string; model: string; fuel: Fuel; reg?: string };
  services: ServiceId[];
  symptoms: string[];
  notes?: string;
  pickup: {
    date: string; // yyyy-mm-dd
    slot: string;
    area: string;
    address: string;
    landmark?: string;
    dropSame: boolean;
    dropAddress?: string;
  };
  insurance?: { insurer: string };
  stage: Stage;
  history: { stage: Stage; at: string }[];
  estimate?: { items: EstimateItem[]; approved: boolean; approvedAt?: string };
  eta?: string; // ISO
  messages: WaMessage[];
  seeded?: boolean;
}

export interface NewJobInput {
  customer: Job['customer'];
  car: Job['car'];
  services: ServiceId[];
  symptoms: string[];
  notes?: string;
  pickup: Job['pickup'];
  insurance?: Job['insurance'];
}
