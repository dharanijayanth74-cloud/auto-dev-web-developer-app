import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectById, updateProject, addChatMessage } from '../utils/db';
import { generateChatResponse, generateExplanation } from '../utils/generator';
import { useToast } from '../contexts/ToastContext';
import { 
  Code2, Play, Database, Server, Terminal, 
  MessageSquare, Send, Download, Rocket, 
  CheckCircle2, ChevronRight 
} from 'lucide-react';
import PreviewRenderer from '../components/PreviewRenderer';
import './Editor.css';

const TABS = [
  { id: 'preview', label: 'Preview', icon: Play },
  { id: 'frontend', label: 'Frontend', icon: Code2 },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'api', label: 'API Routes', icon: Terminal }
];

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [project, setProject] = useState(null);
  const [activeTab, setActiveTab] = useState('preview');
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [deployStep, setDeployStep] = useState(-1);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const data = getProjectById(id);
    if (!data) {
      addToast('Project not found', 'error');
      navigate('/dashboard');
      return;
    }
    setProject(data);
    
    // Auto scroll chat
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [id, navigate, addToast]);

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !project) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    
    const updatedWithUser = addChatMessage(id, 'user', userMessage);
    setProject({ ...updatedWithUser });

    setIsTyping(true);
    
    // Simulate AI response delay
    setTimeout(() => {
      const { response, updatedFeatures } = generateChatResponse(userMessage, project);
      
      const finalProject = addChatMessage(id, 'ai', response);
      if (updatedFeatures.length !== project.features.length) {
        updateProject(id, { features: updatedFeatures });
        finalProject.features = updatedFeatures;
        addToast('Architecture updated based on your request', 'success');
      }
      
      setProject({ ...finalProject });
      setIsTyping(false);
      
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 1500);
  };

  const handleDownload = () => {
    addToast('Preparing ZIP file...', 'info');
    setTimeout(() => {
      addToast('Downloading project files...', 'success');
    }, 1000);
  };

  const handleDeploy = () => {
    setDeployStep(0);
    const steps = [
      'Building frontend assets...',
      'Containerizing backend services...',
      'Provisioning database cluster...',
      'Routing DNS and SSL...'
    ];
    
    steps.forEach((step, idx) => {
      setTimeout(() => {
        setDeployStep(idx + 1);
      }, (idx + 1) * 1500);
    });
    
    setTimeout(() => {
      setDeployStep(99); // Success
      addToast('Application deployed to production!', 'success');
    }, (steps.length + 1) * 1500);
  };

  if (!project) return <div className="editor-loading">Loading project...</div>;

  return (
    <div className="editor-container fade-in">
      <div className="editor-header glass-panel">
        <div className="project-info">
          <h2>{project.appName}</h2>
          <div className="tech-stack-badges">
            <span className="tech-badge">{project.techStack.frontend}</span>
            <span className="tech-badge">{project.techStack.backend}</span>
            <span className="tech-badge">{project.techStack.database}</span>
          </div>
        </div>
        <div className="editor-actions">
          <button className="btn-secondary" onClick={handleDownload}>
            <Download size={16} /> Download ZIP
          </button>
          <button className="btn-primary" onClick={handleDeploy}>
            <Rocket size={16} /> Deploy App
          </button>
        </div>
      </div>

      <div className="editor-layout">
        <div className="main-panel glass-panel">
          <div className="tabs-header">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={16} /> {tab.label}
                </button>
              );
            })}
          </div>
          <div className="tab-content">
            {activeTab === 'preview' && (
              <div className="preview-container">
                <PreviewRenderer project={project} />
              </div>
            )}
            {activeTab === 'frontend' && (
              <pre className="code-block"><code>{project.frontendCode}</code></pre>
            )}
            {activeTab === 'backend' && (
              <pre className="code-block"><code>{project.backendCode}</code></pre>
            )}
            {activeTab === 'database' && (
              <pre className="code-block"><code>{project.dbSchema}</code></pre>
            )}
            {activeTab === 'api' && (
              <div className="api-list">
                {project.apiEndpoints.map((ep, i) => (
                  <div key={i} className="api-endpoint">
                    <span className={`method method-${ep.method.toLowerCase()}`}>{ep.method}</span>
                    <span className="path">{ep.path}</span>
                    <span className="desc">{ep.description}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="side-panel">
          <div className="explain-panel glass-panel">
            <h3>Explain Code</h3>
            <div className="explain-content">
              {generateExplanation(activeTab, null).split('\\n').map((line, i) => (
                <p key={i}>{line.replace(/^#+\s/, '')}</p>
              ))}
            </div>
          </div>
          
          <div className="chat-panel glass-panel">
            <div className="chat-header">
              <MessageSquare size={18} />
              <h3>AI Assistant</h3>
            </div>
            <div className="chat-messages">
              <div className="message ai">
                Hello! I generated your app. You can ask me to add features, fix bugs, or change the UI.
              </div>
              {project.chatHistory?.map(msg => (
                <div key={msg.id} className={`message ${msg.role}`}>
                  {msg.content}
                </div>
              ))}
              {isTyping && (
                <div className="message ai typing">
                  <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <form className="chat-input" onSubmit={handleChatSubmit}>
              <input 
                type="text" 
                placeholder="Ask AI to modify..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
              />
              <button type="submit" disabled={!chatInput.trim() || isTyping}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {deployStep >= 0 && (
        <div className="deploy-modal-overlay">
          <div className="deploy-modal glass-panel slide-up">
            <h2>Deploying to AutoDev Cloud</h2>
            <div className="deploy-logs">
              {['Building frontend assets...', 'Containerizing backend services...', 'Provisioning database cluster...', 'Routing DNS and SSL...'].map((step, idx) => (
                <div key={idx} className={`log-line ${deployStep > idx ? 'done' : deployStep === idx ? 'running' : 'pending'}`}>
                  {deployStep > idx ? <CheckCircle2 size={16} className="text-success" /> : deployStep === idx ? <div className="spinner-small" /> : <ChevronRight size={16} />}
                  {step}
                </div>
              ))}
            </div>
            {deployStep === 99 && (
              <div className="deploy-success fade-in">
                <CheckCircle2 size={48} className="text-success mx-auto" />
                <h3>Your app is live!</h3>
                <a href="#" className="live-link">https://{project.appName.toLowerCase().replace(/\s/g, '-')}.autodev.app</a>
                <button className="btn-secondary w-full" onClick={() => setDeployStep(-1)}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
