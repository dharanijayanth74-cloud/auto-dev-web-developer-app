import React from 'react';
import { ClipboardCheck, Cpu, HardDrive, Wifi, Lock, Zap } from 'lucide-react';
import './Pages.css';

export default function Requirements() {
  return (
    <div className="page-container container fade-in">
      <div className="page-header">
        <h1 className="hero-title text-gradient">System Requirements</h1>
        <p className="hero-subtitle">
          AutoDev AI is a next-generation platform. Here is what you need to ensure the best development experience.
        </p>
      </div>

      <div className="req-grid">
        <div className="req-category glass-panel">
          <div className="req-cat-header">
            <Cpu size={20} className="text-accent" />
            <h3>Hardware</h3>
          </div>
          <ul>
            <li><span>Display:</span> 1920x1080 resolution or higher (optimized for large editors)</li>
            <li><span>RAM:</span> 8GB minimum (16GB recommended for 3D previews)</li>
            <li><span>Browser:</span> Latest version of Chrome, Firefox, or Safari</li>
          </ul>
        </div>

        <div className="req-category glass-panel">
          <div className="req-cat-header">
            <Wifi size={20} className="text-success" />
            <h3>Connectivity</h3>
          </div>
          <ul>
            <li><span>Internet:</span> 10Mbps+ for real-time AI code streaming</li>
            <li><span>Access:</span> Unrestricted access to *.autodev.app and *.openai.com</li>
            <li><span>Latency:</span> &lt; 100ms recommended for interactive chat</li>
          </ul>
        </div>

        <div className="req-category glass-panel">
          <div className="req-cat-header">
            <Lock size={20} className="text-warning" />
            <h3>Account & Safety</h3>
          </div>
          <ul>
            <li><span>Authentication:</span> Active AutoDev Cloud account</li>
            <li><span>Compliance:</span> Adherence to our Responsible AI Use Policy</li>
            <li><span>API Usage:</span> Valid API quota for complex architectural exports</li>
          </ul>
        </div>
      </div>

      <div className="req-banner glass-panel mt-12">
        <Zap size={32} className="text-accent" />
        <div>
          <h3>Running into issues?</h3>
          <p>If your system doesn't meet these requirements, some features like 3D backgrounds or large-scale code generation might be throttled for performance.</p>
        </div>
      </div>
    </div>
  );
}
