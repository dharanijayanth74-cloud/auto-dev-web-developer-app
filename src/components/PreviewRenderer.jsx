import './PreviewRenderer.css';

// Detect app type from features
function detectAppType(features = [], appName = '') {
  const all = [...features, appName].join(' ').toLowerCase();
  if (all.match(/product|cart|shop|ecommerce|e-commerce|inventory|checkout|order/)) return 'ecommerce';
  if (all.match(/patient|doctor|health|medical|hospital|prescription|clinic/)) return 'healthcare';
  if (all.match(/course|lesson|quiz|student|instructor|learn|education|lms/)) return 'lms';
  if (all.match(/job|resume|employer|hiring|recruitment|career/)) return 'jobportal';
  if (all.match(/post|feed|follow|like|social|profile|story|friend/)) return 'social';
  if (all.match(/restaurant|food|menu|delivery|reservation|table/)) return 'restaurant';
  if (all.match(/property|real estate|listing|mortgage|agent/)) return 'realestate';
  if (all.match(/workout|fitness|exercise|diet|calorie|gym/)) return 'fitness';
  if (all.match(/blog|post|article|cms|content|publish/)) return 'blog';
  if (all.match(/task|todo|project|team|collaboration|board|kanban/)) return 'project';
  return 'generic';
}

// ── E-COMMERCE PREVIEW ─────────────────────────────────────
function EcommercePreview({ project }) {
  const products = [
    { name: 'Wireless Headphones', price: '$89.99', oldPrice: '$129.99', rating: 4.5, badge: 'SALE', emoji: '🎧', cat: 'Electronics' },
    { name: 'Running Shoes', price: '$64.99', oldPrice: null, rating: 4.8, badge: 'NEW', emoji: '👟', cat: 'Footwear' },
    { name: 'Smart Watch', price: '$199.00', oldPrice: '$249.00', rating: 4.3, badge: 'HOT', emoji: '⌚', cat: 'Electronics' },
    { name: 'Leather Wallet', price: '$34.99', oldPrice: null, rating: 4.7, badge: null, emoji: '👜', cat: 'Accessories' },
    { name: 'Coffee Maker', price: '$79.00', oldPrice: '$99.00', rating: 4.6, badge: 'DEAL', emoji: '☕', cat: 'Home' },
    { name: 'Yoga Mat', price: '$29.99', oldPrice: null, rating: 4.9, badge: 'TOP', emoji: '🧘', cat: 'Sports' },
  ];
  return (
    <>
      {/* Hero Banner */}
      <div className="pm-ecom-hero">
        <div className="pm-ecom-hero-content">
          <div className="pm-tag">🔥 Limited Time Offer</div>
          <h1>Welcome to <span>{project.appName}</span></h1>
          <p>Discover thousands of premium products at unbeatable prices. Free shipping on orders over $50.</p>
          <div className="pm-ecom-hero-btns">
            <button className="pm-btn-solid">Shop Now →</button>
            <button className="pm-btn-ghost">View Deals</button>
          </div>
          <div className="pm-ecom-trust">
            <span>✓ Free Returns</span>
            <span>✓ Secure Checkout</span>
            <span>✓ 24/7 Support</span>
          </div>
        </div>
        <div className="pm-ecom-hero-visual">
          <div className="pm-floating-card pm-fc-1">🎧 Just Added</div>
          <div className="pm-ecom-blob">🛍️</div>
          <div className="pm-floating-card pm-fc-2">⭐ Top Rated</div>
        </div>
      </div>

      {/* Category Bar */}
      <div className="pm-category-bar">
        {['All', 'Electronics', 'Footwear', 'Accessories', 'Home', 'Sports'].map(c => (
          <div key={c} className={`pm-cat-chip ${c === 'All' ? 'active' : ''}`}>{c}</div>
        ))}
      </div>

      {/* Products Section */}
      <div className="pm-section">
        <div className="pm-section-title">
          <h2>Featured Products</h2>
          <a href="#" className="pm-see-all">See All →</a>
        </div>
        <div className="pm-products-grid">
          {products.map((p, i) => (
            <div key={i} className="pm-product-card">
              {p.badge && <div className="pm-product-badge">{p.badge}</div>}
              <div className="pm-product-img">{p.emoji}</div>
              <div className="pm-product-info">
                <div className="pm-product-cat">{p.cat}</div>
                <h4>{p.name}</h4>
                <div className="pm-product-rating">
                  {'★'.repeat(Math.floor(p.rating))}{'☆'.repeat(5 - Math.floor(p.rating))}
                  <span> ({p.rating})</span>
                </div>
                <div className="pm-product-price-row">
                  <span className="pm-price">{p.price}</span>
                  {p.oldPrice && <span className="pm-old-price">{p.oldPrice}</span>}
                </div>
                <button className="pm-add-cart">🛒 Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Banner Ad */}
      <div className="pm-banner-strip">
        <span>🚚 Free Express Shipping</span>
        <span>•</span>
        <span>💳 Secure Payment</span>
        <span>•</span>
        <span>🔄 30-Day Returns</span>
        <span>•</span>
        <span>🎁 Loyalty Rewards</span>
      </div>
    </>
  );
}

// ── HEALTHCARE PREVIEW ─────────────────────────────────────
function HealthcarePreview({ project }) {
  return (
    <>
      <div className="pm-health-hero">
        <div className="pm-health-icon">🏥</div>
        <h1>Welcome to <span>{project.appName}</span></h1>
        <p>Comprehensive patient care management and medical records system.</p>
        <div className="pm-health-actions">
          <button className="pm-btn-solid">Book Appointment</button>
          <button className="pm-btn-ghost">View Records</button>
        </div>
      </div>
      <div className="pm-health-stats">
        {[['👨‍⚕️','1,240','Active Doctors'],['🏨','320','Beds Available'],['📋','8,400','Patients Served'],['⭐','4.9','Patient Rating']].map(([icon, n, l]) => (
          <div key={l} className="pm-health-stat"><span>{icon}</span><strong>{n}</strong><small>{l}</small></div>
        ))}
      </div>
      <div className="pm-section">
        <div className="pm-section-title"><h2>Departments</h2></div>
        <div className="pm-dept-grid">
          {['Cardiology','Neurology','Orthopedics','Pediatrics','Oncology','Radiology'].map((d, i) => (
            <div key={d} className="pm-dept-card">
              <div className="pm-dept-icon">{['❤️','🧠','🦴','👶','🔬','📡'][i]}</div>
              <h4>{d}</h4>
              <p>Specialized care</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── LMS PREVIEW ────────────────────────────────────────────
function LmsPreview({ project }) {
  const courses = [
    { title: 'Full-Stack Web Development', instructor: 'Sarah K.', students: 12840, rating: 4.9, lessons: 58, emoji: '💻', level: 'Beginner' },
    { title: 'Machine Learning A-Z', instructor: 'James T.', students: 8420, rating: 4.7, lessons: 72, emoji: '🤖', level: 'Advanced' },
    { title: 'UI/UX Design Bootcamp', instructor: 'Mia R.', students: 6310, rating: 4.8, lessons: 44, emoji: '🎨', level: 'Intermediate' },
    { title: 'Data Science Fundamentals', instructor: 'Chris L.', students: 9900, rating: 4.6, lessons: 61, emoji: '📊', level: 'Beginner' },
  ];
  return (
    <>
      <div className="pm-lms-hero">
        <div className="pm-lms-badge">🎓 Online Learning Platform</div>
        <h1>Learn with <span>{project.appName}</span></h1>
        <p>Master in-demand skills with expert-led courses. Join 50K+ learners worldwide.</p>
        <div className="pm-lms-search">
          <input readOnly placeholder="What do you want to learn?" />
          <button>Search</button>
        </div>
      </div>
      <div className="pm-section">
        <div className="pm-section-title"><h2>Popular Courses</h2><a href="#" className="pm-see-all">Browse All →</a></div>
        <div className="pm-courses-grid">
          {courses.map((c, i) => (
            <div key={i} className="pm-course-card">
              <div className="pm-course-thumb">{c.emoji}</div>
              <div className="pm-course-body">
                <span className="pm-course-level">{c.level}</span>
                <h4>{c.title}</h4>
                <p className="pm-course-instructor">by {c.instructor}</p>
                <div className="pm-course-meta">
                  <span>⭐ {c.rating}</span>
                  <span>👥 {c.students.toLocaleString()}</span>
                  <span>📖 {c.lessons} lessons</span>
                </div>
                <button className="pm-enroll-btn">Enroll Free</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── SOCIAL PREVIEW ─────────────────────────────────────────
function SocialPreview({ project }) {
  const posts = [
    { user: 'alex_dev', avatar: '👨‍💻', time: '2m ago', text: 'Just shipped a new feature! The AI integration is finally live 🚀', likes: 142, comments: 23, img: null },
    { user: 'design_maya', avatar: '👩‍🎨', time: '15m ago', text: 'Working on some new UI concepts. What do you think of dark mode designs?', likes: 89, comments: 11, img: null },
    { user: 'startupguy', avatar: '🧑‍💼', time: '1h ago', text: 'Excited to announce we reached 10K users! Thank you all for the support ❤️', likes: 834, comments: 97, img: null },
  ];
  return (
    <>
      <div className="pm-social-layout">
        <div className="pm-social-sidebar">
          <div className="pm-social-profile">
            <div className="pm-avatar-lg">😊</div>
            <h4>My Profile</h4>
            <p>@username</p>
            <div className="pm-social-follow-stats">
              <div><strong>248</strong><small>Posts</small></div>
              <div><strong>1.2K</strong><small>Followers</small></div>
              <div><strong>380</strong><small>Following</small></div>
            </div>
          </div>
          <div className="pm-social-nav">
            {['🏠 Home','🔍 Explore','🔔 Notifications','💬 Messages','👤 Profile'].map(item => (
              <div key={item} className="pm-social-nav-item">{item}</div>
            ))}
          </div>
        </div>
        <div className="pm-social-feed">
          <div className="pm-compose-box">
            <div className="pm-avatar">😊</div>
            <input readOnly placeholder="What's on your mind?" />
            <button className="pm-btn-solid-sm">Post</button>
          </div>
          {posts.map((p, i) => (
            <div key={i} className="pm-post-card">
              <div className="pm-post-header">
                <span className="pm-post-avatar">{p.avatar}</span>
                <div><strong>{p.user}</strong><small>{p.time}</small></div>
              </div>
              <p className="pm-post-text">{p.text}</p>
              <div className="pm-post-actions">
                <span>❤️ {p.likes}</span>
                <span>💬 {p.comments}</span>
                <span>🔄 Share</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── GENERIC PREVIEW ────────────────────────────────────────
function GenericPreview({ project }) {
  return (
    <>
      <div className="pm-generic-hero">
        <div className="pm-tag">🚀 Live on AutoDev Cloud</div>
        <h1>Welcome to <span>{project.appName}</span></h1>
        <p>Your powerful full-stack application with {project.features.length} integrated modules. Built with {project.techStack.frontend}, {project.techStack.backend}, and {project.techStack.database}.</p>
        <div className="pm-generic-btns">
          <button className="pm-btn-solid">Get Started Free →</button>
          <button className="pm-btn-ghost">View Dashboard</button>
        </div>
      </div>
      <div className="pm-generic-stats">
        <div className="pm-stat-box"><strong>{project.features.length}</strong><span>Modules</span></div>
        <div className="pm-stat-box"><strong>{project.apiEndpoints?.length || 0}</strong><span>API Routes</span></div>
        <div className="pm-stat-box"><strong>99.9%</strong><span>Uptime</span></div>
        <div className="pm-stat-box"><strong>&lt;50ms</strong><span>Response</span></div>
      </div>
      <div className="pm-section">
        <div className="pm-section-title"><h2>Integrated Modules</h2></div>
        <div className="pm-modules-grid">
          {project.features.map((f, i) => (
            <div key={i} className="pm-module-card" style={{ '--card-clr': ['#FF7A00','#3b82f6','#10b981','#8b5cf6','#ef4444','#06b6d4','#ec4899','#f59e0b'][i % 8] }}>
              <span className="pm-module-icon">{['🛒','📊','🔐','💳','📦','📍','👥','⚙️','📝','📚'][i % 10]}</span>
              <h4>{f}</h4>
              <p>Full CRUD, real-time updates &amp; analytics</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── MAIN EXPORT ────────────────────────────────────────────
export default function PreviewRenderer({ project }) {
  const type = detectAppType(project.features, project.appName);
  const appUrl = `https://${project.appName.toLowerCase().replace(/\s+/g, '-')}.autodev.app`;
  const navLinks = project.features.slice(0, 4);

  const renderContent = () => {
    switch (type) {
      case 'ecommerce': return <EcommercePreview project={project} />;
      case 'healthcare': return <HealthcarePreview project={project} />;
      case 'lms': return <LmsPreview project={project} />;
      case 'social': return <SocialPreview project={project} />;
      default: return <GenericPreview project={project} />;
    }
  };

  return (
    <div className="pr-wrapper">
      {/* Browser Chrome */}
      <div className="pr-chrome">
        <div className="pr-chrome-dots">
          <span style={{ background: '#ef4444' }} />
          <span style={{ background: '#f59e0b' }} />
          <span style={{ background: '#10b981' }} />
        </div>
        <div className="pr-chrome-bar">
          <span className="pr-lock">🔒</span>
          <span>{appUrl}</span>
        </div>
        <span className="pr-reload">↻</span>
      </div>

      {/* App Navbar */}
      <div className="pr-navbar">
        <div className="pr-nav-logo">{project.appName}</div>
        <div className="pr-nav-links">
          {navLinks.map((f, i) => <span key={i}>{f}</span>)}
        </div>
        <button className="pr-nav-cta">Sign In</button>
      </div>

      {/* Page Content */}
      <div className="pr-content">
        {renderContent()}
        <div className="pr-footer">
          © 2026 {project.appName} &nbsp;•&nbsp; Built with AutoDev AI &nbsp;•&nbsp; All rights reserved
        </div>
      </div>
    </div>
  );
}
