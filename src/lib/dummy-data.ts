import type { Property } from './types';

export const dummyProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'Cozy Self-Contained Near Main Gate',
    description: 'A beautiful and cozy self-contained apartment perfect for students who value privacy. Comes with a kitchenette and a modern bathroom.',
    price: 150000,
    location: 'Harmony Estate',
    distanceToCampus: 1.2,
    rooms: 1,
    type: 'self-contain',
    genderPreference: 'any',
    availability: 'available',
    verified: true,
    images: ['https://picsum.photos/seed/prop1-1/600/400', 'https://picsum.photos/seed/prop1-2/600/400', 'https://picsum.photos/seed/prop1-3/600/400'],
    imageHints: ['modern apartment', 'clean kitchen', 'tidy bathroom'],
    agent: {
      name: 'Bisi Alawiye',
      email: 'bisi.alawiye@ycampus.com',
      rating: 4.8,
      avatarUrl: 'https://picsum.photos/seed/agent1/100/100'
    }
  },
  {
    id: 'prop-2',
    title: 'Spacious Single Room in a Quiet Lodge',
    description: 'Enjoy peace and quiet in this spacious single room. The lodge has a shared kitchen and a common room for relaxation.',
    price: 95000,
    location: 'Offa Garage',
    distanceToCampus: 2.5,
    rooms: 1,
    type: 'single room',
    genderPreference: 'female',
    availability: 'available',
    verified: true,
    images: ['https://picsum.photos/seed/prop2-1/600/400', 'https://picsum.photos/seed/prop2-2/600/400'],
    imageHints: ['bright room', 'student lounge'],
    agent: {
      name: 'Tunde Bakare',
      email: 'tunde.bakare@ycampus.com',
      rating: 4.5,
      avatarUrl: 'https://picsum.photos/seed/agent2/100/100'
    }
  },
  {
    id: 'prop-3',
    title: 'Premium Shared Room for Two',
    description: 'Share a beautifully furnished room with one other person. This option is great for students on a budget who still want comfort.',
    price: 70000,
    location: 'Student Village',
    distanceToCampus: 0.8,
    rooms: 2,
    type: 'shared',
    genderPreference: 'male',
    availability: 'booked',
    verified: true,
    images: ['https://picsum.photos/seed/prop3-1/600/400'],
    imageHints: ['bunk beds'],
    agent: {
      name: 'Funke Adewale',
      email: 'funke.adewale@ycampus.com',
      rating: 4.9,
      avatarUrl: 'https://picsum.photos/seed/agent3/100/100'
    },
    reviews: [
      {
        id: 'rev-1',
        name: 'David Adeleke',
        avatarUrl: 'https://picsum.photos/seed/rev1/100/100',
        rating: 4,
        comment: "Great value for the money. The room was exactly as described and Funke was a very responsive agent. The only downside is the shared bathroom can get busy in the mornings.",
        date: '3 months ago'
      },
      {
        id: 'rev-2',
        name: 'Samuel Ojo',
        avatarUrl: 'https://picsum.photos/seed/rev2/100/100',
        rating: 5,
        comment: "Perfect location, can't be closer to campus. My roommate was cool and we got along well. Highly recommend for any first-year student.",
        date: '1 year ago'
      }
    ]
  },
  {
    id: 'prop-4',
    title: 'Affordable & Clean Single Room',
    description: 'A no-frills, clean single room perfect for the focused student. Located in a secure and well-maintained building.',
    price: 80000,
    location: 'Oke-Odo',
    distanceToCampus: 3.1,
    rooms: 1,
    type: 'single room',
    genderPreference: 'any',
    availability: 'available',
    verified: false,
    images: ['https://picsum.photos/seed/prop4-1/600/400'],
    imageHints: ['simple bedroom'],
    agent: {
      name: 'Tunde Bakare',
      email: 'tunde.bakare@ycampus.com',
      rating: 4.5,
      avatarUrl: 'https://picsum.photos/seed/agent2/100/100'
    }
  },
  {
    id: 'prop-5',
    title: 'Modern Self-Contained Studio',
    description: 'Live in style in this brand new studio apartment. Features a modern design, stable electricity, and running water.',
    price: 200000,
    location: 'GRA',
    distanceToCampus: 4.0,
    rooms: 1,
    type: 'self-contain',
    genderPreference: 'any',
    availability: 'rented',
    verified: true,
    images: ['https://picsum.photos/seed/prop5-1/600/400'],
    imageHints: ['studio apartment'],
    agent: {
      name: 'Bisi Alawiye',
      email: 'bisi.alawiye@ycampus.com',
      rating: 4.8,
      avatarUrl: 'https://picsum.photos/seed/agent1/100/100'
    },
    reviews: [
      {
        id: 'rev-3',
        name: 'Anita Okoye',
        avatarUrl: 'https://picsum.photos/seed/rev3/100/100',
        rating: 5,
        comment: "Best place I've stayed in my 4 years. The agent's description was spot on. Constant power and water, which is a luxury. Worth every penny.",
        date: '8 months ago'
      }
    ]
  },
  {
    id: 'prop-6',
    title: 'Balcony Room in a Serene Lodge',
    description: 'Get a room with a personal balcony, offering great views and fresh air. The lodge is known for its serenity and cleanliness.',
    price: 120000,
    location: 'Iyana-Paa',
    distanceToCampus: 2.0,
    rooms: 1,
    type: 'single room',
    genderPreference: 'female',
    availability: 'available',
    verified: true,
    images: ['https://picsum.photos/seed/prop6-1/600/400'],
    imageHints: ['apartment balcony'],
    agent: {
      name: 'Funke Adewale',
      email: 'funke.adewale@ycampus.com',
      rating: 4.9,
      avatarUrl: 'https://picsum.photos/seed/agent3/100/100'
    }
  }
];
