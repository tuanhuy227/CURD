import { get } from 'react-hook-form';
import api from './api';

export const projectService = {
  // Get all projects
  getProjects: async (page = 1, search = '') => {
    const response = await api.get(`/projects?page=${page}&search=${search}`);
    return response.data;
  },

  // Get single Project
  getProject: async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  // Create Project
  createProject: async (ProjectData) => {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(ProjectData).forEach(key => {
      if (key === 'document_file') {
        // Handle file uploads
        if (ProjectData.document_file) {
          formData.append('document_file', ProjectData.document_file);
        }
      } else if (key === 'categories') {
        // Handle categories array
        if (ProjectData.categories && ProjectData.categories.length > 0) {
          ProjectData.categories.forEach(categoryId => {
            formData.append('category_ids[]', categoryId);
          });
        }
      } else {
        formData.append(key, ProjectData[key]);
      }
    });

    const response = await api.post('/projects', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update Project
  updateProject: async (id, ProjectData) => {
    const formData = new FormData();
    formData.append('_method', 'PUT');
    
    // Add text fields
    Object.keys(ProjectData).forEach(key => {
      if (key === 'document_file') {
        // Handle file uploads
        if (ProjectData.document_file) {
          formData.append('document_file', ProjectData.document_file);
        }
      } else if (key === 'categories') {
        // Handle categories array
        if (ProjectData.categories && ProjectData.categories.length > 0) {
          ProjectData.categories.forEach(categoryId => {
            formData.append('category_ids[]', categoryId);
          });
        }
      } else {
        formData.append(key, ProjectData[key]);
      }
    });

    const response = await api.post(`/projects/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete Project
  deleteProject: async (id) => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  },

  importProjects: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post('/projects/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  getAllTypes: async () => {
    const response = await api.get('/types');
    return response.data;
  }
};
