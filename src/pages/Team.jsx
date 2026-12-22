import { useState, useMemo } from 'react';
import './Team.css';

const ROLE_DEFINITIONS = {
  ADMIN: {
    label: 'ADMIN',
    summary: 'Full workspace control',
    responsibilities: [
      'Manage workspace settings and billing',
      'Invite, edit, and remove team members',
      'Create, edit, and delete any project or task',
    ],
  },
  MEMBER: {
    label: 'MEMBER',
    summary: 'Active contributor',
    responsibilities: [
      'Create and update tasks inside assigned projects',
      'Move tasks across Kanban columns',
      'Collaborate and update project progress',
    ],
  },
  VIEWER: {
    label: 'VIEWER',
    summary: 'Read-only stakeholder',
    responsibilities: [
      'View dashboards, projects, and sprint boards',
      'Track deadlines and completion metrics',
      'Cannot modify tasks, projects, or members',
    ],
  },
};

const INITIAL_MEMBERS = [
  {
    id: 1,
    name: 'Avery Quinn',
    email: 'avery@northwind.studio',
    role: 'ADMIN',
    title: 'Workspace Owner',
    initials: 'AQ',
  },
  {
    id: 2,
    name: 'Maya Chen',
    email: 'maya@northwind.studio',
    role: 'ADMIN',
    title: 'Lead Designer',
    initials: 'MC',
  },
  {
    id: 3,
    name: 'Jordan Hale',
    email: 'jordan@northwind.studio',
    role: 'MEMBER',
    title: 'Full-Stack Engineer',
    initials: 'JH',
  },
  {
    id: 4,
    name: 'Priya Shah',
    email: 'priya@northwind.studio',
    role: 'MEMBER',
    title: 'Frontend Engineer',
    initials: 'PS',
  },
  {
    id: 5,
    name: 'Alex Rivera',
    email: 'alex@northwind.studio',
    role: 'VIEWER',
    title: 'Product Stakeholder',
    initials: 'AR',
  },
];

const EMPTY_FORM = {
  name: '',
  email: '',
  title: '',
  role: 'MEMBER',
};

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function Team({ searchQuery = '' }) {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [roleFilter, setRoleFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const combinedSearch = (searchQuery || localSearch).trim().toLowerCase();

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesRole = roleFilter === 'All' || member.role === roleFilter;
      const matchesSearch =
        !combinedSearch ||
        member.name.toLowerCase().includes(combinedSearch) ||
        member.email.toLowerCase().includes(combinedSearch) ||
        member.title.toLowerCase().includes(combinedSearch);
      return matchesRole && matchesSearch;
    });
  }, [members, roleFilter, combinedSearch]);

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleAddMember(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    const newMember = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      title: form.title.trim() || ROLE_DEFINITIONS[form.role].summary,
      role: form.role,
      initials: getInitials(form.name),
    };

    setMembers((prev) => [newMember, ...prev]);
    setForm(EMPTY_FORM);
    setIsModalOpen(false);
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Team</h1>
          <p className="page-subtitle">
            Manage Northwind Studio members, roles, and access responsibilities.
          </p>
        </div>
        <button
          className="btn-primary"
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          + Invite Member
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="team-toolbar">
        <div className="filter-tabs">
          {['All', 'ADMIN', 'MEMBER', 'VIEWER'].map((role) => (
            <button
              key={role}
              type="button"
              className={`filter-tab ${roleFilter === role ? 'active' : ''}`}
              onClick={() => setRoleFilter(role)}
            >
              {role === 'All' ? `All (${members.length})` : role}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="team-search"
          placeholder="Search name, title, or email..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
      </div>

      {/* Team Members Grid */}
      {filteredMembers.length === 0 ? (
        <div className="empty-state">
          <p>No team members match your current filter.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setRoleFilter('All');
              setLocalSearch('');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="team-grid">
          {filteredMembers.map((member) => (
            <div key={member.id} className="member-card">
              <div className="member-header">
                <div className="member-avatar">{member.initials}</div>
                <div className="member-identity">
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-title">{member.title}</p>
                </div>
                <span className={`role-badge role-${member.role.toLowerCase()}`}>
                  {member.role}
                </span>
              </div>

              <p className="member-responsibility">
                {ROLE_DEFINITIONS[member.role].summary} &mdash;{' '}
                {ROLE_DEFINITIONS[member.role].responsibilities[0].toLowerCase()}.
              </p>

              <div className="member-footer">
                <span className="member-email">{member.email}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Roles & Responsibilities Breakdown */}
      <section className="roles-section">
        <div className="roles-section__header">
          <h2 className="roles-section__title">Roles &amp; Responsibilities</h2>
          <p className="roles-section__subtitle">
            Permission scope assigned to each workspace role.
          </p>
        </div>

        <div className="roles-grid">
          {Object.values(ROLE_DEFINITIONS).map((def) => (
            <div key={def.label} className="role-card">
              <div className="role-card__top">
                <span className={`role-badge role-${def.label.toLowerCase()}`}>
                  {def.label}
                </span>
                <span className="role-card__summary">{def.summary}</span>
              </div>
              <ul className="role-card__list">
                {def.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Invite Member Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Invite Team Member</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <form className="modal-form" onSubmit={handleAddMember}>
              <label className="form-field">
                <span>Full Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Rohan Verma"
                  value={form.name}
                  onChange={handleFormChange}
                />
              </label>

              <label className="form-field">
                <span>Work Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="rohan@northwind.studio"
                  value={form.email}
                  onChange={handleFormChange}
                />
              </label>

              <div className="form-grid">
                <label className="form-field">
                  <span>Job Title</span>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Backend Engineer"
                    value={form.title}
                    onChange={handleFormChange}
                  />
                </label>

                <label className="form-field">
                  <span>Role</span>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleFormChange}
                  >
                    <option value="ADMIN">ADMIN</option>
                    <option value="MEMBER">MEMBER</option>
                    <option value="VIEWER">VIEWER</option>
                  </select>
                </label>
              </div>

              <p className="role-preview-note">
                <strong>{form.role}:</strong>{' '}
                {ROLE_DEFINITIONS[form.role].responsibilities.join(' · ')}
              </p>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}