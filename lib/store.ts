import { create } from 'zustand';
import { User } from 'firebase/auth';

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  hearts: number;
  gems: number;
  isPremium: boolean;
  premiumTier: string | null;
  dailyGoal: number;
  languages: string[];
  achievements: string[];
}

interface AppState {
  user: User | null;
  profile: UserProfile | null;
  selectedLanguage: string | null;
  isLoading: boolean;
  showAuthModal: boolean;
  authMode: 'login' | 'signup';
  currentLesson: any | null;
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setSelectedLanguage: (language: string | null) => void;
  setLoading: (loading: boolean) => void;
  setShowAuthModal: (show: boolean) => void;
  setAuthMode: (mode: 'login' | 'signup') => void;
  setCurrentLesson: (lesson: any | null) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  profile: null,
  selectedLanguage: null,
  isLoading: true,
  showAuthModal: false,
  authMode: 'login',
  currentLesson: null,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setSelectedLanguage: (language) => set({ selectedLanguage: language }),
  setLoading: (loading) => set({ isLoading: loading }),
  setShowAuthModal: (show) => set({ showAuthModal: show }),
  setAuthMode: (mode) => set({ authMode: mode }),
  setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
}));

// Sample lesson data structure
export const SAMPLE_LESSONS = {
  es: {
    unit1: {
      name: 'Basics 1',
      description: 'Learn greetings and basic phrases',
      icon: '👋',
      lessons: [
        {
          id: 'es-1-1',
          name: 'Greetings',
          type: 'vocabulary',
          xp: 10,
          words: [
            { word: 'Hola', translation: 'Hello', audio: '/audio/es/hola.mp3' },
            { word: 'Buenos días', translation: 'Good morning', audio: '/audio/es/buenos-dias.mp3' },
            { word: 'Buenas noches', translation: 'Good night', audio: '/audio/es/buenas-noches.mp3' },
            { word: 'Adiós', translation: 'Goodbye', audio: '/audio/es/adios.mp3' },
          ],
        },
        {
          id: 'es-1-2',
          name: 'Introductions',
          type: 'vocabulary',
          xp: 10,
          words: [
            { word: 'Me llamo', translation: 'My name is', audio: '/audio/es/me-llamo.mp3' },
            { word: '¿Cómo te llamas?', translation: 'What is your name?', audio: '/audio/es/como-te-llamas.mp3' },
            { word: 'Mucho gusto', translation: 'Nice to meet you', audio: '/audio/es/mucho-gusto.mp3' },
          ],
        },
        {
          id: 'es-1-3',
          name: 'Basic Grammar',
          type: 'grammar',
          xp: 15,
          content: 'Learn about Spanish articles: el, la, los, las',
        },
      ],
    },
    unit2: {
      name: 'Family',
      description: 'Learn family member vocabulary',
      icon: '👨‍👩‍👧‍👦',
      lessons: [
        {
          id: 'es-2-1',
          name: 'Parents',
          type: 'vocabulary',
          xp: 10,
          words: [
            { word: 'Madre', translation: 'Mother', audio: '/audio/es/madre.mp3' },
            { word: 'Padre', translation: 'Father', audio: '/audio/es/padre.mp3' },
            { word: 'Padres', translation: 'Parents', audio: '/audio/es/padres.mp3' },
          ],
        },
        {
          id: 'es-2-2',
          name: 'Siblings',
          type: 'vocabulary',
          xp: 10,
          words: [
            { word: 'Hermano', translation: 'Brother', audio: '/audio/es/hermano.mp3' },
            { word: 'Hermana', translation: 'Sister', audio: '/audio/es/hermana.mp3' },
          ],
        },
      ],
    },
  },
};

// Flashcard spaced repetition intervals (in hours)
export const SPACED_REPETITION_INTERVALS = [1, 6, 24, 72, 168, 336, 720];

// Daily challenges
export const DAILY_CHALLENGES = [
  { id: 'xp_50', name: 'Earn 50 XP', target: 50, reward: 10, type: 'xp' },
  { id: 'lessons_3', name: 'Complete 3 lessons', target: 3, reward: 15, type: 'lessons' },
  { id: 'perfect_1', name: 'Get 1 perfect lesson', target: 1, reward: 20, type: 'perfect' },
  { id: 'practice_20', name: 'Practice for 20 minutes', target: 20, reward: 25, type: 'time' },
];

// Stories for reading practice
export const STORIES = {
  es: [
    {
      id: 'es-story-1',
      title: 'El Gato Negro',
      level: 'Beginner',
      duration: '3 min',
      thumbnail: '🐱',
      preview: 'Un día, María encontró un gato negro...',
    },
    {
      id: 'es-story-2',
      title: 'Viaje a Barcelona',
      level: 'Intermediate',
      duration: '5 min',
      thumbnail: '🏛️',
      preview: 'Pedro siempre soñaba con visitar Barcelona...',
    },
  ],
};

// Podcast episodes
export const PODCASTS = {
  es: [
    {
      id: 'es-pod-1',
      title: 'Coffee Break Spanish',
      episode: 'Episode 1: First Conversations',
      duration: '15 min',
      level: 'Beginner',
    },
    {
      id: 'es-pod-2',
      title: 'News in Slow Spanish',
      episode: 'Weekly News Update',
      duration: '20 min',
      level: 'Intermediate',
    },
  ],
};
