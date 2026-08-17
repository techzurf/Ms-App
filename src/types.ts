export type Tab = 'home' | 'trips' | 'explore' | 'membership' | 'account';

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'completed';
  image: string;
  flight: boolean;
  hotel: boolean;
  visa: boolean;
}
