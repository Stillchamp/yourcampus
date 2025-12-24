
export type Review = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  comment: string;
  date: string;
};

export type Property = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  distanceToCampus: number; // in km
  rooms: number;
  type: 'self-contain' | 'single room' | 'shared';
  genderPreference: 'any' | 'male' | 'female';
  availability: 'available' | 'booked' | 'rented';
  verified: boolean;
  images: string[];
  imageHints: string[];
  agent: {
    name: string;
    email: string;
    rating: number;
    avatarUrl: string;
  };
  reviews?: Review[];
};

export type RoommateProfile = {
  name: string;
  profile: string;
  compatibilityScore: number;
};
