export interface Tour {
  id: string;
  title: string;
  location: string;
  category: "island-hopping" | "diving" | "hiking" | "wildlife" | "cultural";
  duration: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  highlights: string[];
  itinerary: { time: string; activity: string }[];
  includes: string[];
  excludes: string[];
  maxGroup: number;
}

export interface Destination {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
  category: string;
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  tourId: string;
  date: string;
  groupSize: number;
  message: string;
}
