import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { createProject } from '../utils/db';
import { generateApp } from '../utils/generator';
import { Mic, ArrowRight, Sparkles, Code, Database, Server, ShoppingCart, HeartPulse, Briefcase, Activity, Key, Users, Stethoscope, GraduationCap, UtensilsCrossed } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import './Home.css';

const TEMPLATES = [
  {
    title: 'E-commerce Superstore',
    desc: 'Full-stack shop with cart, auth, and Stripe payments.',
    prompt: 'Create a modern E-commerce website with a shopping cart, user login, admin dashboard, product catalog with search and filters, Stripe payment integration, order tracking, and inventory management.',
    icon: ShoppingCart,
    color: '#3b82f6'
  },
  {
    title: 'SaaS Dashboard',
    desc: 'Subscription management and user analytics.',
    prompt: 'Build a B2B SaaS dashboard with user roles and permissions, subscription billing with Stripe, analytics charts with Chart.js, API key management, team collaboration, and usage monitoring.',
    icon: Activity,
    color: '#8b5cf6'
  },
  {
    title: 'Fitness Tracker',
    desc: 'Workout logging and progress visualization.',
    prompt: 'Create a Fitness App with workout tracking and exercise library, interactive progress charts, user profiles with avatar uploads, diet plans and calorie tracking, social sharing, and workout reminders.',
    icon: HeartPulse,
    color: '#ef4444'
  },
  {
    title: 'Job Portal',
    desc: 'Platform for discovering and applying to jobs.',
    prompt: 'Develop a full-stack Job Portal with resume parsing and builder, company profiles with reviews, job listings with advanced search and filters, application tracking system, employer dashboard, and email notifications.',
    icon: Briefcase,
    color: '#10b981'
  },
  {
    title: 'Social Media Platform',
    desc: 'Instagram/Twitter clone with feeds and messaging.',
    prompt: 'Build a full-stack social media platform with user profiles and followers, post creation with image uploads, news feed with infinite scroll, like and comment system, real-time direct messaging, and notification center.',
    icon: Users,
    color: '#ec4899'
  },
  {
    title: 'Healthcare Portal',
    desc: 'Patient management and appointment booking.',
    prompt: 'Develop a healthcare management system with patient registration, doctor profiles and availability, appointment booking and scheduling, medical records management, prescription tracking, and admin analytics dashboard.',
    icon: Stethoscope,
    color: '#0ea5e9'
  },
  {
    title: 'Learning Management System',
    desc: 'Online courses with quizzes and certificates.',
    prompt: 'Build an online learning management system with course creation and categorization, video player with progress tracking, quiz and assignment submissions, student dashboard with certificates, instructor analytics, and discussion forums.',
    icon: GraduationCap,
    color: '#a855f7'
  },
  {
    title: 'Restaurant Ordering',
    desc: 'Online menu, ordering, and delivery tracking.',
    prompt: 'Create a restaurant management system with online menu with categories and images, cart and checkout with payment, order tracking with real-time status, delivery management dashboard, customer reviews, and table reservation system.',
    icon: UtensilsCrossed,
    color: '#f97316'
  }
];

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  
  const [techStack, setTechStack] = useState({
    frontend: 'react',
    backend: 'node',
    database: 'mongodb'
  });

  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.initialPrompt) {
      setPrompt(location.state.initialPrompt);
      // Clean up state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleGenerate = async (e, directPrompt = null) => {
    if (e) e.preventDefault();
    const finalPrompt = directPrompt || prompt;
    
    if (!finalPrompt.trim()) {
      addToast('Please enter an idea first', 'warning');
      return;
    }
    
    if (!user) {
      addToast('Please login to generate apps', 'info');
      navigate('/login');
      return;
    }

    setIsGenerating(true);
    setGenerationStep(1);

    // Simulated Lovable-style process steps
    const steps = [
      { step: 1, delay: 1000 }, // Analyzing Requirements
      { step: 2, delay: 2500 }, // Provisioning Database & API Keys
      { step: 3, delay: 4000 }, // Writing Full Stack Code
      { step: 4, delay: 5500 }  // Finalizing Architecture
    ];

    steps.forEach(({ step, delay }) => {
      setTimeout(() => setGenerationStep(step + 1), delay);
    });
    
    setTimeout(() => {
      const generatedData = generateApp(finalPrompt, techStack);
      const newProject = createProject({
        userId: user.id,
        prompt: finalPrompt,
        ...generatedData,
      });
      
      setIsGenerating(false);
      setGenerationStep(0);
      addToast('Application generated successfully!', 'success');
      navigate(`/editor/${newProject.id}`);
    }, 7000); // Wait for all steps to finish
  };

  const handleTemplateClick = (tmpl) => {
    setPrompt(tmpl.prompt);
    // Optionally auto-trigger generation right away like Lovable does:
    // handleGenerate(null, tmpl.prompt);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      addToast('Microphone access simulated. Start speaking...', 'info');
      setTimeout(() => {
        setPrompt('Create an e-commerce website with cart, login, and payment system');
        setIsRecording(false);
        addToast('Voice transcribed successfully', 'success');
      }, 3000);
    }
  };

  const currentStepText = () => {
    switch(generationStep) {
      case 1: return <><Sparkles size={16}/> Analyzing Requirements...</>;
      case 2: return <><Key size={16}/> Provisioning Database & Generating API Keys...</>;
      case 3: return <><Code size={16}/> Writing Full Stack Code...</>;
      case 4: return <><Server size={16}/> Finalizing Architecture...</>;
      default: return 'Generating...';
    }
  };

  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content fade-in">
          <div className="badge"><Sparkles size={14} /> AutoDev AI Version 1.0</div>
          <h1 className="hero-title">
            Build Software at the Speed of Thought<br/>
            <span className="text-gradient">Just ask AutoDev.</span>
          </h1>
          <p className="hero-subtitle">
            What do you want to build? Describe your idea, and watch our AI engineer provision the database, configure API keys, and write the full-stack code instantly.
          </p>

          <form className="prompt-form glass-panel" onSubmit={handleGenerate}>
            <div className="input-wrapper">
              <textarea 
                className="prompt-input"
                placeholder="What exactly do you want to build? e.g. 'A real estate CRM...'"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                disabled={isGenerating}
              />
              <button 
                type="button" 
                className={`mic-btn ${isRecording ? 'recording' : ''}`}
                onClick={toggleRecording}
                disabled={isGenerating}
                title="Use Voice"
              >
                <Mic size={20} />
              </button>
            </div>
            
            <div className="generation-options">
              <div className="tech-selectors">
                <div className="select-group">
                  <Code size={14} />
                  <select disabled={isGenerating} value={techStack.frontend} onChange={e => setTechStack({...techStack, frontend: e.target.value})}>
                    <option value="react">React</option>
                    <option value="angular">Angular</option>
                    <option value="html">HTML/CSS</option>
                  </select>
                </div>
                <div className="select-group">
                  <Server size={14} />
                  <select disabled={isGenerating} value={techStack.backend} onChange={e => setTechStack({...techStack, backend: e.target.value})}>
                    <option value="node">Node.js</option>
                    <option value="django">Django</option>
                  </select>
                </div>
                <div className="select-group">
                  <Database size={14} />
                  <select disabled={isGenerating} value={techStack.database} onChange={e => setTechStack({...techStack, database: e.target.value})}>
                    <option value="mongodb">MongoDB</option>
                    <option value="mysql">MySQL</option>
                  </select>
                </div>
              </div>
              
              <button 
                type="submit" 
                className={`btn-primary generate-btn ${isGenerating ? 'is-loading' : ''}`}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <div className="loading-step">
                    <span className="spinner"></span> 
                    <span className="step-text">{currentStepText()}</span>
                  </div>
                ) : (
                  <>Generate App <ArrowRight size={18} /></>
                )}
              </button>
            </div>
          </form>
          
          {!isGenerating && (
            <div className="templates slide-up">
              <div className="templates-grid">
                {TEMPLATES.map((tmpl, idx) => {
                  const Icon = tmpl.icon;
                  return (
                    <Tilt key={idx} tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05} transitionSpeed={2500}>
                      <div 
                        className="template-rich-card glass-panel"
                        onClick={() => handleTemplateClick(tmpl)}
                      >
                        <div className="tmpl-icon" style={{ backgroundColor: tmpl.color + '20', color: tmpl.color }}>
                          <Icon size={24} />
                        </div>
                        <div className="tmpl-info">
                          <h3>{tmpl.title}</h3>
                          <p>{tmpl.desc}</p>
                        </div>
                      </div>
                    </Tilt>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
