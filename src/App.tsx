import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dumbbell, 
  Users, 
  Trophy, 
  Clock, 
  Phone, 
  MessageCircle, 
  Star, 
  CheckCircle, 
  ArrowRight,
  Menu,
  X,
  Heart,
  TrendingUp,
  Shield,
  Target,
  Calendar,
  MapPin,
  Mail,
  ChevronDown,
  Zap
} from 'lucide-react';

// Navigation Component
const Navigation = ({ currentPage, setCurrentPage }: { currentPage: string; setCurrentPage: (page: string) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Programs' },
    { id: 'pricing', label: 'Membership' },
    { id: 'trainers', label: 'Coaches' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">CrossFit</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id 
                    ? 'text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-orange-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-700 transition-colors"
            >
              Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setCurrentPage('contact');
                  setIsMenuOpen(false);
                }}
                className="w-full bg-orange-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-700"
              >
                Free Trial
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Hero Section
const HeroSection = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900 overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-10">
      <div className="absolute inset-0" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      }} />
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center bg-orange-600/20 backdrop-blur-sm border border-orange-500/30 rounded-full px-6 py-3 mb-8">
          <Zap className="h-5 w-5 text-orange-400 mr-2" />
          <span className="text-orange-300 font-semibold">Limited Offer: Free Trial Class This Week!</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Transform Your Body
          <span className="block text-orange-400">Transform Your Life</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Join a supportive community that helps you lose fat, build muscle, and gain confidence. 
          <span className="text-orange-400 font-semibold"> No experience needed.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg shadow-orange-600/30 flex items-center"
          >
            Book Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
          <button 
            onClick={() => window.open('https://wa.me/919999988888', '_blank')}
            className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg flex items-center"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </button>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-400">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>Beginner Friendly</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>Women Safe Environment</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>Expert Coaches</span>
          </div>
        </div>
      </motion.div>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <ChevronDown className="h-8 w-8 text-white/50" />
    </motion.div>
  </section>
);

// Benefits Section
const BenefitsSection = () => {
  const benefits = [
    {
      icon: Target,
      title: "Lose Fat Fast",
      description: "High-intensity workouts that burn calories for hours after your session ends.",
      color: "orange"
    },
    {
      icon: Dumbbell,
      title: "Build Real Muscle",
      description: "Progressive training that creates lean, functional strength you can see and feel.",
      color: "blue"
    },
    {
      icon: Users,
      title: "Join a Community",
      description: "Never work out alone. Find motivation, friends, and accountability partners.",
      color: "green"
    },
    {
      icon: Heart,
      title: "Boost Confidence",
      description: "Watch yourself accomplish goals you never thought possible.",
      color: "red"
    },
    {
      icon: Clock,
      title: "Efficient Workouts",
      description: "Get maximum results in 45-60 minutes. Perfect for busy schedules.",
      color: "purple"
    },
    {
      icon: Shield,
      title: "Safe & Supportive",
      description: "Professional coaches who scale every movement to your fitness level.",
      color: "teal"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Why People Choose <span className="text-orange-600">CrossFit</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We don't just help you get fit. We help you transform your entire life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow"
            >
              <div className={`w-14 h-14 rounded-xl bg-${benefit.color}-100 flex items-center justify-center mb-6`}>
                <benefit.icon className={`h-7 w-7 text-${benefit.color}-600`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Social Proof Section
const SocialProofSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      age: 32,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      before: "78 kg",
      after: "62 kg",
      weeks: "16 weeks",
      quote: "I was terrified of gyms. The coaches here made me feel welcome from day one. I've lost 16 kg and gained so much confidence!",
      rating: 5
    },
    {
      name: "Rahul Verma",
      age: 28,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      before: "70 kg",
      after: "82 kg",
      weeks: "20 weeks",
      quote: "Never thought I'd enjoy working out. The community here is incredible. I've gained muscle and made lifelong friends.",
      rating: 5
    },
    {
      name: "Anjali Patel",
      age: 41,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
      before: "85 kg",
      after: "68 kg",
      weeks: "24 weeks",
      quote: "As a busy mom, I needed something efficient. The workouts are intense but the coaches scale everything. Best decision ever!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Real People. <span className="text-orange-600">Real Results.</span>
          </h2>
          <p className="text-xl text-gray-600">
            See what our members are achieving
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-300 fill-current" />
                  ))}
                </div>
                <p className="text-white text-lg italic">"{testimonial.quote}"</p>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.age} years old</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <div className="text-center">
                      <p className="text-gray-500 text-sm">Before</p>
                      <p className="text-2xl font-bold text-gray-900">{testimonial.before}</p>
                    </div>
                    <ArrowRight className="h-6 w-6 text-orange-600" />
                    <div className="text-center">
                      <p className="text-gray-500 text-sm">After</p>
                      <p className="text-2xl font-bold text-green-600">{testimonial.after}</p>
                    </div>
                  </div>
                  <p className="text-center text-sm text-orange-600 font-semibold mt-3">
                    {testimonial.weeks}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => window.open('https://wa.me/919999988888', '_blank')}
            className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 inline-flex items-center"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

// Programs Overview Section
const ProgramsSection = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => {
  const programs = [
    {
      title: "Beginner Foundation",
      description: "Perfect if you've never worked out before. Learn proper form and build confidence.",
      duration: "4 weeks",
      frequency: "3x per week",
      features: ["Movement fundamentals", "Scaled workouts", "Personal coaching", "Progress tracking"]
    },
    {
      title: "Fat Loss Accelerator",
      description: "High-intensity workouts designed to burn fat and boost metabolism.",
      duration: "Ongoing",
      frequency: "4-5x per week",
      features: ["HIIT training", "Strength building", "Nutrition guidance", "Weekly check-ins"]
    },
    {
      title: "Strength & Performance",
      description: "For those ready to push their limits and build serious strength.",
      duration: "Ongoing",
      frequency: "5x per week",
      features: ["Advanced programming", "Competition prep", "Mobility work", "Performance metrics"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Programs Designed for <span className="text-orange-600">Your Goals</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            No matter where you're starting from, we have a path for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl p-8 ${
                index === 1 
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-2xl scale-105' 
                  : 'bg-gray-50 border-2 border-gray-200'
              }`}
            >
              {index === 1 && (
                <div className="bg-white text-orange-600 text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className={`text-2xl font-bold mb-4 ${index === 1 ? 'text-white' : 'text-gray-900'}`}>
                {program.title}
              </h3>
              <p className={`mb-6 ${index === 1 ? 'text-orange-100' : 'text-gray-600'}`}>
                {program.description}
              </p>
              <div className={`mb-6 p-4 rounded-xl ${index === 1 ? 'bg-white/20' : 'bg-white'}`}>
                <div className="flex justify-between mb-2">
                  <span className={index === 1 ? 'text-orange-100' : 'text-gray-500'}>Duration</span>
                  <span className={`font-semibold ${index === 1 ? 'text-white' : 'text-gray-900'}`}>{program.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className={index === 1 ? 'text-orange-100' : 'text-gray-500'}>Frequency</span>
                  <span className={`font-semibold ${index === 1 ? 'text-white' : 'text-gray-900'}`}>{program.frequency}</span>
                </div>
              </div>
              <ul className="space-y-2 mb-8">
                {program.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <CheckCircle className={`h-5 w-5 mr-3 ${index === 1 ? 'text-green-300' : 'text-green-600'}`} />
                    <span className={index === 1 ? 'text-white' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setCurrentPage('contact')}
                className={`w-full py-3 rounded-full font-bold transition-all ${
                  index === 1
                    ? 'bg-white text-orange-600 hover:bg-gray-100'
                    : 'bg-orange-600 text-white hover:bg-orange-700'
                }`}
              >
                Start Your Journey
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Community Section
const CommunitySection = () => (
  <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            More Than a Gym. <span className="text-orange-400">A Family.</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            When you join CrossFit, you're joining a community that celebrates every win, 
            supports you through challenges, and pushes you to be better every day.
          </p>
          <div className="space-y-4 mb-8">
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-orange-400 mr-4" />
              <span className="text-lg">Morning, afternoon, and evening classes</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-orange-400 mr-4" />
              <span className="text-lg">Women-only sessions available</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-orange-400 mr-4" />
              <span className="text-lg">Community events and challenges</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-orange-400 mr-4" />
              <span className="text-lg">Nutrition workshops and cooking classes</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-orange-400">500+</p>
              <p className="text-gray-300">Happy Members</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-orange-400">50+</p>
              <p className="text-gray-300">Transformations</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-orange-400">5</p>
              <p className="text-gray-300">Years Active</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop"
            alt="Group workout"
            className="rounded-2xl shadow-lg"
          />
          <img 
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop"
            alt="Trainer coaching"
            className="rounded-2xl shadow-lg mt-8"
          />
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop"
            alt="Community event"
            className="rounded-2xl shadow-lg -mt-8"
          />
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop"
            alt="Success celebration"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </div>
  </section>
);

// Trainer Highlights Section
const TrainerHighlightsSection = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => {
  const trainers = [
    {
      name: "Amit Kumar",
      role: "Head Coach",
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&h=300&fit=crop",
      certifications: ["CF-L2", "CrossFit Kids", "Nutrition Specialist"],
      experience: "8 years",
      specialty: "Strength & Conditioning"
    },
    {
      name: "Sneha Reddy",
      role: "Fat Loss Expert",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
      certifications: ["CF-L1", "Women's Health", "Mobility Coach"],
      experience: "6 years",
      specialty: "Beginner Transformations"
    },
    {
      name: "Vikram Singh",
      role: "Performance Coach",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      certifications: ["CF-L3", "Olympic Lifting", "Sports Performance"],
      experience: "10 years",
      specialty: "Competition Prep"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Your <span className="text-orange-600">Coaches</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Certified experts who care about your success
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img 
                src={trainer.image} 
                alt={trainer.name}
                className="w-full h-72 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{trainer.name}</h3>
                <p className="text-orange-600 font-semibold mb-4">{trainer.role}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Trophy className="h-4 w-4 mr-2" />
                    <span>{trainer.specialty}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{trainer.experience} experience</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trainer.certifications.map((cert, i) => (
                    <span key={i} className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => setCurrentPage('trainers')}
            className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105"
          >
            Meet All Coaches
          </button>
        </div>
      </div>
    </section>
  );
};

// Objection Handling Section
const ObjectionHandlingSection = () => {
  const objections = [
    {
      question: "I've never worked out before. Is this for me?",
      answer: "Absolutely! We specialize in helping beginners. Every workout is scaled to your fitness level. Our coaches will guide you through every movement."
    },
    {
      question: "I'm worried about getting injured.",
      answer: "Safety is our top priority. We teach proper form before adding intensity. Our coaches provide hands-on guidance to ensure you move safely."
    },
    {
      question: "I'm a woman and feel intimidated by gyms.",
      answer: "We have a women-only session and many female members. Our environment is supportive, not competitive. You'll feel welcome from day one."
    },
    {
      question: "I don't have time for long workouts.",
      answer: "Our workouts are designed to be efficient. Most sessions are 45-60 minutes including warm-up and cool-down. Maximum results, minimum time."
    },
    {
      question: "What if I can't afford it?",
      answer: "We offer flexible plans starting at just ₹500/month. We believe fitness should be accessible. Ask about our payment options."
    },
    {
      question: "Can I try before I commit?",
      answer: "Yes! Book your FREE trial class. Experience our community, meet our coaches, and see if it's right for you. No obligation."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Got <span className="text-orange-600">Questions?</span>
          </h2>
          <p className="text-xl text-gray-600">
            We've got answers. Here's what people ask us most.
          </p>
        </div>

        <div className="space-y-4">
          {objections.map((objection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-orange-600 mr-3">Q.</span>
                {objection.question}
              </h3>
              <p className="text-gray-600 ml-8">{objection.answer}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button 
            onClick={() => window.open('https://wa.me/919999988888', '_blank')}
            className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 inline-flex items-center"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

// Offer Section
const OfferSection = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <section className="py-20 bg-gradient-to-br from-orange-600 to-red-600 text-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
          <Clock className="h-5 w-5 mr-2" />
          <span className="font-semibold">Limited Slots Available This Week!</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Start Your <span className="text-yellow-300">Transformation</span> Today
        </h2>
        
        <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
          Book your FREE trial class and experience what makes CrossFit different. 
          No commitment. No pressure. Just results.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-4xl font-bold text-yellow-300 mb-2">FREE</div>
              <div className="text-orange-100">Trial Class</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-300 mb-2">1-on-1</div>
              <div className="text-orange-100">Consultation</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-300 mb-2">Custom</div>
              <div className="text-orange-100">Fitness Plan</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Book Your Free Trial
          </button>
          <button 
            onClick={() => window.open('https://wa.me/919999988888', '_blank')}
            className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Chat on WhatsApp
          </button>
        </div>

        <p className="text-orange-200 mt-6 text-sm">
          Only 5 free trial slots left this week. Don't miss out!
        </p>
      </motion.div>
    </div>
  </section>
);

// Final CTA Section
const FinalCTASection = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <section className="py-20 bg-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
        Ready to <span className="text-orange-600">Change Your Life?</span>
      </h2>
      <p className="text-xl text-gray-600 mb-8">
        Join hundreds of members who've transformed their bodies and confidence.
        Your journey starts with one step.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => setCurrentPage('contact')}
          className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105 shadow-lg"
        >
          Start Your Fitness Journey
        </button>
        <button 
          onClick={() => window.open('https://wa.me/919999988888', '_blank')}
          className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
        >
          <MessageCircle className="mr-2 h-5 w-5" />
          Chat on WhatsApp
        </button>
      </div>
    </div>
  </section>
);

// Footer Component
const Footer = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Dumbbell className="h-8 w-8 text-orange-500" />
            <span className="text-2xl font-bold">CrossFit</span>
          </div>
          <p className="text-gray-400">
            Transform your body, transform your life. Join our supportive community today.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><button onClick={() => setCurrentPage('home')} className="text-gray-400 hover:text-orange-500">Home</button></li>
            <li><button onClick={() => setCurrentPage('about')} className="text-gray-400 hover:text-orange-500">About Us</button></li>
            <li><button onClick={() => setCurrentPage('services')} className="text-gray-400 hover:text-orange-500">Programs</button></li>
            <li><button onClick={() => setCurrentPage('pricing')} className="text-gray-400 hover:text-orange-500">Membership</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              9999988888
            </li>
            <li className="flex items-center">
              <Mail className="h-4 w-4 mr-2" />
              info@crossfit.com
            </li>
            <li className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Your Location, City
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-orange-500">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-orange-500">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-orange-500">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                  </a>
                </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2024 CrossFit. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Home Page Component
const HomePage = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <>
    <HeroSection setCurrentPage={setCurrentPage} />
    <BenefitsSection />
    <SocialProofSection />
    <ProgramsSection setCurrentPage={setCurrentPage} />
    <CommunitySection />
    <TrainerHighlightsSection setCurrentPage={setCurrentPage} />
    <ObjectionHandlingSection />
    <OfferSection setCurrentPage={setCurrentPage} />
    <FinalCTASection setCurrentPage={setCurrentPage} />
  </>
);

// About Page Component
const AboutPage = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <div className="pt-16">
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Story: <span className="text-orange-400">Empowering Transformations</span>
            </h1>
            <p className="text-xl text-gray-300 mb-6">
              We started CrossFit with a simple mission: to create a gym where everyone feels welcome, 
              regardless of their fitness level.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Founded in 2019, we've helped over 500 members transform their bodies and lives. 
              Our approach combines expert coaching, supportive community, and proven training methods.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">500+</div>
                <div className="text-gray-400">Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">50+</div>
                <div className="text-gray-400">Transformations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">5</div>
                <div className="text-gray-400">Years</div>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
              alt="Gym interior"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>

    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Values</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-10 w-10 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Community First</h3>
            <p className="text-gray-600">
              We believe fitness is better together. Our members become family.
            </p>
          </div>
          <div className="text-center p-8">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="h-10 w-10 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Safety Always</h3>
            <p className="text-gray-600">
              Proper form and injury prevention are at the heart of everything we do.
            </p>
          </div>
          <div className="text-center p-8">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="h-10 w-10 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Results Driven</h3>
            <p className="text-gray-600">
              We use proven methods that deliver real, measurable results.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-20 bg-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8">
          Ready to Join Our <span className="text-orange-600">Family?</span>
        </h2>
        <button 
          onClick={() => setCurrentPage('contact')}
          className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105"
        >
          Book Your Free Trial
        </button>
      </div>
    </section>
  </div>
);

// Services Page Component
const ServicesPage = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <div className="pt-16">
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Our <span className="text-orange-400">Programs</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Whatever your goal, we have a program designed to help you achieve it.
        </p>
      </div>
    </section>

    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Group Classes</h2>
            <p className="text-gray-600 mb-6">
              High-energy group sessions led by expert coaches. Perfect for those who thrive on community motivation.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Small class sizes (max 12)</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Multiple time slots daily</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Scaled for all levels</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Warm-up and cool-down included</li>
            </ul>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
            alt="Group class"
            className="rounded-2xl shadow-lg"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <img 
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop"
            alt="Personal training"
            className="rounded-2xl shadow-lg order-2 lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Personal Training</h2>
            <p className="text-gray-600 mb-6">
              One-on-one sessions customized to your specific goals and needs. Get focused attention and accelerate your results.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Fully personalized programs</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Flexible scheduling</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Detailed progress tracking</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Nutrition guidance included</li>
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Online Coaching</h2>
            <p className="text-gray-600 mb-6">
              Get expert guidance from anywhere. Perfect for busy professionals or those who prefer working out at home.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Custom workout plans</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Video form checks</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Weekly check-ins</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> 24/7 support via WhatsApp</li>
            </ul>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop"
            alt="Online coaching"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>

    <section className="py-20 bg-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8">
          Which Program is Right for <span className="text-orange-600">You?</span>
        </h2>
        <button 
          onClick={() => setCurrentPage('contact')}
          className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105"
        >
          Get a Free Consultation
        </button>
      </div>
    </section>
  </div>
);

// Pricing Page Component
const PricingPage = ({ setCurrentPage }: { setCurrentPage: (page: string) => void }) => (
  <div className="pt-16">
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Flexible <span className="text-orange-400">Membership</span> Plans
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Affordable pricing with no hidden fees. Choose the plan that fits your goals.
        </p>
      </div>
    </section>

    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Basic Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
            <p className="text-gray-600 mb-6">Perfect for beginners</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">₹500</span>
              <span className="text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> 3 classes per week</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Access to equipment</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Basic orientation</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Community access</li>
            </ul>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="w-full bg-gray-900 text-white py-3 rounded-full font-bold hover:bg-gray-800 transition-colors"
            >
              Get Started
            </button>
          </motion.div>

          {/* Popular Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-2xl p-8 shadow-2xl scale-105"
          >
            <div className="bg-white text-orange-600 text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <p className="text-orange-100 mb-6">Best value for serious results</p>
            <div className="mb-6">
              <span className="text-4xl font-bold">₹1200</span>
              <span className="text-orange-100">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-300 mr-3" /> Unlimited classes</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-300 mr-3" /> Access to all equipment</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-300 mr-3" /> Personalized programming</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-300 mr-3" /> Nutrition guidance</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-300 mr-3" /> Progress tracking</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-300 mr-3" /> Priority booking</li>
            </ul>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="w-full bg-white text-orange-600 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
            >
              Get Started
            </button>
          </motion.div>

          {/* Premium Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Elite</h3>
            <p className="text-gray-600 mb-6">Maximum support & results</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">₹1800</span>
              <span className="text-gray-600">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Everything in Pro</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> 2 personal training sessions</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Custom meal plans</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Weekly check-ins</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> 24/7 coach access</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-green-600 mr-3" /> Body composition analysis</li>
            </ul>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="w-full bg-gray-900 text-white py-3 rounded-full font-bold hover:bg-gray-800 transition-colors"
            >
              Get Started
            </button>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Still Not Sure?</h3>
          <p className="text-gray-600 mb-6">
            Try us risk-free with our FREE trial class. No commitment required.
          </p>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105"
          >
            Book Your Free Trial
          </button>
        </div>
      </div>
    </section>
  </div>
);

// Trainers Page Component
const TrainersPage = () => (
  <div className="pt-16">
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Meet Our <span className="text-orange-400">Expert Coaches</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Certified professionals dedicated to your success
        </p>
      </div>
    </section>

    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Amit Kumar",
              role: "Head Coach",
              image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop",
              certifications: ["CF-L2", "CrossFit Kids", "Nutrition Specialist"],
              experience: "8 years",
              specialty: "Strength & Conditioning",
              bio: "Amit has helped over 200 members achieve their fitness goals. His patient approach makes him perfect for beginners."
            },
            {
              name: "Sneha Reddy",
              role: "Fat Loss Expert",
              image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
              certifications: ["CF-L1", "Women's Health", "Mobility Coach"],
              experience: "6 years",
              specialty: "Beginner Transformations",
              bio: "Sneha specializes in helping women feel confident in the gym. Her supportive style has transformed countless lives."
            },
            {
              name: "Vikram Singh",
              role: "Performance Coach",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
              certifications: ["CF-L3", "Olympic Lifting", "Sports Performance"],
              experience: "10 years",
              specialty: "Competition Prep",
              bio: "Vikram's competitive background and expertise help athletes push their limits safely and effectively."
            },
            {
              name: "Priya Mehta",
              role: "Mobility Specialist",
              image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
              certifications: ["CF-L1", "FMS Level 2", "Yoga Instructor"],
              experience: "5 years",
              specialty: "Injury Prevention",
              bio: "Priya ensures every member moves well and stays injury-free. Her mobility work is game-changing."
            },
            {
              name: "Rajesh Patel",
              role: "Nutrition Coach",
              image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
              certifications: ["Certified Nutritionist", "Sports Dietetics"],
              experience: "7 years",
              specialty: "Nutrition & Meal Planning",
              bio: "Rajesh helps members understand that nutrition is 80% of the equation. His practical approach works."
            },
            {
              name: "Ananya Iyer",
              role: "CrossFit Kids Coach",
              image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
              certifications: ["CrossFit Kids", "Child Development"],
              experience: "4 years",
              specialty: "Youth Fitness",
              bio: "Ananya makes fitness fun for kids. Her classes build confidence and healthy habits for life."
            }
          ].map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img 
                src={trainer.image} 
                alt={trainer.name}
                className="w-full h-72 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{trainer.name}</h3>
                <p className="text-orange-600 font-semibold mb-2">{trainer.role}</p>
                <p className="text-gray-600 mb-4 text-sm">{trainer.bio}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Trophy className="h-4 w-4 mr-2" />
                    <span>{trainer.specialty}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{trainer.experience} experience</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trainer.certifications.map((cert, i) => (
                    <span key={i} className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

// Contact Page Component
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, you'd send this to your backend
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Start Your <span className="text-orange-400">Transformation</span> Today
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Book your FREE trial class or chat with us on WhatsApp. 
                We're here to help you achieve your fitness goals.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-orange-400 mr-4" />
                  <span className="text-lg">9999988888</span>
                </div>
                <div className="flex items-center">
                  <MessageCircle className="h-6 w-6 text-orange-400 mr-4" />
                  <span className="text-lg">Chat on WhatsApp</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-6 w-6 text-orange-400 mr-4" />
                  <span className="text-lg">Free Trial Classes Daily</span>
                </div>
              </div>
              <button 
                onClick={() => window.open('https://wa.me/919999988888', '_blank')}
                className="mt-8 bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all transform hover:scale-105 inline-flex items-center"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Book Your Free Trial</h3>
                  <p className="text-gray-600 mb-6">Limited slots available this week!</p>
                  
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Fitness Goal</label>
                    <select
                      name="goal"
                      value={formData.goal}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="" className="text-black">Select your goal</option>
                      <option value="fat-loss" className="text-black">Lose Fat</option>
                      <option value="muscle-building" className="text-black">Build Muscle</option>
                      <option value="fitness" className="text-black">Get Fitter</option>
                      <option value="confidence" className="text-black">Build Confidence</option>
                      <option value="other" className="text-black">Other</option>
                    </select>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-orange-600 text-white py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-all transform hover:scale-105"
                  >
                    Book My Free Trial
                  </button>
                  
                  <p className="text-sm text-gray-500 text-center">
                    No commitment required. We'll contact you within 24 hours.
                  </p>
                </form>
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                  <p className="text-gray-600 mb-6">
                    We've received your request. One of our coaches will contact you within 24 hours to schedule your free trial class.
                  </p>
                  <button 
                    onClick={() => window.open('https://wa.me/919999988888', '_blank')}
                    className="bg-green-600 text-white px-8 py-4 rounded-full font-bold hover:bg-green-700 transition-all inline-flex items-center"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Class Schedule</h4>
              <p className="text-gray-600">
                Morning: 6 AM - 9 AM<br />
                Afternoon: 4 PM - 6 PM<br />
                Evening: 6 PM - 9 PM
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Location</h4>
              <p className="text-gray-600">
                Your Gym Address<br />
                City, State, ZIP<br />
                Near Landmark
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Contact</h4>
              <p className="text-gray-600">
                Phone: 9999988888<br />
                WhatsApp Available<br />
                Response within 2 hours
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Main App Component
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage setCurrentPage={setCurrentPage} />;
      case 'services':
        return <ServicesPage setCurrentPage={setCurrentPage} />;
      case 'pricing':
        return <PricingPage setCurrentPage={setCurrentPage} />;
      case 'trainers':
        return <TrainersPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
