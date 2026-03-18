/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  Sparkles, 
  Palette, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter,
  Star,
  ArrowRight,
  Navigation
} from 'lucide-react';

// --- Types ---
interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'Hair' | 'Beauty' | 'Makeup';
}

interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
}

// --- Data ---
const SERVICES: Service[] = [
  { title: 'Haircut & Styling', description: 'Expert cuts tailored to your face shape and personality.', icon: <Scissors className="w-6 h-6" />, category: 'Hair' },
  { title: 'Hair Coloring', description: 'From subtle highlights to bold transformations.', icon: <Palette className="w-6 h-6" />, category: 'Hair' },
  { title: 'Hair Spa & Treatment', description: 'Revitalize your hair with our premium spa therapies.', icon: <Sparkles className="w-6 h-6" />, category: 'Hair' },
  { title: 'Keratin Treatment', description: 'Smooth, frizz-free hair with long-lasting results.', icon: <CheckCircle2 className="w-6 h-6" />, category: 'Hair' },
  { title: 'Facial & Skin Care', description: 'Rejuvenating treatments for a glowing complexion.', icon: <Sparkles className="w-6 h-6" />, category: 'Beauty' },
  { title: 'Waxing & Threading', description: 'Gentle and precise hair removal services.', icon: <CheckCircle2 className="w-6 h-6" />, category: 'Beauty' },
  { title: 'Manicure & Pedicure', description: 'Pamper your hands and feet with our luxury care.', icon: <Sparkles className="w-6 h-6" />, category: 'Beauty' },
  { title: 'Bridal Makeup', description: 'Look stunning on your special day with expert makeup.', icon: <Palette className="w-6 h-6" />, category: 'Makeup' },
  { title: 'Party Makeup', description: 'Elegant looks for any celebration or event.', icon: <Sparkles className="w-6 h-6" />, category: 'Makeup' },
  { title: 'Engagement Makeup', description: 'Perfectly balanced glamour for your big announcement.', icon: <Palette className="w-6 h-6" />, category: 'Makeup' },
];

const TESTIMONIALS: Testimonial[] = [
  { name: "Priya Sharma", rating: 5, text: "Best haircut I've ever had! The stylists at Jawed Habib JB Nagar are truly professional and understand exactly what you want.", date: "2 weeks ago" },
  { name: "Rahul Mehta", rating: 5, text: "Great service and very hygienic. I regularly visit for hair spa and the experience is always relaxing.", date: "1 month ago" },
  { name: "Anjali Gupta", rating: 5, text: "Got my bridal makeup done here. I felt like a queen! Highly recommend their makeup services.", date: "3 months ago" },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-950/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex flex-col">
          <span className="text-xl md:text-2xl font-serif font-bold tracking-widest text-white">JAWED HABIB</span>
          <span className="text-[10px] md:text-xs tracking-[0.3em] text-gold uppercase">Hair & Beauty • JB Nagar</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-zinc-300 hover:text-gold transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            className="px-6 py-2 bg-gold text-zinc-950 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-zinc-900 border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-zinc-300 hover:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#booking" 
                className="w-full py-3 bg-gold text-zinc-950 text-center font-bold uppercase tracking-widest rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Salon Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1 border border-gold text-gold text-xs font-bold uppercase tracking-[0.3em] mb-6 rounded-full">
            Premium Salon Experience
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight mb-6">
            Elegance in <br />
            <span className="gold-text-gradient italic">Every Detail.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-xl leading-relaxed">
            Premium Hair & Beauty Salon in JB Nagar, Andheri East. Professional hair styling, beauty treatments and grooming services near Chakala Metro Station.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#booking" 
              className="px-10 py-4 bg-gold text-zinc-950 font-bold uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              Book Appointment <ChevronRight size={18} />
            </a>
            <a 
              href="tel:+918356082958" 
              className="px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/50 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gold rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-2 border-gold/20">
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" 
                alt="Stylist at work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-gold p-8 rounded-2xl hidden lg:block">
              <span className="text-4xl font-serif font-bold text-zinc-950 block">15+</span>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-900">Years of Excellence</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Jawed Habib JB Nagar</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              Welcome to Jawed Habib Hair and Beauty Salon, your premier destination for luxury grooming in JB Nagar, Andheri East. We combine the legendary expertise of the Jawed Habib brand with a personalized touch that caters to your unique style.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Our team of professional stylists and beauty experts are dedicated to providing exceptional service using premium products and the latest techniques. Whether you're looking for a classic cut or a complete makeover, we ensure you leave our salon feeling confident and rejuvenated.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-sm font-medium text-zinc-300">Expert Stylists</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-sm font-medium text-zinc-300">Premium Products</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-sm font-medium text-zinc-300">Hygienic Setup</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-sm font-medium text-zinc-300">Modern Tech</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Hair' | 'Beauty' | 'Makeup'>('All');

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-zinc-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Our Premium Services</h2>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {['All', 'Hair', 'Beauty', 'Makeup'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-8 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 ${activeCategory === cat ? 'bg-gold text-zinc-950' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-8 rounded-2xl hover:border-gold/50 transition-all duration-500 group"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-zinc-950 transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#booking" className="text-gold text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                  Book Now <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Visual Journey</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Our Masterpieces</h2>
          </div>
          <a href="https://maps.app.goo.gl/rvfp2PNnSDWQ4Csw7" target="_blank" className="text-gold font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:underline">
            View More on Google <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group ${i === 1 ? 'md:row-span-2' : ''}`}
            >
              <img 
                src={img} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-zinc-950">
                  <Instagram size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-zinc-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Reviews</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">What Our Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 rounded-2xl relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-zinc-300 italic mb-8 leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-white">{t.name}</span>
                <span className="text-xs text-zinc-500 uppercase tracking-widest">{t.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Jawed Habib JB Nagar, I would like to book an appointment.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AService: ${formData.service}%0ADate: ${formData.date}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/918356082958?text=${text}`, '_blank');
  };

  return (
    <section id="booking" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass-card rounded-3xl overflow-hidden grid md:grid-cols-2">
          <div className="p-12 bg-gold flex flex-col justify-center">
            <h2 className="text-4xl font-serif font-bold text-zinc-950 mb-6">Book Your Appointment</h2>
            <p className="text-zinc-900/70 mb-10 text-lg">
              Ready for a transformation? Fill out the form and we'll confirm your slot via WhatsApp.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-zinc-950">
                <div className="w-12 h-12 rounded-full bg-zinc-950/10 flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60">Call Us</p>
                  <p className="font-bold">+91 83560 82958</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-zinc-950">
                <div className="w-12 h-12 rounded-full bg-zinc-950/10 flex items-center justify-center">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60">Opening Hours</p>
                  <p className="font-bold">10:00 AM - 09:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-12 bg-zinc-900">
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-all"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-all"
                  placeholder="+91 00000 00000"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Service</label>
                  <select 
                    className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-all appearance-none"
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="">Select Service</option>
                    <option value="Haircut">Haircut</option>
                    <option value="Coloring">Coloring</option>
                    <option value="Facial">Facial</option>
                    <option value="Makeup">Makeup</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Preferred Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-all"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Message (Optional)</label>
                <textarea 
                  className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-all h-24 resize-none"
                  placeholder="Any special requests?"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-gold text-zinc-950 font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                Send Request <MessageCircle size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Find Us</span>
            <h2 className="text-4xl font-serif font-bold text-white mb-8">Visit Our Salon</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Address</p>
                  <p className="text-zinc-300 leading-relaxed">
                    B Wing, Ayushi Apartment, Shriniwas Bagarka Rd, near Metro Station Chakala (J B Nagar), Andheri East, Mumbai, Maharashtra 400059
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Contact</p>
                  <a href="tel:+918356082958" className="text-zinc-300 hover:text-gold transition-colors">+91 83560 82958</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Hours</p>
                  <p className="text-zinc-300">Mon - Sun: 10:00 AM - 09:00 PM</p>
                </div>
              </div>

              <a 
                href="https://maps.app.goo.gl/rvfp2PNnSDWQ4Csw7" 
                target="_blank"
                className="inline-flex items-center gap-2 px-8 py-3 border border-gold text-gold font-bold uppercase tracking-widest rounded-full hover:bg-gold hover:text-zinc-950 transition-all duration-300"
              >
                <Navigation size={18} /> Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-white/10 h-[500px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.000000000000!2d72.86000000000001!3d19.110000000000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c83b00000001%3A0x0!2zMTnCsDA2JzM2LjAiTiA3MsKwNTEnMzYuMCJF!5e0!3m2!1sen!2sin!4v1710720000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Jawed Habib JB Nagar Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#home" className="flex flex-col mb-6">
              <span className="text-2xl font-serif font-bold tracking-widest text-white">JAWED HABIB</span>
              <span className="text-xs tracking-[0.3em] text-gold uppercase">Hair & Beauty • JB Nagar</span>
            </a>
            <p className="text-zinc-500 max-w-sm leading-relaxed mb-8">
              Experience the pinnacle of hair and beauty services. Our salon in JB Nagar offers a luxurious environment and professional expertise to help you look and feel your best.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-zinc-500 hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="text-zinc-500 hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="text-zinc-500 hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="text-zinc-500 hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-zinc-500 hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-500">
                <MapPin size={18} className="shrink-0 text-gold" />
                <span>JB Nagar, Andheri East, Mumbai</span>
              </li>
              <li className="flex gap-3 text-zinc-500">
                <Phone size={18} className="shrink-0 text-gold" />
                <span>+91 83560 82958</span>
              </li>
              <li className="flex gap-3 text-zinc-500">
                <Clock size={18} className="shrink-0 text-gold" />
                <span>10 AM - 9 PM Daily</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Jawed Habib JB Nagar. All rights reserved.
          </p>
          <p className="text-zinc-600 text-sm">
            Designed for Luxury & Elegance
          </p>
        </div>
      </div>
    </footer>
  );
};

const FloatingActions = () => {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/918356082958" 
        target="_blank"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
      >
        <MessageCircle size={32} />
      </a>

      {/* Mobile Call Button */}
      <a 
        href="tel:+918356082958" 
        className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-gold text-zinc-950 rounded-full flex items-center justify-center shadow-2xl md:hidden"
      >
        <Phone size={28} />
      </a>
    </>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-gold selection:text-zinc-950">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <BookingForm />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}
