import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getUserProjects } from '../utils/db';
import { LayoutGrid, Clock, ArrowRight, Plus } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const userProjects = getUserProjects(user.id);
    setProjects(userProjects);
  }, [user, navigate]);

  return (
    <div className="dashboard-container container fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Your Projects</h1>
          <p className="page-subtitle">Manage and view your AI-generated applications</p>
        </div>
        <Link to="/" className="btn-primary">
          <Plus size={18} /> New Project
        </Link>
      </div>

      <div className="projects-grid">
        {projects.length === 0 ? (
          <div className="empty-state glass-panel">
            <LayoutGrid size={48} className="empty-icon" />
            <h3>No projects yet</h3>
            <p>Create your first AI-generated application from the homepage.</p>
            <Link to="/" className="btn-primary mt-4">Generate App</Link>
          </div>
        ) : (
          projects.map(project => (
            <div key={project.id} className="project-card glass-panel slide-up">
              <div className="project-card-header">
                <h3>{project.appName}</h3>
                <span className="date-badge">
                  <Clock size={12} />
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="project-card-body">
                <p className="project-prompt">"{project.prompt}"</p>
                <div className="feature-tags">
                  {project.features.slice(0, 3).map((f, i) => (
                    <span key={i} className="tag">{f}</span>
                  ))}
                  {project.features.length > 3 && (
                    <span className="tag">+{project.features.length - 3} more</span>
                  )}
                </div>
                <div className="tech-stack-badges">
                  <span className="tech-badge">{project.techStack.frontend}</span>
                  <span className="tech-badge">{project.techStack.backend}</span>
                  <span className="tech-badge">{project.techStack.database}</span>
                </div>
              </div>
              <div className="project-card-footer">
                <Link to={`/editor/${project.id}`} className="btn-secondary w-full view-btn">
                  View Source Code <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
