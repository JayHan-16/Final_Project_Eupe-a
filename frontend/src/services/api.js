import axios from 'axios';

const API_URL = 'http://localhost:5000/api/items';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/items',
});

export const getItems = async () => {
  const response = await api.get('/');
  return response.data;
};

export const getItem = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createItem = async (item) => {
  const response = await api.post('/', item);
  return response.data;
};

export const updateItem = async (id, item) => {
  const response = await api.put(`/${id}`, item);
  return response.data;
};

export const deleteItem = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export const getLocations = async () => {
  const response = await api.get('/locations');
  return response.data;
};

export const getUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};
