export interface CatBreed {
  id: string;
  name: string;
  origin: string;
  originFlag: string;
  lifespan: string;
  weight: string;
  size: 'Small' | 'Medium' | 'Large' | 'Extra Large';
  coatType: 'Short' | 'Medium' | 'Long' | 'Hairless';
  coatPatterns: string[];
  temperament: string[];
  activityLevel: number; // 1-5
  intelligence: number; // 1-5
  affection: number; // 1-5
  groomingNeed: number; // 1-5
  vocalness: number; // 1-5
  shedding: number; // 1-5
  childFriendly: number; // 1-5
  dogFriendly: number; // 1-5
  description: string;
  history: string;
  careTips: string[];
  healthTips: string[];
  funFacts: string[];
  coverImage: string;
  gallery: string[];
  hypoallergenic: boolean;
  popularRank: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  image?: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  category: 'Breed Identification' | 'Personality & Traits' | 'Origins & History' | 'Care & Health';
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface MatchmakerInput {
  livingSpace: 'apartment' | 'house' | 'house_yard';
  activityLevel: 'relaxed' | 'moderate' | 'high';
  groomingTime: 'minimal' | 'weekly' | 'daily';
  noiseTolerance: 'quiet' | 'moderate' | 'chatty_ok';
  hasChildrenOrPets: boolean;
  hypoallergenicNeeded: boolean;
  firstTimeOwner: boolean;
}

export interface BreedMatchResult {
  breedId: string;
  matchPercentage: number;
  reasons: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  breedId: string;
  breedName: string;
  category: 'Fluffy Giants' | 'Sleek & Elegant' | 'Exotic & Unique' | 'Playful Kittens' | 'Cute & Cozy';
  photographer?: string;
}
