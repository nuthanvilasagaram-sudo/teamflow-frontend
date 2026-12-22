import { useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import './MyTasks.css';

const MOCK_TASKS = [
  {
    id: 1,
    title: 'Finalize homepage wireframes',
    project: 'Website Redesign',
    assignee: 'Maya Chen',
    priority: 'High',
    due: 'Today',
    status: 'In Progress',
  },
  {
    id: 2,
    title: 'Review the tasks API contract',
    project: 'Client Onboarding Portal',
    assignee: 'Jordan Hale',
    priority: 'High',
    due: 'Today',
    status: 'In Review',
  },
  {
    id: 3,
    title: 'Write Friday sprint retro notes',
    project: 'Mobile App Launch',
    assignee: 'Alex Rivera',
    priority: 'Low',
    due: 'Mar 20',
    status: 'To Do',
  },
  {
    id: 4,
    title: 'Ship notification preferences',
    project: 'Mobile App Launch',
    assignee: 'Priya Shah',
    priority: 'Medium',
    due: 'Mar 14',
    status: 'Done',
  },
];

export default function MyTasks() {
  const [filter, setFilter] = useState('All');

  const visibleTasks =
    filter === 'All'
      ? MOCK_TASKS
      : MOCK_TASKS.filter((task) => task.status === filter);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">
            Manage and update issues assigned across the active sprint.
          </p>
        </div>
        <button className="btn-primary" type="button">
          + New Task
        </button>
      </div>

      <div className="filter-tabs">
        {['All', 'To Do', 'In Progress', 'In Review', 'Done'].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`filter-tab ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tasks-card">
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleTasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <div className="task-title">{task.title}</div>
                  <div className="task-assignee">{task.assignee}</div>
                </td>
                <td className="task-project">{task.project}</td>
                <td>
                  <span className={`priority-pill priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </td>
                <td className="task-due">{task.due}</td>
                <td>
                  <StatusBadge status={task.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}