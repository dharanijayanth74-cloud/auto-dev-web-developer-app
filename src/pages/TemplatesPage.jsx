import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Activity, HeartPulse, Briefcase, ArrowRight, AppWindow, Bot, Cloud, Users, Home as HomeIcon, Stethoscope, GraduationCap, UtensilsCrossed, Palette } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import './Pages.css';

export const TEMPLATES = [
  {
    id: 'ecommerce',
    title: 'E-commerce Superstore',
    desc: 'Full-stack shop with cart, auth, and Stripe payments.',
    prompt: 'Create a modern E-commerce website with a shopping cart, user login, admin dashboard, product catalog with search and filters, Stripe payment integration, order tracking, and inventory management.',
    icon: ShoppingCart,
    color: '#3b82f6',
    features: ['Shopping Cart', 'User Auth', 'Stripe Payments', 'Admin Dashboard']
  },
  {
    id: 'saas',
    title: 'SaaS Dashboard',
    desc: 'Subscription management and user analytics.',
    prompt: 'Build a B2B SaaS dashboard with user roles and permissions, subscription billing with Stripe, analytics charts with Chart.js, API key management, team collaboration, and usage monitoring.',
    icon: Activity,
    color: '#8b5cf6',
    features: ['Role based Access', 'Billing', 'Analytics', 'API Keys']
  },
  {
    id: 'fitness',
    title: 'Fitness Tracker',
    desc: 'Workout logging and progress visualization.',
    prompt: 'Create a Fitness App with workout tracking and exercise library, interactive progress charts, user profiles with avatar uploads, diet plans and calorie tracking, social sharing, and workout reminders.',
    icon: HeartPulse,
    color: '#ef4444',
    features: ['Workout Logs', 'Progress Charts', 'Diet Plans', 'Social Sharing']
  },
  {
    id: 'jobs',
    title: 'Job Portal',
    desc: 'Platform for discovering and applying to jobs.',
    prompt: 'Develop a full-stack Job Portal with resume parsing and builder, company profiles with reviews, job listings with advanced search and filters, application tracking system, employer dashboard, and email notifications.',
    icon: Briefcase,
    color: '#10b981',
    features: ['Resume Parsing', 'Job Match Algorithm', 'Employer Portal', 'App Tracking']
  },
  {
    id: 'ai-chat',
    title: 'AI Chat Interface',
    desc: 'ChatGPT clone with memory and file upload.',
    prompt: 'Build an AI chatbot interface similar to ChatGPT, supporting streaming responses, chat history with search, markdown rendering, file uploads, code syntax highlighting, and conversation management with folders.',
    icon: Bot,
    color: '#f59e0b',
    features: ['Streaming UI', 'Chat History', 'Markdown Support', 'File Uploads']
  },
  {
    id: 'cloud-drive',
    title: 'Cloud File Manager',
    desc: 'Google Drive alternative with sharing.',
    prompt: 'Create a cloud storage file manager with drag and drop uploads, folder hierarchy navigation, secure sharing with expiring links, file preview for images/PDFs, storage quota management, and activity logs.',
    icon: Cloud,
    color: '#06b6d4',
    features: ['Drag & Drop', 'Folder Hierarchy', 'Secure Sharing', 'Preview Links']
  },
  {
    id: 'social',
    title: 'Social Media Platform',
    desc: 'Instagram/Twitter clone with feeds and messaging.',
    prompt: 'Build a full-stack social media platform with user profiles and followers, post creation with image uploads, news feed with infinite scroll, like and comment system, real-time direct messaging, and notification center.',
    icon: Users,
    color: '#ec4899',
    features: ['News Feed', 'User Profiles', 'Direct Messages', 'Notifications']
  },
  {
    id: 'realestate',
    title: 'Real Estate Platform',
    desc: 'Property listings with maps and virtual tours.',
    prompt: 'Create a real estate listing platform with property search using filters and map integration, agent profiles, booking appointments for virtual tours, mortgage calculator, user favorites, and admin property management dashboard.',
    icon: HomeIcon,
    color: '#14b8a6',
    features: ['Property Search', 'Map Integration', 'Agent Profiles', 'Mortgage Calculator']
  },
  {
    id: 'healthcare',
    title: 'Healthcare Portal',
    desc: 'Patient management and appointment booking.',
    prompt: 'Develop a healthcare management system with patient registration, doctor profiles and availability, appointment booking and scheduling, medical records management, prescription tracking, and admin analytics dashboard.',
    icon: Stethoscope,
    color: '#0ea5e9',
    features: ['Patient Records', 'Appointments', 'Prescriptions', 'Doctor Dashboard']
  },
  {
    id: 'lms',
    title: 'Learning Management System',
    desc: 'Online courses with quizzes and certificates.',
    prompt: 'Build an online learning management system with course creation and categorization, video player with progress tracking, quiz and assignment submissions, student dashboard with certificates, instructor analytics, and discussion forums.',
    icon: GraduationCap,
    color: '#a855f7',
    features: ['Course Builder', 'Video Player', 'Quizzes', 'Certificates']
  },
  {
    id: 'restaurant',
    title: 'Restaurant Ordering System',
    desc: 'Online menu, ordering, and delivery tracking.',
    prompt: 'Create a restaurant management system with online menu with categories and images, cart and checkout with payment, order tracking with real-time status, delivery management dashboard, customer reviews, and table reservation system.',
    icon: UtensilsCrossed,
    color: '#f97316',
    features: ['Online Menu', 'Order Tracking', 'Delivery Mgmt', 'Reservations']
  },
  {
    id: 'portfolio',
    title: 'Portfolio & Blog CMS',
    desc: 'Personal portfolio with CMS and blog engine.',
    prompt: 'Build a personal portfolio website with project showcase grid, blog engine with markdown editor, contact form with email notifications, admin CMS to manage content, SEO optimization, and analytics dashboard.',
    icon: Palette,
    color: '#64748b',
    features: ['Project Showcase', 'Blog Engine', 'Contact Form', 'Admin CMS']
  }
];

export default function TemplatesPage() {
  const navigate = useNavigate();

  const handleUseTemplate = (prompt) => {
    navigate('/', { state: { initialPrompt: prompt } });
  };

  return (
    <div className="page-container container fade-in">
      <div className="page-header">
        <h1 className="hero-title text-gradient">Application Templates</h1>
        <p className="hero-subtitle">
          Start your next big project with a specialized, pre-configured AI prompt. AutoDev understands complex domain requirements instantly.
        </p>
      </div>

      <div className="templates-showcase">
        {TEMPLATES.map((tmpl) => {
          const Icon = tmpl.icon;
          return (
            <Tilt key={tmpl.id} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2000}>
              <div className="template-card glass-panel flex-col">
                <div className="tmpl-icon-large" style={{ backgroundColor: tmpl.color + '20', color: tmpl.color }}>
                  <Icon size={40} />
                </div>
                <h3>{tmpl.title}</h3>
                <p>{tmpl.desc}</p>
                <ul className="template-features">
                  {tmpl.features.map((feat, i) => (
                    <li key={i}><AppWindow size={14} className="feat-icon" /> {feat}</li>
                  ))}
                </ul>
                <button 
                  className="btn-primary w-full mt-auto" 
                  onClick={() => handleUseTemplate(tmpl.prompt)}
                >
                  Use Template <ArrowRight size={16} />
                </button>
              </div>
            </Tilt>
          );
        })}
      </div>
    </div>
  );
}
