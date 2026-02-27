import api from './api';

export const Taskservice = {
  // Get all Tasks
  getTasks: async (page = 1, search = '') => {
    const response = await api.get(`/tasks?page=${page}&search=${search}`);
    return response.data;
  },

  // Get single Task
  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  // Create Task
  createTask: async (TaskData) => {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(TaskData).forEach(key => {
      if (key === 'attachments') {
        // Handle file uploads
        if (TaskData.attachments && TaskData.attachments.length > 0) {
          TaskData.attachments.forEach(attachment => {
            formData.append('attachments[]', attachment);
          });
        }
      }  else {
        formData.append(key, TaskData[key]);
      }
    });

    const response = await api.post('/Tasks', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update Task
  updateTask: async (id, TaskData) => {
    const formData = new FormData();
    formData.append('_method', 'PUT');
    
    // Add text fields
    Object.keys(TaskData).forEach(key => {
      if (key === 'attachments') {
        // Handle file uploads
        if (TaskData.attachments && TaskData.attachments.length > 0) {
          TaskData.attachments.forEach(attachment => {
            formData.append('attachments[]', attachment);
          });
        }
      }  else {
        formData.append(key, TaskData[key]);
      }
    });

    const response = await api.post(`/tasks/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete Task
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  importTasks: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post('/tasks/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};
