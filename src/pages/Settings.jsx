import { useState } from 'react';
import './Settings.css';

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function Settings() {
  const [profile, setProfile] = useState({
    fullName: 'Avery Quinn',
    email: 'avery@northwind.studio',
    title: 'Workspace Owner',
    workspaceName: 'Northwind Studio',
    role: 'ADMIN',
  });

  const [preferences, setPreferences] = useState({
    defaultTaskView: 'board',
    theme: 'light',
    emailAlerts: true,
    deadlineReminders: true,
    compactMode: false,
  });

  const [savedSection, setSavedSection] = useState('');

  function handleProfileChange(e) {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  }

  function handlePrefChange(e) {
    const { name, type, checked, value } = e.target;
    setPreferences((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function showSaved(section) {
    setSavedSection(section);
    setTimeout(() => setSavedSection(''), 2500);
  }

  function handleAccountSubmit(e) {
    e.preventDefault();
    if (!profile.fullName.trim() || !profile.email.trim()) return;
    showSaved('account');
  }

  function handlePreferencesSubmit(e) {
    e.preventDefault();
    showSaved('preferences');
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage your profile, account details, and application preferences.
          </p>
        </div>
      </div>

      {/* User Profile Summary Card */}
      <section className="settings-profile-card">
        <div className="settings-avatar">{getInitials(profile.fullName) || 'TF'}</div>
        <div className="settings-profile-info">
          <div className="settings-profile-top">
            <h2 className="settings-profile-name">{profile.fullName}</h2>
            <span className="role-badge role-admin">{profile.role}</span>
          </div>
          <p className="settings-profile-meta">
            {profile.title} &middot; {profile.workspaceName}
          </p>
          <p className="settings-profile-email">{profile.email}</p>
        </div>
      </section>

      <div className="settings-layout">
        {/* Account Details Form */}
        <form className="settings-card" onSubmit={handleAccountSubmit}>
          <div className="settings-section-header">
            <h2 className="settings-heading">Account Details</h2>
            <p className="settings-subheading">
              Update your personal information and workspace identity.
            </p>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Full Name</span>
              <input
                type="text"
                name="fullName"
                required
                value={profile.fullName}
                onChange={handleProfileChange}
              />
            </label>

            <label className="form-field">
              <span>Job Title</span>
              <input
                type="text"
                name="title"
                value={profile.title}
                onChange={handleProfileChange}
              />
            </label>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Email Address</span>
              <input
                type="email"
                name="email"
                required
                value={profile.email}
                onChange={handleProfileChange}
              />
            </label>

            <label className="form-field">
              <span>Workspace Name</span>
              <input
                type="text"
                name="workspaceName"
                value={profile.workspaceName}
                onChange={handleProfileChange}
              />
            </label>
          </div>

          <div className="settings-actions">
            <button type="submit" className="btn-primary">
              Save Account Details
            </button>
            {savedSection === 'account' && (
              <span className="save-confirm">Account details updated.</span>
            )}
          </div>
        </form>

        {/* Application Preferences Form */}
        <form className="settings-card" onSubmit={handlePreferencesSubmit}>
          <div className="settings-section-header">
            <h2 className="settings-heading">Application Preferences</h2>
            <p className="settings-subheading">
              Customize how TeamFlow displays tasks and sends notifications.
            </p>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Default Tasks View</span>
              <select
                name="defaultTaskView"
                value={preferences.defaultTaskView}
                onChange={handlePrefChange}
              >
                <option value="board">Kanban Board</option>
                <option value="list">Table List</option>
              </select>
            </label>

            <label className="form-field">
              <span>Appearance</span>
              <select
                name="theme"
                value={preferences.theme}
                onChange={handlePrefChange}
              >
                <option value="light">Light</option>
                <option value="system">Match System</option>
                <option value="dark">Dark</option>
              </select>
            </label>
          </div>

          <div className="preferences-list">
            <label className="toggle-row">
              <input
                type="checkbox"
                name="emailAlerts"
                checked={preferences.emailAlerts}
                onChange={handlePrefChange}
              />
              <div>
                <span className="toggle-title">Daily email digests</span>
                <span className="toggle-desc">
                  Receive a summary of tasks due today each morning.
                </span>
              </div>
            </label>

            <label className="toggle-row">
              <input
                type="checkbox"
                name="deadlineReminders"
                checked={preferences.deadlineReminders}
                onChange={handlePrefChange}
              />
              <div>
                <span className="toggle-title">Upcoming deadline reminders</span>
                <span className="toggle-desc">
                  Get notified 24 hours before a task deadline.
                </span>
              </div>
            </label>

            <label className="toggle-row">
              <input
                type="checkbox"
                name="compactMode"
                checked={preferences.compactMode}
                onChange={handlePrefChange}
              />
              <div>
                <span className="toggle-title">Compact task cards</span>
                <span className="toggle-desc">
                  Reduce vertical padding on Kanban and list views.
                </span>
              </div>
            </label>
          </div>

          <div className="settings-actions">
            <button type="submit" className="btn-primary">
              Save Preferences
            </button>
            {savedSection === 'preferences' && (
              <span className="save-confirm">Preferences saved.</span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}