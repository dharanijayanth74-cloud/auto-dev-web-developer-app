// Simulated database using localStorage
const DB_KEYS = {
  USERS: 'autodev_users',
  PROJECTS: 'autodev_projects',
  SESSION: 'autodev_session',
};

function getCollection(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function setCollection(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ===== USER OPERATIONS =====
export function createUser(username, email, password) {
  const users = getCollection(DB_KEYS.USERS);
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Email already exists' };
  }
  const user = {
    id: crypto.randomUUID(),
    username,
    email,
    password, // In production, this would be hashed
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  setCollection(DB_KEYS.USERS, users);
  return { success: true, user: { id: user.id, username: user.username, email: user.email } };
}

export function loginUser(email, password) {
  const users = getCollection(DB_KEYS.USERS);
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }
  const session = { id: user.id, username: user.username, email: user.email };
  localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(session));
  return { success: true, user: session };
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(DB_KEYS.SESSION));
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(DB_KEYS.SESSION);
}

// ===== PROJECT OPERATIONS =====
export function createProject(project) {
  const projects = getCollection(DB_KEYS.PROJECTS);
  const newProject = {
    id: crypto.randomUUID(),
    ...project,
    chatHistory: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  projects.push(newProject);
  setCollection(DB_KEYS.PROJECTS, projects);
  return newProject;
}

export function getUserProjects(userId) {
  const projects = getCollection(DB_KEYS.PROJECTS);
  return projects
    .filter(p => p.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getProjectById(projectId) {
  const projects = getCollection(DB_KEYS.PROJECTS);
  return projects.find(p => p.id === projectId) || null;
}

export function updateProject(projectId, updates) {
  const projects = getCollection(DB_KEYS.PROJECTS);
  const idx = projects.findIndex(p => p.id === projectId);
  if (idx === -1) return null;
  projects[idx] = { ...projects[idx], ...updates, updatedAt: new Date().toISOString() };
  setCollection(DB_KEYS.PROJECTS, projects);
  return projects[idx];
}

export function deleteProject(projectId) {
  let projects = getCollection(DB_KEYS.PROJECTS);
  projects = projects.filter(p => p.id !== projectId);
  setCollection(DB_KEYS.PROJECTS, projects);
}

export function addChatMessage(projectId, role, content) {
  const projects = getCollection(DB_KEYS.PROJECTS);
  const idx = projects.findIndex(p => p.id === projectId);
  if (idx === -1) return null;
  if (!projects[idx].chatHistory) projects[idx].chatHistory = [];
  projects[idx].chatHistory.push({
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: new Date().toISOString(),
  });
  projects[idx].updatedAt = new Date().toISOString();
  setCollection(DB_KEYS.PROJECTS, projects);
  return projects[idx];
}
