import axios from 'axios';

const API = import.meta.env.VITE_AUTH_API;

export const loginUser = (data) => {
  return axios.post(`${API}/login`, data);
};
