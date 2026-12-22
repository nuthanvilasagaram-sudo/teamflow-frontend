import './Team.css';

const MOCK_MEMBERS = [
  { id: 1, name: 'Avery Quinn', email: 'avery@northwind.studio', role: 'ADMIN', title: 'Workspace Owner', initials: 'AQ' },
  { id: 2, name: 'Maya Chen', email: 'maya@northwind.studio', role: 'ADMIN', title: 'Lead Designer', initials: 'MC' },
  { id: 3, name: 'Jordan Hale', email: 'jordan@northwind.studio', role: 'MEMBER', title: 'Full-Stack Engineer', initials: 'JH' },
  { id: 4, name: 'Priya Shah', email: 'priya@northwind.studio', role: 'MEMBER', title: 'Frontend Engineer', initials: 'PS' },
  { id: 5, name: 'Alex Rivera', email: 'alex@northwind.studio', role: 'VIEWER', title: 'Product Stakeholder', initials: 'AR' },
];

export default function Team() {
  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Team</h1>
          <p className="page-subtitle">
            Manage workspace members and role-based access permissions.
          </p>
        </div>
        <button className="btn-primary" type="button">
          + Invite Member
        </button>
      </div>

      <div className="team-grid">
        {MOCK_MEMBERS.map((member) => (
          <div key={member.id} className="member-card">
            <div className="member-header">
              <div className="member-avatar">{member.initials}</div>
              <div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-title">{member.title}</p>
              </div>
            </div>

            <div className="member-footer">
              <span className="member-email">{member.email}</span>
              <span className={`role-badge role-${member.role.toLowerCase()}`}>
                {member.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}