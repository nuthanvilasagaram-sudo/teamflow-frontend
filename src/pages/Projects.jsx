import { useState, useMemo } from 'react';
import StatusBadge from '../components/StatusBadge';
import './Projects.css';

const INITIAL_PROJECTS = [
  {
    id: 1,
    name: 'Website Redesign',
    lead: 'Maya Chen',
    due: '2026-03-18',
    progress: 72,
    status: 'In Progress',
    tasksOpen: 6,
    tasksTotal: 21,
  },
  {
    id: 2,
    name: 'Mobile App Launch',
    lead: 'Jordan Hale',
    due: '2026-04-02',
    progress: 45,
    status: 'In Progress',
    tasksOpen: 14,
    tasksTotal: 26,
  },
  {
    id: 3,
    name: 'Q1 Marketing Campaign',
    lead: 'Priya Shah',
    due: '2026-03-28',
    progress: 88,
    status: 'In Review',
    tasksOpen: 3,
    tasksTotal: 25,
  },
  {
    id: 4,
    name: 'Client Onboarding Portal',
    lead: 'Alex Rivera',
    due: '2026-04-15',
    progress: 31,
    status: 'To Do',
    tasksOpen: 11,
    tasksTotal: 16,
  },
];

const FILTERS = ['All', 'In Progress', 'In Review', 'To Do', 'Done'];
const STATUS_OPTIONS = ['To Do', 'In Progress', 'In Review', 'Done'];

const EMPTY_FORM = {
  name: '',
  lead: '',
  due: '',
  status: 'To Do',
  progress: 0,
  tasksTotal: 10,
  tasksOpen: 10,
};

function formatDate(isoDate) {
  if (!isoDate) return 'TBD';
  const date = new Date(isoDate + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function Projects({ searchQuery = '' }) {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [activeFilter, setActiveFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState(null);

  const combinedSearch = (searchQuery || localSearch).trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesStatus =
        activeFilter === 'All' || project.status === activeFilter;
      const matchesSearch =
        !combinedSearch ||
        project.name.toLowerCase().includes(combinedSearch) ||
        project.lead.toLowerCase().includes(combinedSearch);
      return matchesStatus && matchesSearch;
    });
  }, [projects, activeFilter, combinedSearch]);

  function openCreateModal() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  }

  function openEditModal(project) {
    setEditingId(project.id);
    setForm({
      name: project.name,
      lead: project.lead,
      due: project.due,
      status: project.status,
      progress: project.progress,
      tasksTotal: project.tasksTotal,
      tasksOpen: project.tasksOpen,
    });
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'progress' || name === 'tasksTotal' || name === 'tasksOpen'
          ? Number(value)
          : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.lead.trim()) return;

    const safeTotal = Math.max(0, form.tasksTotal);
    const safeOpen = Math.min(Math.max(0, form.tasksOpen), safeTotal);
    const safeProgress = Math.min(100, Math.max(0, form.progress));

    if (editingId !== null) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? { ...p, ...form, tasksTotal: safeTotal, tasksOpen: safeOpen, progress: safeProgress }
            : p
        )
      );
    } else {
      const newProject = {
        id: Date.now(),
        ...form,
        tasksTotal: safeTotal,
        tasksOpen: safeOpen,
        progress: safeProgress,
      };
      setProjects((prev) => [newProject, ...prev]);
    }

    closeModal();
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            Track progress, leads, and deadlines across Northwind Studio.
          </p>
        </div>
        <button className="btn-primary" type="button" onClick={openCreateModal}>
          + New Project
        </button>
      </div>

      <div className="projects-toolbar">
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

        <input
          type="search"
          className="projects-search"
          placeholder="Filter by project or lead..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
      </div>

      {filteredProjects.length === 0 ? (
        <div className="empty-state">
          <p>No projects match your current filter.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setActiveFilter('All');
              setLocalSearch('');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-card-top">
                <div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-meta">
                    {project.lead} &middot; Due {formatDate(project.due)}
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

              <div className="project-card-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => openEditModal(project)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-ghost btn-danger-text"
                  onClick={() => setDeleteTarget(project)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId !== null ? 'Edit Project' : 'New Project'}</h2>
              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <label className="form-field">
                <span>Project Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Design System v2"
                  value={form.name}
                  onChange={handleFormChange}
                />
              </label>

              <div className="form-grid">
                <label className="form-field">
                  <span>Project Lead</span>
                  <input
                    type="text"
                    name="lead"
                    required
                    placeholder="e.g. Maya Chen"
                    value={form.lead}
                    onChange={handleFormChange}
                  />
                </label>

                <label className="form-field">
                  <span>Due Date</span>
                  <input
                    type="date"
                    name="due"
                    value={form.due}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <div className="form-grid">
                <label className="form-field">
                  <span>Status</span>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleFormChange}
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Progress (%)</span>
                  <input
                    type="number"
                    name="progress"
                    min="0"
                    max="100"
                    value={form.progress}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <div className="form-grid">
                <label className="form-field">
                  <span>Total Tasks</span>
                  <input
                    type="number"
                    name="tasksTotal"
                    min="0"
                    value={form.tasksTotal}
                    onChange={handleFormChange}
                  />
                </label>

                <label className="form-field">
                  <span>Open Tasks</span>
                  <input
                    type="number"
                    name="tasksOpen"
                    min="0"
                    value={form.tasksOpen}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingId !== null ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-backdrop" onClick={() => setDeleteTarget(null)}>
          <div className="modal-panel modal-panel--sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Delete Project</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setDeleteTarget(null)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            <p className="modal-body-text">
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={confirmDelete}
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}