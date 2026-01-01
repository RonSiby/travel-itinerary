export interface Itinerary {
  id: number;
  country: string;
  place: string;
  food: string;
  activities: string[];
  hotel: string;
  nights: number;
  flightCharges: number;
  totalCost: number;
}
