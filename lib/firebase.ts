import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  increment,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();

// Authentication functions
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    await createOrUpdateUserProfile(result.user);
    return { user: result.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    await updateLastLogin(result.user.uid);
    return { user: result.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    await createOrUpdateUserProfile(result.user, displayName);
    return { user: result.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true, error: null };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const logOut = async () => {
  try {
    await signOut(auth);
    return { success: true, error: null };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// User profile functions
export const createOrUpdateUserProfile = async (user: User, displayName?: string) => {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: displayName || user.displayName || 'Learner',
      photoURL: user.photoURL,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
      xp: 0,
      level: 1,
      streak: 0,
      longestStreak: 0,
      lastPracticeDate: null,
      hearts: 5,
      gems: 100,
      isPremium: false,
      premiumTier: null,
      languages: [],
      achievements: [],
      dailyGoal: 20,
      notificationsEnabled: true,
    });
  } else {
    await updateDoc(userRef, {
      lastLogin: serverTimestamp(),
    });
  }
};

export const updateLastLogin = async (uid: string) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    lastLogin: serverTimestamp(),
  });
};

export const getUserProfile = async (uid: string) => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  return userSnap.exists() ? userSnap.data() : null;
};

export const addXP = async (uid: string, amount: number) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    xp: increment(amount),
  });
};

export const updateStreak = async (uid: string) => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const data = userSnap.data();
    const lastPractice = data.lastPracticeDate?.toDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!lastPractice) {
      await updateDoc(userRef, {
        streak: 1,
        lastPracticeDate: serverTimestamp(),
      });
    } else {
      const lastDate = new Date(lastPractice);
      lastDate.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        const newStreak = data.streak + 1;
        await updateDoc(userRef, {
          streak: newStreak,
          longestStreak: Math.max(newStreak, data.longestStreak),
          lastPracticeDate: serverTimestamp(),
        });
      } else if (diffDays > 1) {
        await updateDoc(userRef, {
          streak: 1,
          lastPracticeDate: serverTimestamp(),
        });
      }
    }
  }
};

// Language progress functions
export const startLanguage = async (uid: string, languageCode: string) => {
  const progressRef = doc(db, 'users', uid, 'languages', languageCode);
  await setDoc(progressRef, {
    languageCode,
    startedAt: serverTimestamp(),
    currentUnit: 1,
    currentLevel: 1,
    lessonsCompleted: 0,
    wordsLearned: 0,
    totalXP: 0,
    lastPractice: serverTimestamp(),
  });
};

export const getLanguageProgress = async (uid: string, languageCode: string) => {
  const progressRef = doc(db, 'users', uid, 'languages', languageCode);
  const progressSnap = await getDoc(progressRef);
  return progressSnap.exists() ? progressSnap.data() : null;
};

// Leaderboard functions
export const getLeaderboard = async (limitCount: number = 50) => {
  const usersRef = collection(db, 'users');
  const q = query(usersRef, orderBy('xp', 'desc'), limit(limitCount));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc, index) => ({
    rank: index + 1,
    ...doc.data(),
  }));
};

// Auth state observer
export const onAuthChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Subscription tiers
export const SUBSCRIPTION_TIERS = {
  FREE: {
    name: 'Free',
    price: 0,
    priceYearly: 0,
    features: [
      '5 hearts per day',
      'Basic lessons',
      'Limited practice',
      'Ads supported',
    ],
  },
  PLUS: {
    name: 'Plus',
    price: 6.99,
    priceYearly: 59.99,
    features: [
      'Unlimited hearts',
      'No ads',
      'Offline lessons',
      'Progress quizzes',
      'Streak repair',
    ],
  },
  PREMIUM: {
    name: 'Premium',
    price: 12.99,
    priceYearly: 99.99,
    features: [
      'Everything in Plus',
      'AI conversation partner',
      'Live tutoring sessions',
      'Personalized learning path',
      'Priority support',
      'Early access to new features',
    ],
  },
  FAMILY: {
    name: 'Family',
    price: 19.99,
    priceYearly: 149.99,
    features: [
      'Everything in Premium',
      'Up to 6 family members',
      'Family leaderboard',
      'Parental controls',
      'Progress reports',
    ],
  },
};

// Languages available
export const LANGUAGES = [
  { code: 'es', name: 'Spanish', flag: '🇪🇸', speakers: '500M+', difficulty: 'Easy' },
  { code: 'fr', name: 'French', flag: '🇫🇷', speakers: '280M+', difficulty: 'Easy' },
  { code: 'de', name: 'German', flag: '🇩🇪', speakers: '130M+', difficulty: 'Medium' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', speakers: '125M+', difficulty: 'Hard' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳', speakers: '1.1B+', difficulty: 'Hard' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', speakers: '80M+', difficulty: 'Hard' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', speakers: '65M+', difficulty: 'Easy' },
  { code: 'pt', name: 'Portuguese', flag: '🇧🇷', speakers: '260M+', difficulty: 'Easy' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺', speakers: '255M+', difficulty: 'Hard' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦', speakers: '420M+', difficulty: 'Hard' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳', speakers: '600M+', difficulty: 'Medium' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱', speakers: '25M+', difficulty: 'Medium' },
  { code: 'sv', name: 'Swedish', flag: '🇸🇪', speakers: '10M+', difficulty: 'Medium' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷', speakers: '80M+', difficulty: 'Medium' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱', speakers: '45M+', difficulty: 'Hard' },
];

// Achievement definitions
export const ACHIEVEMENTS = [
  { id: 'first_lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', xp: 10 },
  { id: 'week_streak', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', xp: 50 },
  { id: 'month_streak', name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: '⭐', xp: 200 },
  { id: 'perfect_lesson', name: 'Perfectionist', description: 'Complete a lesson with no mistakes', icon: '💎', xp: 25 },
  { id: 'vocabulary_100', name: 'Word Collector', description: 'Learn 100 words', icon: '📚', xp: 100 },
  { id: 'vocabulary_500', name: 'Lexicon Legend', description: 'Learn 500 words', icon: '🏆', xp: 500 },
  { id: 'level_5', name: 'Rising Star', description: 'Reach level 5', icon: '🌟', xp: 75 },
  { id: 'level_10', name: 'Language Explorer', description: 'Reach level 10', icon: '🚀', xp: 150 },
  { id: 'multilingual', name: 'Polyglot', description: 'Start learning 3 languages', icon: '🌍', xp: 100 },
  { id: 'night_owl', name: 'Night Owl', description: 'Practice after midnight', icon: '🦉', xp: 15 },
  { id: 'early_bird', name: 'Early Bird', description: 'Practice before 6 AM', icon: '🐦', xp: 15 },
  { id: 'social', name: 'Social Butterfly', description: 'Add 5 friends', icon: '🦋', xp: 30 },
];
