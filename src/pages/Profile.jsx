import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Profile.css';

export default function Profile() {
  const { user, token } = useAuth();

  const profileData = {
    name: user?.name || 'Jash Barot',
    email: user?.email || 'jashbarot69@gmail.com',
    role: user?.role || 'Admin',
    location: 'Ahmedabad, Gujarat, India',
    joined: 'January 2024',
    bio: 'Passionate developer building modern web applications with React and Node.js. Focused on creating clean, scalable, and user-friendly interfaces.',
    phone: '+91 98765 43210',
    timezone: 'IST (UTC+5:30)',
    language: 'English (IN)',
  };

  const skills = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'CSS', 'Git', 'REST APIs', 'MongoDB'];

  const activityStats = [
    { label: 'Commits', value: '1,247', icon: '⚡' },
    { label: 'PRs Merged', value: '89', icon: '🔀' },
    { label: 'Reviews', value: '156', icon: '👁️' },
    { label: 'Issues Closed', value: '73', icon: '✅' },
  ];

  const recentSessions = [
    { device: 'Chrome on Windows', ip: '192.168.1.***', time: 'Active now', active: true },
    { device: 'Firefox on macOS', ip: '10.0.0.***', time: '2 hours ago', active: false },
    { device: 'Safari on iPhone', ip: '172.16.0.***', time: 'Yesterday', active: false },
  ];

  const preferences = [
    { label: 'Email Notifications', enabled: true },
    { label: 'Two-Factor Auth', enabled: true },
    { label: 'Dark Mode', enabled: true },
    { label: 'Public Profile', enabled: false },
  ];

  return (
    <div className="profile-page">
      <Navbar />
      <main className="profile-content">
        <div className="profile-grid">
          {/* Left Column */}
          <div className="profile-left">
            {/* Main Profile Card */}
            <div className="profile-card main-card">
              <div className="profile-banner"></div>
              <div className="profile-avatar-section">
                <div className="profile-avatar-large">
                  {profileData.name.charAt(0).toUpperCase()}
                </div>
                <h1 className="profile-name">{profileData.name}</h1>
                <p className="profile-role">{profileData.role}</p>
                <p className="profile-bio">{profileData.bio}</p>
              </div>
            </div>

            {/* Skills Card */}
            <div className="glass-card skills-card">
              <h2 className="card-title">Skills & Technologies</h2>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <span className="skill-tag" key={index} style={{ animationDelay: `${0.1 + index * 0.05}s` }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Activity Stats */}
            <div className="glass-card activity-stats-card">
              <h2 className="card-title">Activity Overview</h2>
              <div className="activity-stats-grid">
                {activityStats.map((stat, index) => (
                  <div className="activity-stat" key={index}>
                    <span className="activity-stat-icon">{stat.icon}</span>
                    <span className="activity-stat-value">{stat.value}</span>
                    <span className="activity-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="profile-right">
            {/* Account Information */}
            <div className="glass-card" style={{ animationDelay: '0.1s' }}>
              <h2 className="card-title">Account Information</h2>
              <div className="info-list">
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    Email
                  </span>
                  <span className="info-value">{profileData.email}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.61.68 2.37a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.76.32 1.56.55 2.37.68A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Phone
                  </span>
                  <span className="info-value">{profileData.phone}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Location
                  </span>
                  <span className="info-value">{profileData.location}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    Timezone
                  </span>
                  <span className="info-value">{profileData.timezone}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    Joined
                  </span>
                  <span className="info-value">{profileData.joined}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    Role
                  </span>
                  <span className="info-value">{profileData.role}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    Language
                  </span>
                  <span className="info-value">{profileData.language}</span>
                </div>
              </div>
            </div>

            {/* Session Details */}
            <div className="glass-card" style={{ animationDelay: '0.2s' }}>
              <h2 className="card-title">Session Details</h2>
              <div className="info-list">
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Auth Token
                  </span>
                  <span className="info-value token-value">
                    {token ? `${token.substring(0, 16)}...` : 'N/A'}
                  </span>
                </div>
                <div className="info-row">
                  <span className="info-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    Status
                  </span>
                  <span className="info-value">
                    <span className="status-badge active">Active</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Active Sessions */}
            <div className="glass-card" style={{ animationDelay: '0.3s' }}>
              <h2 className="card-title">Active Sessions</h2>
              <div className="sessions-list">
                {recentSessions.map((session, index) => (
                  <div className="session-item" key={index}>
                    <div className={`session-dot ${session.active ? 'online' : ''}`}></div>
                    <div className="session-info">
                      <span className="session-device">{session.device}</span>
                      <span className="session-meta">{session.ip} · {session.time}</span>
                    </div>
                    {session.active && <span className="session-active-badge">Current</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Preferences */}
            <div className="glass-card" style={{ animationDelay: '0.4s' }}>
              <h2 className="card-title">Preferences</h2>
              <div className="preferences-list">
                {preferences.map((pref, index) => (
                  <div className="pref-item" key={index}>
                    <span className="pref-label">{pref.label}</span>
                    <div className={`pref-toggle ${pref.enabled ? 'enabled' : ''}`}>
                      <div className="pref-toggle-knob"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
