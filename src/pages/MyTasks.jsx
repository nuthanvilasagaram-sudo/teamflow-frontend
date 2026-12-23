import { useState, useMemo } from 'react';
import { useTeamFlow } from '../hooks/useTeamFlow';
import { useDebounce } from '../hooks/useDebounce';
import './MyTasks.css';

const STATUS_COLUMNS = ['To Do', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['High', 'Medium', 'Low'];

function formatDate(isoDate) {
  if (!isoDate) return 'No deadline';
  const date = new Date(isoDate + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function MyTasks({ searchQuery = '' }) {
  const {
    tasks,
    projects,
    members,
    preferences,
    addTask,
    updateTaskStatus,
    deleteTask,
  } = useTeamFlow();

  const [viewMode, setViewMode] = useState(preferences.defaultTaskView || 'board'); // 'board' | 'list'
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    project: projects[0]?.name || '',
    assignee: members[0]?.name || '',
    priority: 'Medium',
    due: '',
    status: 'To Do',
  });

  // Drag-and-drop state for Kanban
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const debouncedSearch = useDebounce(
    (searchQuery || localSearch).trim().toLowerCase(),
    200
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus =
        statusFilter === 'All' || task.status === statusFilter;
      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter;
      const matchesSearch =
        !debouncedSearch ||
        task.title.toLowerCase().includes(debouncedSearch) ||
        task.project.toLowerCase().includes(debouncedSearch) ||
        task.assignee.toLowerCase().includes(debouncedSearch);
      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [tasks, statusFilter, priorityFilter, debouncedSearch]);

  function openCreateModal() {
    setForm({
      title: '',
      project: projects[0]?.name || '',
      assignee: members[0]?.name || '',
      priority: 'Medium',
      due: '',
      status: 'To Do',
    });
    setIsModalOpen(true);
  }

  function handleStatusChange(taskId, newStatus) {
    updateTaskStatus(taskId, newStatus);
  }

  function handleDeleteTask(taskId) {
    deleteTask(taskId);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleCreateTask(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    addTask({
      ...form,
      title: form.title.trim(),
    });
    setIsModalOpen(false);
  }

  // Kanban Drag & Drop handlers
  function handleDragStart(e, taskId) {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDragOver(e, column) {
    e.preventDefault();
    if (dragOverColumn !== column) {
      setDragOverColumn(column);
    }
  }

  function handleDrop(e, targetStatus) {
    e.preventDefault();
    if (draggedTaskId !== null) {
      handleStatusChange(draggedTaskId, targetStatus);
    }
    setDraggedTaskId(null);
    setDragOverColumn(null);
  }

  function handleDragEnd() {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">
            Assign work, track priorities, and drag tasks across sprint columns.
          </p>
        </div>

        <div className="tasks-header-actions">
          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`view-toggle__btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => setViewMode('board')}
            >
              Board
            </button>
            <button
              type="button"
              className={`view-toggle__btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
          </div>
          <button
            className="btn-primary"
            type="button"
            onClick={openCreateModal}
          >
            + New Task
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="tasks-toolbar">
        <div className="tasks-filters">
          <select
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All priorities</option>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p} priority
              </option>
            ))}
          </select>

          {viewMode === 'list' && (
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All statuses</option>
              {STATUS_COLUMNS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          )}
        </div>

        <input
          type="search"
          className="tasks-search"
          placeholder="Filter by task, project, or assignee..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
      </div>

      {/* Kanban Board View */}
      {viewMode === 'board' ? (
        <div className="kanban-board">
          {STATUS_COLUMNS.map((column) => {
            const columnTasks = filteredTasks.filter((t) => t.status === column);
            return (
              <div
                key={column}
                className={`kanban-column ${dragOverColumn === column ? 'is-drag-over' : ''}`}
                onDragOver={(e) => handleDragOver(e, column)}
                onDragLeave={() => setDragOverColumn(null)}
                onDrop={(e) => handleDrop(e, column)}
              >
                <div className="kanban-column__header">
                  <div className="kanban-column__title-wrap">
                    <span
                      className={`column-dot dot-${column.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <h2 className="kanban-column__title">{column}</h2>
                  </div>
                  <span className="kanban-column__count">{columnTasks.length}</span>
                </div>

                <div className="kanban-column__body">
                  {columnTasks.length === 0 ? (
                    <div className="kanban-empty">Drop a task here</div>
                  ) : (
                    columnTasks.map((task) => (
                      <div
                        key={task.id}
                        className={`kanban-card ${draggedTaskId === task.id ? 'is-dragging' : ''}`}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        onDragEnd={handleDragEnd}
                      >
                        <div className="kanban-card__top">
                          <span
                            className={`priority-pill priority-${task.priority.toLowerCase()}`}
                          >
                            {task.priority}
                          </span>
                          <button
                            type="button"
                            className="kanban-card__delete"
                            onClick={() => handleDeleteTask(task.id)}
                            aria-label="Delete task"
                            title="Delete task"
                          >
                            &times;
                          </button>
                        </div>

                        <h3 className="kanban-card__title">{task.title}</h3>
                        <p className="kanban-card__project">{task.project}</p>

                        <div className="kanban-card__footer">
                          <span className="kanban-card__meta">
                            {task.assignee} &middot; {formatDate(task.due)}
                          </span>
                          <select
                            className="status-select-compact"
                            value={task.status}
                            onChange={(e) =>
                              handleStatusChange(task.id, e.target.value)
                            }
                            aria-label="Move task status"
                          >
                            {STATUS_COLUMNS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table List View */
        <div className="tasks-card">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Project</th>
                <th>Priority</th>
                <th>Deadline</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="6" className="tasks-table__empty">
                    No tasks match your filters.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <div className="task-title">{task.title}</div>
                      <div className="task-assignee">{task.assignee}</div>
                    </td>
                    <td className="task-project">{task.project}</td>
                    <td>
                      <span
                        className={`priority-pill priority-${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td className="task-due">{formatDate(task.due)}</td>
                    <td>
                      <select
                        className="status-select"
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(task.id, e.target.value)
                        }
                      >
                        {STATUS_COLUMNS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-ghost btn-danger-text"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Task Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Task</h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <form className="modal-form" onSubmit={handleCreateTask}>
              <label className="form-field">
                <span>Task Title</span>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. Build JWT refresh middleware"
                  value={form.title}
                  onChange={handleFormChange}
                />
              </label>

              <div className="form-grid">
                <label className="form-field">
                  <span>Project</span>
                  <select
                    name="project"
                    value={form.project}
                    onChange={handleFormChange}
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Assign To</span>
                  <select
                    name="assignee"
                    value={form.assignee}
                    onChange={handleFormChange}
                  >
                    {members.map((member) => (
                      <option key={member.id} value={member.name}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="form-grid">
                <label className="form-field">
                  <span>Priority</span>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleFormChange}
                  >
                    {PRIORITY_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Deadline</span>
                  <input
                    type="date"
                    name="due"
                    value={form.due}
                    onChange={handleFormChange}
                  />
                </label>
              </div>

              <label className="form-field">
                <span>Initial Status</span>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleFormChange}
                >
                  {STATUS_COLUMNS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}