import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import './Dashboard.css'

const STATS = [
  { label: 'Active projects', value: '12', detail: '2 started this week', tone: 'teal' },
  { label: 'Open tasks', value: '48', detail: '9 due before 6:00 PM', tone: 'navy' },
  { label: 'Team members', value: '16', detail: '4 across design and engineering', tone: 'amber' },
  { label: 'On-time completion', value: '78%', detail: 'Up 6 points from last sprint', tone: 'green' },
]

const PROJECTS = [
  { id: 'p1', name: 'Website Redesign', owner: 'Maya Chen', due: 'Mar 18', progress: 72 },
  { id: 'p2', name: 'Mobile App Launch', owner: 'Jordan Hale', due: 'Apr 2', progress: 45 },
  { id: 'p3', name: 'Q1 Marketing Campaign', owner: 'Priya Shah', due: 'Mar 28', progress: 88 },
  { id: 'p4', name: 'Client Onboarding Portal', owner: 'Sam Okonkwo', due: 'Apr 11', progress: 31 },
]

const TASKS = [
  { id: 't1', title: 'Finalize homepage wireframes', project: 'Website Redesign', assignee: 'Maya Chen', status: 'in-progress' },
  { id: 't2', title: 'Review the tasks API contract', project: 'Client Onboarding Portal', assignee: 'Jordan Hale', status: 'review' },
  { id: 't3', title: 'Write Friday sprint retro notes', project: 'Mobile App Launch', assignee: 'Alex Rivera', status: 'to-do' },
  { id: 't4', title: 'Ship notification preferences', project: 'Mobile App Launch', assignee: 'Priya Shah', status: 'done' },
  { id: 't5', title: 'Schedule the stakeholder demo', project: 'Q1 Marketing Campaign', assignee: 'Sam Okonkwo', status: 'in-progress' },
]

function matchesQuery(query, fields) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return true
  return fields.some((field) => field.toLowerCase().includes(normalized))
}

export default function Dashboard({ searchQuery = '' }) {
  const projects = PROJECTS.filter((project) =>
    matchesQuery(searchQuery, [project.name, project.owner]),
  )
  const tasks = TASKS.filter((task) =>
    matchesQuery(searchQuery, [task.title, task.project, task.assignee]),
  )

  return (
    <div className="dashboard">
      <header className="dashboard__intro">
        <div>
          <p className="dashboard__eyebrow">Monday, March 16</p>
          <h1>Good morning, Avery</h1>
          <p className="dashboard__summary">
            Northwind Studio has 9 tasks due today and two projects waiting on review.
          </p>
        </div>
      </header>

      <section className="dashboard__stats" aria-label="Workspace statistics">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <div className="dashboard__panels">
        <section className="panel" aria-labelledby="recent-projects">
          <div className="panel__header">
            <h2 id="recent-projects">Recent projects</h2>
            <p>Progress across the work started this quarter.</p>
          </div>
          {projects.length === 0 ? (
            <p className="panel__empty">No projects match that search.</p>
          ) : (
            <ul className="project-list">
              {projects.map((project) => (
                <li key={project.id} className="project-list__item">
                  <div className="project-list__top">
                    <div>
                      <p className="project-list__name">{project.name}</p>
                      <p className="project-list__meta">
                        {project.owner} · Due {project.due}
                      </p>
                    </div>
                    <span className="project-list__percent">{project.progress}%</span>
                  </div>
                  <div
                    className="progress"
                    role="progressbar"
                    aria-valuenow={project.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${project.name} progress`}
                  >
                    <span style={{ width: `${project.progress}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel" aria-labelledby="recent-tasks">
          <div className="panel__header">
            <h2 id="recent-tasks">Recent tasks</h2>
            <p>Latest updates from the active sprint.</p>
          </div>
          {tasks.length === 0 ? (
            <p className="panel__empty">No tasks match that search.</p>
          ) : (
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.id} className="task-list__item">
                  <div>
                    <p className="task-list__title">{task.title}</p>
                    <p className="task-list__meta">
                      {task.project} · {task.assignee}
                    </p>
                  </div>
                  <StatusBadge status={task.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
