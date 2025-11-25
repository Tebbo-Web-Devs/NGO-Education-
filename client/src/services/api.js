import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getCurrentUser = () => API.get('/auth/me');

export const submitFacilitatorForm = (data) => API.post('/facilitators', data);
export const getFacilitatorSubmissions = () => API.get('/facilitators/my-submissions');

export const submitSupervisorForm = (data) => API.post('/supervisors', data);
export const getSupervisorVisits = () => API.get('/supervisors/my-visits');

export const getAllFacilitatorSubmissions = () => API.get('/submissions/facilitator-submissions');
export const getAllSupervisorVisits = () => API.get('/submissions/supervisor-visits');
export const getSubmissionsByDateRange = (startDate, endDate) =>
  API.get('/submissions/submissions-by-date', { params: { startDate, endDate } });

export default API;
