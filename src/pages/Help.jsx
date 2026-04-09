import React from 'react';
import { HelpCircle, MessageCircle, Book, Code, Terminal, Database, Star } from 'lucide-react';
import './Pages.css';

export default function Help() {
  const faqs = [
    {
      q: "How accurate is the generated code?",
      a: "The code is logically structured and follows best practices. While it provides a complete foundation, we always recommend reviewing critical business logic before production."
    },
    {
      q: "Can I use my own tech stack?",
      a: "Yes! While we offer defaults like React and Node.js, you can manually specify any popular stack in your prompt, and we will adapt."
    },
    {
      q: "How do I deploy my application?",
      a: "Use the 'Deploy' button in the Editor. We containerize your app and push it to our global edge network instantly."
    }
  ];

  return (
    <div className="page-container container fade-in">
      <div className="page-header text-center">
        <h1 className="hero-title text-gradient">Help Center</h1>
        <p className="hero-subtitle mx-auto">
          Need assistance? Our documentation and support team are here to help you build faster.
        </p>
      </div>

      <div className="help-sections mt-8">
        <div className="help-card glass-panel">
          <Book size={24} className="text-accent" />
          <h3>Documentation</h3>
          <p>Learn core concepts, API references, and deployment guides in our comprehensive docs.</p>
          <button className="btn-secondary mt-4">Browse Docs</button>
        </div>
        <div className="help-card glass-panel">
          <MessageCircle size={24} className="text-success" />
          <h3>Community Support</h3>
          <p>Join over 50,000 developers on Discord to share tips and get live help from our experts.</p>
          <button className="btn-secondary mt-4">Join Discord</button>
        </div>
        <div className="help-card glass-panel">
          <Terminal size={24} className="text-warning" />
          <h3>API Status</h3>
          <p>Check the current status of our generation engine and cloud deployment services.</p>
          <button className="btn-secondary mt-4">Check Status</button>
        </div>
      </div>

      <div className="faq-section glass-panel mt-12">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <h4>{faq.q}</h4>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
