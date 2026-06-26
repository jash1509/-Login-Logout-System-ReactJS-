import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Dashboard.css';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const stats = [
    {
      label: 'Total Projects',
      value: '12',
      change: '+3 this month',
      trend: 'up',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      ),
      color: 'purple',
    },
    {
      label: 'Active Tasks',
      value: '28',
      change: '5 due today',
      trend: 'neutral',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
      color: 'blue',
    },
    {
      label: 'Team Members',
      value: '8',
      change: '2 online now',
      trend: 'up',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      color: 'teal',
    },
    {
      label: 'Completed',
      value: '94%',
      change: 'Sprint progress',
      trend: 'up',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      color: 'green',
    },
  ];

  const recentActivity = [
    { action: 'Deployed v2.4.1 to production', time: '2 hours ago', type: 'deploy' },
    { action: 'Merged pull request #142', time: '4 hours ago', type: 'merge' },
    { action: 'Created new branch feature/auth', time: '6 hours ago', type: 'branch' },
    { action: 'Resolved 3 critical issues', time: '1 day ago', type: 'fix' },
    { action: 'Updated project dependencies', time: '1 day ago', type: 'update' },
    { action: 'Code review completed for PR #139', time: '2 days ago', type: 'review' },
  ];

  const weeklyData = [
    { day: 'Mon', tasks: 8, height: 60 },
    { day: 'Tue', tasks: 12, height: 90 },
    { day: 'Wed', tasks: 6, height: 45 },
    { day: 'Thu', tasks: 15, height: 100 },
    { day: 'Fri', tasks: 10, height: 75 },
    { day: 'Sat', tasks: 4, height: 30 },
    { day: 'Sun', tasks: 2, height: 15 },
  ];

  const projects = [
    { name: 'AuthApp Frontend', status: 'active', progress: 78, tech: 'React' },
    { name: 'API Gateway', status: 'active', progress: 45, tech: 'Node.js' },
    { name: 'Mobile App', status: 'review', progress: 92, tech: 'React Native' },
    { name: 'Admin Panel', status: 'paused', progress: 33, tech: 'Vue.js' },
  ];

  const notifications = [
    { text: 'New comment on PR #142', time: '10m ago', unread: true },
    { text: 'Build succeeded for main branch', time: '25m ago', unread: true },
    { text: 'Sarah invited you to "Design System"', time: '1h ago', unread: false },
    { text: 'Weekly report is ready', time: '3h ago', unread: false },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#4ade80';
      case 'review': return '#818cf8';
      case 'paused': return '#fb923c';
      default: return '#64748b';
    }
  };

  const currentDate = new Date();
  const greeting = currentDate.getHours() < 12 ? 'Good morning' : currentDate.getHours() < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="dashboard-page">
      <Navbar />
      <main className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">
              {greeting}, <span className="highlight">{user?.name || 'User'}</span>
            </h1>
            <p className="dashboard-subtitle">Here&apos;s what&apos;s happening with your projects today.</p>
          </div>
          <div className="header-date">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

        {/* User active session info block as requested by assessment */}
        <div className="user-session-card glass-card" style={{ marginBottom: '1.5rem' }}>
          <div className="user-session-inner">
            <div className="user-session-details">
              <h2 className="session-card-title">Session Details</h2>
              <div className="session-details-grid">
                <p className="session-detail-item">
                  <span className="session-detail-label">Email:</span>
                  <span className="session-detail-value">{user?.email || 'N/A'}</span>
                </p>
                <p className="session-detail-item">
                  <span className="session-detail-label">Login Time:</span>
                  <span className="session-detail-value">{user?.loginTime || 'N/A'}</span>
                </p>
              </div>
            </div>
            <button className="logout-btn-dashboard" onClick={handleLogout} id="dashboard-logout-button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </button>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className={`stat-card stat-${stat.color}`} key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-info">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
                <span className={`stat-change ${stat.trend}`}>
                  {stat.trend === 'up' && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  )}
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly Chart + Notifications Row */}
        <div className="dashboard-row">
          <section className="chart-section glass-card">
            <div className="section-header">
              <h2 className="section-title">Weekly Activity</h2>
              <span className="section-badge">This week</span>
            </div>
            <div className="chart-container">
              {weeklyData.map((item, index) => (
                <div className="chart-bar-wrapper" key={index}>
                  <div className="chart-bar-bg">
                    <div
                      className="chart-bar-fill"
                      style={{
                        height: `${item.height}%`,
                        animationDelay: `${0.3 + index * 0.08}s`,
                      }}
                    >
                      <span className="chart-tooltip">{item.tasks} tasks</span>
                    </div>
                  </div>
                  <span className="chart-label">{item.day}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="notifications-section glass-card">
            <div className="section-header">
              <h2 className="section-title">Notifications</h2>
              <span className="notif-count">{notifications.filter(n => n.unread).length} new</span>
            </div>
            <div className="notif-list">
              {notifications.map((notif, index) => (
                <div className={`notif-item ${notif.unread ? 'unread' : ''}`} key={index}>
                  <div className={`notif-dot ${notif.unread ? 'active' : ''}`}></div>
                  <div className="notif-content">
                    <span className="notif-text">{notif.text}</span>
                    <span className="notif-time">{notif.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Projects + Activity + Quick Actions Row */}
        <div className="dashboard-sections">
          <section className="projects-section glass-card">
            <div className="section-header">
              <h2 className="section-title">Active Projects</h2>
              <span className="section-badge">{projects.length} total</span>
            </div>
            <div className="projects-list">
              {projects.map((project, index) => (
                <div className="project-item" key={index} style={{ animationDelay: `${0.4 + index * 0.1}s` }}>
                  <div className="project-top">
                    <div className="project-name-row">
                      <span className="project-name">{project.name}</span>
                      <span
                        className="project-status"
                        style={{ color: getStatusColor(project.status), background: `${getStatusColor(project.status)}15` }}
                      >
                        {project.status}
                      </span>
                    </div>
                    <span className="project-tech">{project.tech}</span>
                  </div>
                  <div className="project-progress-bar">
                    <div
                      className="project-progress-fill"
                      style={{
                        width: `${project.progress}%`,
                        background: getStatusColor(project.status),
                      }}
                    ></div>
                  </div>
                  <span className="project-percent">{project.progress}%</span>
                </div>
              ))}
            </div>
          </section>

          <div className="right-stack">
            <section className="activity-section glass-card">
              <div className="section-header">
                <h2 className="section-title">Recent Activity</h2>
              </div>
              <div className="activity-list">
                {recentActivity.map((item, index) => (
                  <div className="activity-item" key={index} style={{ animationDelay: `${0.4 + index * 0.08}s` }}>
                    <div className={`activity-dot ${item.type}`}></div>
                    <div className="activity-info">
                      <span className="activity-action">{item.action}</span>
                      <span className="activity-time">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="quicklinks-section glass-card">
              <h2 className="section-title">Quick Actions</h2>
              <div className="quicklinks-grid">
                <button className="quicklink-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  New Project
                </button>
                <button className="quicklink-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                  </svg>
                  Invite Member
                </button>
                <button className="quicklink-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                  Settings
                </button>
                <button className="quicklink-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  View Reports
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
