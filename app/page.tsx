'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Heart,
  Gem,
  Trophy,
  Target,
  BookOpen,
  Headphones,
  Mic,
  MessageSquare,
  Star,
  Crown,
  Zap,
  Calendar,
  Users,
  TrendingUp,
  Award,
  Play,
  Lock,
  Check,
  ChevronRight,
  Globe,
  Sparkles,
  Volume2,
  X,
  Mail,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  logOut,
  onAuthChange,
  getUserProfile,
  LANGUAGES,
  ACHIEVEMENTS,
  SUBSCRIPTION_TIERS,
} from '@/lib/firebase';
import { useStore, SAMPLE_LESSONS, STORIES, PODCASTS, DAILY_CHALLENGES } from '@/lib/store';

// Hero Section Component
const HeroSection = () => {
  const { setShowAuthModal, setAuthMode } = useStore();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Floating language flags */}
      <div className="absolute inset-0 pointer-events-none">
        {['🇪🇸', '🇫🇷', '🇩🇪', '🇯🇵', '🇨🇳', '🇰🇷', '🇮🇹', '🇧🇷'].map((flag, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.3, 0.7, 0.3],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            style={{
              top: `${15 + (i * 10) % 70}%`,
              left: `${5 + (i * 12) % 90}%`,
            }}
          >
            {flag}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Globe className="w-8 h-8 text-green-400" />
            <span className="text-xl font-bold gradient-text">LinguaLearn</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="gradient-text">Master Any Language</span>
            <br />
            <span className="text-white">in Just 15 Minutes a Day</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join 50+ million learners worldwide. Learn Spanish, French, German, Japanese,
            and 12 more languages with our AI-powered, gamified learning experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
              className="btn-primary text-lg px-8 py-4"
            >
              Start Learning Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
              className="btn-secondary text-lg px-8 py-4"
            >
              I Already Have an Account
            </motion.button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '50M+', label: 'Active Learners' },
              { value: '15+', label: 'Languages' },
              { value: '4.8', label: 'App Store Rating' },
              { value: '500M+', label: 'Lessons Completed' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-card p-4"
              >
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Auth Modal Component
const AuthModal = () => {
  const { showAuthModal, setShowAuthModal, authMode, setAuthMode, setUser, setProfile } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError('');
    const { user, error } = await signInWithGoogle();
    if (error) {
      setError(error);
    } else if (user) {
      const profile = await getUserProfile(user.uid);
      setUser(user);
      setProfile(profile as any);
      setShowAuthModal(false);
    }
    setLoading(false);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (authMode === 'signup') {
      const { user, error } = await signUpWithEmail(email, password, displayName);
      if (error) {
        setError(error);
      } else if (user) {
        const profile = await getUserProfile(user.uid);
        setUser(user);
        setProfile(profile as any);
        setShowAuthModal(false);
      }
    } else {
      const { user, error } = await signInWithEmail(email, password);
      if (error) {
        setError(error);
      } else if (user) {
        const profile = await getUserProfile(user.uid);
        setUser(user);
        setProfile(profile as any);
        setShowAuthModal(false);
      }
    }
    setLoading(false);
  };

  if (!showAuthModal) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-overlay"
        onClick={() => setShowAuthModal(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-card p-8 w-full max-w-md mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {authMode === 'login' ? 'Welcome Back!' : 'Create Account'}
            </h2>
            <button
              onClick={() => setShowAuthModal(false)}
              className="text-gray-400 hover:text-white transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {authMode === 'signup' && (
              <div>
                <label className="block text-sm text-gray-400 mb-2">Display Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="input-field"
                  placeholder="Your name"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-12"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-12 pr-12"
                  placeholder="********"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {authMode === 'login' ? 'Sign In' : 'Create Account'}
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-transparent text-gray-400">or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 font-semibold py-3 px-4 rounded-xl hover:bg-gray-100 transition"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-gray-400 mt-6">
            {authMode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
              className="text-green-400 hover:text-green-300 ml-2 font-semibold"
            >
              {authMode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Language Selection Component
const LanguageSelection = () => {
  const { selectedLanguage, setSelectedLanguage } = useStore();

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Choose Your Language</h2>
          <p className="text-gray-400 text-lg">Start your journey with any of our 15+ languages</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {LANGUAGES.map((lang, i) => (
            <motion.div
              key={lang.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`language-card glass-card glass-card-hover p-4 cursor-pointer ${
                selectedLanguage === lang.code ? 'ring-2 ring-green-400' : ''
              }`}
            >
              <div className="text-4xl mb-3">{lang.flag}</div>
              <h3 className="font-bold text-lg mb-1">{lang.name}</h3>
              <p className="text-gray-400 text-xs">{lang.speakers} speakers</p>
              <span className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                lang.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                lang.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {lang.difficulty}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Structured Lessons',
      description: 'Learn with bite-sized lessons organized into units and levels',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Flashcard System',
      description: 'Master vocabulary with spaced repetition algorithms',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Volume2 className="w-8 h-8" />,
      title: 'Audio Pronunciation',
      description: 'Learn correct pronunciation with native speaker audio',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: 'Speaking Practice',
      description: 'Improve speaking skills with voice recognition',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'Listening Exercises',
      description: 'Train your ear with diverse listening comprehension tasks',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'AI Conversations',
      description: 'Practice real conversations with our AI language partner',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Learn the Fun Way</h2>
          <p className="text-gray-400 text-lg">Everything you need to become fluent</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Gamification Section
const GamificationSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Stay Motivated</h2>
          <p className="text-gray-400 text-lg">Game-like features keep you coming back</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* XP & Levels */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-6 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
              <Zap className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">XP Points</h3>
            <p className="text-gray-400 text-sm">Earn XP for every lesson and level up</p>
            <div className="mt-4 text-3xl font-bold gradient-text">+10 XP</div>
          </motion.div>

          {/* Streaks */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center streak-fire">
              <Flame className="w-10 h-10 text-white animate-bounce-slow" />
            </div>
            <h3 className="text-xl font-bold mb-2">Daily Streaks</h3>
            <p className="text-gray-400 text-sm">Build habits with daily practice streaks</p>
            <div className="mt-4 text-3xl font-bold text-orange-400">7 Days</div>
          </motion.div>

          {/* Leaderboards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Leaderboards</h3>
            <p className="text-gray-400 text-sm">Compete with friends and global learners</p>
            <div className="mt-4 text-3xl font-bold gradient-text-gold">#1</div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Achievements</h3>
            <p className="text-gray-400 text-sm">Unlock badges for your accomplishments</p>
            <div className="mt-4 flex justify-center gap-1">
              {['🎯', '🔥', '⭐'].map((emoji, i) => (
                <span key={i} className="text-2xl">{emoji}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Learning Path Preview
const LearningPathPreview = () => {
  const lessons = [
    { id: 1, icon: '👋', name: 'Greetings', status: 'completed' },
    { id: 2, icon: '👨‍👩‍👧', name: 'Family', status: 'completed' },
    { id: 3, icon: '🍎', name: 'Food', status: 'current' },
    { id: 4, icon: '🏠', name: 'Home', status: 'locked' },
    { id: 5, icon: '🛒', name: 'Shopping', status: 'locked' },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Your Learning Journey</h2>
          <p className="text-gray-400 text-lg">Progress through structured units and levels</p>
        </motion.div>

        <div className="flex flex-col items-center">
          {lessons.map((lesson, i) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 mb-4"
            >
              {i > 0 && (
                <div className="absolute h-12 w-1 bg-gradient-to-b from-green-500 to-transparent -mt-16" />
              )}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`lesson-node ${lesson.status}`}
              >
                {lesson.status === 'locked' ? (
                  <Lock className="w-6 h-6 text-gray-500" />
                ) : lesson.status === 'completed' ? (
                  <Check className="w-6 h-6 text-white" />
                ) : (
                  <span className="text-2xl">{lesson.icon}</span>
                )}
              </motion.div>
              <div className="text-left">
                <h4 className="font-bold">{lesson.name}</h4>
                <p className="text-sm text-gray-400">
                  {lesson.status === 'completed' ? 'Completed' :
                   lesson.status === 'current' ? 'In Progress' : 'Locked'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Stories & Podcasts Preview
const ContentPreview = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Stories */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-green-400" />
              Interactive Stories
            </h3>
            <div className="space-y-4">
              {STORIES.es.map((story, i) => (
                <motion.div
                  key={story.id}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card glass-card-hover p-4 flex items-center gap-4 cursor-pointer"
                >
                  <div className="text-4xl">{story.thumbnail}</div>
                  <div className="flex-1">
                    <h4 className="font-bold">{story.title}</h4>
                    <p className="text-gray-400 text-sm">{story.level} - {story.duration}</p>
                    <p className="text-gray-500 text-xs mt-1">{story.preview}</p>
                  </div>
                  <Play className="w-8 h-8 text-green-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Podcasts */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Headphones className="w-6 h-6 text-purple-400" />
              Podcasts
            </h3>
            <div className="space-y-4">
              {PODCASTS.es.map((podcast, i) => (
                <motion.div
                  key={podcast.id}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card glass-card-hover p-4 flex items-center gap-4 cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{podcast.title}</h4>
                    <p className="text-gray-400 text-sm">{podcast.episode}</p>
                    <p className="text-gray-500 text-xs">{podcast.level} - {podcast.duration}</p>
                  </div>
                  <Play className="w-8 h-8 text-purple-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
          <p className="text-gray-400 text-lg mb-8">Start free, upgrade when you're ready</p>

          <div className="inline-flex bg-gray-800/50 p-1 rounded-xl">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg transition ${
                billingCycle === 'monthly' ? 'bg-green-500 text-white' : 'text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg transition flex items-center gap-2 ${
                billingCycle === 'yearly' ? 'bg-green-500 text-white' : 'text-gray-400'
              }`}
            >
              Yearly
              <span className="text-xs bg-yellow-500 text-black px-2 py-0.5 rounded-full">Save 30%</span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(SUBSCRIPTION_TIERS).map(([key, tier], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-6 relative ${
                key === 'PREMIUM' ? 'ring-2 ring-yellow-500' : ''
              }`}
            >
              {key === 'PREMIUM' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold">
                  {tier.price === 0 ? (
                    'Free'
                  ) : (
                    <>
                      ${billingCycle === 'yearly' && tier.priceYearly
                        ? (tier.priceYearly / 12).toFixed(2)
                        : tier.price}
                      <span className="text-lg text-gray-400">/mo</span>
                    </>
                  )}
                </div>
                {billingCycle === 'yearly' && tier.priceYearly && (
                  <p className="text-sm text-gray-400">
                    ${tier.priceYearly}/year
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-bold transition ${
                key === 'FREE'
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : key === 'PREMIUM'
                  ? 'btn-gold'
                  : 'btn-primary'
              }`}>
                {key === 'FREE' ? 'Get Started' : 'Subscribe'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Achievement Showcase
const AchievementShowcase = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Collect Achievements</h2>
          <p className="text-gray-400 text-lg">Unlock badges as you progress</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {ACHIEVEMENTS.slice(0, 12).map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex flex-col items-center text-center"
            >
              <div className={`achievement-badge ${i > 5 ? 'locked' : ''}`}>
                <span className="text-4xl">{achievement.icon}</span>
              </div>
              <h4 className="font-bold text-sm mt-2">{achievement.name}</h4>
              <p className="text-gray-500 text-xs">{achievement.xp} XP</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-16 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-8 h-8 text-green-400" />
              <span className="text-xl font-bold">LinguaLearn</span>
            </div>
            <p className="text-gray-400 text-sm">
              Making language learning accessible, fun, and effective for everyone.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Languages</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">For Schools</a></li>
              <li><a href="#" className="hover:text-white transition">For Business</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm">
          <p>© 2024 LinguaLearn. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main Dashboard (shown when logged in)
const Dashboard = () => {
  const { user, profile, setUser, setProfile } = useStore();

  const handleLogout = async () => {
    await logOut();
    setUser(null);
    setProfile(null);
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 glass-card mx-4 mt-4 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-8 h-8 text-green-400" />
          <span className="font-bold text-lg hidden sm:block">LinguaLearn</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Streak */}
          <div className="flex items-center gap-1 text-orange-400">
            <Flame className="w-5 h-5" />
            <span className="font-bold">{profile?.streak || 0}</span>
          </div>

          {/* Gems */}
          <div className="flex items-center gap-1 text-cyan-400">
            <Gem className="w-5 h-5" />
            <span className="font-bold">{profile?.gems || 0}</span>
          </div>

          {/* Hearts */}
          <div className="flex items-center gap-1 text-red-400">
            <Heart className="w-5 h-5 fill-current" />
            <span className="font-bold">{profile?.hearts || 5}</span>
          </div>

          {/* XP */}
          <div className="hidden sm:flex items-center gap-1 text-yellow-400">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-bold">{profile?.xp || 0} XP</span>
          </div>

          {/* Profile */}
          <div className="relative group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center cursor-pointer">
              {profile?.displayName?.[0] || 'U'}
            </div>
            <div className="absolute right-0 top-full mt-2 w-48 glass-card p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/20 rounded-lg transition"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {profile?.displayName || 'Learner'}!
          </h1>
          <p className="text-gray-400">Continue your learning journey</p>
        </motion.div>

        {/* Daily Goal Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-green-400" />
              <div>
                <h3 className="font-bold">Daily Goal</h3>
                <p className="text-sm text-gray-400">0 / {profile?.dailyGoal || 20} XP</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-green-400">0%</span>
            </div>
          </div>
          <div className="progress-bar h-4">
            <div className="progress-fill" style={{ width: '0%' }} />
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: <BookOpen className="w-6 h-6" />, label: 'Learn', color: 'from-green-500 to-emerald-600' },
            { icon: <Zap className="w-6 h-6" />, label: 'Practice', color: 'from-yellow-500 to-orange-600' },
            { icon: <Mic className="w-6 h-6" />, label: 'Speaking', color: 'from-purple-500 to-pink-600' },
            { icon: <Trophy className="w-6 h-6" />, label: 'Leaderboard', color: 'from-blue-500 to-cyan-600' },
          ].map((action, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-card p-4 flex flex-col items-center gap-2 bg-gradient-to-br ${action.color} bg-opacity-20`}
            >
              {action.icon}
              <span className="font-semibold">{action.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Lesson Path */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 mb-8"
        >
          <h3 className="text-xl font-bold mb-6">Unit 1: Basics</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { icon: '👋', name: 'Greetings', status: 'current' },
              { icon: '🗣️', name: 'Phrases', status: 'locked' },
              { icon: '📝', name: 'Grammar', status: 'locked' },
              { icon: '✅', name: 'Review', status: 'locked' },
            ].map((lesson, i) => (
              <motion.div
                key={i}
                whileHover={lesson.status !== 'locked' ? { scale: 1.1 } : {}}
                className={`lesson-node ${lesson.status}`}
              >
                {lesson.status === 'locked' ? (
                  <Lock className="w-6 h-6 text-gray-500" />
                ) : (
                  <span className="text-2xl">{lesson.icon}</span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Daily Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-purple-400" />
            Daily Challenges
          </h3>
          <div className="space-y-3">
            {DAILY_CHALLENGES.map((challenge, i) => (
              <div key={challenge.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{challenge.name}</h4>
                    <p className="text-sm text-gray-400">+{challenge.reward} gems</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-gray-400">0/{challenge.target}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Mobile Navigation */}
      <nav className="mobile-nav">
        <div className="flex justify-around items-center">
          {[
            { icon: <BookOpen className="w-6 h-6" />, label: 'Learn', active: true },
            { icon: <Zap className="w-6 h-6" />, label: 'Practice' },
            { icon: <Trophy className="w-6 h-6" />, label: 'Ranks' },
            { icon: <Users className="w-6 h-6" />, label: 'Profile' },
          ].map((item, i) => (
            <button
              key={i}
              className={`flex flex-col items-center gap-1 px-4 py-2 ${
                item.active ? 'text-green-400' : 'text-gray-400'
              }`}
            >
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

// Main Page Component
export default function Home() {
  const { user, setUser, setProfile, isLoading, setLoading } = useStore();

  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const profile = await getUserProfile(firebaseUser.uid);
        setProfile(profile as any);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setProfile, setLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading your journey...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Dashboard />;
  }

  return (
    <main>
      <HeroSection />
      <LanguageSelection />
      <FeaturesSection />
      <GamificationSection />
      <LearningPathPreview />
      <ContentPreview />
      <AchievementShowcase />
      <PricingSection />
      <Footer />
      <AuthModal />
    </main>
  );
}
