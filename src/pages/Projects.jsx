import { useState, useMemo } from 'react';
import { useTeamFlow } from '../hooks/useTeamFlow';
import { useDebounce } from '../hooks/useDebounce';
import StatusBadge from '../components/StatusBadge';
import './Projects.css';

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
  const { projects, addProject, updateProject, deleteProject } = useTeamFlow();

  const [activeFilter, setActiveFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState(null);

  const debouncedSearch = useDebounce(
    (searchQuery || localSearch).trim().toLowerCase(),
    200
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesStatus =
        activeFilter === 'All' || project.status === activeFilter;
      const matchesSearch =
        !debouncedSearch ||
        project.name.toLowerCase().includes(debouncedSearch) ||
        project.lead.toLowerCase().includes(debouncedSearch);
      return matchesStatus && matchesSearch;
    });
  }, [projects, activeFilter, debouncedSearch]);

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

    const payload = {
      ...form,
      name: form.name.trim(),
      lead: form.lead.trim(),
      tasksTotal: safeTotal,
      tasksOpen: safeOpen,
      progress: safeProgress,
    };

    if (editingId !== null) {
      updateProject(editingId, payload);
    } else {
      addProject(payload);
    }

    closeModal();
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteProject(deleteTarget.id);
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