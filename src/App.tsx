import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Search,
  Filter,
  Check,
  CheckCircle,
  ChevronUp,
  Star,
  Compass,
  Award,
  Truck,
  Users,
  ShieldCheck,
  Zap,
  HelpCircle,
  Menu,
  X,
  ChevronRight,
  Eye,
  Calendar,
  User,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import our custom data and modal sub-components
import {
  LOGO_URL,
  CONTACT_INFO,
  CATEGORIES,
  PRODUCTS,
  BRANCHES,
  BLOG_POSTS,
  TESTIMONIALS,
  GALLERY_ITEMS,
  POPULAR_SEARCHES,
  getWhatsAppUrl,
  generatePartsFinderMessage,
  generateProductInquiryMessage,
  generateContactMessage
} from './data';
import { Product, BlogPost, Branch, ProductCategory } from './types';
import QuickViewModal from './components/QuickViewModal';
import BlogModal from './components/BlogModal';

export default function App() {
  // Navigation & UI States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Search & Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Modal States
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);
  const [activeBlogPost, setActiveBlogPost] = useState<BlogPost | null>(null);

  // Recently Viewed State
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);

  // Parts Finder Form State
  const [partsFinderData, setPartsFinderData] = useState({
    make: '',
    model: '',
    year: '',
    part: '',
    branch: 'Victoria Falls Branch',
    name: '',
    phone: ''
  });

  // Contact Form State
  const [contactFormData, setContactFormData] = useState({
    name: '',
    phone: '',
    email: '',
    partNeeded: '',
    message: ''
  });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Gallery Filtering State
  const [activeGalleryCat, setActiveGalleryCat] = useState<'all' | 'products' | 'store' | 'team' | 'arrivals'>('all');

  // Interactive Branch Locator State
  const [selectedBranchId, setSelectedBranchId] = useState<string>('branch_vic_falls');

  // Deal of the Week Countdown (Simulated Real-Time Timer ticking downwards)
  const [countdown, setCountdown] = useState({
    days: 4,
    hours: 18,
    minutes: 42,
    seconds: 15
  });

  // Reference hooks for smooth navigation
  const finderRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const branchesRef = useRef<HTMLDivElement>(null);
  const blogRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Synchronize Scroll States for Sticky Nav and Back-to-top appearances
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (window.scrollY > 500) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update Deal of Week Countdown timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          // Reset countdown to keep page looking active at 2026 dates
          return { days: 4, hours: 12, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Set selected product for quick view and register in "recently viewed" array
  const handleProductQuickView = (product: Product) => {
    setActiveQuickViewProduct(product);
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== product.id);
      return [product.id, ...filtered].slice(0, 4); // Keep maximum of 4 items
    });
  };

  // Safe smooth scroll helpers
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Parts Finder WhatsApp action
  const handlePartsFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partsFinderData.make || !partsFinderData.model || !partsFinderData.part || !partsFinderData.name) {
      alert("Please complete all primary fields (Vehicle Make, Model, Part Needed, and Your Name) before submitting.");
      return;
    }
    const message = generatePartsFinderMessage(partsFinderData);
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Contact Form submit helper
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactFormData.name || !contactFormData.phone || !contactFormData.message) {
      alert("Please complete the Name, Phone, and Message fields.");
      return;
    }
    setContactSuccess(true);
    // Optionally open WhatsApp with the contact details
    const message = generateContactMessage(contactFormData);
    const url = getWhatsAppUrl(message);
    
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
      setContactSuccess(false);
      setContactFormData({ name: '', phone: '', email: '', partNeeded: '', message: '' });
    }, 1500);
  };

  // Triggered when user selects a category tile or popular tag
  const handleCategorySelect = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setSearchQuery(''); // Reset search text to avoid conflicting filters
    scrollToSection(productsRef);
  };

  // Triggered when clicking a popular search tag
  const handlePopularSearchClick = (term: string) => {
    setSearchQuery(term);
    setSelectedCategory('all');
    scrollToSection(productsRef);
  };

  // Filter products by search text and currently selected category tab
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.categorySlug === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.compatibleBrands.some(brand => brand.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Fetch product objects representing recently viewed list
  const recentlyViewedProducts = PRODUCTS.filter((p) => recentlyViewedIds.includes(p.id));

  // Determine current active branch details based on interactive locator tabs
  const activeBranch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  // Filter gallery items
  const filteredGalleryItems = GALLERY_ITEMS.filter((item) => {
    return activeGalleryCat === 'all' || item.category === activeGalleryCat;
  });

  return (
    <div className="bg-white text-neutral-900 min-h-screen relative font-sans">
      
      {/* 1. TOP HEADER / EMERGENCY BAR */}
      <div className="bg-[#061B45] text-white text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-mono">
              <Phone size={13} className="text-[#D71920]" strokeWidth={2.5} /> Vic Falls: {CONTACT_INFO.phone1}
            </span>
            <span className="flex items-center gap-1.5 font-mono">
              <Phone size={13} className="text-[#D71920]" strokeWidth={2.5} /> Hwange: {CONTACT_INFO.phone2}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-mono">
              <Mail size={13} className="text-[#D71920]" /> {CONTACT_INFO.email}
            </span>
            <span className="bg-[#D71920] text-white font-semibold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse">
              Fast WhatsApp Response
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN LOGO NAVIGATION */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-neutral-100' : 'bg-white py-4 border-b border-neutral-100'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          
          {/* Logo with clean styling */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={LOGO_URL}
              alt="Premier Motor Spares Zimbabwe Logo"
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-full object-cover border-2 border-[#003A8C] shadow-md group-hover:border-[#D71920] transition-colors duration-300"
            />
            <div className="leading-tight">
              <div className="font-extrabold text-lg md:text-xl text-[#061B45] uppercase tracking-tight flex items-center">
                Premier <span className="text-[#D71920] ml-1">Motor Spares</span>
              </div>
              <div className="text-xs font-semibold text-neutral-500 tracking-widest uppercase">
                Zimbabwe
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            <a href="#" className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1">Home</a>
            <button onClick={() => scrollToSection(categoriesRef)} className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1 cursor-pointer">Categories</button>
            <button onClick={() => scrollToSection(finderRef)} className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1 cursor-pointer">Parts Finder</button>
            <button onClick={() => scrollToSection(productsRef)} className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1 cursor-pointer">Products</button>
            <button onClick={() => scrollToSection(branchesRef)} className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1 cursor-pointer">Branches</button>
            <button onClick={() => scrollToSection(blogRef)} className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1 cursor-pointer">Blog</button>
            <button onClick={() => scrollToSection(contactRef)} className="text-sm font-bold text-[#061B45] hover:text-[#D71920] transition-colors py-1 cursor-pointer">Contact</button>
          </div>

          {/* Desktop CTA Find Your Part */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => scrollToSection(finderRef)}
              className="bg-[#D71920] hover:bg-[#061B45] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg hover:shadow-blue-900/10 cursor-pointer flex items-center gap-1.5 hover:scale-[1.03] active:scale-[0.97]"
            >
              <Zap size={14} /> Spec Inquiry
            </button>
          </div>

          {/* Hamburger triggering Mobile navigation */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-700 hover:text-[#D71920] transition-colors rounded-lg border border-neutral-200"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-neutral-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
                <a
                  href="#"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-bold text-neutral-800 hover:text-[#D71920] py-2 border-b border-neutral-50 flex justify-between items-center"
                >
                  Home <ChevronRight size={16} />
                </a>
                <button
                  onClick={() => { setMobileMenuOpen(false); scrollToSection(categoriesRef); }}
                  className="text-left text-base font-bold text-neutral-800 hover:text-[#D71920] py-2 border-b border-neutral-50 flex justify-between items-center cursor-pointer"
                >
                  Categories <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); scrollToSection(finderRef); }}
                  className="text-left text-base font-bold text-[#D71920] py-2 border-b border-neutral-50 flex justify-between items-center cursor-pointer"
                >
                  Parts Finder Form <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); scrollToSection(productsRef); }}
                  className="text-left text-base font-bold text-neutral-800 hover:text-[#D71920] py-2 border-b border-neutral-50 flex justify-between items-center cursor-pointer"
                >
                  Premium Spares Catalogue <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); scrollToSection(branchesRef); }}
                  className="text-left text-base font-bold text-neutral-800 hover:text-[#D71920] py-2 border-b border-neutral-50 flex justify-between items-center cursor-pointer"
                >
                  VIC Falls & Hwange Branches <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); scrollToSection(blogRef); }}
                  className="text-left text-base font-bold text-neutral-800 hover:text-[#D71920] py-2 border-b border-neutral-50 flex justify-between items-center cursor-pointer"
                >
                  Maintenance Tips <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); scrollToSection(contactRef); }}
                  className="text-left text-base font-bold text-neutral-800 hover:text-[#D71920] py-2 flex justify-between items-center cursor-pointer"
                >
                  Contact Info <ChevronRight size={16} />
                </button>

                <div className="grid grid-cols-2 gap-3 pt-3">
                  <a
                    href="tel:+263832843912"
                    className="flex items-center justify-center gap-2 bg-[#061B45] text-white py-3 rounded-xl text-xs font-bold"
                  >
                    <Phone size={14} /> Call Direct
                  </a>
                  <a
                    href={CONTACT_INFO.mainWhatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#22c55e] text-white py-3 rounded-xl text-xs font-bold"
                  >
                    <MessageSquare size={14} /> WhatsApp Chat
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 3. HERO AREA */}
      <header className="relative bg-[#061B45] text-white overflow-hidden py-16 lg:py-24">
        {/* Subtle decorative background overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-[#061B45] to-[#061B45]" />
        
        {/* Tech abstract vector lines on background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full border-4 border-[#D71920] blur-xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full border-4 border-[#003A8C] blur-2xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text instructions column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline bullet */}
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/15">
              <span className="h-2 w-2 rounded-full bg-[#D71920] animate-ping" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#F5F7FA]">
                Reliable Parts. Trusted Service.
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Quality Motor Spares for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#D71920]">
                Every Journey
              </span>
            </h1>

            <p className="text-neutral-300 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Supplying high-end reliable automotive parts, accessories, and premium maintenance products across Victoria Falls, Hwange, and broader Zimbabwe regions. Inspired by peak performance.
            </p>

            {/* Quick CTAs buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => scrollToSection(finderRef)}
                className="w-full sm:w-auto bg-[#D71920] hover:bg-white hover:text-[#061B45] text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                Find Your Part <ArrowRight size={16} />
              </button>
              <a
                href={CONTACT_INFO.mainWhatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#22c55e] hover:bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} /> WhatsApp Us
              </a>
              <button
                onClick={() => scrollToSection(categoriesRef)}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-xl transition-all border border-white/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                View Categories
              </button>
            </div>

            {/* High visual trust banners inside hero for extra depth */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10">
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <Award className="text-[#D71920]" size={20} />
                <div className="text-left">
                  <div className="text-sm font-bold block">Quality Parts</div>
                  <div className="text-[10px] text-neutral-400 font-medium">100% Guaranteed</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <Truck className="text-[#D71920]" size={20} />
                <div className="text-left">
                  <div className="text-sm font-bold block">Affordable</div>
                  <div className="text-[10px] text-neutral-400 font-medium">Competitive Prices</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <ShieldCheck className="text-[#D71920]" size={20} />
                <div className="text-left">
                  <div className="text-sm font-bold block">Reliable</div>
                  <div className="text-[10px] text-neutral-400 font-medium">Trusted Advice</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <Users className="text-[#D71920]" size={20} />
                <div className="text-left">
                  <div className="text-sm font-bold block">Customer First</div>
                  <div className="text-[10px] text-neutral-400 font-medium font-mono">2 Branches</div>
                </div>
              </div>
            </div>

          </div>

          {/* Hero visual banner mock image */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Backglow accent circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#D71920] to-[#003A8C] rounded-full filter blur-3xl opacity-30 animate-pulse duration-[8000ms]" />

              {/* Outstanding physical photo showcase card */}
              <div className="relative bg-white rounded-3xl p-4 shadow-2xl border border-white/10 overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl bg-neutral-900 group">
                  <img
                    src="https://i.pinimg.com/1200x/e0/75/42/e075427c0d643a35c44609e141e180c2.jpg"
                    alt="Heavy Duty Rotors - Durable rotors built for strong braking performance."
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061B45] via-transparent to-transparent opacity-90" />
                  
                  {/* Floating badge details */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="bg-[#D71920] text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase">
                      New Consignment
                    </span>
                    <h3 className="text-lg font-bold mt-1 text-white">Heavy-Duty Rotors</h3>
                    <p className="text-xs text-neutral-300 font-light truncate">In-stock for Toyota, Nissan, Mazda chassis</p>
                  </div>
                </div>

                {/* mini float stats row */}
                <div className="mt-4 flex justify-between items-center px-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={LOGO_URL}
                      alt="Local store logo small"
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block leading-none">Premier Spares</span>
                      <span className="text-[10px] text-neutral-500 font-mono">Vic Falls / Hwange</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                  </div>
                </div>
              </div>

              {/* Floating badges on corners */}
              <div className="absolute -top-6 -left-6 bg-white text-neutral-900 px-4 py-3 rounded-2xl shadow-xl border border-neutral-100 hidden sm:flex items-center gap-3 animate-bounce duration-[4000ms]">
                <div className="p-2 bg-red-100 rounded-lg text-[#D71920]">
                  <Award size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold font-mono">100% Genuine</div>
                  <div className="text-[10px] text-neutral-500">Premium Standards</div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white text-neutral-900 px-4 py-3 rounded-2xl shadow-xl border border-neutral-100 hidden sm:flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold font-mono">24H Assist</div>
                  <div className="text-[10px] text-[#22c55e] font-semibold">Online on WhatsApp</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </header>

      {/* POPULAR QUICK SEARCH TAGS SECTION */}
      <div className="bg-neutral-50 py-4 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 shrink-0 font-mono flex items-center gap-1">
            <Search size={12} /> Popular Searches:
          </span>
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {POPULAR_SEARCHES.map((tag) => (
              <button
                key={tag}
                onClick={() => handlePopularSearchClick(tag)}
                className="bg-white hover:bg-[#D71920] hover:text-white border border-neutral-200 text-xs font-semibold px-3 py-1 rounded-full transition-colors font-mono cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. DESIGN PRODUCT CATEGORY TILES */}
      <section ref={categoriesRef} id="categories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              Vehicle Component Categories
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45] tracking-tight">
              Wide Range of Premium Mechanical Spares
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              Browse our selection of quality automotive spare parts. All categories are fully stocked with options matching light hatchbacks, heavy diesel trucks, SUVs, and commuter cars.
            </p>
          </div>

          {/* Interactive Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => handleCategorySelect(cat.slug)}
                className="group relative h-96 rounded-2xl shadow-md hover:shadow-2xl overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-end p-6 border border-neutral-200/50"
              >
                {/* Background Image with covering crop and lazy-loading */}
                <img
                  src={cat.image}
                  alt={cat.name || "Category spare parts"}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle rich dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15 transition-opacity duration-300 group-hover:opacity-90 z-10" />
                
                {/* Available / Ask on WhatsApp Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-emerald-600/90 backdrop-blur-sm text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Available
                  </span>
                </div>

                {/* Content Container */}
                <div className="relative z-20 space-y-3 text-left">
                  {/* Category Title */}
                  <h3 className="text-base md:text-lg font-bold text-white tracking-tight group-hover:text-[#D71920] transition-colors leading-snug">
                    {cat.name}
                  </h3>
                  
                  {/* Category Short Description */}
                  <p className="text-neutral-300 text-xs leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                  
                  {/* View Parts Button / Link */}
                  <div className="pt-1 flex items-center justify-between">
                    <span className="bg-[#D71920] group-hover:bg-[#061B45] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5">
                      View Parts <ChevronRight size={13} className="transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    
                    {cat.partsCount && (
                      <span className="text-[10px] text-neutral-400 font-mono">
                        {cat.partsCount}+ Spares
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. SMART PARTS FINDER SECTION WITH WHATSAPP MESSAGE GENERATOR */}
      <section ref={finderRef} id="parts-finder" className="py-20 bg-[#F5F7FA] border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Context Left block */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[#D71920] font-mono text-sm font-semibold uppercase tracking-wider block">
                Instant Parts Request
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45] leading-tight">
                Can't find the exact part in our list? Use our Smart Parts Finder!
              </h2>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed font-light">
                Simply fill in your vehicle configuration below. Our automated system compiles your search criteria into a neat WhatsApp query and sends it directly to our sales representatives for stock checking.
              </p>

              {/* Outstanding workflow milestones */}
              <div className="space-y-4 pt-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-blue-100 text-[#003A8C] font-mono font-bold flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-[#061B45] text-sm md:text-base">Enter Car Specifics</h4>
                    <p className="text-neutral-500 text-xs">Let us know the Make, Model, Manufacture Year and parts required.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-red-100 text-[#D71920] font-mono font-bold flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-[#061B45] text-sm md:text-base">Select Closer GPS Branch</h4>
                    <p className="text-neutral-500 text-xs">Pick Victoria Falls or Hwange to let our local staff check shelves directly.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 font-mono font-bold flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-[#061B45] text-sm md:text-base">Open WhatsApp Securely</h4>
                    <p className="text-neutral-500 text-xs">Confirm submission to populate pre-filled chat details right on WhatsApp.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Finder Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-neutral-100 p-6 md:p-8 relative">
                
                {/* Visual red/navy design border bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#D71920] via-[#003A8C] to-[#D71920]" />

                <div className="mb-6">
                  <h3 className="font-extrabold text-xl text-[#061B45]">Fill Out Vehicle Questionnaire</h3>
                  <p className="text-neutral-500 text-xs mt-0.5">All details are formatted securely. No public accounts needed.</p>
                </div>

                <form onSubmit={handlePartsFinderSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Make */}
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Vehicle Make *</label>
                      <input
                        type="text"
                        placeholder="e.g. Toyota, Nissan, Ford"
                        required
                        value={partsFinderData.make}
                        onChange={(e) => setPartsFinderData({ ...partsFinderData, make: e.target.value })}
                        className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                      />
                    </div>
                    {/* Model */}
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Vehicle Model *</label>
                      <input
                        type="text"
                        placeholder="e.g. Hilux, Wish, Demio"
                        required
                        value={partsFinderData.model}
                        onChange={(e) => setPartsFinderData({ ...partsFinderData, model: e.target.value })}
                        className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                      />
                    </div>
                    {/* Year */}
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Vehicle Year *</label>
                      <input
                        type="text"
                        placeholder="e.g. 2012, 2018"
                        required
                        value={partsFinderData.year}
                        onChange={(e) => setPartsFinderData({ ...partsFinderData, year: e.target.value })}
                        className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    {/* Part Needed */}
                    <label className="text-xs font-bold text-neutral-700 block mb-1">Part Needed *</label>
                    <input
                      type="text"
                      placeholder="e.g. Front Brake Pads, Alternator Belt, Oil Filter"
                      required
                      value={partsFinderData.part}
                      onChange={(e) => setPartsFinderData({ ...partsFinderData, part: e.target.value })}
                      className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Branch select opt */}
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Preferred Branch Store *</label>
                      <select
                        value={partsFinderData.branch}
                        onChange={(e) => setPartsFinderData({ ...partsFinderData, branch: e.target.value })}
                        className="w-full text-sm border border-neutral-200 bg-white rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                      >
                        <option value="Victoria Falls Branch">Victoria Falls (Stand 7238)</option>
                        <option value="Hwange Branch">Hwange (Along Soonga Rd)</option>
                      </select>
                    </div>

                    {/* Customer Phone */}
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Your Contact Phone *</label>
                      <input
                        type="tel"
                        placeholder="e.g. +263 77..."
                        required
                        value={partsFinderData.phone}
                        onChange={(e) => setPartsFinderData({ ...partsFinderData, phone: e.target.value })}
                        className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Customer Name */}
                  <div>
                    <label className="text-xs font-bold text-neutral-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                      value={partsFinderData.name}
                      onChange={(e) => setPartsFinderData({ ...partsFinderData, name: e.target.value })}
                      className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#003A8C]/30 focus:border-[#003A8C] outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#D71920] hover:bg-[#061B45] text-white py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/10 hover:shadow-xl hover:shadow-blue-900/10 cursor-pointer"
                  >
                    <MessageSquare size={16} /> Submit & Generate WhatsApp Message
                  </button>

                  <p className="text-[10px] text-center text-neutral-400">
                    * Cliking submit will launch your native WhatsApp client with all values pre-written onto our representative.
                  </p>
                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. FEATURED PRODUCTS SECTION */}
      <section ref={productsRef} id="catalogue" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              Premium Spares Catalogue
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45]">
              Explore Our Featured Range of Parts
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              Use our real-time text search and category tabs below to instant-filter our stocked inventory. Click any card for detailed specs or live WhatsApp quotes.
            </p>
          </div>

          {/* Interactive Filters Bar (Search & Categories combo) */}
          <div className="bg-white rounded-2xl shadow-md border border-neutral-100 p-4 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Product, brand, serial, match..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm border border-neutral-200 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#D71920] transition-colors"
              />
              <Search className="absolute left-3.5 top-3 text-neutral-400" size={16} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-neutral-400 hover:text-red-500 text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Horizontal Categories Filter Bar */}
            <div className="w-full flex-1 overflow-x-auto scrollbar-none flex gap-2 justify-start md:justify-end px-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer whitespace-nowrap shrink-0 ${selectedCategory === 'all' ? 'bg-[#061B45] text-white border-[#061B45]' : 'bg-white hover:bg-neutral-50 text-[#061B45] border-neutral-200'}`}
              >
                All Parts
              </button>
              {/* Filter first 6 categories as neat tabs to fit page tidyly */}
              {CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer whitespace-nowrap shrink-0 ${selectedCategory === cat.slug ? 'bg-[#061B45] text-white border-[#061B45]' : 'bg-white hover:bg-neutral-50 text-[#061B45] border-neutral-200'}`}
                >
                  {cat.name.split(' & ')[0]}
                </button>
              ))}
              {selectedCategory !== 'all' && !CATEGORIES.slice(0,6).map(c=>c.slug).includes(selectedCategory) && (
                <span className="bg-[#D71920] text-white text-xs font-bold px-4 py-2 rounded-xl border border-[#D71920]">
                  {CATEGORIES.find(c => c.slug === selectedCategory)?.name} Selected
                </span>
              )}
            </div>

          </div>

          {/* Results Status Line */}
          <div className="mb-6 flex justify-between items-center text-xs text-neutral-500 font-mono">
            <div>
              Showing <span className="text-[#D71920] font-bold">{filteredProducts.length}</span> verified parts matched.
            </div>
            {selectedCategory !== 'all' && (
              <button
                onClick={() => setSelectedCategory('all')}
                className="text-[#D71920] font-semibold hover:underline"
              >
                Reset Filter
              </button>
            )}
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-neutral-50 rounded-2xl border border-dashed border-neutral-200">
              <HelpCircle className="mx-auto text-neutral-400 mb-3" size={36} />
              <h3 className="font-bold text-lg text-neutral-800">No Spares Found</h3>
              <p className="text-neutral-500 text-xs px-4 max-w-sm mx-auto mt-1">
                We might still have this in our physical stores. Please try clearing your filters, searching another brand, or send a request using our Parts Finder tool above!
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="bg-[#003A8C] hover:bg-[#D71920] text-white text-xs font-bold px-4 py-2 rounded-lg mt-4 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const specInquiryLink = getWhatsAppUrl(generateProductInquiryMessage(product.name, product.partNumber));
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-neutral-200 hover:border-[#D71920] overflow-hidden flex flex-col justify-between group transform hover:-translate-y-1 transition-all duration-300"
                  >
                    <div>
                      {/* Product Visual Container */}
                      <div className="h-44 w-full bg-neutral-50 overflow-hidden relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        {/* Compatibility Badges overlay */}
                        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                          {product.compatibleBrands.slice(0, 2).map((brand, bIdx) => (
                            <span key={bIdx} className="bg-black/75 text-white text-[9px] font-mono px-2 py-0.5 rounded uppercase">
                              {brand}
                            </span>
                          ))}
                        </div>

                        {/* Part ID number stamp */}
                        <div className="absolute bottom-2.5 right-2.5 bg-[#061B45] text-white text-[9px] font-mono px-2 py-0.5 rounded">
                          No: {product.partNumber}
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-4 space-y-2">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block font-mono">
                          {product.categoryName}
                        </span>
                        <h3 className="font-extrabold text-sm md:text-base text-[#061B45] group-hover:text-[#D71920] transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="text-neutral-500 text-xs line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                        
                        {/* Outstanding spec Benefit badge */}
                        <div className="text-[11px] text-green-700 bg-green-50 px-2 py-1 rounded border border-green-100/50 flex items-center gap-1">
                          <Check size={12} className="shrink-0" />
                          <span className="truncate">{product.benefit}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions and Price block footer */}
                    <div className="p-4 pt-0 mt-2">
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-50 mb-3">
                        <span className="text-xs text-neutral-400">Estimate:</span>
                        <span className="font-bold text-[#D71920] font-mono text-sm">{product.price || "Call"}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleProductQuickView(product)}
                          className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs py-2 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Eye size={12} /> Details
                        </button>
                        <a
                          href={specInquiryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#D71920] hover:bg-[#061B45] text-white text-xs font-bold py-2 rounded-xl transition-colors flex items-center justify-center gap-1 shadow-md shadow-red-500/10 text-center"
                        >
                          <MessageSquare size={12} /> Ask Code
                        </a>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* 7. RECENTLY VIEWED PRODUCTS BLOCK FOR CUSTOMER ENGAGEMENT */}
      {recentlyViewedProducts.length > 0 && (
        <section className="bg-neutral-50 py-12 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D71920]" />
              <h3 className="font-bold text-[#061B45] text-base md:text-lg">Your Recently Inspected Spares</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {recentlyViewedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleProductQuickView(p)}
                  className="bg-white border border-neutral-200/60 rounded-xl p-3 flex gap-3 items-center hover:border-[#D71920] hover:shadow-md transition-all cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-lg object-cover bg-neutral-100"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-neutral-800 truncate">{p.name}</h4>
                    <p className="text-[10px] text-neutral-400 font-mono mt-0.5 truncate">{p.partNumber}</p>
                    <span className="text-[10px] text-[#D71920] font-bold font-mono block mt-1">{p.price || "Inquire"}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. DEAL OF THE WEEK SECTION WITH LIVE DECREMENT COUNTDOWN */}
      <section className="py-20 bg-[#061B45] text-white overflow-hidden relative">
        {/* Abstract background graphics */}
        <div className="absolute top-0 right-0 w-80 h-full bg-linear-to-l from-[#D71920]/15 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Promo Left Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <span className="bg-[#D71920] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block animate-pulse">
                Claim before time runs out!
              </span>
              
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Deal of the Week: Heavy Duty SUV Brake Disc & Pad Combo Kit <span className="text-[#D71920]">Save 25% Today!</span>
              </h2>

              <p className="text-neutral-300 text-sm md:text-base leading-relaxed font-light">
                Secure uncompromised off-road stopping friction. The complete set includes high-heat ventilation disc rotors paired with fully thermal-cured carbon ceramic front pads matching Toyota Hilux, Fortuner, and Nissan NP300 platforms.
              </p>

              {/* Countdown Layout boxes */}
              <div className="flex justify-center lg:justify-start gap-3 md:gap-4 pt-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 md:p-4 text-center min-w-16 md:min-w-20">
                  <span className="text-2xl md:text-4xl font-extrabold text-white block font-mono">{countdown.days}</span>
                  <span className="text-[10px] md:text-xs text-neutral-400 uppercase font-bold tracking-wider">Days</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 md:p-4 text-center min-w-16 md:min-w-20">
                  <span className="text-2xl md:text-4xl font-extrabold text-[#D71920] block font-mono">
                    {countdown.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] md:text-xs text-neutral-400 uppercase font-bold tracking-wider">Hr</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 md:p-4 text-center min-w-16 md:min-w-20">
                  <span className="text-2xl md:text-4xl font-extrabold text-white block font-mono">
                    {countdown.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] md:text-xs text-neutral-400 uppercase font-bold tracking-wider">Min</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 md:p-4 text-center min-w-16 md:min-w-20">
                  <span className="text-2xl md:text-4xl font-extrabold text-[#D71920] block font-mono">
                    {countdown.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] md:text-xs text-neutral-400 uppercase font-bold tracking-wider">Sec</span>
                </div>
              </div>

              {/* Secure WhatsApp claim click button */}
              <div className="pt-4">
                <a
                  href={getWhatsAppUrl("Hello Premier Motor Spares Zimbabwe, I want to claim the 25% off Deal of the Week on the SUV Brake Disc & Pad Combo Kit. Please confirm stock availability.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#D71920] hover:bg-white hover:text-[#061B45] text-white font-extrabold py-3.5 px-8 rounded-xl transition-all shadow-xl shadow-red-600/30 inline-flex items-center gap-2"
                >
                  <Zap size={18} /> Claim Deal on WhatsApp
                </a>
              </div>
            </div>

            {/* Promo Right Column Visual Product Tile Showcase */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-neutral-900 border border-neutral-100">
                
                {/* Sale tag badge overlay */}
                <span className="absolute top-4 right-4 bg-[#D71920] text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full shadow-md z-15">
                  Save 25%
                </span>

                <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-neutral-100 mb-5">
                  <img
                    src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80"
                    alt="SUV Brake disc pad setup combo deal"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <div className="text-xs text-neutral-400 font-mono">CODE: PMS-DEAL-SUVDISC</div>
                  <h3 className="text-lg font-extrabold text-[#061B45] leading-tight">SUV Disc Rotor & Ceramic Pad Sync Kit</h3>
                  <p className="text-neutral-500 text-xs leading-relaxed">
                    Comes complete with 2 dynamic slotted rotors, full set of 4 heavy ceramic braking pads, thermal grease lube, and soundproofing shims.
                  </p>

                  <div className="flex justify-between items-center bg-neutral-50 p-3 rounded-xl border border-neutral-200/50">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Regular Price</span>
                      <span className="text-sm text-neutral-500 line-through font-mono">$120.00</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-green-600 uppercase tracking-wider font-bold block">Exclusive Promo</span>
                      <span className="text-xl font-bold text-[#D71920] font-mono">$89.99</span>
                    </div>
                  </div>

                  {/* Guaranteed brand stickers */}
                  <div className="flex justify-between items-center text-[10px] text-neutral-400 font-medium pt-2 border-t border-neutral-100">
                    <span>★ 4.9 Rating (38 Drivers)</span>
                    <span className="text-[#003A8C] font-mono font-bold">Toyota & Nissan Compatible</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE US SECTION (TRUST-BUILDING PILLARS WITH ICONS) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              The Premier Motor Spares Advantage
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45]">
              Why Drivers, Mechanics, and Businesses Trust Us
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              We understand that vehicle safety and reliability are non-negotiable. Here's how we've built our reputation over years of premier regional support.
            </p>
          </div>

          {/* Grid Layout containing 8 trust blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Box 1 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-blue-100 text-[#003A8C] rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <Award size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Quality Parts You Can Trust</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                We source directly from accredited global manufacturers. Rest assured, your safety is guaranteed with certified spares.
              </p>
            </div>

            {/* Box 2 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-red-100 text-[#D71920] rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <Truck size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Truly Affordable Prices</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                By bypassing third-party middlemen, we pass the savings directly to drivers, mechanics, and fleet managers.
              </p>
            </div>

            {/* Box 3 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Extremely Reliable Service</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                Our inventory count is updated daily. Call or text to confirm shelf stock in Hwange and Victoria Falls instantly.
              </p>
            </div>

            {/* Box 4 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-amber-100 text-amber-500 rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <Users size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Customer-Focused Advisors</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                No part numbers? No problem! Our friendly automotive technical advisers will help cross-reference specifications.
              </p>
            </div>

            {/* Box 5 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <Compass size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Expansive Inventory Range</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                From tiny alternator fuses to heavy duty suspension crossmembers: everything is curated in single unified locations.
              </p>
            </div>

            {/* Box 6 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <MapPin size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Two Convenient Flagship Stores</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                Collect what you need on-the-go from our primary storefronts in Hwange and Victoria Falls, Zimbabwe.
              </p>
            </div>

            {/* Box 7 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <MessageSquare size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Fast Direct WhatsApp Queries</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                Get high-priority attention. WhatsApp inquiries are addressed by seasoned staff members in minutes.
              </p>
            </div>

            {/* Box 8 */}
            <div className="p-6 bg-neutral-50 hover:bg-white rounded-2xl hover:shadow-xl border border-neutral-100 transition-all duration-300">
              <div className="h-12 w-12 bg-red-100 text-[#D71920] rounded-xl flex items-center justify-center mb-5 shrink-0 shadow-sm">
                <Users size={24} />
              </div>
              <h3 className="font-extrabold text-base text-[#061B45] mb-2">Trusted by Pro Mechanics</h3>
              <p className="text-neutral-500 text-xs leading-relaxed">
                From taxi operators to mining transport companies: we maintain critical supply lines so business never stops.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 10. BRANCH LOCATOR & STORE GEOMETRY SECTION */}
      <section ref={branchesRef} id="branches" className="py-20 bg-[#F5F7FA] border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              Store & Branch Locator
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45]">
              Visit Our Convenient Store Locations
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              Call, WhatsApp, or navigate directly using GPS directions. Our branches in Victoria Falls and Hwange are fully staffed and loaded with stock.
            </p>
          </div>

          {/* Interactive Branch Switcher layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left selector cards column */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {BRANCHES.map((branch) => {
                const isSelected = selectedBranchId === branch.id;
                return (
                  <div
                    key={branch.id}
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`p-6 rounded-2xl border text-left transition-all cursor-pointer ${isSelected ? 'bg-white shadow-xl border-l-8 border-l-[#D71920] border-r-neutral-200 border-t-neutral-200 border-b-neutral-200' : 'bg-white/60 hover:bg-white/90 border-neutral-200/65'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className={`text-[10px] font-bold uppercase font-mono tracking-wider px-2.5 py-0.5 rounded-full inline-block ${isSelected ? 'bg-red-100 text-[#D71920]' : 'bg-neutral-100 text-neutral-500'}`}>
                          Store Location
                        </span>
                        <h3 className="font-extrabold text-lg text-[#061B45] mt-1.5">{branch.name}</h3>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-blue-50 text-[#003A8C] flex items-center justify-center">
                        <MapPin size={16} />
                      </div>
                    </div>

                    <p className="text-neutral-600 text-sm mb-4 font-light flex items-start gap-2">
                      <MapPin size={16} className="text-[#D71920] shrink-0 mt-0.5" />
                      {branch.address}
                    </p>

                    <p className="text-neutral-500 text-xs mb-6 flex items-start gap-2 font-mono">
                      <Clock size={14} className="text-[#003A8C] shrink-0 mt-0.5" />
                      {branch.hours}
                    </p>

                    {/* Direct actions inside selection card */}
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-100">
                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                        className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs py-2 rounded-lg text-center flex items-center justify-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Phone size={11} /> Call
                      </a>
                      <a
                        href={`https://wa.me/${branch.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-50 hover:bg-emerald-600 text-white font-bold text-xs py-2 rounded-lg text-center flex items-center justify-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MessageSquare size={11} /> Chat
                      </a>
                      <a
                        href={branch.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#003A8C] hover:bg-[#D71920] text-white font-bold text-xs py-2 rounded-lg text-center flex items-center justify-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        GPS Map
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Map Embed Visual */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-4 shadow-2xl border border-neutral-100 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center pb-3 border-b border-neutral-100 mb-4">
                  <span className="text-xs font-bold text-[#003A8C] tracking-wide uppercase flex items-center gap-1.5">
                    <Compass size={14} /> Active Google Map Overlay for:
                  </span>
                  <span className="text-xs text-neutral-500 font-mono font-bold uppercase tracking-wider text-[#D71920]">
                    {activeBranch.name.split(' ')[0]}
                  </span>
                </div>
                
                {/* Embedded Frame Iframe Container */}
                <div className="h-72 md:h-96 w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100 shadow-inner relative">
                  <iframe
                    src={activeBranch.googleMapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title={`Google Map representation of ${activeBranch.name}`}
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-50 flex flex-col sm:flex-row justify-between items-center gap-3">
                <span className="text-xs text-neutral-400">Unable to navigate? Ask for offline directions via WhatsApp.</span>
                <a
                  href={`https://wa.me/${activeBranch.whatsapp.replace(/[^0-9]/g, '')}?text=Please%20send%20me%20accurate%20directions%20to%20your%20${encodeURIComponent(activeBranch.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-800 hover:bg-neutral-900 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors inline-block"
                >
                  Request Street Specs
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 11. BLOG / EDUCATIONAL BLOG MAINTENANCE TIPS */}
      <section ref={blogRef} id="blog" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              Educational Resource Hub
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45]">
              Automotive Diagnostics & Maintenance Tips
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              Learn how to diagnose mechanical systems at home. Save time, prolong your vehicle's utility lifespan, and prevent minor noise issues from turning into major engine overhauls.
            </p>
          </div>

          {/* Grid Layout of 6 Blogs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-neutral-200/60 overflow-hidden flex flex-col justify-between group transform hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="h-48 w-full overflow-hidden bg-neutral-100 relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    <span className="absolute bottom-3 left-3 bg-[#D71920] text-white text-[9px] font-mono font-semibold uppercase px-2 py-0.5 rounded">
                      #{post.tags[0]}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex gap-2 items-center text-[10px] text-neutral-400 font-mono">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>By {post.author.split(' ')[0]}</span>
                    </div>

                    <h3 className="font-extrabold text-base md:text-lg text-[#061B45] group-hover:text-[#D71920] transition-colors leading-tight line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-neutral-500 text-xs md:text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-neutral-50 mt-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#003A8C] uppercase tracking-wider block">
                    Read Complete Guide
                  </span>
                  <button
                    onClick={() => setActiveBlogPost(post)}
                    className="bg-neutral-100 hover:bg-[#D71920] hover:text-white text-neutral-800 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 12. TESTIMONIALS SECTION */}
      <section className="py-20 bg-neutral-50 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              Verified Driver Reviews
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45]">
              Trusted by Drivers, Mechanics, and Businesses
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              Here is what safari fleet operators, commercial mining mechanics, and daily commuters across Matabeleland North have to say about our premium service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-neutral-200/50 p-6 md:p-8 flex flex-col justify-between relative"
              >
                {/* Quote visual element overlay */}
                <div className="absolute -top-3 left-8 h-8 w-8 bg-[#D71920] text-white rounded-full flex items-center justify-center font-serif text-xl font-bold italic shadow-md">
                  “
                </div>

                <div className="space-y-4 pt-2">
                  {/* Verified rating stars */}
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-neutral-600 text-sm italic leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-50 flex items-center gap-3">
                  {/* Avatar Initial circle placeholder */}
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-[#003A8C] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-neutral-900 block leading-tight">{t.name}</h4>
                    <span className="text-[10px] text-neutral-400 font-mono">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 13. GALLERY DISPLAY GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono">
              Arrivals & Stock Showrooms
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45]">
              Our Shop Floor & Inventory Arrivals
            </h2>
            <div className="h-1 w-20 bg-[#D71920] mx-auto rounded-full" />
            <p className="text-neutral-600 font-light text-sm md:text-base">
              Take a visual tour inside our Victoria Falls Stand Stand and check new stock arrivals. We maintain a high level of shop organization and professional shelf logistics.
            </p>
          </div>

          {/* Interactive filter tabs for gallery */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {(['all', 'products', 'store', 'team', 'arrivals'] as const).map((catName) => (
              <button
                key={catName}
                onClick={() => setActiveGalleryCat(catName)}
                className={`text-xs font-bold px-4 py-2 rounded-xl transition-all border cursor-pointer uppercase tracking-wider font-mono ${activeGalleryCat === catName ? 'bg-[#D71920] text-white border-[#D71920]' : 'bg-white hover:bg-neutral-50 text-neutral-600 border-neutral-200'}`}
              >
                {catName === 'all' ? 'All Images' : catName}
              </button>
            ))}
          </div>

          {/* Gallery representation grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredGalleryItems.map((item) => (
              <div
                key={item.id}
                className="group relative h-64 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Dark info overlay block */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-white/20 backdrop-blur-md text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded mb-1.5 inline-block uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h4 className="text-white font-extrabold text-sm md:text-base">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 14. MODERN CONTACT SECTION WITH PRE-FILLED WHATSAPP GENERATION */}
      <section ref={contactRef} id="contact" className="py-20 bg-[#F5F7FA] border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            
            {/* Contact Information Cards Column */}
            <div className="flex flex-col justify-between space-y-6">
              
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-[#D71920] font-mono block mb-2">
                  Direct Spares Connection Desk
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#061B45] tracking-tight">
                  Have a Spare Part Query? Contact Us Directly Today!
                </h2>
                <p className="text-neutral-600 font-light text-sm md:text-base mt-2">
                  Our specialized sales helpdesks in Matabeleland North are waiting to address your questions. Choose your preferred mechanism to sync with us.
                </p>
              </div>

              {/* Direct Card info grids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Box A */}
                <div className="bg-white rounded-2xl p-5 border border-neutral-200/50 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="bg-blue-50 text-[#003A8C] text-[9px] font-bold uppercase px-2.5 py-1 rounded-md inline-block">
                      Victoria Falls Office
                    </span>
                    <h4 className="font-extrabold text-base text-neutral-800">Ken Matandirotya</h4>
                    <p className="text-neutral-500 text-xs">Stand 7238, Victoria Falls, Zimbabwe</p>
                  </div>
                  <div className="pt-4 border-t border-neutral-50 mt-4 space-y-2">
                    <a href={`tel:+263832843912`} className="text-xs font-bold text-[#061B45] hover:text-[#D71920] block font-mono">
                      📞 {CONTACT_INFO.phone1}
                    </a>
                    <a href={CONTACT_INFO.mainWhatsappLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-green-600 hover:underline block font-mono">
                      💬 WhatsApp Online
                    </a>
                  </div>
                </div>

                {/* Box B */}
                <div className="bg-white rounded-2xl p-5 border border-neutral-200/50 shadow-sm flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="bg-red-50 text-[#D71920] text-[9px] font-bold uppercase px-2.5 py-1 rounded-md inline-block">
                      Hwange Sales Desk
                    </span>
                    <h4 className="font-extrabold text-base text-neutral-800">Tinashe Shoko</h4>
                    <p className="text-neutral-500 text-xs">Along Soonga Rd, Hwange, Zimbabwe</p>
                  </div>
                  <div className="pt-4 border-t border-neutral-50 mt-4 space-y-2">
                    <a href={`tel:+263772324027`} className="text-xs font-bold text-[#061B45] hover:text-[#D71920] block font-mono">
                      📞 {CONTACT_INFO.phone2}
                    </a>
                    <a href="https://wa.me/263732324027" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-green-600 hover:underline block font-mono">
                      💬 WhatsApp Online
                    </a>
                  </div>
                </div>

              </div>

              {/* General details link strip */}
              <div className="bg-white rounded-2xl p-5 border border-neutral-100 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-red-100 text-[#D71920] flex items-center justify-center">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block uppercase font-mono leading-none">Unified Email Address</span>
                    <span className="text-sm font-bold text-[#061B45]">{CONTACT_INFO.email}</span>
                  </div>
                </div>
                <span className="text-xs text-neutral-400 hidden md:inline">Checked Daily</span>
              </div>

            </div>

            {/* General Contact Form input panel */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-neutral-100 relative">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#D71920]" />

              <h3 className="font-extrabold text-xl text-[#061B45] mb-2">Send Direct General Inquiry</h3>
              <p className="text-neutral-500 text-xs mb-6Leading-relaxed">
                Need specialized assistance? Complete this card to pre-write a direct contact dispatch.
              </p>

              {contactSuccess ? (
                <div className="h-full flex flex-col items-center justify-center py-10 bg-emerald-50 rounded-2xl border border-emerald-100 text-center px-4">
                  <CheckCircle className="text-emerald-500 mb-2" size={40} />
                  <h4 className="font-bold text-neutral-900 text-lg">Inquiry Compiled Successfully!</h4>
                  <p className="text-neutral-600 text-xs max-w-sm mx-auto mt-1">
                    Opening WhatsApp chat with our primary service agent prefilled with your requirements...
                  </p>
                  <span className="text-[10px] text-neutral-400 mt-4 block font-mono">Please standby...</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        required
                        value={contactFormData.name}
                        onChange={(e) => setContactFormData({ ...contactFormData, name: e.target.value })}
                        className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#D71920] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Your Phone Number *</label>
                      <input
                        type="tel"
                        placeholder="e.g. +263..."
                        required
                        value={contactFormData.phone}
                        onChange={(e) => setContactFormData({ ...contactFormData, phone: e.target.value })}
                        className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#D71920] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        placeholder="e.g. john@yourdomain.cz"
                        value={contactFormData.email}
                        onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                        className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#D71920] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-neutral-700 block mb-1">Specialist Part Requested</label>
                      <input
                        type="text"
                        placeholder="Part number or description"
                        value={contactFormData.partNeeded}
                        onChange={(e) => setContactFormData({ ...contactFormData, partNeeded: e.target.value })}
                        className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#D71920] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-neutral-700 block mb-1">Your Message *</label>
                    <textarea
                      placeholder="Please write down what you need assistance with..."
                      required
                      rows={4}
                      value={contactFormData.message}
                      onChange={(e) => setContactFormData({ ...contactFormData, message: e.target.value })}
                      className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#D71920] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#D71920] hover:bg-[#061B45] text-white py-3.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    Send General Query via WhatsApp
                  </button>
                  <p className="text-[9px] text-neutral-400 text-center">
                    Submitting this form redirects dynamically using official safe text payloads.
                  </p>
                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* 15. BRAND FOOTER WITH DETAILED SCHEMATICS */}
      <footer className="bg-[#061B45] text-white pt-16 pb-24 border-t-4 border-[#D71920]">
        <div className="max-w-7xl mx-auto px-4 divide-y divide-white/10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            
            {/* Leftmost Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={LOGO_URL}
                  alt="Premier Motor Spares footer logo representation"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover border-2 border-white"
                />
                <div>
                  <h3 className="font-extrabold text-[#D71920] text-lg uppercase tracking-tight">
                    PREMIER <span className="text-white block text-xs tracking-wider">MOTOR SPARES</span>
                  </h3>
                  <span className="text-[10px] text-neutral-400 font-mono">ZIMBABWE</span>
                </div>
              </div>

              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Premium independent supplier of genuine equivalent and reliable high-end replacement spare parts for Toyota, Nissan, Mazda, Honda and light medium cargo logistics fleets.
              </p>

              <div className="flex gap-4 pt-2">
                <a
                  href="https://facebook.com/PremierMotorSparesZimbabwe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-[#D71920] h-8 w-8 rounded-full flex items-center justify-center transition-colors text-white text-xs font-bold"
                >
                  F
                </a>
                <a
                  href="https://instagram.com/PremierMotorSparesZimbabwe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-[#D71920] h-8 w-8 rounded-full flex items-center justify-center transition-colors text-white text-xs font-bold"
                >
                  I
                </a>
              </div>
            </div>

            {/* Quick Navigation links column */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-widest text-neutral-200">Catalog Links</h4>
              <ul className="space-y-2 text-xs text-neutral-400">
                <li><button onClick={() => handleCategorySelect("brake-pads-braking-systems")} className="hover:text-white transition-colors cursor-pointer">Braking Solutions</button></li>
                <li><button onClick={() => handleCategorySelect("bearings")} className="hover:text-white transition-colors cursor-pointer">Bearings Hubs</button></li>
                <li><button onClick={() => handleCategorySelect("cooling-system-solutions")} className="hover:text-white transition-colors cursor-pointer">Cooling Solutions</button></li>
                <li><button onClick={() => handleCategorySelect("filters")} className="hover:text-white transition-colors cursor-pointer">Filters & Tune Ups</button></li>
                <li><button onClick={() => handleCategorySelect("suspension-parts")} className="hover:text-white transition-colors cursor-pointer">Heavy Suspension</button></li>
                <li><button onClick={() => handleCategorySelect("engine-oils-lubricants")} className="hover:text-white transition-colors cursor-pointer">Engine Lubricants</button></li>
              </ul>
            </div>

            {/* Store locator details in footer */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-widest text-[#D71920]">Victoria Falls Store</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Stand 7238, Victoria Falls, Zimbabwe <br />
                <span className="block font-sans text-[11px] text-neutral-300 font-bold mt-1">📞 Call: {CONTACT_INFO.phone1}</span>
                <span className="block font-mono text-[10px] text-[#22c55e] leading-none mt-1">✓ Available on WhatsApp</span>
              </p>
            </div>

            {/* Hwange locator details in footer */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-widest text-neutral-100">Hwange Store</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Along Soonga Rd, Hwange, Zimbabwe <br />
                <span className="block font-sans text-[11px] text-neutral-300 font-bold mt-1">📞 Call: {CONTACT_INFO.phone2}</span>
                <span className="block font-mono text-[10px] text-[#22c55e] leading-none mt-1">✓ Available on WhatsApp</span>
              </p>
            </div>

          </div>

          {/* Copyright row */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
            <span>© 2026 Premier Motor Spares Zimbabwe. All rights reserved.</span>
            <div className="flex gap-4">
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); scrollToSection(productsRef); }} className="hover:underline hover:text-white">Product Index</button>
              <button onClick={() => scrollToSection(finderRef)} className="hover:underline hover:text-white">Parts Finder Desk</button>
              <button onClick={() => scrollToSection(branchesRef)} className="hover:underline hover:text-white">Store Map</button>
            </div>
          </div>

        </div>
      </footer>

      {/* 16. FLOATING WHATSAPP CHAT HOVER BUTTON (BOTTOM RIGHT) */}
      <a
        href={CONTACT_INFO.mainWhatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-8 right-6 z-40 bg-[#22c55e] hover:bg-emerald-600 text-white h-14 w-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-105 group pulse-whatsapp"
        aria-label="Direct Chat on WhatsApp"
      >
        <MessageSquare size={30} />
        {/* Hover label description */}
        <span className="absolute right-16 scale-0 group-hover:scale-100 bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap transition-transform origin-right duration-200">
          Chat Spares Online Now
        </span>
      </a>

      {/* 17. BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 md:bottom-24 right-6 z-40 bg-white text-neutral-800 border border-neutral-200 hover:bg-[#D71920] hover:text-white h-11 w-11 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          aria-label="Back to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* 18. INNOVATIVE FEATURE: MOBILE BOTTOM ACTION NAVIGATION BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-200 flex lg:hidden items-center justify-around py-2.5 px-4 shadow-[0_-5px_15px_-3px_rgba(0,0,0,0.08)]">
        <a
          href="tel:+263832843912"
          className="flex flex-col items-center gap-1 text-center shrink-0"
        >
          <span className="h-10 w-10 rounded-full bg-blue-50 text-[#003A8C] flex items-center justify-center">
            <Phone size={18} />
          </span>
          <span className="text-[10px] font-extrabold text-neutral-700">Call Branch</span>
        </a>

        <a
          href={CONTACT_INFO.mainWhatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-center shrink-0 -translate-y-4"
        >
          <span className="h-14 w-14 rounded-full bg-[#22c55e] text-white flex items-center justify-center shadow-xl border-4 border-white pulse-whatsapp">
            <MessageSquare size={24} />
          </span>
          <span className="text-[10px] font-extrabold text-green-700">WhatsApp Spares</span>
        </a>

        <button
          onClick={() => scrollToSection(finderRef)}
          className="flex flex-col items-center gap-1 text-center shrink-0 cursor-pointer"
        >
          <span className="h-10 w-10 rounded-full bg-red-50 text-[#D71920] flex items-center justify-center">
            <Zap size={18} />
          </span>
          <span className="text-[10px] font-extrabold text-neutral-700">Find Part</span>
        </button>
      </div>

      {/* 19. REUSABLE MODALS RENDER AREA */}
      <QuickViewModal
        product={activeQuickViewProduct}
        onClose={() => setActiveQuickViewProduct(null)}
      />

      <BlogModal
        post={activeBlogPost}
        onClose={() => setActiveBlogPost(null)}
      />

    </div>
  );
}
