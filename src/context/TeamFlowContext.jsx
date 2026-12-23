import { createContext, useState, useEffect, useMemo } from 'react';

export const TeamFlowContext = createContext(null);

const STORAGE_KEY = 'teamflow_state_v1';

const INITIAL_STATE = {
  projects: [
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
  ],
  tasks: [
    {
      id: 1,
      title: 'Finalize homepage wireframes',
      project: 'Website Redesign',
      assignee: 'Maya Chen',
      priority: 'High',
      due: '2026-12-23',
      status: 'In Progress',
    },
    {
      id: 2,
      title: 'Review the tasks API contract',
      project: 'Client Onboarding Portal',
      assignee: 'Jordan Hale',
      priority: 'High',
      due: '2026-12-24',
      status: 'To Do',
    },
    {
      id: 3,
      title: 'Write Friday sprint retro notes',
      project: 'Mobile App Launch',
      assignee: 'Alex Rivera',
      priority: 'Low',
      due: '2026-12-27',
      status: 'To Do',
    },
    {
      id: 4,
      title: 'Ship notification preferences',
      project: 'Mobile App Launch',
      assignee: 'Priya Shah',
      priority: 'Medium',
      due: '2026-12-20',
      status: 'Completed',
    },
    {
      id: 5,
      title: 'Set up Supabase auth middleware',
      project: 'Client Onboarding Portal',
      assignee: 'Avery Quinn',
      priority: 'High',
      due: '2026-12-25',
      status: 'In Progress',
    },
  ],
  members: [
    { id: 1, name: 'Avery Quinn', email: 'avery@northwind.studio', role: 'ADMIN', title: 'Workspace Owner', initials: 'AQ' },
    { id: 2, name: 'Maya Chen', email: 'maya@northwind.studio', role: 'ADMIN', title: 'Lead Designer', initials: 'MC' },
    { id: 3, name: 'Jordan Hale', email: 'jordan@northwind.studio', role: 'MEMBER', title: 'Full-Stack Engineer', initials: 'JH' },
    { id: 4, name: 'Priya Shah', email: 'priya@northwind.studio', role: 'MEMBER', title: 'Frontend Engineer', initials: 'PS' },
    { id: 5, name: 'Alex Rivera', email: 'alex@northwind.studio', role: 'VIEWER', title: 'Product Stakeholder', initials: 'AR' },
  ],
  profile: {
    fullName: 'Avery Quinn',
    email: 'avery@northwind.studio',
    title: 'Workspace Owner',
    workspaceName: 'Northwind Studio',
    role: 'ADMIN',
  },
  preferences: {
    defaultTaskView: 'board',
    theme: 'light',
    emailAlerts: true,
    deadlineReminders: true,
    compactMode: false,
  },
};

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...INITIAL_STATE, ...JSON.parse(saved) } : INITIAL_STATE;
  } catch {
    return INITIAL_STATE;
  }
}

export function TeamFlowProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  // Temporary persistence before backend API integration
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const actions = useMemo(
    () => ({
      // Projects (later: POST / PATCH / DELETE /api/projects)
      addProject: (project) =>
        setState((prev) => ({
          ...prev,
          projects: [{ id: Date.now(), ...project }, ...prev.projects],
        })),
      updateProject: (id, updates) =>
        setState((prev) => ({
          ...prev,
          projects: prev.projects.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),
      deleteProject: (id) =>
        setState((prev) => ({
          ...prev,
          projects: prev.projects.filter((p) => p.id !== id),
        })),

      // Tasks (later: POST / PATCH / DELETE /api/tasks)
      addTask: (task) =>
        setState((prev) => ({
          ...prev,
          tasks: [{ id: Date.now(), ...task }, ...prev.tasks],
        })),
      updateTaskStatus: (id, status) =>
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.map((t) =>
            t.id === id ? { ...t, status } : t
          ),
        })),
      deleteTask: (id) =>
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((t) => t.id !== id),
        })),

      // Team (later: POST /api/workspaces/:id/members)
      addMember: (member) =>
        setState((prev) => ({
          ...prev,
          members: [{ id: Date.now(), ...member }, ...prev.members],
        })),

      // Profile & Preferences (later: PATCH /api/me)
      updateProfile: (updates) =>
        setState((prev) => ({
          ...prev,
          profile: { ...prev.profile, ...updates },
        })),
      updatePreferences: (updates) =>
        setState((prev) => ({
          ...prev,
          preferences: { ...prev.preferences, ...updates },
        })),
    }),
    []
  );

  const value = useMemo(() => ({ ...state, ...actions }), [state, actions]);

  return (
    <TeamFlowContext.Provider value={value}>
      {children}
    </TeamFlowContext.Provider>
  );
}