import api from './axios';

export async function fetchRobots() {
  const response = await api.get('/robots');
  return response.data;
}

export async function addRobot(data) {
  const response = await api.post('/robots', data);
  return response.data;
}

export async function updateRobot(id, data) {
  const response = await api.put(`/robots/${id}`, data);
  return response.data;
}

export async function deleteRobot(id) {
  const response = await api.delete(`/robots/${id}`);
  return response.data;
}
