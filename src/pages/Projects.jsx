import { useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import './Projects.css';

const MOCK_PROJECTS = [
  {
    id: 1,
    name: 'Website Redesign',
    lead: 'Maya Chen',
    due: 'Mar 18',
    progress: 72,
    status: 'In Progress',
    tasksOpen: 6,
    tasksTotal: 21,
  },
  {
    id: 2,
    name: 'Mobile App Launch',
    lead: 'Jordan Hale',
    due: 'Apr 2',
    progress: 45,
    status: 'In Progress',
    tasksOpen: 14,
    tasksTotal: 26,
  },
  {
    id: 3,
    name: 'Q1 Marketing Campaign',
    lead: 'Priya Shah',
    due: 'Mar 28',
    progress: 88,
    status: 'In Review',
    tasksOpen: 3,
    tasksTotal: 25,
  },
  {
    id: 4,
    name: 'Client Onboarding Portal',
    lead: 'Alex Rivera',
    due: 'Apr 15',
    progress: 31,
    status: 'To Do',
    tasksOpen: 11,
    tasksTotal: 16,
  },
];

const FILTERS = ['All', 'In Progress', 'In Review', 'To Do', 'Done'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? MOCK_PROJECTS
      : MOCK_PROJECTS.filter((p) => p.status === activeFilter);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            Track progress, leads, and deadlines across Northwind Studio.
          </p>
        </div>
        <button className="btn-primary" type="button">
          + New Project
        </button>
      </div>

      <div className="filter-tabs">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-card-top">
              <div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-meta">
                  {project.lead} &middot; Due {project.due}
                </p>
              </div>
              <StatusBadge status={project.status} />
            </div>

            <div className="project-progress-section">
              <div className="project-progress-header">
                <span className="progress-label">
                  {project.tasksTotal - project.tasksOpen} / {project.tasksTotal} tasks done
                </span>
                <span className="progress-pct">{project.progress}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}