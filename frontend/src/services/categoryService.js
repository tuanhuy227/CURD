import api from './api';

export const categoryService = {
  // Get all categories
  getCategories: async (page = 1, search='') => {
    const response = await api.get(`/categories?page=${page}&search=${search}`);
    return response.data;
  },

  // Get all categories without pagination
  getAllCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  // Get single category
  getCategory: async (id) => {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  },


    createCategory: async (ProjectData) => {
    const formData = new FormData();
    console.log(ProjectData.images);
    // Add text fields
    Object.keys(ProjectData).forEach(key => {
      if (key === 'images') {
        // Handle file upload for icon (only one image)
        if (ProjectData.images && ProjectData.images.length > 0) {
          formData.append('icon', ProjectData.images[0]);
        }
      } else {
        formData.append(key, ProjectData[key]);
      }
    });

    const response = await api.post('/categories', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update category
  updateCategory: async (id, categoryData) => {
    const formData = new FormData();
    console.log(categoryData.images);
    formData.append('_method', 'PUT');
    // Only append icon if there is a new file
    if (categoryData.images && categoryData.images.length > 0) {
      formData.append('icon', categoryData.images[0]);
    }
    // Append other fields except images
    Object.keys(categoryData).forEach(key => {
      if (key !== 'images') {
        formData.append(key, categoryData[key]);
      }
    });
    const response = await api.post(`/categories/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete category
  deleteCategory: async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  }
};
