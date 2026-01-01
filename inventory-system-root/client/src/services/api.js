import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const fetchInventory = (params) => api.get('/inventory', { params });
export const createItem = (data) => api.post('/inventory', data);
export const updateItem = (id, data) => api.put(`/inventory/${id}`, data);
export const deleteItem = (id) => api.delete(`/inventory/${id}`);

export const fetchSuppliers = () => api.get('/suppliers');
export const createSupplier = (data) => api.post('/suppliers', data);
export const updateSupplier = (id, data) => api.put(`/suppliers/${id}`, data);
export const deleteSupplier = (id) => api.delete(`/suppliers/${id}`);

export default api;
