import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../../services/projectService.js';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner.js';
import Pagination from '../common/Pagination.js';
import Modal from '../common/Modal.js';
import ProjectForm from './ProjectForm.js';
import { categoryService } from '../../services/categoryService.js';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, []);

  const fetchProjects = async (page = 1, search='') => {
    try {
      setLoading(true);
      const data = await projectService.getProjects(page, search);
      setProjects(data.data);
      setPagination({
        currentPage: data.current_page,
        totalPages: data.last_page,
        total: data.total
      });
    } catch (error) {
      toast.error('Error fetching projects');
    } finally {
      setLoading(false);
    }
  };

    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAllCategories();
        setCategories(data.data || []);
        console.log(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };


  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await projectService.deleteproject(id);
        toast.success('Product deleted successfully');
        fetchProjects(pagination.currentPage);
      } catch (error) {
        toast.error('Error deleting product');
      }
    }
  };

  const handleEdit = (projects) => {
    setEditingProject(projects);
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingProject(null);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingProject(null);
  };

  const handleProjectSaved = () => {
    fetchProjects(pagination.currentPage);
    handleModalClose();
  };


  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first!");
      return;
    }

    try {
      const response = await projectService.importProjects(file);
      setMessage(response.message);
      fetchProjects();
    } catch (error) {
      console.error(error);
      setMessage("Import failed!");
    }
  };

  return (
    <div className="py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">projects</h1>
          <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') fetchProjects(1, e.target.value); }}
              placeholder="Search categories..."
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              onClick={() => fetchProjects(1, search)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-md text-sm"
            >
              Search
            </button>
          <button
            onClick={handleCreate}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Add Project
          </button>
        </div>
        <div className="p-4">
      <h2 className="mb-2 text-xl">Import projects (CSV)</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        className="px-4 py-2 ml-2 text-white bg-blue-500 rounded"
      >
        Import
      </button>
      {message && <p className="mt-2">{message}</p>}
    </div>

        {projects.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-lg text-gray-500">No projects found</p>
            <button
              onClick={handleCreate}
              className="px-4 py-2 mt-4 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              Create your first product
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-hidden bg-white shadow sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {projects.map((project) => (
                  <li key={project.id}>
                    <div className="flex items-center justify-between px-4 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-16 h-16">
                          {project.document_url  ? (
                            <img
                              className="object-cover w-16 h-16 rounded-lg"
                              src={`${project.document_url}`}
                              alt={project.title}
                            />
                          ) : (
                            <div className="flex items-center justify-center w-16 h-16 bg-gray-300 rounded-lg">
                              <span className="text-sm text-gray-500">No Image</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-lg font-medium text-gray-900">
                            {project.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {project.description}
                          </div>
                          <div className="text-sm text-gray-500">
                            {project.status}
                          </div>
                           <div className="text-sm text-gray-500">
                            {project.start_date}
                          </div>
                            <div className="text-sm text-gray-500">
                            {project.end_date}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(project)}
                            className="px-3 py-1 text-sm text-white bg-yellow-600 rounded hover:bg-yellow-700"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(project.id)}
                            className="px-3 py-1 text-sm text-white bg-red-600 rounded hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={fetchProjects}
            />
          </>
        )}

        <Modal
          isOpen={showModal}
          onClose={handleModalClose}
          title={editingProject ? 'Edit Project' : 'Create Project'}
          size="large"
        >
          <ProjectForm
            project={editingProject}
            onSave={handleProjectSaved}
            onCancel={handleModalClose}
            categories={categories}
          />
        </Modal>
      </div>
    </div>
  );
};

export default ProjectList;
