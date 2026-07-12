import axios from 'axios';
import { Customer, Lot } from '../types';

const API_BASE = 'http://localhost:8081/api';

export const customerApi = {
    getAll: (params?: { name?: string; inn?: string; sortBy?: string; direction?: string }) =>
        axios.get<Customer[]>(`${API_BASE}/customers`, { params }),
    getByCode: (code: string) => axios.get<Customer>(`${API_BASE}/customers/${code}`),
    create: (data: Customer) => axios.post(`${API_BASE}/customers`, data),
    update: (data: Customer) => axios.put(`${API_BASE}/customers`, data),
    delete: (code: string) => axios.delete(`${API_BASE}/customers/${code}`),
};

export const lotApi = {
    getAll: (params?: { lotName?: string; customerCode?: string; sortBy?: string; direction?: string }) =>
        axios.get<Lot[]>(`${API_BASE}/lots`, { params }),
    getById: (id: number) => axios.get<Lot>(`${API_BASE}/lots/${id}`),
    create: (data: Lot) => axios.post(`${API_BASE}/lots`, data),
    update: (data: Lot) => axios.put(`${API_BASE}/lots`, data),
    delete: (id: number) => axios.delete(`${API_BASE}/lots/${id}`),
};