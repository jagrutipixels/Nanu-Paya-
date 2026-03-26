import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, CheckCircle, Clock, 
  Menu, X, Zap, Target, 
  Briefcase, 
  TrendingUp, Camera, Video, Layers, Smartphone, Settings, CalendarRange, CheckSquare,
  ExternalLink, Play, Image as ImageIcon
} from 'lucide-react';

// ==========================================
// 📝 DYNAMIC PROPOSAL DATA ENGINE
// ==========================================
const GET_PROPOSAL_DATA = (stats: any, budget: any) => ({
  client: {
    name: "Nanu Paya",
    contactPerson: "Nanu Paya Team",
    logoText: "NP"
  },
  agency: {
    name: "Abhishek Gujar",
    email: "hello@example.com", // Update with your actual email
    phone: "+91 00000 00000" // Update with your actual phone number
  },
  project: {
    title: "3-Month Content Strategy & Execution Plan",
    subtitle: "A lean model to re-establish Nanu Paya's digital presence, build audience engagement during the off-season, and develop a scalable content system for long-term growth.",
    date: "March 2026",
    estimatedDuration: "3 Months (April – June)"
  },
  objectives: [
    { title: "Consistent Presence", description: "Re-establish Nanu Paya’s digital footprint through a structured, consistent content pipeline.", icon: <Target className="w-6 h-6" /> },
    { title: "Off-Season Engagement", description: "Build and maintain audience engagement during the summer off-season for meat-based products.", icon: <Zap className="w-6 h-6" /> },
    { title: "Format Testing", description: `Test and identify high-performing content formats across ${stats.reels} monthly reels, stories, and posts.`, icon: <Camera className="w-6 h-6" /> },
    { title: "Scalable System", description: "Develop a cost-efficient, repeatable execution system for sustainable long-term growth.", icon: <TrendingUp className="w-6 h-6" /> }
  ],
  deliverables: [
    { title: `${stats.reels} Monthly Reels`, description: `Balanced mix of ${stats.halfReels} High-Quality (Cinematic/Talking Head/Product) and ${stats.halfReels} Raw/Light (BTS/Relatable/Fast Edits).`, icon: <Video className="w-6 h-6" /> },
    { title: `${stats.posts} Monthly Posts`, description: `${stats.staticPosts} Static Posts and ${stats.carousels} Carousels focused on brand awareness, processes, testimonials, and product highlights.`, icon: <Layers className="w-6 h-6" /> },
    { title: "4-5 Weekly Stories", description: "Weekly stories using behind-the-scenes content, polls, Q&As, and product visibility reminders.", icon: <Smartphone className="w-6 h-6" /> }
  ],
  references: [
    { 
      title: "Cinematic Food Presentation", 
      type: "Reel Format", 
      url: "https://pin.it/6TEByud53", 
      description: "High-production video focusing on the rich textures, appetizing presentation, and premium feel of the dishes.",
      icon: <Play className="w-5 h-5" />
    },
    { 
      title: "Kitchen BTS & Authentic Prep", 
      type: "Reel Format", 
      url: "https://pin.it/3rn8M6znZ", 
      description: "Raw, fast-paced behind-the-scenes look at the cooking process, fresh ingredients, and authentic kitchen energy.",
      icon: <Play className="w-5 h-5" />
    },
    { 
      title: "Specific Food Based Edit", 
      type: "Reel Format", 
      url: "https://pin.it/7KWZmT2Gj", 
      description: "Engaging multi-slide graphics explaining nutritional benefits, preparation steps, and product highlights.",
      icon: <Play className="w-5 h-5" />
    }
  ],
  execution: {
    production: `Batch Shooting Strategy: ${stats.shootDays} dedicated shoot days per month to capture all necessary content efficiently.`,
    productionBullets: [
      "Maximizes time and budget efficiency.",
      `Captures ${stats.reels} Reels, Static/Carousel elements, and BTS all within ${stats.shootDays} days.`
    ],
    delivery: "Managed via a structured Content Calendar (Google Sheets) detailing format, shoot mapping, posting dates, and execution status.",
    deliveryBullets: [
      "Pre-planned formats mapped to specific shoot dates.",
      "Live visibility of execution status and posting dates for your team."
    ]
  },
  keyDates: [
    { event: "First Shoot Day", date: "Sunday, 29th March" },
    { event: "Content Rollout Start", date: "1st April" }
  ],
  timeline: [
    { 
      phase: "Month 1: Testing & Foundation", 
      duration: "April", 
      details: "Experiment with different content styles (High-quality vs. Raw). Identify what resonates best with the audience.",
      actionItems: [
        "Establish brand voice and visual guidelines.",
        "Execute 1st batch shoot focusing on core products.",
        "A/B test cinematic reels vs. raw behind-the-scenes content.",
        "Set up analytics tracking for engagement metrics."
      ]
    },
    { 
      phase: "Month 2: Optimization & Growth", 
      duration: "May", 
      details: "Focus on high-performing formats to improve content quality, reach, and engagement metrics.",
      actionItems: [
        "Analyze Month 1 data to identify top-performing formats.",
        "Double down on successful content styles.",
        "Introduce interactive story polls and Q&As.",
        "Optimize posting schedule based on audience activity."
      ]
    },
    { 
      phase: "Month 3: Systematization & Scale", 
      duration: "June", 
      details: "Finalize core content pillars and build a robust system for scaling content and budget for future growth.",
      actionItems: [
        "Lock in the final content strategy and visual identity.",
        "Streamline the batch shooting process for maximum efficiency.",
        "Develop a 3-month rolling content calendar.",
        "Review overall campaign ROI and plan next quarter's budget."
      ]
    }
  ],
  pricing: [
    { item: `Batch Shooting (${stats.shootDays} Days)`, price: `₹${(12000 * stats.shootDays).toLocaleString()}`, description: `All content for the month captured during ${stats.shootDays} shoot days (₹12,000/day).` },
    { item: `Video Editing (${stats.reels} Reels)`, price: `₹${(600 * stats.reels).toLocaleString()}`, description: `A balanced mix of High-Quality cinematic reels and Raw/Light reels (₹600/reel).` },
    { item: "Static & Carousel Posts", price: "Complimentary", description: `${stats.staticPosts} Static and ${stats.carousels} Carousel posts provided free of charge.` },
    { item: "Weekly Stories Management", price: "Complimentary", description: "4-5 weekly stories using behind-the-scenes content and engagement polls." }
  ],
  totalInvestment: `₹${budget.toLocaleString()} / month`,
  paymentTerms: "50% advance payment required to confirm booking and initiate execution. Remaining 50% to be completed as per the agreed cycle."
});

// ==========================================
// 🎨 ANIMATION WRAPPER COMPONENT
// ==========================================
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const [isShowing, setIsShowing] = useState(false);

  useEffect(() => {
    setIsShowing(false);
    const timer = setTimeout(() => setIsShowing(true), 50);
    return () => clearTimeout(timer);
  }, [children]);

  return (
    <div 
      className={`transition-all duration-700 ease-out transform 
      ${isShowing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    >
      {children}
    </div>
  );
};

// ==========================================
// 📄 PAGES
// ==========================================

const Home = ({ navigate, data }: { navigate: any, data: any }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 sm:px-6">
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-medium text-xs sm:text-sm mb-8 animate-pulse">
      <Briefcase className="w-4 h-4" />
      Proposal prepared for {data.client.name}
    </div>
    
    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight max-w-4xl">
      {data.project.title}
    </h1>
    
    <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
      {data.project.subtitle}
    </p>
    
    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
      <button 
        onClick={() => navigate('strategy')}
        className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center justify-center gap-2 group"
      >
        View the Strategy
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
      <button 
        onClick={() => navigate('pricing')}
        className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-semibold text-lg transition-all shadow-sm border border-slate-200 flex items-center justify-center gap-2"
      >
        Jump to Pricing
      </button>
    </div>

    <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 border-t border-slate-200 pt-10 w-full max-w-4xl">
      <div className="text-center">
        <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1">Date</p>
        <p className="text-slate-800 font-medium text-sm sm:text-base">{data.project.date}</p>
      </div>
      <div className="text-center">
        <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1">Timeline</p>
        <p className="text-slate-800 font-medium text-sm sm:text-base">{data.project.estimatedDuration}</p>
      </div>
      <div className="text-center">
        <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1">Prepared By</p>
        <p className="text-slate-800 font-medium text-sm sm:text-base">{data.agency.name}</p>
      </div>
      <div className="text-center">
        <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1">Prepared For</p>
        <p className="text-slate-800 font-medium text-sm sm:text-base">{data.client.contactPerson}</p>
      </div>
    </div>
  </div>
);

const StrategyOutput = ({ data }: { data: any }) => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
    <div className="text-center mb-12 sm:mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Strategic Approach & Output</h2>
      <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
        This 3-month period functions as a trial and optimization phase. Given the seasonal slowdown, our approach maximizes output within a controlled budget, while maintaining content quality and consistency.
      </p>
    </div>

    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 sm:mb-8 border-b border-slate-200 pb-4">Core Objectives</h3>
    <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
      {data.objectives.map((obj: any, index: number) => (
        <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform">
            {obj.icon}
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-3">{obj.title}</h4>
          <p className="text-slate-600 leading-relaxed">{obj.description}</p>
        </div>
      ))}
    </div>

    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 sm:mb-8 border-b border-slate-200 pb-4">Monthly Content Output</h3>
    <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
      {data.deliverables.map((item: any, index: number) => (
        <div key={index} className="bg-slate-900 p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-800 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors"></div>
          <div className="w-12 h-12 bg-white/10 text-indigo-400 rounded-xl flex items-center justify-center mb-6">
            {item.icon}
          </div>
          <h4 className="text-xl font-bold mb-3">{item.title}</h4>
          <p className="text-slate-300 leading-relaxed text-sm">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const References = ({ data }: { data: any }) => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
    <div className="text-center mb-12 sm:mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Content References</h2>
      <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
        Curated examples showcasing the visual quality, formats, and aesthetic direction planned for Nanu Paya.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
      {data.references.map((item: any, index: number) => (
        <a 
          key={index}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-indigo-100 transition-all flex flex-col h-full"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
              {item.type}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
            {item.title}
          </h3>
          <p className="text-slate-600 leading-relaxed text-sm mb-6 flex-grow">
            {item.description}
          </p>
          
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mt-auto">
            View Reference <ExternalLink className="w-4 h-4" />
          </div>
        </a>
      ))}
    </div>
  </div>
);

const Execution = ({ data }: { data: any }) => (
  <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
    <div className="text-center mb-12 sm:mb-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Production & Execution Model</h2>
      <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
        A streamlined workflow designed to ensure clear visibility, organization, and timely content publishing.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Camera className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Batch Shooting</h3>
        </div>
        <p className="text-slate-600 mb-6">{data.execution.production}</p>
        <ul className="space-y-4">
          {data.execution.productionBullets.map((bullet: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3 text-slate-700">
              <CheckSquare className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Settings className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Content Management</h3>
        </div>
        <p className="text-slate-600 mb-6">{data.execution.delivery}</p>
        <ul className="space-y-4">
          {data.execution.deliveryBullets.map((bullet: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3 text-slate-700">
              <CheckSquare className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const Timeline = ({ data }: { data: any }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="text-center mb-12 sm:mb-16"
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Project Roadmap & Timeline</h2>
      <p className="text-base sm:text-lg text-slate-600">A clear, transparent timeline for the next {data.project.estimatedDuration}.</p>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 sm:p-6 mb-12 sm:mb-16 flex flex-col md:flex-row gap-6 sm:gap-8 justify-around items-center shadow-sm"
    >
      {data.keyDates.map((date: any, index: number) => (
        <div key={index} className="text-center w-full md:w-auto">
          <div className="flex items-center justify-center gap-2 text-indigo-600 font-semibold mb-2">
            <CalendarRange className="w-5 h-5" />
            {date.event}
          </div>
          <p className="text-2xl font-bold text-slate-900">{date.date}</p>
        </div>
      ))}
    </motion.div>

    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
      {data.timeline.map((item: any, index: number) => (
        <motion.div 
          key={index} 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
        >
          {/* Timeline Node */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-indigo-100 text-indigo-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white">
            <span className="font-bold text-sm">{index + 1}</span>
          </div>
          
          {/* Content Card */}
          <div className="w-[calc(100%-3.5rem)] sm:w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-5 sm:p-6 rounded-2xl bg-white shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all duration-300">
            <div className="flex flex-col gap-2 mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold text-xs w-fit">
                <Clock className="w-3.5 h-3.5" />
                {item.duration}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.phase}</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.details}</p>
            
            {item.actionItems && (
              <ul className="space-y-2 mt-4 pt-4 border-t border-slate-100">
                {item.actionItems.map((action: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const Pricing = ({ data, budget, setBudget }: { data: any, budget: number, setBudget: (b: number) => void }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Investment Summary</h2>
        <p className="text-base sm:text-lg text-slate-600">Transparent monthly pricing to bring the vision to life.</p>
      </div>

      {/* Interactive Budget Slider */}
      <div className="mb-12 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-indigo-50 max-w-2xl mx-auto">
        <label className="block text-sm font-bold text-indigo-900 mb-6 uppercase tracking-wider text-center">
          Customize Your Monthly Content Plan
        </label>
        <div className="relative w-full">
          <input 
            type="range" 
            min="30000" 
            max="90000" 
            step="15000" 
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
        <div className="flex justify-between text-xs sm:text-sm text-slate-500 mt-4 font-semibold">
          <span className={`transition-colors ${budget === 30000 ? "text-indigo-600 font-bold scale-110" : ""}`}>₹30k</span>
          <span className={`transition-colors ${budget === 45000 ? "text-indigo-600 font-bold scale-110" : ""}`}>₹45k</span>
          <span className={`transition-colors ${budget === 60000 ? "text-indigo-600 font-bold scale-110" : ""}`}>₹60k</span>
          <span className={`transition-colors ${budget === 75000 ? "text-indigo-600 font-bold scale-110" : ""}`}>₹75k</span>
          <span className={`transition-colors ${budget === 90000 ? "text-indigo-600 font-bold scale-110" : ""}`}>₹90k</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-6 sm:p-8 md:p-10 space-y-6">
          {data.pricing.map((item: any, index: number) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-6 border-b border-slate-100 last:border-0 last:pb-0 transition-all duration-300">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">{item.item}</h3>
                <p className="text-sm sm:text-base text-slate-500 mt-1">{item.description}</p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-xl sm:text-2xl font-bold text-indigo-600">{item.price}</span>
              </div>
            </div>
          ))}
          
          <div className="mt-6 sm:mt-8 pt-6 border-t border-slate-100 bg-slate-50 -mx-6 sm:-mx-8 md:-mx-10 px-6 sm:px-8 md:px-10 pb-6">
            <h4 className="text-xs sm:text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">Payment Terms</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{data.paymentTerms}</p>
          </div>
        </div>
        
        <div className="bg-slate-900 p-6 sm:p-8 md:p-10 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="w-full sm:w-auto text-center sm:text-left">
            <p className="text-slate-400 font-medium uppercase tracking-wider text-xs sm:text-sm mb-1">Total Monthly Investment</p>
            <p className="text-3xl sm:text-4xl font-black text-white">{data.totalInvestment}</p>
          </div>
          <button 
            onClick={() => window.open('https://www.icreatepixels.in', '_blank')}
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-lg transition-all shadow-lg flex items-center justify-center gap-2"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 🚀 MAIN APP CONTAINER
// ==========================================
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // GLOBAL STATE FOR BUDGET SLIDER
  const [budget, setBudget] = useState(30000);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Dynamic calculations based on 30k baseline
  const multiplier = budget / 30000;
  const stats = {
    reels: Math.floor(10 * multiplier),
    halfReels: Math.floor(5 * multiplier),
    posts: Math.floor(8 * multiplier),
    staticPosts: Math.floor(4 * multiplier),
    carousels: Math.floor(4 * multiplier),
    shootDays: Math.floor(2 * multiplier),
  };

  // Generate the smart data structure
  const data = GET_PROPOSAL_DATA(stats, budget);

  const navItems = [
    { id: 'home', label: 'Overview' },
    { id: 'strategy', label: 'Strategy & Output' },
    { id: 'references', label: 'References' },
    { id: 'execution', label: 'Execution' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'pricing', label: 'Investment' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-200 selection:text-indigo-900">
      
      {/* --- NAVIGATION --- */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo Area */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:bg-indigo-700 transition-colors">
              {data.agency.name.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-slate-900 leading-tight">{data.agency.name}</p>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Proposal</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-semibold transition-colors ${
                  currentPage === item.id 
                    ? 'text-indigo-600' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href="https://www.icreatepixels.in"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              Contact Us
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 shadow-xl py-4 px-6 flex flex-col gap-4">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left text-lg font-semibold py-2 ${
                  currentPage === item.id ? 'text-indigo-600' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="pt-28 pb-20 min-h-[calc(100vh-80px)]">
        <PageTransition key={currentPage}>
          {currentPage === 'home' && <Home navigate={setCurrentPage} data={data} />}
          {currentPage === 'strategy' && <StrategyOutput data={data} />}
          {currentPage === 'references' && <References data={data} />}
          {currentPage === 'execution' && <Execution data={data} />}
          {currentPage === 'timeline' && <Timeline data={data} />}
          {currentPage === 'pricing' && <Pricing data={data} budget={budget} setBudget={setBudget} />}
        </PageTransition>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center gap-2">
          <p className="text-white font-bold text-lg">{data.agency.name}</p>
          <p className="text-sm">Confidential Proposal designed for {data.client.name}.</p>
        </div>
      </footer>

    </div>
  );
}
