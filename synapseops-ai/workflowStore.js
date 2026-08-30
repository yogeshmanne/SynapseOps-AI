import { create } from 'zustand';
import api from '../services/api';

export const useWorkflowStore = create((set, get) => ({
  workflows: [],
  total: 0,
  currentWorkflow: null,
  nodes: [],
  edges: [],
  isLoading: false,
  error: null,

  fetchWorkflows: async (params = {}) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/workflows', { params });
      set({ workflows: data.data, total: data.meta?.total || 0, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.error?.message });
    }
  },

  fetchWorkflow: async (id) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get(`/workflows/${id}`);
      set({ currentWorkflow: data.data, nodes: data.data.nodes || [], edges: data.data.edges || [], isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.error?.message });
    }
  },

  createWorkflow: async (payload) => {
    const { data } = await api.post('/workflows', payload);
    return data.data;
  },

  generateWorkflow: async (prompt) => {
    const { data } = await api.post('/workflows/generate', { prompt });
    return data.data;
  },

  saveCurrentWorkflow: async () => {
    const { currentWorkflow, nodes, edges } = get();
    if (!currentWorkflow) return null;
    const { data } = await api.put(`/workflows/${currentWorkflow._id}`, { nodes, edges });
    set({ currentWorkflow: data.data });
    return data.data;
  },

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  executeWorkflow: async (id, inputs = {}) => {
    const { data } = await api.post(`/workflows/${id}/execute`, { inputs });
    return data.data;
  },

  deleteWorkflow: async (id) => {
    await api.delete(`/workflows/${id}`);
    set({ workflows: get().workflows.filter((w) => w._id !== id) });
  },
}));
