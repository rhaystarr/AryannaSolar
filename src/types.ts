export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export type TimeOfDay = 'sunrise' | 'midday' | 'evening' | 'night' | 'grid_outage';

export interface GridSimulationState {
  timeOfDay: TimeOfDay;
  label: string;
  panelOutput: number;      // in kW
  homeConsumption: number;  // in kW
  batteryFlow: number;      // in kW (positive means charging, negative discharging)
  gridFlow: number;         // in kW (positive means exporting, negative importing)
  batteryLevel: number;     // charge state %
  description: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    value: string;
    label: string;
    score: number;
    description: string;
  }[];
}

export interface ConsultationQuote {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  monthlyBill: number;
  sunlightExposure: string;
  homeType: string;
  status: 'pending' | 'reviewing' | 'assessment_ready' | 'scheduled';
  createdAt: string;
  appointmentDate?: string;
  appointmentTime?: string;
}

export interface SolarProduct {
  id: string;
  name: string;
  type: 'panel' | 'inverter' | 'battery';
  manufacturer: string;
  ratingValue: string;
  efficiency?: string;
  capacity?: string;
  warranty: string;
  description: string;
  features: string[];
}
