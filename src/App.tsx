/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  BookOpen, 
  Headphones, 
  PenTool, 
  Mic2, 
  BarChart3, 
  Star, 
  Check, 
  ChevronRight, 
  Menu, 
  X,
  Smartphone,
  ShieldCheck,
  Zap,
  Globe,
  Instagram,
  Twitter,
  Linkedin,
  Facebook
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 hero-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
            <BookOpen size={24} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-slate-800">IELTS Master Pro</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
          <a href="#screenshots" className="hover:text-primary-600 transition-colors">App Store</a>
          <a href="#testimonials" className="hover:text-primary-600 transition-colors">Success Stories</a>
          <a href="#pricing" className="hover:text-primary-600 transition-colors">Pricing</a>
          <button className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-700 transition-all hover:scale-105 active:scale-95 shadow-md shadow-primary-100">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass shadow-2xl p-6 md:hidden border-t border-white/20"
          >
            <div className="flex flex-col gap-6 font-medium text-lg">
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#screenshots" onClick={() => setMobileMenuOpen(false)}>App Store</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Success Stories</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <button className="bg-primary-600 text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-primary-200">
                Download Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: string }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="bg-white p-8 rounded-[32px] shadow-soft border border-slate-100 flex flex-col items-start gap-4"
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-2 ${color}`}>
      <Icon size={28} />
    </div>
    <h3 className="font-display font-bold text-2xl text-slate-900">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </motion.div>
);

const ScreenshotCard = ({ title, img, color }: { title: string, img: string, color: string }) => (
  <div className="flex-shrink-0 w-[280px] h-[580px] bg-slate-900 rounded-[48px] p-3 border-[8px] border-slate-800 shadow-2xl relative overflow-hidden group">
    <div className="w-full h-full rounded-[38px] bg-white overflow-hidden relative">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
      <div className={`absolute inset-0 bg-gradient-to-t ${color} opacity-40 group-hover:opacity-20 transition-opacity`}></div>
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900/90 to-transparent">
        <p className="text-white font-display font-bold text-lg leading-tight">{title}</p>
      </div>
    </div>
  </div>
);

const PricingCard = ({ 
  tier, 
  price, 
  features, 
  isPopular = false 
}: { 
  tier: string, 
  price: string, 
  features: string[], 
  isPopular?: boolean 
}) => (
  <div className={`p-10 rounded-[40px] flex flex-col gap-8 transition-transform hover:scale-[1.02] ${
    isPopular ? 'bg-slate-900 text-white shadow-2xl scale-105 relative z-10' : 'bg-slate-50 text-slate-900'
  }`}>
    {isPopular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
        Most Popular
      </div>
    )}
    <div>
      <h3 className="text-xl font-bold mb-2 opacity-80">{tier}</h3>
      <div className="flex items-baseline gap-1">
        <span className="text-5xl font-display font-extrabold">{price}</span>
        <span className="opacity-60">{price === 'Free' ? '' : '/month'}</span>
      </div>
    </div>
    <div className="flex flex-col gap-4">
      {features.map((f, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${isPopular ? 'bg-primary-500/20 text-primary-400' : 'bg-primary-100 text-primary-600'}`}>
            <Check size={14} strokeWidth={3} />
          </div>
          <span className="text-sm font-medium opacity-90">{f}</span>
        </div>
      ))}
    </div>
    <button className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all ${
      isPopular ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-primary-600 text-white hover:bg-primary-700'
    }`}>
      {price === 'Free' ? 'Sign Up' : 'Get Started'}
    </button>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans gradient-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-indigo-200">
              <Zap size={16} />
              <span>AI-Powered Success</span>
            </div>
            <h1 className="font-display font-extrabold text-6xl lg:text-7xl text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              Achieve Your <br/>
              <span className="text-transparent bg-clip-text hero-gradient">
                Dream Band Score.
              </span>
            </h1>
            <p className="text-lg text-slate-500 mb-10 max-w-xl leading-relaxed">
              Master the IELTS exam with the world's most advanced AI tutor. Personalized practice, real-time feedback, and guaranteed results.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto bg-slate-900 text-white px-8 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-2xl">
                <Download size={20} />
                Download App
              </button>
              <button className="w-full sm:w-auto bg-white border border-slate-200 text-slate-900 px-8 py-5 rounded-2xl font-bold text-lg hover:border-slate-300 hover:bg-slate-50 transition-all active:scale-95 shadow-soft">
                Start Practice
              </button>
            </div>
            {/* Added Stat Badges from Theme */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-8 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">95%</div>
                <p className="text-xs text-slate-500 font-medium">Success Rate</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 font-bold text-sm">24/7</div>
                <p className="text-xs text-slate-500 font-medium">AI Feedback</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-bold text-sm">5.0</div>
                <p className="text-xs text-slate-500 font-medium">User Rating</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 w-full max-w-[450px] mx-auto overflow-visible">
              {/* iPhone Mockup Frame */}
              <div className="app-card overflow-hidden relative z-20 aspect-[9/18.5]">
                <div className="absolute top-0 left-0 right-0 h-1/3 hero-gradient p-8 text-white z-0">
                  <div className="flex justify-between items-center opacity-60 mb-8 pt-4">
                    <span className="text-[10px] font-bold">9:41</span>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border border-white"></div>
                      <div className="w-4 h-1.5 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <h4 className="font-bold text-2xl mb-1 mt-4">Today's Session</h4>
                  <p className="text-xs opacity-80">Reading: Part 3 Mastery</p>
                </div>
                
                <div className="relative z-10 pt-36 px-6 flex flex-col gap-4">
                  <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target: Band 8.5</span>
                      <span className="text-[10px] font-bold text-primary-600">75% Done</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full hero-gradient" style={{ width: '75%' }}></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Reading</p>
                      <p className="text-xl font-bold text-slate-800">7.5</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Listening</p>
                      <p className="text-xl font-bold text-slate-800">8.0</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-accent-50 flex items-center justify-center text-accent-500">
                        <PenTool size={16} />
                      </div>
                      <span className="text-xs font-semibold">AI Evaluation</span>
                    </div>
                    <span className="text-xs font-bold text-green-600">Band 7.5</span>
                  </div>
                </div>
              </div>
              {/* Floating Reviews from Theme */}
              <div className="glass absolute -left-12 bottom-12 p-4 rounded-2xl shadow-soft max-w-[200px] z-30 hidden lg:block">
                <div className="flex gap-1 mb-2">
                  {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#facc15" stroke="none" />)}
                </div>
                <p className="text-[11px] text-slate-600 font-medium leading-tight italic">"Achieved my band 8.0 in just 3 weeks with the help of AI tutor!"</p>
                <p className="text-[10px] font-bold text-slate-900 mt-2">— Sarah J.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display font-extrabold text-5xl text-slate-900 mb-6 tracking-tight">Everything You Need to Succeed</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">Our comprehensive tools cover all four IELTS modules with cutting-edge AI technology.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Headphones}
              title="Listening Practice"
              description="Adaptive audio tracks spanning all difficulty levels. Realistic accent simulation and interactive question types."
              color="bg-blue-100 text-blue-600"
            />
            <FeatureCard 
              icon={BookOpen}
              title="Reading Tests"
              description="Industry-leading vocabulary builder and automated text highlighting. Real exam environment simulation."
              color="bg-emerald-100 text-emerald-600"
            />
            <FeatureCard 
              icon={PenTool}
              title="Writing AI Evaluation"
              description="Instant feedback on Task 1 and 2. Detailed band score breakdown with grammar and coherence analysis."
              color="bg-purple-100 text-purple-600"
            />
            <FeatureCard 
              icon={Mic2}
              title="Speaking with AI"
              description="Real-time conversation with our AI tutor. Fluency, pronunciation, and lexical resource tracking."
              color="bg-rose-100 text-rose-600"
            />
            <FeatureCard 
              icon={BarChart3}
              title="Band Score Prediction"
              description="Our algorithms analyze your performance data to accurately predict your real exam score."
              color="bg-amber-100 text-amber-600"
            />
            <FeatureCard 
              icon={Globe}
              title="Live Workshops"
              description="Daily live sessions with IELTS certified examiners. Q&A and personalized feedback in groups."
              color="bg-indigo-100 text-indigo-600"
            />
          </div>
        </div>
      </section>

      {/* App Screenshots / Store Style Section */}
      <section id="screenshots" className="py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="font-display font-extrabold text-5xl text-slate-900 mb-4 tracking-tight">Beautifully Simple</h2>
            <p className="text-xl text-slate-500">Designed for focus and productivity. No distractions.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-slate-100 px-6 py-3 rounded-2xl flex items-center gap-3">
              <Smartphone size={20} className="text-slate-900" />
              <span className="font-bold">iOS & Android</span>
            </div>
          </div>
        </div>

        <div className="flex gap-8 px-6 animate-marquee-slow hover:pause">
           {/* Doubling for infinite effect */}
           {[1,2,3,4,1,2,3,4].map((i, idx) => (
             <ScreenshotCard 
               key={idx}
               title={
                 i === 1 ? "Seamless Dashboard" : 
                 i === 2 ? "Interactive Listening" : 
                 i === 3 ? "AI Mock Speaking" : 
                           "Detailed Progress"
               }
               img={`https://picsum.photos/seed/app${i}/600/1200`}
               color={
                 i === 1 ? "from-blue-500" : 
                 i === 2 ? "from-purple-500" : 
                 i === 3 ? "from-rose-500" : 
                           "from-emerald-500"
                }
             />
           ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-600 rounded-full blur-[150px] opacity-20 -z-0"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-600 rounded-full blur-[150px] opacity-20 -z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="font-display font-extrabold text-5xl mb-6 tracking-tight">Join Thousands of Winners</h2>
            <p className="text-xl opacity-60 max-w-2xl mx-auto text-blue-100">See how IELTS Master Pro changed lives across the globe.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { name: "Ahmed R.", score: "Band 8.5", review: "The AI Writing evaluation is spooky accurate! It pinpointed exactly where I was losing marks in coherence. Reached my goal in 3 weeks." },
              { name: "Sarah L.", score: "Band 7.5", review: "I was struggling with Speaking fluency. Practicing with the AI tutor every morning made me feel confident for the real thing." },
              { name: "Wei Z.", score: "Band 8.0", review: "The Listening tracks are harder than the real exam, which is great! Best preparation app I've ever used. Worth every penny." }
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-dark p-10 rounded-[40px] flex flex-col gap-6"
              >
                <div className="flex gap-1 text-yellow-500">
                  {[1,2,3,4,5].map(s => <Star key={s} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg leading-relaxed italic opacity-90">"{t.review}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center font-bold">{t.name[0]}</div>
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <span className="text-accent-400 font-bold text-sm">{t.score}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
             <h2 className="font-display font-extrabold text-5xl text-slate-900 mb-6 tracking-tight">Simple Premium Pricing</h2>
             <p className="text-xl text-slate-500 max-w-2xl mx-auto">No hidden fees. Just progress.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
             <PricingCard 
                tier="Free Plan"
                price="Free"
                features={["1 Full Mock Test", "Limited Reading & Listening", "Basic Progress Tracking", "Ad-supported experience"]}
             />
             <PricingCard 
                tier="Pro Lifetime"
                isPopular={true}
                price="$29.99"
                features={[
                  "Unlimited Mock Tests", 
                  "Full AI Writing Evaluation", 
                  "24/7 AI Speaking Coach", 
                  "No Ads + Offline Mode",
                  "Personalized Study Plan",
                  "Score Guarantee Program"
                ]}
             />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto hero-gradient rounded-[48px] p-12 lg:p-24 text-center text-white shadow-3xl relative overflow-hidden">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
           >
             <h2 className="font-display font-extrabold text-5xl lg:text-7xl mb-8 tracking-tighter">Ready to hit your goal?</h2>
             <p className="text-xl lg:text-2xl mb-12 opacity-90 max-w-2xl mx-auto">Join the premium ranks and guarantee your admission to your dream university.</p>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="bg-white text-primary-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all hover:scale-105 shadow-2xl">
                   Download for iOS
                </button>
                <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all hover:scale-105 shadow-2xl">
                   Download for Android
                </button>
             </div>
           </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-32 pb-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white">
                  <BookOpen size={18} />
                </div>
                <span className="font-display font-bold text-xl tracking-tight">IELTS Master Pro</span>
              </div>
              <p className="text-slate-500 mb-8 max-w-xs">Achieve your dreams with the world's best IELTS platform.</p>
              <div className="flex gap-4">
                {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:border-primary-600 transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Product</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-primary-600">Features</a></li>
                <li><a href="#" className="hover:text-primary-600">Download</a></li>
                <li><a href="#" className="hover:text-primary-600">Mock Tests</a></li>
                <li><a href="#" className="hover:text-primary-600">AI Tutor</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Resources</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-primary-600">Exam Tips</a></li>
                <li><a href="#" className="hover:text-primary-600">Word Lists</a></li>
                <li><a href="#" className="hover:text-primary-600">Case Studies</a></li>
                <li><a href="#" className="hover:text-primary-600">Help Center</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-primary-600">About Us</a></li>
                <li><a href="#" className="hover:text-primary-600">Careers</a></li>
                <li><a href="#" className="hover:text-primary-600">Contact</a></li>
                <li><a href="#" className="hover:text-primary-600">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-400 font-medium">
            <p>© 2024 IELTS Master Pro Inc. All rights reserved.</p>
            <div className="flex gap-8">
               <a href="#" className="hover:text-slate-600">Terms</a>
               <a href="#" className="hover:text-slate-600">Privacy</a>
               <a href="#" className="hover:text-slate-600">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Global CSS for marquee and bounce */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marquee 40s linear infinite;
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
        .pause:hover {
          animation-play-state: paused;
        }
        .shadow-3xl {
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}
