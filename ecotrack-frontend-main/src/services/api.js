const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

async function request(path, method = 'GET', body) {
  const res = await fetch(API + path, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body)
  });
  if (res.status === 204) return null;
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export const fetchProjects = () => request('/projects');
export const fetchProject = id => request(`/projects/${id}`);
export const createProject = d => request('/projects', 'POST', d);
export const updateProject = (id, d) => request(`/projects/${id}`, 'PATCH', d);
export const deleteProject = id => request(`/projects/${id}`, 'DELETE');
export const sendMessage = d => request('/messages', 'POST', d);
