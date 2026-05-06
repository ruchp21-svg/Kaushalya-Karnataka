/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Phone, 
  Plus, 
  Home, 
  User, 
  ArrowLeft, 
  Settings, 
  Share2, 
  Heart,
  MessageSquare,
  Zap,
  Droplets,
  Hammer,
  Palette,
  Wrench,
  Camera,
  Scissors,
  Car,
  Flower2,
  Sparkles,
  ShieldCheck,
  Tv,
  Users,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Service {
  id: string;
  name: string;
  price: string;
}

interface Review {
  id: string;
  by: string;
  stars: number;
  text: string;
  date: string;
}

interface Worker {
  id: string;
  name: string;
  initials: string;
  role: string;
  location: string;
  rating: number;
  reviewsCount: number;
  jobsCount: number;
  isVerified: boolean;
  services: Service[];
  photos: string[];
  reviews: Review[];
}

type Screen = 'home' | 'profile' | 'register' | 'my-profile';

// --- Mock Data ---

const GALLERY_EMOJIS = ["🛠️", "🏗️", "📐", "👷", "🏡", "🏢", "🚗", "🛵", "🧴", "🧹", "🪚", "🪠", "🎨", "🧱", "🏡", "🌆"];

const INITIAL_WORKERS: Worker[] = [
  {
    id: '1',
    name: "Raju Kumar",
    initials: "RK",
    role: "Electrician",
    location: "Hubli, Karnataka",
    rating: 4.6,
    reviewsCount: 23,
    jobsCount: 47,
    isVerified: true,
    services: [
      { id: 's1', name: "Fan Installation", price: "₹150" },
      { id: 's2', name: "Wiring Repair", price: "₹200" },
      { id: 's3', name: "Switchboard Fix", price: "₹100" },
      { id: 's4', name: "MCB Replacement", price: "Starting ₹250" }
    ],
    photos: ["💡", "🔌", "⚡"],
    reviews: [
      { id: 'r1', by: "Suma Nayak", stars: 5, text: "Very professional work. Fixed our wiring issue in 30 mins. Highly recommend!", date: "2 days ago" },
      { id: 'r2', by: "Mohan Reddy", stars: 4, text: "Good work, came on time. Price was fair as mentioned.", date: "1 week ago" }
    ]
  },
  {
    id: '2',
    name: "Lakshmi Devi",
    initials: "LD",
    role: "Plumber",
    location: "Dharwad, Karnataka",
    rating: 4.2,
    reviewsCount: 15,
    jobsCount: 29,
    isVerified: true,
    services: [
      { id: 's5', name: "Tap Repair", price: "₹80" },
      { id: 's6', name: "Pipe Leakage Fix", price: "₹150" },
      { id: 's7', name: "Toilet Repair", price: "₹200" }
    ],
    photos: ["🚿", "🪣", "🔧"],
    reviews: [
      { id: 'r3', by: "Priya Rao", stars: 4, text: "Fixed the kitchen sink pipe. Clean work, no mess left behind.", date: "3 days ago" }
    ]
  },
  {
    id: '3',
    name: "Venkat Rao",
    initials: "VR",
    role: "Carpenter",
    location: "Belagavi, Karnataka",
    rating: 4.8,
    reviewsCount: 31,
    jobsCount: 60,
    isVerified: true,
    services: [
      { id: 's11', name: "Door Repair", price: "₹120" },
      { id: 's12', name: "Cabinet Making", price: "Starting ₹800" },
      { id: 's13', name: "Window Fix", price: "₹100" }
    ],
    photos: ["🪚", "🚪", "🪑"],
    reviews: [
      { id: 'r4', by: "Anil Kumar", stars: 5, text: "Made a beautiful cabinet for our bedroom. Excellent finish!", date: "5 days ago" }
    ]
  }
];

const TRANSLATIONS = {
  en: {
    title: 'Kaushalya Karnataka',
    subtitle: 'Find expert help locally',
    searchPlaceholder: 'Search electricians, plumbers...',
    topSkills: 'Top Skills',
    nearbyExperts: 'Nearby Experts',
    found: 'found',
    rating: 'Rating',
    reviews: 'Reviews',
    jobs: 'Jobs',
    jobsDone: 'Jobs Done',
    serviceCards: 'Service Cards',
    workGallery: 'Work Gallery',
    hireMe: 'HIRE ME & REQUEST CALL',
    reviewWall: 'Review Wall',
    addExperience: 'Add Your Experience',
    leaveReview: 'LEAVE 5-STAR REVIEW',
    startBusiness: 'Start Your Service Business',
    joinPlatform: 'Join our platform and find local clients.',
    fullName: 'Full Name',
    primarySkill: 'Primary Skill',
    serviceArea: 'Service Area',
    phoneNumber: 'Phone Number',
    registerBtn: 'REGISTER AS WORKER',
    terms: 'By registering you agree to our Terms & Safety guidelines.',
    home: 'Home',
    add: 'Add',
    user: 'User',
    back: 'Back',
    all: 'All',
    electrician: 'Electrician',
    plumber: 'Plumber',
    carpenter: 'Carpenter',
    painter: 'Painter',
    mechanic: 'Mechanic',
    tailor: 'Tailor',
    barber: 'Barber',
    driver: 'Driver',
    gardener: 'Gardener',
    cleaner: 'Deep Cleaning',
    cctv: 'CCTV Technician',
    appliance: 'Appliance Repair',
    myProfile: 'My Profile',
    addPhoto: 'Add to Gallery',
    selectEmoji: 'Select an emoji for your work',
    cancel: 'Cancel',
    confirm: 'Confirm'
  },
  kn: {
    title: 'ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ',
    subtitle: 'ಸ್ಥಳೀಯ ತಜ್ಞರ ಸಹಾಯವನ್ನು ಪಡೆಯಿರಿ',
    searchPlaceholder: 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ಪ್ಲಂಬರ್ ಹುಡುಕಿ...',
    topSkills: 'ಉನ್ನತ ಕೌಶಲ್ಯಗಳು',
    nearbyExperts: 'ಹತ್ತಿರದ ತಜ್ಞರು',
    found: 'ಪತ್ತೆಯಾಗಿದೆ',
    rating: 'ರೇಟಿಂಗ್',
    reviews: 'ವಿಮರ್ಶೆಗಳು',
    jobs: 'ಕೆಲಸಗಳು',
    jobsDone: 'ಮಾಡಿದ ಕೆಲಸಗಳು',
    serviceCards: 'ಸೇವಾ ಕಾರ್ಡ್‌ಗಳು',
    workGallery: 'ಕೆಲಸದ ಗ್ಯಾಲರಿ',
    hireMe: 'ನನ್ನನ್ನು ನೇಮಿಸಿ ಮತ್ತು ಕರೆ ಮಾಡಿ',
    reviewWall: 'ವಿಮರ್ಶೆ ಗೋಡೆ',
    addExperience: 'ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
    leaveReview: '5-ಸ್ಟಾರ್ ವಿಮರ್ಶೆ ನೀಡಿ',
    startBusiness: 'ನಿಮ್ಮ ಸೇವಾ ವ್ಯಾಪಾರ ಪ್ರಾರಂಭಿಸಿ',
    joinPlatform: 'ನಮ್ಮ ವೇದಿಕೆಗೆ ಸೇರಿ ಮತ್ತು ಸ್ಥಳೀಯ ಗ್ರಾಹಕರನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    primarySkill: 'ಪ್ರಾಥಮಿಕ ಕೌಶಲ್ಯ',
    serviceArea: 'ಸೇವಾ ಪ್ರದೇಶ',
    phoneNumber: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
    registerBtn: 'ಕೆಲಸಗಾರರಾಗಿ ನೋಂದಾಯಿಸಿ',
    terms: 'ನೋಂದಾಯಿಸುವ ಮೂಲಕ ನೀವು ನಮ್ಮ ನಿಯಮಗಳು ಮತ್ತು ಸುರಕ್ಷತಾ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಒಪ್ಪುತ್ತೀರಿ.',
    home: 'ಮುಖಪುಟ',
    add: 'ಸೇರಿಸಿ',
    user: 'ಬಳಕೆದಾರ',
    back: 'ಹಿಂದೆ',
    all: 'ಎಲ್ಲಾ',
    electrician: 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್',
    plumber: 'ಪ್ಲಂಬರ್',
    carpenter: 'ಬಡಗಿ',
    painter: 'ಪೇಂಟರ್',
    mechanic: 'ಮೆಕ್ಯಾನಿಕ್',
    tailor: 'ಬಟ್ಟೆ ಹೊಲಿಯುವವರು (Tailor)',
    barber: 'ಕ್ಷೌರಿಕ (Barber)',
    driver: 'ಚಾಲಕ (Driver)',
    gardener: 'ತೋಟಗಾರ (Gardener)',
    cleaner: 'ದೀಪ್ ಕ್ಲೀನಿಂಗ್',
    cctv: 'CCTV ತಂತ್ರಜ್ಞ',
    appliance: 'ಉಪಕರಣಗಳ ದುರಸ್ತಿ',
    myProfile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    addPhoto: 'ಗ್ಯಾಲರಿಗೆ ಸೇರಿಸಿ',
    selectEmoji: 'ನಿಮ್ಮ ಕೆಲಸಕ್ಕಾಗಿ ಎಮೋಜಿಯನ್ನು ಆರಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    confirm: 'ಖಚಿತಪಡಿಸಿ'
  }
};

const CATEGORIES = [
  { name: 'all', icon: <Home className="w-4 h-4" /> },
  { name: 'electrician', icon: <Zap className="w-4 h-4" /> },
  { name: 'plumber', icon: <Droplets className="w-4 h-4" /> },
  { name: 'carpenter', icon: <Hammer className="w-4 h-4" /> },
  { name: 'painter', icon: <Palette className="w-4 h-4" /> },
  { name: 'mechanic', icon: <Wrench className="w-4 h-4" /> },
  { name: 'tailor', icon: <Scissors className="w-4 h-4" /> },
  { name: 'barber', icon: <Users className="w-4 h-4" /> },
  { name: 'driver', icon: <Car className="w-4 h-4" /> },
  { name: 'gardener', icon: <Flower2 className="w-4 h-4" /> },
  { name: 'cleaner', icon: <Sparkles className="w-4 h-4" /> },
  { name: 'cctv', icon: <ShieldCheck className="w-4 h-4" /> },
  { name: 'appliance', icon: <Tv className="w-4 h-4" /> },
];

// --- Shared Components ---

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? 'fill-orange-500 text-orange-500' : 'text-slate-200'}`}
      />
    ))}
  </div>
);

// --- Main App ---

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);
  const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [toast, setToast] = useState<string | null>(null);
  const [lang, setLang] = useState<'en' | 'kn'>('en');
  const [myWorkerId, setMyWorkerId] = useState<string | null>(null);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);

  const t = (TRANSLATIONS[lang] as any);

  const selectedWorker = useMemo(() => 
    workers.find(w => w.id === selectedWorkerId),
    [workers, selectedWorkerId]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredWorkers = useMemo(() => {
    return workers.filter(w => {
      const matchCat = filterCategory === 'all' || w.role.toLowerCase() === filterCategory;
      const matchSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        w.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        w.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [workers, filterCategory, searchQuery]);

  const handleRegister = (name: string, role: string, location: string) => {
    const id = Date.now().toString();
    const newWorker: Worker = {
      id,
      name,
      initials: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      role: role.charAt(0).toUpperCase() + role.slice(1),
      location,
      rating: 5.0,
      reviewsCount: 0,
      jobsCount: 0,
      isVerified: true,
      services: [
        { id: `s-${id}-1`, name: "Consultation", price: "Free" }
      ],
      photos: ["👋"],
      reviews: []
    };
    
    setWorkers(prev => [newWorker, ...prev]);
    setMyWorkerId(id);
    setSelectedWorkerId(id);
    setActiveScreen('profile');
    showToast("Business profile registered successfully!");
  };

  const submitReview = (workerId: string, stars: number, text: string) => {
    setWorkers(prev => prev.map(w => {
      if (w.id === workerId) {
        const newReview: Review = {
          id: Date.now().toString(),
          by: "A Customer",
          stars,
          text,
          date: "Just now"
        };
        return {
          ...w,
          reviews: [newReview, ...w.reviews],
          reviewsCount: w.reviewsCount + 1,
          rating: Number(((w.rating * w.reviewsCount + stars) / (w.reviewsCount + 1)).toFixed(1))
        };
      }
      return w;
    }));
    showToast("Review submitted! Thank you.");
  };

  const addPhoto = (emoji: string) => {
    if (!myWorkerId) return;
    setWorkers(prev => prev.map(w => {
      if (w.id === myWorkerId) {
        return { ...w, photos: [emoji, ...w.photos] };
      }
      return w;
    }));
    setShowPhotoPicker(false);
    showToast("Work photo added to your gallery");
  };

  return (
    <div className="flex justify-center min-h-screen bg-neutral-100 p-0 sm:p-6 font-sans antialiased text-m3-on-surface">
      <div className="w-full max-w-[420px] bg-m3-surface sm:rounded-[32px] sm:border-[8px] border-neutral-800 shadow-2xl relative overflow-hidden flex flex-col h-[850px]">
        {/* Android Status Bar emulator */}
        <div className="bg-m3-surface px-6 pt-3 pb-2 flex justify-between items-center text-[12px] font-medium text-m3-on-surface select-none">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <Zap className="w-3 h-3 text-m3-on-surface-variant fill-current" />
            <div className="w-4 h-3 border border-m3-on-surface-variant/50 rounded-[2px] relative flex items-center px-[1px]">
               <div className="w-[70%] h-[6px] bg-m3-on-surface-variant rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Scrollable Content Container */}
        <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col">
          <AnimatePresence mode="wait">
            {activeScreen === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col"
              >
                {/* Top App Bar */}
                <div className="px-6 py-4 flex items-center justify-between sticky top-0 bg-m3-surface/90 backdrop-blur-md z-20">
                  <div className="flex items-center gap-4">
                    <button className="p-2 -ml-2 rounded-full hover:bg-m3-surface-variant transition-colors active:scale-90">
                      <Settings className="w-6 h-6 text-m3-on-surface" />
                    </button>
                    <h1 className="text-xl font-medium text-m3-on-surface">{t.title}</h1>
                  </div>
                  <button 
                    onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
                    className="px-4 py-2 rounded-full border border-m3-outline text-m3-primary font-medium text-sm hover:bg-m3-primary/5 active:bg-m3-primary/10 transition-colors"
                  >
                    {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
                  </button>
                </div>

                {/* Subtitle & Search (Android Style Search Bar) */}
                <div className="px-6 pb-6 mt-2">
                  <p className="text-m3-on-surface-variant text-sm mb-6 leading-relaxed">{t.subtitle}</p>
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-m3-on-surface-variant" />
                    <input 
                      type="text" 
                      placeholder={t.searchPlaceholder}
                      className="w-full bg-m3-surface-variant/50 rounded-[28px] py-4 pl-14 pr-6 text-base focus:outline-none focus:ring-2 focus:ring-m3-primary placeholder:text-m3-on-surface-variant transition-all border border-transparent focus:bg-m3-surface"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                {/* Filter Chips (Material Assist Chips) */}
                <div className="px-6 mb-8">
                  <h2 className="text-sm font-medium text-m3-on-surface-variant mb-4 font-kannada">{t.topSkills}</h2>
                  <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.name}
                        onClick={() => setFilterCategory(cat.name)}
                        className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          filterCategory === cat.name 
                            ? 'bg-m3-secondary-container text-m3-on-secondary-container' 
                            : 'bg-m3-surface border border-m3-outline text-m3-on-surface-variant hover:bg-m3-surface-variant'
                        }`}
                      >
                        {cat.icon}
                        {(t as any)[cat.name] || cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Worker List */}
                <div className="px-6 pb-24 flex-1">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-sm font-medium text-m3-on-surface-variant font-kannada">{t.nearbyExperts}</h2>
                    <span className="text-[12px] font-bold text-m3-primary bg-m3-primary-container px-3 py-1 rounded-full">{filteredWorkers.length} {t.found}</span>
                  </div>
                  <div className="space-y-4">
                    {filteredWorkers.map(w => (
                      <motion.div
                        layoutId={`worker-${w.id}`}
                        key={w.id}
                        onClick={() => {
                          setSelectedWorkerId(w.id);
                          setActiveScreen('profile');
                        }}
                        className="bg-m3-surface-variant/20 rounded-[28px] border border-m3-outline/5 p-5 hover:bg-m3-surface-variant/40 transition-colors cursor-pointer group"
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex gap-4">
                          <div className="w-16 h-16 rounded-3xl bg-m3-primary-container border border-m3-primary/10 flex items-center justify-center text-m3-on-primary-container font-black text-2xl shrink-0 shadow-sm">
                            {w.initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h3 className="font-bold text-m3-on-surface truncate pr-2">{w.name}</h3>
                              {w.isVerified && <CheckCircle2 className="w-5 h-5 text-m3-primary shrink-0 opacity-80" />}
                            </div>
                            <span className="inline-block px-3 py-1 bg-m3-surface text-m3-on-surface-variant text-[11px] font-bold rounded-lg border border-m3-outline/20 mt-1.5">{w.role}</span>
                            <div className="flex items-center gap-1.5 mt-2 text-m3-on-surface-variant">
                              <MapPin className="w-4 h-4" />
                              <span className="text-xs font-medium">{w.location}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="flex items-center gap-1 text-m3-on-surface justify-end">
                              <Star className="w-4 h-4 fill-m3-primary text-m3-primary" />
                              <span className="font-bold">{w.rating}</span>
                            </div>
                            <span className="text-[11px] font-medium text-m3-on-surface-variant mt-1.5 block">({w.reviewsCount} reviews)</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeScreen === 'profile' && selectedWorker && (
              <motion.div
                key="profile"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="flex-1 flex flex-col bg-m3-surface"
              >
                {/* Profile Top Bar */}
                <div className="px-4 py-2 flex items-center justify-between sticky top-0 bg-m3-surface/90 backdrop-blur-md z-20">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setActiveScreen('home')}
                      className="p-2 rounded-full hover:bg-m3-surface-variant transition-colors active:scale-90"
                    >
                      <ArrowLeft className="w-6 h-6 text-m3-on-surface" />
                    </button>
                    <h2 className="text-lg font-medium text-m3-on-surface">
                       {selectedWorkerId === myWorkerId ? t.myProfile : selectedWorker.name}
                    </h2>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 rounded-full hover:bg-m3-surface-variant">
                       <Share2 className="w-6 h-6 text-m3-on-surface" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-m3-surface-variant">
                       <Heart className="w-6 h-6 text-m3-on-surface" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="w-24 h-24 rounded-3xl bg-m3-primary-container text-m3-on-primary-container flex items-center justify-center text-4xl font-black shadow-lg">
                      {selectedWorker.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-2xl font-bold text-m3-on-surface">{selectedWorker.name}</h2>
                        {selectedWorker.isVerified && <CheckCircle2 className="w-5 h-5 text-m3-primary" />}
                      </div>
                      <p className="text-m3-primary font-medium text-lg">{selectedWorker.role}</p>
                      <p className="text-m3-on-surface-variant text-sm flex items-center gap-1.5 mt-1">
                        <MapPin className="w-4 h-4" /> {selectedWorker.location}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-10">
                    {[
                      { val: selectedWorker.rating, label: t.rating, icon: <Star className="w-5 h-5 text-m3-on-surface fill-current" /> },
                      { val: selectedWorker.reviewsCount, label: t.reviews, icon: <MessageSquare className="w-5 h-5 text-m3-on-surface" /> },
                      { val: selectedWorker.jobsCount, label: t.jobsDone, icon: <CheckCircle2 className="w-5 h-5 text-m3-on-surface" /> }
                    ].map(stat => (
                      <div key={stat.label} className="bg-m3-surface-variant/30 p-4 rounded-2xl text-center border border-m3-outline/5 transition-colors hover:bg-m3-surface-variant/50">
                        <div className="flex justify-center mb-2">{stat.icon}</div>
                        <div className="text-lg font-bold text-m3-on-surface">{stat.val}</div>
                        <div className="text-[10px] font-bold text-m3-on-surface-variant uppercase tracking-wider">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Services */}
                  <h3 className="text-xs font-bold text-m3-on-surface-variant uppercase tracking-widest mb-4 font-kannada">{t.serviceCards}</h3>
                  <div className="space-y-3 mb-10">
                    {selectedWorker.services.map(svc => (
                      <div key={svc.id} className="bg-m3-surface-variant/10 rounded-2xl border border-m3-outline/20 p-5 flex justify-between items-center transition-all hover:bg-m3-surface">
                        <div>
                          <p className="font-bold text-m3-on-surface text-base">{svc.name}</p>
                          <p className="text-xs text-m3-on-surface-variant mt-1.5">Standard Service Rate</p>
                        </div>
                        <div className="text-right">
                          <span className="text-m3-primary font-black text-xl">{svc.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Gallery */}
                  <h3 className="text-xs font-bold text-m3-on-surface-variant uppercase tracking-widest mb-4 font-kannada">{t.workGallery}</h3>
                  <div className="grid grid-cols-4 gap-3 mb-10">
                    {selectedWorker.photos.map((p, idx) => (
                      <div key={idx} className="aspect-square bg-m3-surface-variant rounded-[20px] flex items-center justify-center text-3xl border border-m3-outline/10 shadow-inner">
                        {p}
                      </div>
                    ))}
                    <button 
                      className={`aspect-square border-2 border-dashed rounded-[20px] flex flex-col items-center justify-center gap-1 transition-all ${
                        selectedWorkerId === myWorkerId 
                          ? 'border-m3-primary text-m3-primary bg-m3-primary-container/20 active:scale-95' 
                          : 'border-m3-outline/40 text-m3-outline/50'
                      }`}
                      onClick={() => {
                        if (selectedWorkerId === myWorkerId) {
                          setShowPhotoPicker(true);
                        } else {
                          showToast("Only the owner can add work photos");
                        }
                      }}
                    >
                      <Camera className="w-6 h-6" />
                      <span className="text-[10px] font-bold uppercase">{t.add}</span>
                    </button>
                  </div>

                  {/* Hire CTA */}
                  <button 
                    onClick={() => showToast(`Dialling ${selectedWorker.name}...`)}
                    className="w-full bg-m3-primary text-m3-on-primary font-bold py-5 rounded-[28px] shadow-xl shadow-m3-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all mb-12 hover:bg-m3-primary/90"
                  >
                    <Phone className="w-6 h-6" />
                    {t.hireMe}
                  </button>

                  {/* Reviews Section */}
                  <h3 className="text-xs font-bold text-m3-on-surface-variant uppercase tracking-widest mb-4 font-kannada">{t.reviewWall}</h3>
                  <div className="space-y-6 mb-24">
                    {selectedWorker.reviews.map(rev => (
                      <div key={rev.id} className="bg-m3-surface-variant/10 p-6 rounded-[28px] border border-m3-outline/5">
                        <div className="flex justify-between items-start mb-4">
                          <span className="font-bold text-m3-on-surface">{rev.by}</span>
                          <span className="text-[11px] font-medium text-m3-on-surface-variant">{rev.date}</span>
                        </div>
                        <div className="mb-4"><Stars rating={rev.stars} /></div>
                        <p className="text-sm text-m3-on-surface-variant leading-relaxed italic pr-4">"{rev.text}"</p>
                      </div>
                    ))}
                    <div className="bg-m3-surface border-2 border-dashed border-m3-outline/30 p-8 rounded-[28px] text-center">
                      <p className="text-sm font-medium text-m3-on-surface-variant mb-6">{t.addExperience}</p>
                      <button 
                        onClick={() => {
                          const stars = 5;
                          const text = lang === 'en' ? "Amazing service and punctual." : "ಅದ್ಭುತ ಕೆಲಸ ಮತ್ತು ಸಮಯಪ್ರಜ್ಞೆ.";
                          submitReview(selectedWorker.id, stars, text);
                        }}
                        className="text-m3-primary font-bold hover:bg-m3-primary/5 px-8 py-3 rounded-full border border-m3-primary transition-all active:scale-95"
                      >
                        {t.leaveReview}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeScreen === 'register' && (
              <motion.div
                key="register"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                className="flex-1 p-6"
              >
                <div className="flex items-center gap-4 mb-10">
                  <button 
                    onClick={() => setActiveScreen('home')}
                    className="p-2 rounded-full hover:bg-m3-surface-variant transition-colors active:scale-90"
                  >
                    <ArrowLeft className="w-6 h-6 text-m3-on-surface" />
                  </button>
                  <h2 className="text-2xl font-bold text-m3-on-surface leading-tight font-kannada">{t.startBusiness}</h2>
                </div>

                <div className="bg-m3-primary-container p-6 rounded-[28px] mb-10 shadow-sm">
                  <p className="text-m3-on-primary-container text-sm font-medium leading-relaxed font-kannada">
                    {t.joinPlatform}
                  </p>
                </div>

                <form 
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    handleRegister(
                      fd.get('name') as string,
                      fd.get('role') as string,
                      fd.get('location') as string
                    );
                  }}
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-m3-on-surface-variant ml-4 font-kannada">{t.fullName}</label>
                    <input 
                      required
                      name="name"
                      type="text" 
                      placeholder="e.g. Anand Gowda"
                      className="w-full bg-m3-surface-variant/50 rounded-2xl py-4 px-6 text-base focus:outline-none focus:ring-2 focus:ring-m3-primary transition-all placeholder:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-m3-on-surface-variant ml-4 font-kannada">{t.primarySkill}</label>
                    <div className="relative">
                       <select 
                        name="role"
                        className="w-full bg-m3-surface-variant/50 rounded-2xl py-4 px-6 text-base focus:outline-none appearance-none cursor-pointer font-bold pr-12 focus:ring-2 focus:ring-m3-primary"
                      >
                        {CATEGORIES.slice(1).map(c => <option key={c.name} value={c.name}>{(t as any)[c.name] || c.name}</option>)}
                      </select>
                      <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-m3-on-surface-variant pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-m3-on-surface-variant ml-4 font-kannada">{t.serviceArea}</label>
                    <input 
                      required
                      name="location"
                      type="text" 
                      placeholder="e.g. South Bangalore"
                      className="w-full bg-m3-surface-variant/50 rounded-2xl py-4 px-6 text-base focus:outline-none focus:ring-2 focus:ring-m3-primary transition-all placeholder:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-m3-on-surface-variant ml-4 font-kannada">{t.phoneNumber}</label>
                    <input 
                      required
                      name="phone"
                      type="tel" 
                      placeholder="98XXXXXX10"
                      className="w-full bg-m3-surface-variant/50 rounded-2xl py-4 px-6 text-base focus:outline-none focus:ring-2 focus:ring-m3-primary transition-all font-mono tracking-wider placeholder:opacity-50"
                    />
                  </div>

                  <div className="pt-6">
                    <button 
                      type="submit"
                      className="w-full bg-m3-on-surface text-m3-surface font-black py-5 rounded-[28px] shadow-2xl active:scale-95 transition-transform hover:opacity-90"
                    >
                      {t.registerBtn}
                    </button>
                    <p className="text-[12px] text-center text-m3-on-surface-variant font-medium mt-6 leading-relaxed px-4">
                      {t.terms}
                    </p>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Material 3 Bottom Navigation Bar */}
        <div className="bg-m3-surface border-t border-m3-surface-variant/50 px-2 pt-3 pb-6 flex justify-around items-center shrink-0 z-30">
          {[
            { id: 'home', icon: <Home className="w-6 h-6" />, label: t.home },
            { id: 'register', icon: <Plus className="w-6 h-6" />, label: t.add },
            { id: 'profile-me', icon: <User className="w-6 h-6" />, label: t.user },
          ].map(item => {
            const isActive = (activeScreen === item.id || (item.id === 'profile-me' && activeScreen === 'profile' && selectedWorkerId === myWorkerId));
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'profile-me') {
                    if (myWorkerId) {
                      setSelectedWorkerId(myWorkerId);
                      setActiveScreen('profile');
                    } else {
                      setActiveScreen('register');
                      showToast("Register first to view your profile");
                    }
                  } else {
                    setActiveScreen(item.id as Screen);
                  }
                }}
                className={`flex flex-col items-center gap-1 group relative flex-1 min-w-0 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div className="relative p-1">
                   {isActive && (
                    <motion.div 
                      layoutId="m3NavIndicator"
                      className="absolute inset-x-[-16px] inset-y-[-4px] bg-m3-secondary-container rounded-full -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  {item.icon}
                </div>
                <span className={`text-[12px] font-bold mt-1 transition-colors ${isActive ? 'text-m3-on-surface font-black' : 'text-m3-on-surface-variant'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Picker Modal */}
        <AnimatePresence>
          {showPhotoPicker && (
            <div className="absolute inset-0 z-50 flex flex-col justify-end">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-neutral-900/60 backdrop-blur-[2px]"
                onClick={() => setShowPhotoPicker(false)}
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="bg-m3-surface rounded-t-[32px] p-8 relative shadow-2xl"
              >
                <div className="w-10 h-1.5 bg-m3-outline/20 rounded-full mx-auto mb-8" />
                <h3 className="text-xl font-bold text-m3-on-surface mb-3">{t.addPhoto}</h3>
                <p className="text-sm text-m3-on-surface-variant mb-10 leading-relaxed pr-6">{t.selectEmoji}</p>
                <div className="grid grid-cols-4 gap-4 mb-12">
                  {GALLERY_EMOJIS.map((emoji, idx) => (
                    <button
                      key={idx}
                      onClick={() => addPhoto(emoji)}
                      className="aspect-square rounded-2xl bg-m3-surface-variant/40 border border-m3-outline/10 flex items-center justify-center text-4xl hover:bg-m3-primary-container/40 transition-all hover:scale-105 active:scale-95"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowPhotoPicker(false)}
                  className="w-full py-5 rounded-[28px] bg-m3-surface-variant text-m3-on-surface-variant font-bold hover:bg-m3-surface-variant/80 active:scale-98 transition-all"
                >
                  {t.cancel}
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Toast Notification (M3 Snack Bar style) */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute bottom-28 left-6 right-6 bg-m3-on-surface text-m3-surface px-6 py-4 rounded-xl text-sm font-medium shadow-2xl z-50 flex items-center gap-4 border border-white/10"
            >
              <div className="w-2.5 h-2.5 bg-m3-primary rounded-full animate-pulse shadow-glow shadow-m3-primary/50" />
              <span className="flex-1">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .font-kannada {
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
}
