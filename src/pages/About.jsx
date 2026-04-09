import React from 'react';
import { Info, Users, Globe, Shield, Sparkles } from 'lucide-react';
import './Pages.css';

export default function About() {
  return (
    <div className="page-container container fade-in">
      <div className="page-header text-center">
        <div className="badge inline-badge"><Sparkles size={14} /> Our Mission</div>
        <h1 className="hero-title text-gradient">Democratizing Software Creation</h1>
        <p className="hero-subtitle max-w-2xl mx-auto">
          AutoDev AI is built on the belief that anyone should be able to build complex, full-scale web applications just by describing what they need.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card glass-panel floating">
          <Globe size={32} className="about-icon text-accent" />
          <h3>Global Access</h3>
          <p>We are breaking down the technical barriers to entry. You don't need to learn React, Node.js, or complex cloud orchestration to bring your ideas to life.</p>
        </div>
        <div className="about-card glass-panel floating" style={{ animationDelay: '0.2s' }}>
          <Users size={32} className="about-icon text-success" />
          <h3>For Everyone</h3>
          <p>Whether you are a seasoned engineer wanting to prototype 100x faster, or a founder with no coding experience, AutoDev acts as your personal engineering team.</p>
        </div>
        <div className="about-card glass-panel floating" style={{ animationDelay: '0.4s' }}>
          <Shield size={32} className="about-icon text-warning" />
          <h3>Enterprise Ready</h3>
          <p>The code generated is not toy code. AutoDev generates production-ready, highly scalable architectures using the industry's best practices.</p>
        </div>
      </div>

      <div className="about-story glass-panel mt-12">
        <h2>The AutoDev Story</h2>
        <p>
          Founded in 2026, AutoDev started with a simple question: "What if code was a byproduct of thought, rather than a manual translation process?" By combining advanced large language models with specialized code-generation capabilities, we created an engine capable of understanding system-level architecture from natural language.
        </p>
        <p>
          Today, AutoDev powers thousands of prototypes and production applications, saving millions of engineering hours every month.
        </p>
      </div>
    </div>
  );
}
