
export interface ChatMessage {
  role: 'user' | 'model';
  content: string | TravelPlanData;
}

export interface ItineraryItem {
  day: number | string;
  morning: string;
  afternoon: string;
  evening: string;
}

export interface Accommodation {
  type: string;
  pros: string[];
  cons: string[];
}

export interface TravelOption {
  title: 'Budget' | 'Balanced' | 'Comfort';
  summary: string;
  totalCost: string;
  perPersonPerDayCost: string;
  travelPlan: string;
  itinerary: ItineraryItem[];
  accommodation: Accommodation;
  localTransport: string;
  packingList: string[];
  medicalChecklist: string[];
}

export interface TravelPlanData {
  confirmation: string;
  options: TravelOption[];
}
