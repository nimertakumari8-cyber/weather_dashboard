import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const getWeather = async (city) => {
  const response = await axios.get(`${API_BASE}/weather/${city}`);
  return response.data;
};

export const logSearch = async (searchData) => {
  const response = await axios.post(`${API_BASE}/history`, searchData);
  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_BASE}/history`);
  return response.data;
};