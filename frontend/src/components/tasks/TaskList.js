import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskService } from '../../services/taskService';
import { projectService } from '../../services/projectService';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';
import Pagination from '../common/Pagination';
import Modal from '../common/Modal';
import TaskForm from './TaskForm';

const TaskList = () => {
  const [Tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  const fetchTasks = async (page = 1, search='') => {
    try {
      setLoading(true);
      const data = await TaskService.getTasks(page, search);
      setTasks(data.data);
      setPagination({
        currentPage: data.current_page,
        totalPages: data.last_page,
        total: data.total
      });
    } catch (error) {
      toast.error('Error fetching Tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const data = await projectService.getProjects();
      setProjects(data.data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this Task?')) {
      try {
        await TaskService.deleteTask(id);
        toast.success('Task deleted successfully');
        fetchTasks(pagination.currentPage);
      } catch (error) {
        toast.error('Error deleting Task');
      }
    }
  };

  const handleEdit = (Task) => {
    setEditingTask(Task);
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  const handleTaskSaved = () => {
    fetchTasks(pagination.currentPage);
    handleModalClose();
  };

  const getCategoryNames = (TaskCategories) => {
    if (!TaskCategories || TaskCategories.length === 0) return 'No categories';
    return TaskCategories.map(cat => cat.name).join(', ');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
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
      const response = await TaskService.importTasks(file);
      setMessage(response.message);
      fetchTasks();
    } catch (error) {
      console.error(error);
      setMessage("Import failed!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
           <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') fetchTasks(1, e.target.value); }}
              placeholder="Search categories..."
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              onClick={() => fetchTasks(1, search)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-md text-sm"
            >
              Search
            </button>
          <button
            onClick={handleCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Add Task
          </button>
        </div>
        <div className="p-4">
      <h2 className="text-xl mb-2">Import Tasks (CSV)</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        className="ml-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Import
      </button>
      {message && <p className="mt-2">{message}</p>}
    </div>

        {Tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No Tasks found</p>
            <button
              onClick={handleCreate}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Create your first Task
            </button>
          </div>
        ) : (
          <>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {Tasks.map((Task) => (
                  <li key={Task.id}>
                    <div className="px-4 py-4 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-16 w-16">
                          {Task.attachments && Task.attachments.length > 0 ? (
                            <img
                              className="h-16 w-16 rounded-lg object-cover"
                              src={`${Task.attachments[0].file_url}`}
                              alt={Task.name}
                            />
                          ) : (
                            <div className="h-16 w-16 rounded-lg bg-gray-300 flex items-center justify-center">
                              <span className="text-gray-500 text-sm">No Image</span>
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-lg font-medium text-gray-900">{Task.title}</div>
                          <div className="text-sm text-gray-500">{Task.content}</div>
                             <div className="text-sm text-gray-500">{Task.due_date}</div>
                             <div className="text-sm text-gray-500">{Task.priority}</div>
                          <div className="text-sm text-gray-500">
                            Project: {Task.project ? Task.project.name : 'No project'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                  
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(Task)}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(Task.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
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
              onPageChange={fetchTasks}
            />
          </>
        )}

        <Modal
          isOpen={showModal}
          onClose={handleModalClose}
          title={editingTask ? 'Edit Task' : 'Create Task'}
          size="large"
        >
          <TaskForm
            Task={editingTask}
            projects={projects}
            onSave={handleTaskSaved}
            onCancel={handleModalClose}
          />
        </Modal>
      </div>
    </div>
  );
};

export default TaskList;
