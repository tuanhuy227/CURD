import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { projectService } from '../../services/projectService';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';

const ProjectForm = ({ project, categories, onSave, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: project?.name || '',
      description: project?.description || '',
      status: project?.status || '',
      start_date: project?.start_date || '',
      end_date: project?.end_date || '',
      document_url: project?.document_url || '',
      categories: project?.categories ? project.categories.map(c => String(c.id)) : []
    }
  });
  console.log(categories);
  const watchedTypes = watch('types');

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);

    // Create preview URLs
    const previews = files.map(file => ({
      file,
      url: URL.createObjectURL(file)
    }));
    setPreviewImages(previews);
  };

  const removeImage = (index) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newPreviews = previewImages.filter((_, i) => i !== index);
    setSelectedImages(newImages);
    setPreviewImages(newPreviews);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = {
        ...data,
        images: selectedImages
      };

      if (project) {
        await projectService.updateProject(project.id, formData);
        toast.success('Product updated successfully');
      } else {
        await projectService.createProject(formData);
        toast.success('Product created successfully');
      }
      
      onSave();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            name
          </label>
          <input
            {...register('name', { required: 'Project name is required' })}
            type="text"
            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter project name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        

        


      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          des
        </label>
        <textarea
          {...register('description', { required: 'des is required' })}
          rows={4}
          className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter product content"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

       <div>
        <label className="block text-sm font-medium text-gray-700">
          Status
        </label>
        <select
          {...register('status', { required: 'Status is required' })}
          className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter product description"
          > 
          <option value="">Select status</option>
          <option value="planning">planning</option>
          <option value="in_progress">in_progress</option>
          </select>
        {errors.status && (
          <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
        )}
      </div>

       <div>
          <label className="block text-sm font-medium text-gray-700">
            Start date
          </label>
          <input
            {...register('start_date', { required: 'Start date is required' })}
            type="date"
            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.start_date && (
            <p className="mt-1 text-sm text-red-600">{errors.start_date.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            End date
          </label>
          <input
            {...register('end_date', { required: 'End date is required' })}
            type="date"
            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.end_date && (
            <p className="mt-1 text-sm text-red-600">{errors.end_date.message}</p>
          )}
        </div>
          <p className="mt-1 text-sm text-gray-500">
            Hold Ctrl/Cmd to select multiple categories
          </p>
      <div>
        <label className="block text-sm font-medium text-gray-700">
           Images
        </label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        
        {/* Image Previews */}
        {previewImages.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-sm font-medium text-gray-700">Image Previews:</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {previewImages.map((preview, index) => (
                <div key={index} className="relative">
                  <img
                    src={preview.url}
                    alt={`Preview ${index + 1}`}
                    className="object-cover w-24 h-24 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute flex items-center justify-center w-6 h-6 text-xs text-white bg-red-500 rounded-full -top-2 -right-2 hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Existing Images (for edit mode) */}
        {project && project.document_url  && (
          <div className="mt-4">
            <p className="mb-2 text-sm font-medium text-gray-700">Current Images:</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
             
                <div key={1} className="relative">
                  <img
                    src={`${project.document_url}`}
                    alt={`Current ${1}`}
                    className="object-cover w-24 h-24 rounded-lg"
                  />
                </div>
            </div>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Categories
        </label>
        <select
          {...register('categories', { required: 'At least one category is required' })}
          multiple
          className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        >
          {categories.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
        {errors.categories && (
          <p className="mt-1 text-sm text-red-600">{errors.categories.message}</p>
        )}
      </div>

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <LoadingSpinner size="small" /> : (project ? 'Update' : 'Create')}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
