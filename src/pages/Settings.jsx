import { useState } from 'react';
import './Settings.css';

export default function Settings() {
  const [workspaceName, setWorkspaceName] = useState('Northwind Studio');
  const [fullName, setFullName] = useState('Avery Quinn');
  const [email, setEmail] = useState('avery@northwind.studio');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage your profile, workspace details, and notification preferences.
          </p>
        </div>
      </div>

      <form className="settings-card" onSubmit={handleSave}>
        <div className="settings-section">
          <h2 className="settings-heading">Profile</h2>
          <div className="form-grid">
            <label className="form-field">
              <span>Full Name</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </label>
            <label className="form-field">
              <span>Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h2 className="settings-heading">Workspace</h2>
          <label className="form-field">
            <span>Workspace Name</span>
            <input
              type="text"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
            />
          </label>
        </div>

        <div className="settings-section">
          <h2 className="settings-heading">Notifications</h2>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
            />
            <span>Receive email digests for tasks due today</span>
          </label>
        </div>

        <div className="settings-actions">
          <button type="submit" className="btn-primary">
            Save Changes
          </button>
          {saved && <span className="save-confirm">Changes saved.</span>}
        </div>
      </form>
    </div>
  );
}