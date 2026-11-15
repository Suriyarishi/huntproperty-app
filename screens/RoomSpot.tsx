import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, MapPin, Phone, Heart, Share2, Search, Mic, SlidersHorizontal,
  Map, List, CheckCircle, User, Home, PlusCircle, Bell, Settings,
  ArrowRight, X, Calendar, Clock, Star, Shield, Award, Sparkles,
  Building2, Upload, MessageCircle, FileText, ChevronRight, HelpCircle,
  LogOut, Compass, Send, Check, MessageSquare, Bed, Users, Wifi, Car, Info
} from 'lucide-react';
import { Button, Input, Badge } from '../components/UI';

// --- MOCK DATA ---

interface Room {
  id: string;
  title: string;
  price: number;
  deposit: number;
  type: string; // 'Single Room' | 'Shared Room' | 'PG' | 'Hostel' | 'Co-Living' | '1RK' | '1BHK'
  city: string;
  area: string;
  distance: string; // e.g. "0.5 km from Metro"
  images: string[];
  verified: boolean;
  occupancy: string; // 'Single' | 'Double' | 'Triple' | 'Sharing'
  gender: 'Male' | 'Female' | 'Co-ed' | 'Any';
  furnishing: 'Fully Furnished' | 'Semi Furnished' | 'Unfurnished';
  availableFrom: string;
  amenities: string[];
  owner: {
    name: string;
    avatar: string;
    memberSince: string;
    responseTime: string;
    responseRate: string;
    phone: string;
  };
  coordinates: { x: number; y: number }; // Percentage coordinates for mock map
}

const MOCK_ROOMS: Room[] = [
  {
    id: 'r0',
    title: 'Single Room in Kalyani Nagar, Pune',
    price: 11000,
    deposit: 25000,
    type: 'Single Room',
    city: 'Pune',
    area: 'Kalyani Nagar',
    distance: 'Kalyani Nagar Area',
    images: ['/luxury_room_pune.png'],
    verified: true,
    occupancy: 'Any',
    gender: 'Any',
    furnishing: 'Fully Furnished',
    availableFrom: 'Immediately',
    amenities: ['Balcony', 'WiFi', 'Maid', 'Parking'],
    owner: {
      name: 'Rohan Patil',
      avatar: '',
      memberSince: 'Mar 2024',
      responseTime: '< 15 mins',
      responseRate: '100%',
      phone: '+91 98765 43210'
    },
    coordinates: { x: 40, y: 55 }
  },
  {
    id: 'r7',
    title: 'Single Room in Andheri West, Mumbai',
    price: 15000,
    deposit: 30000,
    type: 'Single Room',
    city: 'Mumbai',
    area: 'Andheri West',
    distance: 'Available Immediately',
    images: ['/andheri_west_room.png'],
    verified: true,
    occupancy: 'Single',
    gender: 'Male',
    furnishing: 'Fully Furnished',
    availableFrom: 'Immediately',
    amenities: ['WiFi', 'AC', 'Parking'],
    owner: {
      name: 'Ramesh Kumar',
      avatar: '',
      memberSince: 'Jan 2024',
      responseTime: '< 15 mins',
      responseRate: '98%',
      phone: '+91 98765 43210'
    },
    coordinates: { x: 50, y: 30 }
  },
  {
    id: 'r8',
    title: 'Cozy 1BHK in Bandra, Mumbai',
    price: 35000,
    deposit: 70000,
    type: '1BHK',
    city: 'Mumbai',
    area: 'Bandra',
    distance: 'Available Next Week',
    images: ['/bandra_1bhk_room.png'],
    verified: true,
    occupancy: 'Single/Double',
    gender: 'Any',
    furnishing: 'Fully Furnished',
    availableFrom: 'Next Week',
    amenities: ['WiFi', 'AC', 'Kitchen', 'Washing Machine'],
    owner: {
      name: 'Sneha Patel',
      avatar: '',
      memberSince: 'Mar 2023',
      responseTime: '< 30 mins',
      responseRate: '95%',
      phone: '+91 87654 32109'
    },
    coordinates: { x: 55, y: 45 }
  },
  {
    id: 'r1',
    title: 'Premium Single Room in HSR Layout',
    price: 9500,
    deposit: 20000,
    type: 'Single Room',
    city: 'Bangalore',
    area: 'HSR Layout',
    distance: '0.4 km from HSR Metro',
    images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format&fit=crop'],
    verified: true,
    occupancy: 'Single',
    gender: 'Male',
    furnishing: 'Fully Furnished',
    availableFrom: 'Immediate',
    amenities: ['WiFi', 'AC', 'Attached Bathroom', 'Laundry', 'Parking', 'Security'],
    owner: {
      name: 'Ramesh Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      memberSince: 'Jan 2024',
      responseTime: '< 15 mins',
      responseRate: '98%',
      phone: '+91 98765 43210'
    },
    coordinates: { x: 30, y: 40 }
  },
  {
    id: 'r2',
    title: 'Cozy Double Sharing PG near IIT Bombay',
    price: 7200,
    deposit: 12000,
    type: 'PG',
    city: 'Mumbai',
    area: 'Powai',
    distance: '0.8 km from IIT Main Gate',
    images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=800&auto=format&fit=crop'],
    verified: true,
    occupancy: 'Double Sharing',
    gender: 'Co-ed',
    furnishing: 'Semi Furnished',
    availableFrom: '15th June',
    amenities: ['WiFi', 'Food Included', 'Housekeeping', 'Power Backup', 'Security'],
    owner: {
      name: 'Sneha Patel',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
      memberSince: 'Mar 2023',
      responseTime: '< 30 mins',
      responseRate: '95%',
      phone: '+91 87654 32109'
    },
    coordinates: { x: 55, y: 35 }
  },
  {
    id: 'r3',
    title: 'Luxury Co-Living Suite near Nungambakkam',
    price: 13500,
    deposit: 30000,
    type: 'Co-Living',
    city: 'Chennai',
    area: 'Nungambakkam',
    distance: '0.2 km from Metro Station',
    images: ['https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop'],
    verified: true,
    occupancy: 'Single',
    gender: 'Any',
    furnishing: 'Fully Furnished',
    availableFrom: 'Immediate',
    amenities: ['WiFi', 'AC', 'Food Included', 'Gym', 'Laundry', 'Housekeeping', 'Security', 'Clubhouse'],
    owner: {
      name: 'Deepak Raj',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
      memberSince: 'Oct 2024',
      responseTime: '< 5 mins',
      responseRate: '100%',
      phone: '+91 76543 21098'
    },
    coordinates: { x: 45, y: 65 }
  },
  {
    id: 'r4',
    title: 'Girls PG / Shared Room in DLF Phase 3',
    price: 8000,
    deposit: 15000,
    type: 'PG',
    city: 'Gurgaon',
    area: 'DLF Phase 3',
    distance: '1.2 km from Cyber City',
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop'],
    verified: false,
    occupancy: 'Double Sharing',
    gender: 'Female',
    furnishing: 'Fully Furnished',
    availableFrom: 'Immediate',
    amenities: ['WiFi', 'AC', 'Attached Bathroom', 'Food Included', 'Power Backup', 'Security'],
    owner: {
      name: 'Meena Sharma',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      memberSince: 'Feb 2024',
      responseTime: '< 1 hour',
      responseRate: '90%',
      phone: '+91 65432 10987'
    },
    coordinates: { x: 70, y: 50 }
  },
  {
    id: 'r5',
    title: 'Private 1BHK Flat near Gachibowli',
    price: 16000,
    deposit: 32000,
    type: '1BHK',
    city: 'Hyderabad',
    area: 'Gachibowli',
    distance: '1.5 km from IT Park',
    images: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop'],
    verified: true,
    occupancy: 'Single/Double',
    gender: 'Any',
    furnishing: 'Semi Furnished',
    availableFrom: '1st July',
    amenities: ['WiFi', 'Parking', 'Power Backup', 'Housekeeping', 'Lift', 'Security'],
    owner: {
      name: 'Venkatesh Rao',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop',
      memberSince: 'Nov 2023',
      responseTime: '< 15 mins',
      responseRate: '96%',
      phone: '+91 91234 56789'
    },
    coordinates: { x: 25, y: 75 }
  }
];

interface Flatmate {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  occupation: string;
  budget: number;
  location: string;
  compatibility: number;
  image: string;
  lifestyle: string[];
}

const MOCK_FLATMATES: Flatmate[] = [
  {
    id: 'f1',
    name: 'Rahul Deshmukh',
    age: 23,
    gender: 'Male',
    occupation: 'Software Engineer',
    budget: 8000,
    location: 'Bangalore',
    compatibility: 96,
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop',
    lifestyle: ['Non-Smoker', 'Vegetarian', 'Gym Enthusiast', 'Early Riser']
  },
  {
    id: 'f2',
    name: 'Ananya Sen',
    age: 22,
    gender: 'Female',
    occupation: 'Student at IIT',
    budget: 6500,
    location: 'Mumbai',
    compatibility: 89,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    lifestyle: ['Study Focused', 'Co-ed Friendly', 'No Drinking', 'Night Owl']
  },
  {
    id: 'f3',
    name: 'Vikram Malhotra',
    age: 26,
    gender: 'Male',
    occupation: 'Product Designer',
    budget: 12000,
    location: 'Gurgaon',
    compatibility: 82,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    lifestyle: ['Working Professional', 'Weekend Social', 'Pet Friendly', 'Flexible Cooking']
  }
];

const POPULAR_CITIES = [
  { name: 'Mumbai', count: 98, image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=300&auto=format&fit=crop' },
  { name: 'Bangalore', count: 124, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=300&auto=format&fit=crop' },
  { name: 'Delhi', count: 145, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=300&auto=format&fit=crop' },
  { name: 'Pune', count: 92, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=300&auto=format&fit=crop' }
];

const MOCK_BLOGS = [
  {
    id: 'b1',
    title: 'PG vs Hostel: Which is Better for College Students?',
    category: 'Student Housing',
    author: 'Aarav Gupta',
    time: '4 mins read',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'b2',
    title: '5 Crucial Questions to Ask Potential Flatmates',
    category: 'Flatmate Guide',
    author: 'Riya Sen',
    time: '6 mins read',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'b3',
    title: 'Rental Agreements in India: Everything Owners & Tenants Must Know',
    category: 'Owner Guide',
    author: 'Adv. Suresh Iyer',
    time: '8 mins read',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=400&auto=format&fit=crop'
  }
];

const getAmenityIcon = (amenity: string) => {
  const name = amenity.toLowerCase();
  if (name.includes('wifi') || name.includes('internet')) return <Wifi size={12} className="text-slate-400 dark:text-slate-500" />;
  if (name.includes('parking') || name.includes('car')) return <Car size={12} className="text-slate-400 dark:text-slate-500" />;
  if (name.includes('balcony')) return <Home size={12} className="text-slate-400 dark:text-slate-500" />;
  if (name.includes('maid') || name.includes('housekeeping')) return <User size={12} className="text-slate-400 dark:text-slate-500" />;
  return <Home size={12} className="text-slate-400 dark:text-slate-500" />;
};

export const RoomSpot: React.FC = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTab, setCurrentTab] = useState<'home' | 'explore' | 'post' | 'saved' | 'profile'>('home');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // Overlays / Detailed Screens
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<typeof MOCK_BLOGS[0] | null>(null);
  const [activeFilterOverlay, setActiveFilterOverlay] = useState<'budget' | 'type' | 'gender' | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isFlatmateFinderOpen, setIsFlatmateFinderOpen] = useState(false);
  const [isOwnerDashboardOpen, setIsOwnerDashboardOpen] = useState(false);
  const [isAllCitiesOpen, setIsAllCitiesOpen] = useState(false);

  // Interaction States
  const [savedRooms, setSavedRooms] = useState<string[]>(['r1', 'r3']);
  const [bookingRoom, setBookingRoom] = useState<Room | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  // AI & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [activeSearchTab, setActiveSearchTab] = useState<'all' | 'room' | 'flatmate'>('all');

  // Filters State
  const [budgetFilter, setBudgetFilter] = useState(20000);
  const [genderFilter, setGenderFilter] = useState<string>('Any');
  const [typeFilter, setTypeFilter] = useState<string>('All');

  // Chat Subsystem State
  const [chatThreads, setChatThreads] = useState([
    { id: 't1', ownerName: 'Ramesh Kumar', lastMsg: 'Sure, you can visit tomorrow at 4 PM.', time: '10:30 AM', unread: 1, online: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
    { id: 't2', ownerName: 'Sneha Patel', lastMsg: 'No brokerage fee, direct agreement.', time: 'Yesterday', unread: 0, online: false, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' }
  ]);
  const [activeChatThread, setActiveChatThread] = useState<typeof chatThreads[0] | null>(null);
  const [chatMessages, setChatMessages] = useState<{ sender: 'me' | 'other'; text: string; time: string }[]>([
    { sender: 'me', text: 'Hi, is this room available?', time: '10:15 AM' },
    { sender: 'other', text: 'Yes, it is available. Monthly rent is ₹9,500.', time: '10:20 AM' },
    { sender: 'me', text: 'Can I visit this weekend?', time: '10:25 AM' },
    { sender: 'other', text: 'Sure, you can visit tomorrow at 4 PM.', time: '10:30 AM' }
  ]);
  const [newMsgText, setNewMsgText] = useState('');

  // Post Room Multi-Step Form State
  const [postStep, setPostStep] = useState(1);
  const [postForm, setPostForm] = useState({
    ownerName: '',
    phone: '',
    city: '',
    area: '',
    type: 'Single Room',
    occupancy: 'Any',
    rent: '',
    deposit: '',
    availableFrom: '',
    currentlyAvailable: true,
    amenities: [] as string[],
    description: ''
  });
  const [showPostSuccess, setShowPostSuccess] = useState(false);

  // My Listings & Leads (Owner Dashboard)
  const [activeListings, setActiveListings] = useState<Room[]>([
    {
      id: 'usr1',
      title: 'Comfortable Room in Adyar (Posted by You)',
      price: 8500,
      deposit: 15000,
      type: 'Single Room',
      city: 'Chennai',
      area: 'Adyar',
      distance: '0.6 km from Metro',
      images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format&fit=crop'],
      verified: true,
      occupancy: 'Single',
      gender: 'Co-ed',
      furnishing: 'Fully Furnished',
      availableFrom: 'Immediate',
      amenities: ['WiFi', 'AC', 'Security'],
      owner: { name: 'You', avatar: '', memberSince: '', responseTime: '', responseRate: '', phone: '' },
      coordinates: { x: 50, y: 50 }
    }
  ]);
  const [ownerLeads, setOwnerLeads] = useState([
    { name: 'Karthik Raja', phone: '+91 99887 76655', property: 'Room in Adyar', date: '3rd Jun 2026', status: 'Follow Up' },
    { name: 'Megha Gupta', phone: '+91 88776 65544', property: 'Room in Adyar', date: '2nd Jun 2026', status: 'New' }
  ]);

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'New Enquiry', title: 'New enquiry from Karthik Raja', desc: 'Interested in your Room in Adyar listing.', time: '1 hr ago', read: false },
    { id: 2, type: 'Price Match', title: 'Price drop alert!', desc: 'Premium Single Room in HSR Layout is now down to ₹9,200/mo.', time: '3 hrs ago', read: false },
    { id: 3, type: 'System', title: 'Listing Approved', desc: 'Your Adyar room listing is now verified and live on the map.', time: '1 day ago', read: true }
  ]);

  // Interactive Match Score Details
  const getMatchScore = (room: Room) => {
    // Arbitrary match score calculation
    let score = 75;
    if (room.price < budgetFilter) score += 10;
    if (room.verified) score += 10;
    if (room.amenities.includes('WiFi')) score += 5;
    return Math.min(score, 99);
  };

  const handleSaveToggle = (roomId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedRooms(prev =>
      prev.includes(roomId) ? prev.filter(id => id !== roomId) : [...prev, roomId]
    );
  };

  // AI Prompt Autocomplete search
  useEffect(() => {
    if (searchQuery.length > 2) {
      const suggestions = [
        `PG under ₹8000 in ${searchQuery}`,
        `Single room near Metro in ${searchQuery}`,
        `Co-living with Food in ${searchQuery}`,
        `Flatmates in ${searchQuery}`
      ].filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      setAiSuggestions(suggestions);
    } else {
      setAiSuggestions([]);
    }
  }, [searchQuery]);

  const handleAiSearchSelect = (query: string) => {
    setSearchQuery(query);
    setAiSuggestions([]);
    setIsAiSearching(true);
    // Parse query for filter mock
    setTimeout(() => {
      if (query.includes('8000')) {
        setBudgetFilter(8000);
      }
      setIsAiSearching(false);
      setCurrentTab('explore');
    }, 800);
  };

  const handleSendMessage = () => {
    if (!newMsgText.trim()) return;
    const newMsg = { sender: 'me' as const, text: newMsgText, time: 'Just now' };
    setChatMessages(prev => [...prev, newMsg]);
    setNewMsgText('');
    
    // Auto Response Simulation
    setTimeout(() => {
      setChatMessages(current => [
        ...current,
        { sender: 'other' as const, text: 'Awesome! Let me verify details and check compatibility.', time: 'Just now' }
      ]);
    }, 1800);
  };

  const handlePostSubmit = () => {
    const newRoom: Room = {
      id: 'usr' + Date.now(),
      title: `${postForm.type} in ${postForm.area || 'Popular Area'}`,
      price: parseInt(postForm.rent) || 8000,
      deposit: parseInt(postForm.deposit) || 15000,
      type: postForm.type,
      city: postForm.city || 'Bangalore',
      area: postForm.area || 'HSR Layout',
      distance: 'Just Added',
      images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format&fit=crop'],
      verified: false,
      occupancy: postForm.occupancy,
      gender: 'Any',
      furnishing: 'Semi Furnished',
      availableFrom: postForm.currentlyAvailable ? 'Immediate' : (postForm.availableFrom || 'Immediate'),
      amenities: postForm.amenities,
      owner: {
        name: postForm.ownerName || 'You',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
        memberSince: 'Today',
        responseTime: '< 5 mins',
        responseRate: '100%',
        phone: postForm.phone || '+91 99999 88888'
      },
      coordinates: { x: 45, y: 55 }
    };

    setActiveListings(prev => [newRoom, ...prev]);
    setShowPostSuccess(true);
  };

  // Filter implementation
  const filteredRooms = MOCK_ROOMS.filter(room => {
    const matchesBudget = room.price <= budgetFilter;
    const matchesGender = genderFilter === 'Any' || room.gender === genderFilter || room.gender === 'Any';
    const matchesType = typeFilter === 'All' || room.type === typeFilter;
    const matchesSearch = searchQuery === '' || 
      room.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBudget && matchesGender && matchesType && matchesSearch;
  });

  return (
    <div className={`h-full flex flex-col relative transition-colors duration-300 ${isDarkMode ? 'dark bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'}`}>
      
      {/* APP HEADER */}
      <div className={`flex-none px-4 pt-9 pb-3 flex items-center justify-between border-b transition-colors z-20 ${isDarkMode ? 'bg-[#0F172A] border-slate-800' : 'bg-white border-slate-100'} shadow-sm`}>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-50 text-slate-700'}`}>
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight flex items-center gap-1">
              RoomSpot
              <Sparkles size={14} className="text-[#2FED9A]" />
            </span>
            <span className="text-[9px] font-bold text-[#2FED9A] tracking-wider uppercase">Direct Rooms • No Brokerage</span>
          </div>
        </div>

      </div>

      {/* VIEWPORT SCROLL CONTAINER */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative pb-20">
        <AnimatePresence mode="wait">
          
          {/* ----------------- HOME SCREEN ----------------- */}
          {currentTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 pt-3 pb-12"
            >
              {/* FUTURISTIC AI ASSISTED SEARCH BAR WITH PULSING CAPSULE */}
              <div className="px-4">
                <div className={`p-5 rounded-[32px] border transition-colors shadow-xl ${
                  isDarkMode ? 'bg-slate-900 border-slate-800/80 shadow-slate-950/40' : 'bg-white border-slate-100 shadow-slate-200/50'
                }`}>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Sparkles size={14} className="text-[#2FED9A] animate-pulse" /> AI Smart Search
                    </h4>
                    <span className="text-[10px] bg-blue-500/10 text-blue-500 dark:text-blue-300 font-bold px-2 py-0.5 rounded-lg">Voice Enabled</span>
                  </div>
                  
                  <div className="relative">
                    <input 
                      type="text"
                      placeholder="Find PG under ₹8000 near Metro..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full text-sm rounded-2xl pl-11 pr-11 py-3.5 outline-none border transition-all ${
                        isDarkMode 
                          ? 'bg-slate-800 border-slate-700 text-white focus:border-[#2FED9A]/50 focus:ring-1 focus:ring-[#2FED9A]/20' 
                          : 'bg-slate-50 border-slate-200/60 text-slate-850 focus:border-[#2FED9A] focus:ring-1 focus:ring-[#2FED9A]/20'
                      }`}
                    />
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#2FED9A] transition-colors">
                      <Mic size={18} />
                    </button>
                  </div>

                  {/* AI Quick Prompts - Hick's Law */}
                  <div className="mt-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Try Quick AI Searches</p>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {[
                        { label: 'PG under ₹8000', icon: '🔍' },
                        { label: 'Single Room near Metro', icon: '🚇' },
                        { label: 'Co-living near IT Park', icon: '⚡' },
                        { label: 'Flatmates in Powai', icon: '👥' }
                      ].map((prompt, i) => (
                        <button
                          key={i}
                          onClick={() => handleAiSearchSelect(prompt.label)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shrink-0 border transition-all active:scale-95 flex items-center gap-1.5 ${
                            isDarkMode 
                              ? 'bg-slate-800 border-slate-700 hover:border-[#2FED9A]/30 hover:bg-slate-800/80 text-slate-300' 
                              : 'bg-slate-50 border-slate-100 hover:border-[#2FED9A]/50 hover:bg-slate-100 text-slate-650'
                          }`}
                        >
                          <span>{prompt.icon}</span>
                          <span>{prompt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI Suggestions Dropdown */}
                  {aiSuggestions.length > 0 && (
                    <div className="mt-3 space-y-1.5 pt-2 border-t border-slate-150/10">
                      {aiSuggestions.map((suggestion, i) => (
                        <button
                          key={i}
                          onClick={() => handleAiSearchSelect(suggestion)}
                          className={`w-full text-left text-xs font-semibold py-2 px-3 rounded-xl transition-colors flex items-center justify-between ${
                            isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-50 text-slate-750'
                          }`}
                        >
                          <span className="truncate pr-4">{suggestion}</span>
                          <ArrowRight size={12} className="text-[#2FED9A] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* HERO BANNER WITH PREMIUM GRADIENT & GLASSMORPHISM */}
              <div className="px-4">
                <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-[36px] p-6 text-white relative overflow-hidden shadow-2xl shadow-[#2FED9A]/5 border border-slate-800/40">
                  {/* Glowing background highlights */}
                  <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-[#2FED9A]/20 rounded-full blur-3xl" />
                  <div className="absolute -left-12 -top-12 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl" />
                  
                  <div className="relative z-10 space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white text-[9px] font-black uppercase tracking-wider">
                      <Shield size={10} className="text-[#2FED9A]" /> India's Smartest Rental Network
                    </div>
                    
                    <h2 className="text-2.5xl font-black leading-tight tracking-tight">
                      Find rooms near you.<br />
                      <span className="text-[#2FED9A]">Zero brokerage.</span>
                    </h2>
                    
                    <p className="text-slate-300 text-xs leading-relaxed">
                      The easiest way for students and professionals to discover PGs, single rooms, and shared spaces on an interactive map.
                    </p>
                    
                    <div className="flex items-center gap-3 pt-2">
                      <button 
                        onClick={() => { setViewMode('map'); setCurrentTab('explore'); }}
                        className="bg-[#2FED9A] text-[#0F172A] px-5 py-3.5 rounded-2xl font-black text-xs transition-transform active:scale-95 shadow-lg shadow-[#2FED9A]/25 flex items-center gap-1.5"
                      >
                        <Map size={14} /> Find Rooms on Map
                      </button>
                      <button 
                        onClick={() => setCurrentTab('post')}
                        className="bg-white/5 text-white hover:bg-white/10 border border-white/10 px-5 py-3.5 rounded-2xl font-black text-xs transition-transform active:scale-95"
                      >
                        List Your Room Free
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* VALUE PROPOSITION CARDS (GRID) */}
              <div className="px-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: 'Map-First Search', desc: 'Find exact room locations before you visit.', icon: Map },
                    { title: 'Direct Owner Contact', desc: 'No brokerage. WhatsApp owners directly.', icon: Sparkles },
                    { title: 'Verified Listings', desc: 'Genuine photos and transparent rent details.', icon: Shield },
                    { title: 'Fast Listing', desc: 'List your spare room in under 2 minutes.', icon: CheckCircle }
                  ].map((card, i) => (
                    <div 
                      key={i} 
                      className={`p-4 rounded-[24px] border transition-all ${
                        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                      } shadow-sm space-y-2`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#2FED9A]/10 text-green-700 dark:text-[#2FED9A] flex items-center justify-center border border-[#2FED9A]/10">
                        <card.icon size={16} />
                      </div>
                      <h4 className="font-extrabold text-xs leading-snug">{card.title}</h4>
                      <p className="text-[9px] text-slate-400 dark:text-slate-400 leading-normal">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>








              {/* INTERACTIVE HOW IT WORKS PORTAL */}
              <div className="px-4">
                <HowItWorksSection isDarkMode={isDarkMode} />
              </div>

              {/* POPULAR CITIES */}
              <div className="px-4 space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="font-black text-lg tracking-tight">Popular Cities</h3>
                    <p className="text-[10px] text-slate-405 dark:text-slate-400 font-medium">Explore top rental hubs across India.</p>
                  </div>
                  <button 
                    onClick={() => setIsAllCitiesOpen(true)}
                    className="text-xs font-bold text-[#2FED9A] flex items-center gap-0.5 active:scale-95 transition-all"
                  >
                    View all cities &rarr;
                  </button>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2">
                  {POPULAR_CITIES.map((city, idx) => (
                    <button
                      key={idx}
                      onClick={() => { setSelectedCity(city.name); setSearchQuery(city.name); }}
                      className="min-w-[120px] shrink-0 text-left group active:scale-95 transition-all"
                    >
                      <div className="w-full h-28 rounded-[24px] overflow-hidden bg-slate-100 relative shadow-sm border border-slate-200/10">
                        <img src={city.image} alt={city.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                        <span className="absolute bottom-3 left-3 text-xs font-black text-white">{city.name}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 px-1">{city.count} listings live</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* RENTAL GUIDES & BLOGS */}
              <div className="px-4 space-y-3">
                <h3 className="font-black text-base tracking-tight">Rental Guides & Articles</h3>
                <div className="space-y-3">
                  {MOCK_BLOGS.map((blog) => (
                    <button
                      key={blog.id}
                      onClick={() => setSelectedBlog(blog)}
                      className={`w-full flex gap-3.5 p-3 rounded-[28px] text-left border transition-all active:scale-98 ${
                        isDarkMode ? 'bg-slate-900 border-slate-800/80 hover:bg-slate-800' : 'bg-white border-slate-150/60 hover:bg-slate-50'
                      } shadow-sm`}
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
                        <div>
                          <span className="text-[#2FED9A] text-[9px] font-black uppercase tracking-wider">{blog.category}</span>
                          <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 line-clamp-2 mt-0.5 leading-tight">{blog.title}</h4>
                        </div>
                        <p className="text-[9px] text-slate-400 flex items-center gap-1">
                          <span>{blog.author}</span> • <span>{blog.time}</span>
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* ----------------- EXPLORE SCREEN ----------------- */}
          {currentTab === 'explore' && (
            <motion.div 
              key="explore"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-4 pt-4"
            >
              {/* SEARCH & TOGGLE ROW */}
              <div className="px-4 space-y-3 relative z-30">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text"
                      placeholder="Search by city or locality..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full text-sm rounded-2xl pl-11 pr-4 py-3 outline-none border transition-all ${
                        isDarkMode 
                          ? 'bg-slate-900 border-slate-800 text-white focus:border-[#2FED9A]/50' 
                          : 'bg-white border-slate-100 text-slate-800 focus:border-[#2FED9A]'
                      }`}
                    />
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                  
                  {/* View Mode Button */}
                  <button
                    onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
                    className="p-3 bg-[#2FED9A] text-[#0F172A] rounded-2xl transition-all active:scale-95 flex items-center justify-center"
                  >
                    {viewMode === 'list' ? <Map size={20} /> : <List size={20} />}
                  </button>
                </div>

                {/* FILTERS HORIZONTAL PANEL */}
                <div className="flex gap-2 py-1 overflow-x-auto no-scrollbar relative">
                  <button 
                    onClick={() => setActiveFilterOverlay(activeFilterOverlay === 'budget' ? null : 'budget')}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-black border transition-colors flex items-center gap-1 shrink-0 ${
                      budgetFilter < 20000 
                        ? 'bg-[#2FED9A]/15 border-[#2FED9A] text-green-700 dark:text-[#2FED9A]' 
                        : isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-150 text-slate-700'
                    }`}
                  >
                    <span>{budgetFilter === 20000 ? 'Any Budget' : `Under Rent: ₹${budgetFilter.toLocaleString()}`}</span>
                    <span className="text-[8px] opacity-60">▼</span>
                  </button>
                  
                  <button 
                    onClick={() => setActiveFilterOverlay(activeFilterOverlay === 'type' ? null : 'type')}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-black border transition-colors flex items-center gap-1 shrink-0 ${
                      typeFilter !== 'All' 
                        ? 'bg-[#2FED9A]/15 border-[#2FED9A] text-green-700 dark:text-[#2FED9A]' 
                        : isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-150 text-slate-700'
                    }`}
                  >
                    <span>{typeFilter === 'All' ? 'Property Type' : typeFilter}</span>
                    <span className="text-[8px] opacity-60">▼</span>
                  </button>
                  
                  <button 
                    onClick={() => setActiveFilterOverlay(activeFilterOverlay === 'gender' ? null : 'gender')}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-black border transition-colors flex items-center gap-1 shrink-0 ${
                      genderFilter !== 'Any' 
                        ? 'bg-[#2FED9A]/15 border-[#2FED9A] text-green-700 dark:text-[#2FED9A]' 
                        : isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-150 text-slate-700'
                    }`}
                  >
                    <span>{genderFilter === 'Any' ? 'Gender' : `${genderFilter} Only`}</span>
                    <span className="text-[8px] opacity-60">▼</span>
                  </button>
                </div>
                
                {/* Floating Dropdown Overlays */}
                <AnimatePresence>
                  {activeFilterOverlay && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className={`absolute left-4 right-4 mt-1 p-3 rounded-2xl border shadow-xl z-40 ${
                        isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-850'
                      }`}
                    >
                      {activeFilterOverlay === 'budget' && (
                        <div className="space-y-1.5">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1">Select Rent Limit</p>
                          {[
                            { label: 'Any Budget', value: 20000 },
                            { label: 'Under ₹8,000', value: 8000 },
                            { label: 'Under ₹12,000', value: 12000 },
                            { label: 'Under ₹15,000', value: 15000 },
                            { label: 'Under ₹20,000', value: 20000 }
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => { setBudgetFilter(opt.value); setActiveFilterOverlay(null); }}
                              className={`w-full text-left text-xs py-2 px-3 rounded-xl transition-colors font-bold ${
                                budgetFilter === opt.value 
                                  ? 'bg-[#2FED9A]/15 text-green-700 dark:text-[#2FED9A]' 
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {activeFilterOverlay === 'type' && (
                        <div className="space-y-1.5">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1">Select Property Type</p>
                          {[
                            { label: 'All Types', value: 'All' },
                            { label: 'Single Room', value: 'Single Room' },
                            { label: 'PG / Hostel', value: 'PG' },
                            { label: 'Co-Living', value: 'Co-Living' },
                            { label: '1BHK / 1RK', value: '1BHK' }
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => { setTypeFilter(opt.value); setActiveFilterOverlay(null); }}
                              className={`w-full text-left text-xs py-2 px-3 rounded-xl transition-colors font-bold ${
                                typeFilter === opt.value 
                                  ? 'bg-[#2FED9A]/15 text-green-700 dark:text-[#2FED9A]' 
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-355'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {activeFilterOverlay === 'gender' && (
                        <div className="space-y-1.5">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1">Select Gender Preference</p>
                          {[
                            { label: 'Any Gender', value: 'Any' },
                            { label: 'Male Only', value: 'Male' },
                            { label: 'Female Only', value: 'Female' }
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => { setGenderFilter(opt.value); setActiveFilterOverlay(null); }}
                              className={`w-full text-left text-xs py-2 px-3 rounded-xl transition-colors font-bold ${
                                genderFilter === opt.value 
                                  ? 'bg-[#2FED9A]/15 text-green-700 dark:text-[#2FED9A]' 
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-355'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* LIST VIEW */}
              {viewMode === 'list' ? (
                <div className="px-4 space-y-4 pb-10">
                  {filteredRooms.length > 0 ? (
                    filteredRooms.map((room) => (
                      <RoomCard 
                        key={room.id}
                        room={room}
                        isDarkMode={isDarkMode}
                        savedRooms={savedRooms}
                        onSaveToggle={(e) => handleSaveToggle(room.id, e)}
                        onClick={() => setSelectedRoom(room)}
                        matchScore={getMatchScore(room)}
                      />
                    ))
                  ) : (
                    <div className="text-center py-20">
                      <Building2 size={48} className="mx-auto text-slate-300 dark:text-slate-700 mb-3" />
                      <h4 className="font-bold text-sm">No Broker-Free Rooms Found</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-[240px] mx-auto">Try relaxing your budget, gender, or room type filter options.</p>
                      <button 
                        onClick={() => { setBudgetFilter(20000); setGenderFilter('Any'); setTypeFilter('All'); setSearchQuery(''); }}
                        className="mt-4 bg-[#2FED9A] text-[#0F172A] text-xs px-4 py-2 rounded-xl font-bold"
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* MAP DISCOVERY MODE */
                <div className="px-4 pb-12">
                  <div className={`relative h-[560px] rounded-[32px] overflow-hidden border transition-all ${
                    isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-inner'
                  }`}>
                    {/* Mock Ocean (Arabian Sea Coastline) on the left */}
                    <div className={`absolute left-0 top-0 bottom-0 w-[42%] border-r pointer-events-none ${
                      isDarkMode ? 'bg-blue-950/20 border-blue-900/10' : 'bg-[#E0F2FE]/50 border-blue-100/30'
                    }`} />
                    <div className="absolute left-6 top-[60%] text-[8px] font-black text-blue-400/40 dark:text-blue-500/20 tracking-[0.4em] uppercase transform -rotate-90 pointer-events-none select-none">
                      Arabian Sea
                    </div>

                    {/* Mock Map Grid */}
                    <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-20 pointer-events-none">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div key={i} className="border border-slate-350 dark:border-slate-800" />
                      ))}
                    </div>
                    
                    {/* Coastline & Main Roads SVG */}
                    <svg className={`absolute inset-0 w-full h-full pointer-events-none ${
                      isDarkMode ? 'text-slate-800/40' : 'text-slate-200'
                    }`} fill="none">
                      <path d="M 0 100 Q 150 150 500 250" stroke="currentColor" strokeWidth="20" />
                      <path d="M 200 0 L 250 500" stroke="currentColor" strokeWidth="12" />
                      <path d="M 0 350 L 500 350" stroke="currentColor" strokeWidth="10" />
                      <path d="M 120 180 Q 200 300 180 500" stroke="currentColor" strokeWidth="16" />
                    </svg>

                    {/* City Labels to mimic the Western India map from the screenshot */}
                    <div className="absolute text-[8px] font-black text-slate-400/50 pointer-events-none select-none" style={{ left: '46%', top: '12%' }}>AHMEDABAD</div>
                    <div className="absolute text-[8px] font-black text-slate-400/50 pointer-events-none select-none" style={{ left: '48%', top: '26%' }}>VADODARA</div>
                    <div className="absolute text-[8px] font-black text-slate-400/50 pointer-events-none select-none" style={{ left: '45%', top: '50%' }}>SURAT</div>
                    <div className="absolute text-[8px] font-black text-slate-400/50 pointer-events-none select-none" style={{ left: '50%', top: '68%' }}>NASHIK</div>
                    <div className="absolute text-[8px] font-black text-slate-400/50 pointer-events-none select-none" style={{ left: '48%', top: '80%' }}>MUMBAI</div>
                    <div className="absolute text-[8px] font-black text-slate-400/50 pointer-events-none select-none" style={{ left: '60%', top: '88%' }}>PUNE</div>

                    {/* Current Location Dot */}
                    <div className="absolute top-[80%] left-[55%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                      <div className="w-5 h-5 bg-blue-500/30 rounded-full flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full border border-white animate-pulse" />
                      </div>
                      <span className="bg-slate-950/75 backdrop-blur text-[7px] font-black text-white px-2 py-0.5 rounded-full mt-1 uppercase tracking-wider">You</span>
                    </div>

                    {/* Interactive Pins */}
                    {filteredRooms.map((room) => (
                      <button
                        key={room.id}
                        onClick={() => setSelectedRoom(room)}
                        style={{ left: `${room.coordinates.x}%`, top: `${room.coordinates.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-1 bg-[#111827] border border-[#2FED9A] text-white px-2.5 py-1.5 rounded-2xl shadow-lg active:scale-95 transition-all hover:bg-slate-800"
                      >
                        <MapPin size={10} className="text-[#2FED9A]" />
                        <span className="text-[10px] font-black">₹{(room.price / 1000).toFixed(0)}k</span>
                      </button>
                    ))}

                    {/* Zoom controls (Top-Left) */}
                    <div className="absolute top-4 left-4 z-20 flex flex-col gap-1">
                      <button className="w-8 h-8 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800 flex items-center justify-center font-black text-slate-700 dark:text-slate-200 active:scale-95 transition-transform text-sm hover:bg-slate-50">+</button>
                      <button className="w-8 h-8 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800 flex items-center justify-center font-black text-slate-700 dark:text-slate-200 active:scale-95 transition-transform text-sm hover:bg-slate-50">-</button>
                    </div>

                    {/* Search Map button (Top-Center) */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
                      <button className="bg-[#111827] hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-wider shadow-xl active:scale-95 transition-transform border border-slate-800">
                        Search Map
                      </button>
                    </div>

                    {/* Layers icon (Bottom-Right, floating above chat icon) */}
                    <button className="absolute bottom-52 right-4 z-20 w-10 h-10 rounded-full bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-350 active:scale-95 transition-transform hover:bg-slate-50">
                      <Map size={16} />
                    </button>

                    {/* Chat Support/WhatsApp button (Bottom-Right) */}
                    <button className="absolute bottom-36 right-4 z-20 w-12 h-12 rounded-full bg-[#22C55E] shadow-xl flex items-center justify-center text-white active:scale-95 transition-transform hover:brightness-95">
                      <MessageSquare size={20} className="fill-white" strokeWidth={2.5} />
                    </button>

                    {/* Swipeable horizontal card list tray (Bottom) */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 flex gap-3.5 overflow-x-auto no-scrollbar pb-1.5 px-0.5">
                      {filteredRooms.length > 0 ? (
                        filteredRooms.map((room) => (
                          <div 
                            key={room.id}
                            className={`w-[260px] min-w-[260px] rounded-3xl overflow-hidden border shadow-xl shrink-0 transition-colors ${
                              isDarkMode ? 'bg-[#0F172A] border-slate-800' : 'bg-white border-slate-100'
                            }`}
                          >
                            {/* Card Image and Badge */}
                            <div className="h-28 bg-slate-150 relative">
                              <img src={room.images[0]} alt={room.title} className="w-full h-full object-cover" />
                              <span className="absolute top-2 right-2 bg-slate-950/85 backdrop-blur text-white text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                                {room.type}
                              </span>
                            </div>

                            {/* Card Details */}
                            <div className="p-3.5 space-y-2">
                              <div className="flex justify-between items-start gap-1">
                                <h4 className="font-extrabold text-[11px] text-slate-900 dark:text-white line-clamp-1 leading-tight flex-1">
                                  {room.area}, {room.city}
                                </h4>
                                <div className="text-right shrink-0">
                                  <span className="text-[11px] font-black text-purple-600 dark:text-purple-400 block leading-none">
                                    ₹{room.price.toLocaleString()}
                                  </span>
                                  <span className="text-[8px] text-slate-400 font-bold block mt-0.5 uppercase tracking-wider">
                                    / month
                                  </span>
                                </div>
                              </div>

                              <p className="text-[9px] text-slate-450 dark:text-slate-400 font-bold flex items-center gap-1">
                                <span>{room.gender === 'Any' ? 'Any' : `${room.gender} only`}</span>
                                <span>•</span>
                                <span>{room.availableFrom === 'Immediately' || room.availableFrom === 'Immediate' ? 'Available Immediately' : `Available ${room.availableFrom}`}</span>
                              </p>

                              <button 
                                onClick={() => setSelectedRoom(room)}
                                className="w-full py-2 bg-[#111827] hover:bg-slate-850 dark:bg-slate-950 dark:hover:bg-slate-900 text-white rounded-xl text-[9px] font-black tracking-wider uppercase transition-transform active:scale-95 shadow-sm"
                              >
                                View Details
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className={`w-full p-4 text-center rounded-2xl ${
                          isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-500'
                        } border border-dashed`}>
                          <span className="text-xs font-bold">No rooms fit active map filters</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ----------------- POST ROOM SCREEN ----------------- */}
          {currentTab === 'post' && (
            <motion.div 
              key="post"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="px-4 pt-4 pb-10"
            >
              {!showPostSuccess ? (
                <div className={`p-6 rounded-[32px] border ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                } shadow-sm space-y-6`}>
                  
                  {/* Header */}
                  <div className="space-y-1 pb-2 border-b border-slate-100/10">
                    <h2 className="text-xl font-black">List your room free</h2>
                    <p className="text-[10px] text-slate-400 font-medium leading-normal">
                      Fill out this quick form and go live in under 2 minutes.
                    </p>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-4">
                    {/* Owner Name & Phone Number */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Owner Name</label>
                        <input 
                          type="text" 
                          placeholder="John Doe" 
                          value={postForm.ownerName}
                          onChange={(e) => setPostForm({ ...postForm, ownerName: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Phone Number</label>
                        <input 
                          type="text" 
                          placeholder="10-digit number" 
                          value={postForm.phone}
                          onChange={(e) => setPostForm({ ...postForm, phone: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        />
                      </div>
                    </div>

                    {/* City & Locality/Area */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">City</label>
                        <select 
                          value={postForm.city}
                          onChange={(e) => setPostForm({ ...postForm, city: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        >
                          <option value="">Select City</option>
                          <option value="Mumbai">Mumbai</option>
                          <option value="Bangalore">Bangalore</option>
                          <option value="Delhi">Delhi</option>
                          <option value="Pune">Pune</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Chennai">Chennai</option>
                          <option value="Kolkata">Kolkata</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Locality/Area</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Andheri West" 
                          value={postForm.area}
                          onChange={(e) => setPostForm({ ...postForm, area: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Property Type & Occupancy Pref */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Property Type</label>
                        <select 
                          value={postForm.type}
                          onChange={(e) => setPostForm({ ...postForm, type: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        >
                          <option value="Single Room">Single Room</option>
                          <option value="Shared Room">Shared Room</option>
                          <option value="PG">PG</option>
                          <option value="Hostel">Hostel</option>
                          <option value="Co-Living">Co-Living</option>
                          <option value="1BHK">1BHK</option>
                          <option value="1RK">1RK</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Occupancy Pref</label>
                        <select 
                          value={postForm.occupancy}
                          onChange={(e) => setPostForm({ ...postForm, occupancy: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        >
                          <option value="Any">Any</option>
                          <option value="Single">Single</option>
                          <option value="Double">Double</option>
                          <option value="Triple">Triple</option>
                          <option value="Sharing">Sharing</option>
                        </select>
                      </div>
                    </div>

                    {/* Rent & Deposit */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Monthly Rent (₹)</label>
                        <input 
                          type="number" 
                          placeholder="e.g. 15000" 
                          value={postForm.rent}
                          onChange={(e) => setPostForm({ ...postForm, rent: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Deposit (₹) (Optional)</label>
                        <input 
                          type="number" 
                          placeholder="e.g. 30000" 
                          value={postForm.deposit}
                          onChange={(e) => setPostForm({ ...postForm, deposit: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Available From & Currently Available Checkbox */}
                    <div className="grid grid-cols-2 gap-4 items-center">
                      <div>
                        <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Available From</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Immediately, Next week" 
                          value={postForm.availableFrom}
                          disabled={postForm.currentlyAvailable}
                          onChange={(e) => setPostForm({ ...postForm, availableFrom: e.target.value })}
                          className={`w-full text-xs rounded-xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border outline-none transition-all ${
                            postForm.currentlyAvailable ? 'opacity-50 cursor-not-allowed' : ''
                          } ${
                            isDarkMode ? 'border-slate-750 text-white focus:border-[#2FED9A]/50' : 'border-slate-200 text-slate-850 focus:border-[#2FED9A]'
                          }`}
                        />
                      </div>
                      <div className="flex items-center h-full pt-5">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={postForm.currentlyAvailable}
                            onChange={(e) => setPostForm({ ...postForm, currentlyAvailable: e.target.checked })}
                            className="w-4 h-4 rounded border-slate-300 text-[#2FED9A] focus:ring-[#2FED9A]/20 accent-[#2FED9A]"
                          />
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Currently Available</span>
                        </label>
                      </div>
                    </div>

                    {/* Amenities tag selection */}
                    <div className="space-y-1.5 pt-2">
                      <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Amenities</label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'AC', 'WiFi', 'Attached Washroom', 'Washing Machine',
                          'Food Included', 'Maid', 'Parking', 'Power Backup'
                        ].map((amenity) => {
                          const isSelected = postForm.amenities.includes(amenity);
                          return (
                            <button
                              key={amenity}
                              type="button"
                              onClick={() => {
                                setPostForm(prev => {
                                  const has = prev.amenities.includes(amenity);
                                  return {
                                    ...prev,
                                    amenities: has ? prev.amenities.filter(a => a !== amenity) : [...prev.amenities, amenity]
                                  };
                                });
                              }}
                              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold border transition-all active:scale-95 ${
                                isSelected 
                                  ? 'border-[#2FED9A] bg-[#2FED9A]/10 text-green-700 dark:text-[#2FED9A]' 
                                  : 'border-slate-200 dark:border-slate-800 text-slate-400 bg-transparent'
                              }`}
                            >
                              <Home size={10} className="text-slate-400/80" />
                              <span>{amenity}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Short Description */}
                    <div className="pt-1">
                      <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Short Description</label>
                      <textarea
                        rows={3}
                        placeholder="Mention nearby landmarks, amenities, or restrictions..."
                        value={postForm.description}
                        onChange={(e) => setPostForm({ ...postForm, description: e.target.value })}
                        className={`w-full text-xs rounded-xl px-4 py-3 outline-none border transition-all resize-none ${
                          isDarkMode 
                            ? 'bg-slate-800 border-slate-700 text-white focus:border-[#2FED9A]/50 focus:ring-1 focus:ring-[#2FED9A]/20' 
                            : 'bg-slate-50 border-slate-200 text-slate-850 focus:border-[#2FED9A] focus:ring-1 focus:ring-[#2FED9A]/20'
                        }`}
                      />
                    </div>

                    {/* Photos upload area */}
                    <div className="pt-1">
                      <label className="text-[10px] font-bold text-slate-700 dark:text-slate-350 block mb-1.5">Photos</label>
                      <div className={`border-2 border-dashed rounded-3xl p-6 text-center flex flex-col items-center justify-center ${
                        isDarkMode ? 'border-slate-800 bg-slate-950/20' : 'border-slate-200 bg-slate-50/50'
                      }`}>
                        <Upload size={24} className="text-[#2FED9A] mb-2 animate-bounce" />
                        <h4 className="font-bold text-xs">Click to upload photos</h4>
                        <p className="text-[10px] text-slate-400 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-slate-100/10">
                    <button
                      onClick={handlePostSubmit}
                      className="w-full bg-[#2FED9A] text-[#0F172A] py-3.5 rounded-2xl font-black text-xs transition-transform active:scale-95 shadow-md shadow-[#2FED9A]/20 uppercase tracking-wider"
                    >
                      Post Listing Now
                    </button>
                  </div>

                </div>
              ) : (
                /* SUCCESS SCREEN */
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`p-8 rounded-[32px] text-center space-y-6 ${
                    isDarkMode ? 'bg-slate-900' : 'bg-white'
                  } border border-slate-100/10 shadow-xl`}
                >
                  <div className="w-16 h-16 bg-[#2FED9A]/15 text-[#2FED9A] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={36} />
                  </div>
                  
                  <div className="space-y-2">
                    <h2 className="text-xl font-black">Your Room Is Live!</h2>
                    <p className="text-xs text-slate-400 max-w-[220px] mx-auto">Your room is now visible on the map to tenants searching nearby area.</p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => {
                        setShowPostSuccess(false);
                        setPostStep(1);
                        setViewMode('map');
                        setCurrentTab('explore');
                      }}
                      className="w-full bg-[#2FED9A] text-[#0F172A] py-3 rounded-2xl font-black text-xs transition-transform active:scale-95 shadow-lg shadow-[#2FED9A]/20"
                    >
                      View On Map
                    </button>
                    <button
                      onClick={() => {
                        setShowPostSuccess(false);
                        setPostStep(1);
                        setIsOwnerDashboardOpen(true);
                      }}
                      className="w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white py-3 rounded-2xl font-black text-xs"
                    >
                      Manage Listing
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ----------------- SAVED ROOMS SCREEN ----------------- */}
          {currentTab === 'saved' && (
            <motion.div 
              key="saved"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="px-4 pt-4 pb-10 space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-black text-lg">Shortlisted Rooms ({savedRooms.length})</h3>
                <span className="text-xs text-slate-400 font-bold">Verified Direct Options</span>
              </div>

              {savedRooms.length > 0 ? (
                MOCK_ROOMS.filter(r => savedRooms.includes(r.id)).map((room) => (
                  <RoomCard 
                    key={room.id}
                    room={room}
                    isDarkMode={isDarkMode}
                    savedRooms={savedRooms}
                    onSaveToggle={(e) => handleSaveToggle(room.id, e)}
                    onClick={() => setSelectedRoom(room)}
                    matchScore={getMatchScore(room)}
                  />
                ))
              ) : (
                <div className="text-center py-20">
                  <Heart size={44} className="mx-auto text-slate-300 dark:text-slate-700 mb-3" />
                  <h4 className="font-bold text-sm">No Saved Listings</h4>
                  <p className="text-xs text-slate-400 mt-1">Tap the heart button on rooms you like to shortlist them here.</p>
                  <button 
                    onClick={() => setCurrentTab('explore')}
                    className="mt-4 bg-[#2FED9A] text-[#0F172A] text-xs px-5 py-2.5 rounded-xl font-bold"
                  >
                    Browse Rooms
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* ----------------- PROFILE & DASHBOARD ----------------- */}
          {currentTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="px-4 pt-4 pb-10 space-y-4"
            >
              {/* Profile Card Header */}
              <div className={`p-5 rounded-[28px] border ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
              } flex items-center gap-4`}>
                <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-200 border-4 border-[#2FED9A]/20">
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-sm flex items-center gap-1.5">
                    Alex Johnson 
                    <Badge color="bg-[#2FED9A]/15 text-green-700 dark:text-[#2FED9A]">Premium</Badge>
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">alex.j@gmail.com • +91 99998 88877</p>
                </div>
              </div>

              {/* Owner Dashboard Stats quick teaser */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsOwnerDashboardOpen(true)}
                  className={`p-4 rounded-[24px] text-left border ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                  }`}
                >
                  <Building2 size={24} className="text-[#2FED9A] mb-2" />
                  <h4 className="font-bold text-xs">Owner Dashboard</h4>
                  <p className="text-[9px] text-slate-400 mt-0.5">Leads, listings, stats</p>
                </button>
                <button
                  onClick={() => setIsFlatmateFinderOpen(true)}
                  className={`p-4 rounded-[24px] text-left border ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                  }`}
                >
                  <User size={24} className="text-blue-500 mb-2" />
                  <h4 className="font-bold text-xs">Flatmate Finder</h4>
                  <p className="text-[9px] text-slate-400 mt-0.5">Compatible roommates</p>
                </button>
              </div>

              {/* Navigation Menu Links */}
              <div className={`rounded-[28px] overflow-hidden border ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
              }`}>
                {[
                  { label: 'My Listings', desc: 'Manage your active properties', icon: Building2, action: () => setIsOwnerDashboardOpen(true) },
                  { label: 'Saved Rooms', desc: 'Shortlisted listings', icon: Heart, action: () => setCurrentTab('saved') },
                  { label: 'Scheduled Visits', desc: 'Check visitor status details', icon: Calendar, badge: '1 New' },
                  { label: 'Chat History', desc: 'Direct owner chat list', icon: MessageCircle, action: () => setIsChatOpen(true) },
                  { label: 'Premium Services', desc: 'Featured badge, boost visibility', icon: Award, labelColor: 'text-[#2FED9A]' },
                  { label: 'Settings', desc: 'Notifications, profile preferences', icon: Settings },
                  { label: 'Help Center', desc: 'FAQs, contact support helpline', icon: HelpCircle }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={item.action}
                    className={`w-full flex items-center justify-between p-4 text-left border-b last:border-b-0 transition-colors ${
                      isDarkMode ? 'border-slate-800 hover:bg-slate-800/40' : 'border-slate-50 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                        <item.icon size={18} className="text-slate-400" />
                      </div>
                      <div>
                        <h4 className={`font-bold text-xs ${item.labelColor || ''}`}>{item.label}</h4>
                        <p className="text-[9px] text-slate-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="bg-red-500 text-white text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md">{item.badge}</span>
                      )}
                      <ChevronRight size={14} className="text-slate-400" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Logout Button */}
              <button 
                onClick={() => navigate('/')}
                className="w-full py-4 text-red-500 text-xs font-bold rounded-[22px] border border-red-500/20 text-center hover:bg-red-500/10 active:scale-95 transition-all"
              >
                Log out of RoomSpot
              </button>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* BOTTOM NAVIGATION BAR */}
      <div className={`absolute bottom-0 left-0 right-0 border-t z-20 pb-safe shadow-lg transition-colors ${
        isDarkMode ? 'bg-[#0F172A] border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="flex justify-between items-center h-[70px] px-4 max-w-[500px] mx-auto w-full">
          {[
            { id: 'home' as const, label: 'Home', icon: Home },
            { id: 'explore' as const, label: 'Explore', icon: Compass },
            { id: 'post' as const, label: 'Post Room', icon: PlusCircle },
            { id: 'saved' as const, label: 'Saved', icon: Heart },
            { id: 'profile' as const, label: 'Profile', icon: User }
          ].map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className="flex-1 flex flex-col items-center justify-center h-full gap-1 active:scale-95 transition-transform"
              >
                <tab.icon 
                  size={20} 
                  className={`transition-colors ${isActive ? 'text-[#2FED9A]' : 'text-slate-400'}`} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={`text-[10px] font-bold ${isActive ? 'text-[#2FED9A]' : 'text-slate-400'}`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* ======================= OVERLAYS ======================= */}
      {/* ======================================================== */}

      {/* ROOM DETAIL SCREEN */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`absolute inset-0 z-30 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Header Overlay */}
            <div className={`p-4 flex items-center justify-between transition-colors ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
              <button 
                onClick={() => setSelectedRoom(null)} 
                className="flex items-center gap-1.5 p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 transition-colors"
              >
                <ArrowLeft size={18} />
                <span className="text-xs font-extrabold">Back to Search</span>
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={(e) => handleSaveToggle(selectedRoom.id, e)} 
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-red-500 transition-colors"
                >
                  <Heart size={18} fill={savedRooms.includes(selectedRoom.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-6">
              {/* Photo slider/gallery */}
              <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1">
                <div className="min-w-[280px] h-60 rounded-[28px] overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-150/10 shadow-sm">
                  <img src={selectedRoom.images[0]} alt={selectedRoom.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-[150px] h-60 rounded-[28px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0 flex flex-col items-center justify-center text-[#94A3B8] font-bold">
                  <span className="text-[10px]">No more photos</span>
                </div>
                <div className="min-w-[150px] h-60 rounded-[28px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0 flex flex-col items-center justify-center text-[#94A3B8] font-bold">
                  <span className="text-[10px]">No more photos</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex gap-2">
                <span className="bg-[#ECE9FC] text-[#8B5CF6] dark:bg-purple-950/60 dark:text-purple-300 text-[10px] font-black px-3.5 py-1.5 rounded-lg">
                  {selectedRoom.type}
                </span>
                <span className="bg-[#D1F7EC] text-[#0D9488] dark:bg-emerald-950/60 dark:text-emerald-300 text-[10px] font-black px-3.5 py-1.5 rounded-lg">
                  For {selectedRoom.gender === 'Any' ? 'Any' : selectedRoom.gender}
                </span>
              </div>

              {/* Title & Location Area */}
              <div className="space-y-1">
                <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                  {selectedRoom.area}, {selectedRoom.city}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-semibold">
                  <MapPin size={14} className="text-slate-400" /> {selectedRoom.distance || `${selectedRoom.area} Area`}
                </p>
              </div>

              {/* Details box grid */}
              <div className={`p-5 rounded-3xl border transition-all ${
                isDarkMode 
                  ? 'border-slate-800 bg-slate-900' 
                  : 'border-slate-100 bg-white shadow-sm'
              } grid grid-cols-4 gap-1 text-left`}>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-450 dark:text-slate-400 font-bold flex items-center gap-1">
                    <span className="text-slate-400">₹</span> Rent
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block mt-0.5">
                    ₹{selectedRoom.price.toLocaleString()}<span className="text-[10px] font-medium text-slate-450">/mo</span>
                  </span>
                </div>
                <div className="space-y-1 border-l border-slate-100 dark:border-slate-800 pl-3">
                  <span className="text-[10px] text-slate-450 dark:text-slate-400 font-bold block">
                    Deposit
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block mt-0.5">
                    ₹{selectedRoom.deposit.toLocaleString()}
                  </span>
                </div>
                <div className="space-y-1 border-l border-slate-100 dark:border-slate-800 pl-3">
                  <span className="text-[10px] text-slate-455 dark:text-slate-400 font-bold flex items-center gap-1">
                    <Calendar size={12} className="text-slate-400" /> Available
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block mt-0.5 truncate">
                    {selectedRoom.availableFrom || 'Immediately'}
                  </span>
                </div>
                <div className="space-y-1 border-l border-slate-100 dark:border-slate-800 pl-3">
                  <span className="text-[10px] text-slate-455 dark:text-slate-400 font-bold flex items-center gap-1">
                    <Users size={12} className="text-slate-400" /> Occupancy
                  </span>
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white block mt-0.5">
                    {selectedRoom.occupancy || 'Any'}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-base font-black text-slate-900 dark:text-white">Description</h3>
                <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
                  {selectedRoom.id === 'r0'
                    ? 'Peaceful single room in a vibrant neighborhood. Lots of greenery, close to IT parks.'
                    : selectedRoom.id === 'r2' 
                    ? 'Cozy shared PG accommodation near Powai and IIT Bombay. Perfect for students and young professionals.' 
                    : selectedRoom.id === 'r3'
                    ? 'Premium co-living suite in Nungambakkam, Chennai. Loaded with modern amenities, cleaning, and security.'
                    : selectedRoom.id === 'r1'
                    ? 'Premium single room in a peaceful sector of HSR Layout. Direct owner listing, no broker commissions.'
                    : 'Peaceful single room in a vibrant neighborhood. Lots of greenery, close to IT parks.'}
                </p>
              </div>

              {/* Amenities tags */}
              <div className="space-y-2">
                <h3 className="text-base font-black text-slate-900 dark:text-white">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.amenities.map((amenity, i) => (
                    <div 
                      key={i} 
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10px] font-extrabold border ${
                        isDarkMode 
                          ? 'border-slate-800 bg-slate-900 text-slate-300' 
                          : 'border-slate-200 bg-white text-slate-600 shadow-sm'
                      }`}
                    >
                      {getAmenityIcon(amenity)}
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Owner card */}
              <div className={`p-6 rounded-3xl border transition-all ${
                isDarkMode 
                  ? 'border-slate-800 bg-slate-900' 
                  : 'border-slate-100 bg-white shadow-sm'
              } space-y-5`}>
                <div className="space-y-1">
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Contact Owner</h3>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-450 font-extrabold flex items-center gap-1.5 leading-none uppercase tracking-wider">
                    <Shield size={12} className="fill-emerald-50 dark:fill-transparent text-emerald-600" /> Direct owner listing, no brokerage.
                  </p>
                </div>

                <div className="flex items-center gap-3.5 py-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 font-black text-sm flex items-center justify-center uppercase shadow-sm">
                    {selectedRoom.owner.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-900 dark:text-white">{selectedRoom.owner.name}</h4>
                    <p className="text-[9px] text-slate-450 font-bold mt-0.5">Property Owner</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a 
                    href={`tel:${selectedRoom.owner.phone}`}
                    className="w-full py-3.5 bg-[#111827] hover:bg-[#1f2937] dark:bg-slate-950 dark:hover:bg-slate-900 text-white rounded-2xl font-black text-xs transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Phone size={14} /> Call Owner
                  </a>
                  <button
                    onClick={() => {
                      setChatThreads(current => {
                        const exists = current.some(t => t.ownerName === selectedRoom.owner.name);
                        if (exists) return current;
                        return [{
                          id: 't' + Date.now(),
                          ownerName: selectedRoom.owner.name,
                          lastMsg: 'Hello! I am interested in your room.',
                          time: 'Just now',
                          unread: 0,
                          online: true,
                          avatar: selectedRoom.owner.avatar
                        }, ...current];
                      });
                      setActiveChatThread({
                        id: 't' + Date.now(),
                        ownerName: selectedRoom.owner.name,
                        lastMsg: '',
                        time: '',
                        unread: 0,
                        online: true,
                        avatar: selectedRoom.owner.avatar
                      });
                      setIsChatOpen(true);
                    }}
                    className="w-full py-3.5 bg-[#22C55E] hover:brightness-95 text-white rounded-2xl font-black text-xs transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-sm shadow-emerald-500/10"
                  >
                    <MessageSquare size={14} className="fill-white" strokeWidth={2.5} /> Chat on WhatsApp
                  </button>
                </div>

                <div className="pt-2 flex gap-2 items-start text-[9px] text-slate-450 dark:text-slate-400 leading-normal">
                  <Info size={14} className="text-slate-400 shrink-0 mt-0.5" />
                  <p>
                    Never pay any booking amount without verifying the property in person. RoomSpot is a discovery platform and does not verify individual listings.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLATMATE FINDER MODAL */}
      <AnimatePresence>
        {isFlatmateFinderOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className={`absolute inset-0 z-30 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
              <button onClick={() => setIsFlatmateFinderOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-sm flex items-center gap-1.5">
                <Sparkles size={16} className="text-[#2FED9A]" /> Flatmate Finder Match
              </h3>
              <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-6">
              <div className="bg-[#2FED9A]/10 border border-[#2FED9A]/20 p-4 rounded-[24px]">
                <h4 className="font-bold text-xs text-green-700 dark:text-[#2FED9A] flex items-center gap-1">
                  <Sparkles size={14} /> Smart Compatibility Score
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  We match you with flatmates based on preferred budget, dietary habits, smoking/drinking preferences, and workspace habits.
                </p>
              </div>

              {/* Flatmate profile cards */}
              <div className="space-y-4">
                {MOCK_FLATMATES.map((mate) => (
                  <div 
                    key={mate.id}
                    className={`p-5 rounded-[28px] border relative ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                    } shadow-sm space-y-4`}
                  >
                    {/* Compatibility Score badge */}
                    <div className="absolute top-4 right-4 bg-[#2FED9A]/10 text-green-600 dark:text-[#2FED9A] text-[10px] font-black px-2.5 py-1 rounded-xl flex items-center gap-1">
                      <Sparkles size={10} /> {mate.compatibility}% Match
                    </div>

                    <div className="flex items-center gap-3">
                      <img src={mate.image} alt={mate.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#2FED9A]/20" />
                      <div>
                        <h4 className="font-bold text-sm">{mate.name}, {mate.age}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">{mate.occupation} • Budget ₹{mate.budget}/mo</p>
                      </div>
                    </div>

                    {/* Lifestyle tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {mate.lifestyle.map((tag, i) => (
                        <span key={i} className={`text-[9px] font-bold px-2.5 py-1 rounded-lg ${
                          isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Connect Actions */}
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => {
                          setChatThreads(current => [
                            {
                              id: 't' + Date.now(),
                              ownerName: mate.name,
                              lastMsg: 'Hey, I checked your roommate profile!',
                              time: 'Just now',
                              unread: 0,
                              online: true,
                              avatar: mate.image
                            },
                            ...current
                          ]);
                          setActiveChatThread({
                            id: 't' + Date.now(),
                            ownerName: mate.name,
                            lastMsg: '',
                            time: '',
                            unread: 0,
                            online: true,
                            avatar: mate.image
                          });
                          setIsChatOpen(true);
                        }}
                        className="flex-1 py-2.5 rounded-xl font-bold text-xs bg-[#2FED9A] text-[#0F172A] text-center shadow-sm shadow-[#2FED9A]/10 active:scale-95 transition-all"
                      >
                        Send Message
                      </button>
                      <button className={`flex-1 py-2.5 rounded-xl font-bold text-xs border text-center active:scale-95 transition-all ${
                        isDarkMode ? 'border-slate-800 text-slate-300' : 'border-slate-200 text-slate-600'
                      }`}>
                        Ignore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VISIT BOOKING MODAL */}
      <AnimatePresence>
        {bookingRoom && (
          <div className="absolute inset-0 z-40 flex items-end justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingRoom(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`w-full rounded-t-[32px] p-6 space-y-6 relative z-10 ${
                isDarkMode ? 'bg-slate-900' : 'bg-white'
              }`}
            >
              {!showBookingSuccess ? (
                <>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-black text-base">Schedule Site Visit</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Book a physical visit directly with the owner.</p>
                    </div>
                    <button onClick={() => setBookingRoom(null)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Date Picker */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Calendar size={12} /> Select Date</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['Today', 'Tomorrow', 'Saturday', 'Sunday'].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setBookingDate(d)}
                            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                              bookingDate === d 
                                ? 'bg-[#2FED9A] text-[#0F172A] border-[#2FED9A]' 
                                : 'bg-transparent text-slate-400 border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time slots */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Clock size={12} /> Preferable Time Slot</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['10:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setBookingTime(t)}
                            className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                              bookingTime === t 
                                ? 'bg-[#2FED9A] text-[#0F172A] border-[#2FED9A]' 
                                : 'bg-transparent text-slate-400 border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (bookingDate && bookingTime) {
                        setShowBookingSuccess(true);
                      }
                    }}
                    className="w-full bg-[#2FED9A] text-[#0F172A] py-3.5 rounded-2xl font-black text-xs transition-transform active:scale-95 shadow-md shadow-[#2FED9A]/20"
                  >
                    Confirm Visit Booking
                  </button>
                </>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-[#2FED9A]/15 text-[#2FED9A] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={32} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-base">Visit Confirmed!</h4>
                    <p className="text-xs text-slate-400">The owner {bookingRoom.owner.name} will wait for you on {bookingDate} at {bookingTime}.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setShowBookingSuccess(false);
                      setBookingRoom(null);
                    }}
                    className="w-full bg-[#0F172A] dark:bg-slate-800 text-white py-3 rounded-2xl font-black text-xs"
                  >
                    Back to RoomSpot
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CHAT SYSTEM MODAL */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className={`absolute inset-0 z-40 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
              <button 
                onClick={() => {
                  if (activeChatThread) {
                    setActiveChatThread(null);
                  } else {
                    setIsChatOpen(false);
                  }
                }} 
                className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full"
              >
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-sm">
                {activeChatThread ? activeChatThread.ownerName : 'Direct Message Box'}
              </h3>
              <div className="w-10" />
            </div>

            {/* Chat list or active thread window */}
            {!activeChatThread ? (
              <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
                {chatThreads.map((thread) => (
                  <button
                    key={thread.id}
                    onClick={() => setActiveChatThread(thread)}
                    className={`w-full flex items-center justify-between p-4 rounded-[24px] border text-left active:scale-95 transition-all ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={thread.avatar} alt="User Avatar" className="w-12 h-12 rounded-full object-cover" />
                        {thread.online && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs">{thread.ownerName}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[180px]">{thread.lastMsg}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-[9px] text-slate-400">{thread.time}</p>
                      {thread.unread > 0 && (
                        <span className="bg-[#2FED9A] text-[#0F172A] text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1 inline-block">{thread.unread}</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                {/* Messages stream */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-4">
                  {chatMessages.map((msg, idx) => {
                    const isMe = msg.sender === 'me';
                    return (
                      <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3.5 rounded-[22px] max-w-[240px] text-xs font-medium shadow-sm ${
                          isMe 
                            ? 'bg-[#2FED9A] text-[#0F172A] rounded-tr-none' 
                            : 'bg-white dark:bg-slate-850 text-slate-800 dark:text-white rounded-tl-none border border-slate-100 dark:border-slate-800'
                        }`}>
                          <p>{msg.text}</p>
                          <span className="text-[8px] opacity-60 text-right block mt-1">{msg.time}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Input box */}
                <div className={`p-4 border-t flex gap-2 items-center ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                }`}>
                  <input 
                    type="text" 
                    placeholder="Type message here..." 
                    value={newMsgText}
                    onChange={(e) => setNewMsgText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className={`flex-1 text-xs rounded-xl px-4 py-3 border outline-none ${
                      isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-100 text-slate-700'
                    }`}
                  />
                  <button 
                    onClick={handleSendMessage}
                    className="p-3 bg-[#2FED9A] text-[#0F172A] rounded-xl active:scale-95 transition-all"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* NOTIFICATION CENTER MODAL */}
      <AnimatePresence>
        {isNotificationOpen && (
          <motion.div 
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            className={`absolute inset-0 z-40 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
              <h3 className="font-black text-sm flex items-center gap-1.5"><Bell size={18} /> RoomSpot Alerts</h3>
              <button onClick={() => setIsNotificationOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
              {notifications.map((n) => (
                <div 
                  key={n.id}
                  className={`p-4 rounded-[24px] border ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                  } shadow-sm flex items-start gap-3`}
                >
                  <div className={`p-2 rounded-xl shrink-0 ${
                    n.type === 'New Enquiry' ? 'bg-blue-100 text-blue-600' : 'bg-[#2FED9A]/10 text-green-700 dark:text-[#2FED9A]'
                  }`}>
                    {n.type === 'New Enquiry' ? <User size={16} /> : <Sparkles size={16} />}
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs">{n.title}</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">{n.desc}</p>
                    <span className="text-[8px] text-slate-400 block pt-1">{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OWNER DASHBOARD MODAL */}
      <AnimatePresence>
        {isOwnerDashboardOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className={`absolute inset-0 z-30 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
              <button onClick={() => setIsOwnerDashboardOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-sm">Owner Dashboard</h3>
              <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-6">
              {/* Stat grid widgets */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Active Rooms', val: activeListings.length },
                  { label: 'Views (24h)', val: '124' },
                  { label: 'Total Leads', val: ownerLeads.length }
                ].map((stat, i) => (
                  <div key={i} className={`p-3 rounded-2xl border text-center ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                  }`}>
                    <h4 className="text-lg font-black text-[#2FED9A]">{stat.val}</h4>
                    <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Active Listings list */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm">Your Posted Listings</h3>
                {activeListings.map((listing) => (
                  <div 
                    key={listing.id}
                    className={`p-4 rounded-[24px] border ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                    } shadow-sm space-y-3`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={listing.images[0]} alt="Listing Cover" className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-bold text-xs">{listing.title}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Rent: ₹{listing.price}/mo • {listing.area}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                      <button className="flex-1 py-2 rounded-xl text-[10px] font-bold border border-slate-200 dark:border-slate-700 text-center active:scale-95 transition-all">
                        Edit
                      </button>
                      <button className="flex-1 py-2 rounded-xl text-[10px] font-bold border border-slate-200 dark:border-slate-700 text-center active:scale-95 transition-all">
                        Pause
                      </button>
                      <button className="flex-1 py-2 rounded-xl text-[10px] font-bold bg-[#2FED9A]/15 text-green-700 dark:text-[#2FED9A] text-center active:scale-95 transition-all">
                        Boost Ad
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Leads manager */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm">Visitor Leads & Inquiries</h3>
                {ownerLeads.map((lead, idx) => (
                  <div 
                    key={idx}
                    className={`p-4 rounded-[24px] border ${
                      isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                    } shadow-sm flex items-center justify-between`}
                  >
                    <div>
                      <h4 className="font-bold text-xs">{lead.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Ad: {lead.property} • {lead.date}</p>
                      <span className="inline-block bg-blue-100 text-blue-800 text-[8px] font-bold px-2 py-0.5 rounded-md mt-1">{lead.status}</span>
                    </div>
                    
                    <div className="flex gap-1.5">
                      <a 
                        href={`tel:${lead.phone}`}
                        className="p-2 bg-[#2FED9A] text-[#0F172A] rounded-xl flex items-center justify-center active:scale-95 transition-all"
                      >
                        <Phone size={14} />
                      </a>
                      <button 
                        onClick={() => {
                          setChatThreads(current => [
                            {
                              id: 't' + Date.now(),
                              ownerName: lead.name,
                              lastMsg: 'Hello, you enquired about Room in Adyar.',
                              time: 'Just now',
                              unread: 0,
                              online: true,
                              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
                            },
                            ...current
                          ]);
                          setActiveChatThread({
                            id: 't' + Date.now(),
                            ownerName: lead.name,
                            lastMsg: '',
                            time: '',
                            unread: 0,
                            online: true,
                            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
                          });
                          setIsChatOpen(true);
                        }}
                        className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center active:scale-95 transition-all text-slate-600 dark:text-slate-300"
                      >
                        <MessageSquare size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CITIES WE COVER OVERLAY */}
      <AnimatePresence>
        {isAllCitiesOpen && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`absolute inset-0 z-30 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'} shadow-sm`}>
              <button 
                onClick={() => setIsAllCitiesOpen(false)} 
                className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-50 text-slate-700'}`}
              >
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-sm">Cities We Cover</h3>
              <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
              <div className="text-center space-y-2 max-w-[280px] mx-auto">
                <h2 className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Cities we cover</h2>
                <p className="text-xs text-slate-400 leading-normal">
                  Find the perfect room or flatmate in India's top metropolitan areas.
                </p>
              </div>

              {/* Grid of cities */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Mumbai', path: 'Mumbai' },
                  { name: 'Bangalore', path: 'Bangalore' },
                  { name: 'Delhi', path: 'Delhi' },
                  { name: 'Pune', path: 'Pune' },
                  { name: 'Hyderabad', path: 'Hyderabad' },
                  { name: 'Chennai', path: 'Chennai' },
                  { name: 'Kolkata', path: 'Kolkata' }
                ].map((city, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsAllCitiesOpen(false);
                      setSelectedCity(city.name);
                      setSearchQuery(city.name);
                    }}
                    className={`p-5 rounded-[28px] border text-left flex flex-col justify-between h-32 relative transition-all active:scale-95 group shadow-sm ${
                      isDarkMode 
                        ? 'bg-slate-900 border-slate-850 hover:bg-slate-800' 
                        : 'bg-white border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <h4 className="font-black text-sm">{city.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin size={10} className="text-slate-400/80" /> Explore rooms
                      </p>
                    </div>
                    
                    {/* Purple Circle Arrow button */}
                    <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100/10 group-hover:scale-105 transition-transform">
                      <ArrowRight size={14} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CITY PAGES DETAILED VIEW */}
      <AnimatePresence>
        {selectedCity && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className={`absolute inset-0 z-30 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
              <button onClick={() => setSelectedCity(null)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-sm">{selectedCity} Hub Overview</h3>
              <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
              {/* City Hero banner */}
              <div className="h-40 bg-slate-950 relative flex items-end p-5">
                <img src={POPULAR_CITIES.find(c => c.name === selectedCity)?.image} alt={selectedCity} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="relative z-10 text-white">
                  <span className="text-[10px] font-black uppercase bg-[#2FED9A] text-[#0F172A] px-2.5 py-0.5 rounded-full inline-block mb-1">Rental Hotspot</span>
                  <h2 className="text-xl font-black">{selectedCity} Broker-Free PG</h2>
                </div>
              </div>

              {/* Specific features listings */}
              <div className="p-5 space-y-6">
                <div>
                  <h3 className="font-bold text-sm mb-3">Popular Rental Locations in {selectedCity}</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield', 'Marathahalli'].map((area) => (
                      <button 
                        key={area}
                        onClick={() => { setSelectedCity(null); setSearchQuery(area); }}
                        className={`px-3 py-2 text-xs font-bold rounded-xl border ${
                          isDarkMode ? 'border-slate-800 bg-slate-900 hover:bg-slate-800' : 'border-slate-150 bg-white hover:bg-slate-50'
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rental insights */}
                <div className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} space-y-3`}>
                  <h4 className="font-bold text-xs flex items-center gap-1"><Sparkles size={14} className="text-[#2FED9A]" /> Rental Market Insights</h4>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-400">Avg. Single Room Rent</p>
                      <h4 className="font-black text-sm text-[#2FED9A] mt-0.5">₹8,500 - 12,000</h4>
                    </div>
                    <div>
                      <p className="text-slate-400">Avg. PG Shared Rent</p>
                      <h4 className="font-black text-sm mt-0.5">₹5,500 - 8,000</h4>
                    </div>
                  </div>
                </div>

                {/* Featured Rooms */}
                <div className="space-y-3">
                  <h3 className="font-bold text-sm">Available Rooms in {selectedCity}</h3>
                  {MOCK_ROOMS.filter(r => r.city.toLowerCase() === selectedCity.toLowerCase()).map((room) => (
                    <RoomCard 
                      key={room.id}
                      room={room}
                      isDarkMode={isDarkMode}
                      savedRooms={savedRooms}
                      onSaveToggle={(e) => handleSaveToggle(room.id, e)}
                      onClick={() => setSelectedRoom(room)}
                      matchScore={getMatchScore(room)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BLOG DETAIL MODAL */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className={`absolute inset-0 z-30 flex flex-col ${isDarkMode ? 'bg-[#0F172A]' : 'bg-white'}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
              <button onClick={() => setSelectedBlog(null)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                <ArrowLeft size={20} />
              </button>
              <h3 className="font-black text-sm">Rental Guide Hub</h3>
              <button className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                <Share2 size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
              <div className="h-52 bg-slate-100">
                <img src={selectedBlog.image} alt="Blog Cover" className="w-full h-full object-cover" />
              </div>
              
              <div className="p-5 space-y-4">
                <span className="text-[#2FED9A] text-[10px] font-black uppercase tracking-widest">{selectedBlog.category}</span>
                <h2 className="text-xl font-black leading-tight">{selectedBlog.title}</h2>
                
                <div className="flex items-center gap-2 text-xs text-slate-400 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-slate-600 dark:text-slate-300">By {selectedBlog.author}</span>
                  <span>•</span>
                  <span>{selectedBlog.time}</span>
                </div>

                <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-350 space-y-4 pt-2">
                  <p>Finding a suitable accommodation in Indian metro cities is a major milestone for students and working professionals. In most cases, broker fees take away a significant portion of your initial moving budget.</p>
                  <p>In this guide, we dive deep into the differences between PGs and hostels. Paying Guest (PG) configurations usually offer home-style amenities like custom meals, housekeeping, and semi-furnished private rooms. Hostels, on the other hand, are strictly communal, featuring common areas, recreation spaces, and double or triple sharing configurations.</p>
                  <p>Before locking in a lease agreement, check for water supplies, power backups, and proximity to your tech park or metro terminal to save on monthly commuting costs.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

// --- SUB-COMPONENTS ---

interface RoomCardProps {
  room: Room;
  isDarkMode: boolean;
  savedRooms: string[];
  onSaveToggle: (e: React.MouseEvent) => void;
  onClick: () => void;
  matchScore: number;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, isDarkMode, savedRooms, onSaveToggle, onClick, matchScore }) => {
  const isSaved = savedRooms.includes(room.id);
  return (
    <div 
      onClick={onClick}
      className={`p-4 rounded-[28px] border transition-all hover:shadow-md cursor-pointer ${
        isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      } flex gap-4`}
    >
      {/* Cover Image & Match score badge */}
      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0 relative">
        <img src={room.images[0]} alt={room.title} className="w-full h-full object-cover" />
        
        {/* Match score Badge */}
        <div className="absolute top-1.5 left-1.5 bg-[#0F172A]/85 backdrop-blur-md text-[#2FED9A] text-[8px] font-black px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
          <Sparkles size={8} /> {matchScore}% Match
        </div>
      </div>

      {/* Details info */}
      <div className="flex-1 flex flex-col justify-between py-0.5">
        <div>
          <div className="flex justify-between items-start gap-1">
            <span className="text-[#2FED9A] text-[9px] font-black uppercase tracking-wider">{room.type} • {room.occupancy}</span>
            
            {/* Heart save button */}
            <button 
              onClick={onSaveToggle}
              className={`p-1.5 rounded-full transition-all ${
                isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-50 text-slate-500'
              }`}
            >
              <Heart size={14} className={isSaved ? 'text-red-500' : ''} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
          
          <h4 className="font-bold text-xs text-slate-800 dark:text-white line-clamp-1 leading-tight mt-0.5">{room.title}</h4>
          <p className="text-[9px] text-slate-400 mt-1 flex items-center gap-0.5">
            <MapPin size={10} className="text-red-500" /> {room.area} ({room.distance})
          </p>
        </div>

        <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100/10">
          <div>
            <span className="text-[9px] text-slate-400 block font-bold">Monthly Rent</span>
            <span className="text-xs font-black text-[#2FED9A]">₹{room.price.toLocaleString()}</span>
          </div>
          {room.verified && (
            <span className="bg-green-500/10 text-green-700 dark:text-[#2FED9A] text-[8px] font-black uppercase px-2 py-0.5 rounded-md flex items-center gap-0.5">
              <Shield size={8} /> Verified
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

interface HowItWorksProps {
  isDarkMode?: boolean;
}

const HowItWorksSection: React.FC<HowItWorksProps> = ({ isDarkMode }) => {
  const [activeTab, setActiveTab] = useState<'tenant' | 'owner'>('tenant');
  
  const tenantSteps = [
    { step: '1', title: 'Find rooms near you', desc: 'Browse available rooms in your area in just a tap.' },
    { step: '2', title: 'View rooms on the map', desc: 'Check rent, room type, and distance before you decide.' },
    { step: '3', title: 'Call the owner directly', desc: 'No broker, no hidden charges. Connect instantly.' }
  ];

  const ownerSteps = [
    { step: '1', title: 'Post your room', desc: 'Fill out details and upload photos in under 2 minutes.' },
    { step: '2', title: 'Appear on the map', desc: 'Your room instantly becomes visible to thousands of nearby seekers.' },
    { step: '3', title: 'Receive direct inquiries', desc: 'Chat or call tenants directly with zero broker intervention.' }
  ];

  const currentSteps = activeTab === 'tenant' ? tenantSteps : ownerSteps;

  return (
    <div className="p-6 rounded-[32px] bg-[#0F172A] text-white border border-slate-800 shadow-2xl shadow-black/10 space-y-4">
      <div className="space-y-1">
        <h3 className="font-black text-base text-white">How It Works</h3>
        <p className="text-[10px] text-slate-400 leading-normal">
          Whether you're searching for a room or sharing one, getting started is simple.
        </p>
      </div>

      <div className="flex justify-between items-center pt-2">
        {/* Toggle tabs */}
        <div className="flex bg-slate-800 p-0.5 rounded-xl w-full border border-slate-700/50">
          <button
            onClick={() => setActiveTab('tenant')}
            className={`flex-1 py-2 text-[9px] font-black rounded-lg transition-colors uppercase ${
              activeTab === 'tenant' 
                ? 'bg-[#2FED9A] text-[#0F172A]' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            I need a room
          </button>
          <button
            onClick={() => setActiveTab('owner')}
            className={`flex-1 py-2 text-[9px] font-black rounded-lg transition-colors uppercase ${
              activeTab === 'owner' 
                ? 'bg-[#2FED9A] text-[#0F172A]' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            I have a room
          </button>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        {currentSteps.map((s, i) => (
          <div key={i} className="flex gap-3.5">
            <div className="w-6 h-6 rounded-full bg-[#2FED9A]/15 text-[#2FED9A] font-black text-xs flex items-center justify-center shrink-0 border border-[#2FED9A]/20">
              {s.step}
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">{s.title}</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
