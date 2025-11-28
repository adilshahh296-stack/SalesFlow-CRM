import React, { useState, useEffect } from 'react';
import { taskService, leadService } from '../services';
import { FiPlus, FiEdit, FiTrash2, FiCheck } from 'react-icons/fi';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    leadId: '',
    description: '',
    dueDate: '',
    status: 'Pending',
  });

  useEffect(() => {
    fetchTasks();
    fetchLeads();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await taskService.getTasks();
      setTasks(res.data.tasks);
    } catch (err) {
      console.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchLeads = async () => {
    try {
      const res = await leadService.getLeads();
      setLeads(res.data.leads);
    } catch (err) {
      console.error('Failed to load leads');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, formData);
      } else {
        await taskService.createTask(formData);
      }
      setShowForm(false);
      setEditingTask(null);
      setFormData({ leadId: '', description: '', dueDate: '', status: 'Pending' });
      fetchTasks();
    } catch (err) {
      console.error('Failed to save task');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      leadId: task.leadId._id,
      description: task.description,
      dueDate: task.dueDate?.split('T')[0] || '',
      status: task.status,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      try {
        await taskService.deleteTask(id);
        fetchTasks();
      } catch (err) {
        console.error('Failed to delete task');
      }
    }
  };

  const handleStatusChange = async (task) => {
    try {
      const newStatus = task.status === 'Pending' ? 'Done' : 'Pending';
      await taskService.updateTask(task._id, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error('Failed to update task status');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Tasks</h1>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingTask(null);
            setFormData({ leadId: '', description: '', dueDate: '', status: 'Pending' });
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FiPlus size={20} />
          New Task
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task._id}
            className={`bg-white rounded-lg shadow p-4 flex items-center justify-between ${
              task.status === 'Done' ? 'opacity-60' : ''
            }`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleStatusChange(task)}
                  className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center ${
                    task.status === 'Done'
                      ? 'bg-green-600 border-green-600'
                      : 'border-gray-300 hover:border-green-600'
                  }`}
                >
                  {task.status === 'Done' && <FiCheck className="text-white" />}
                </button>
                <div>
                  <p className={`font-medium ${task.status === 'Done' ? 'line-through' : ''}`}>
                    {task.description}
                  </p>
                  <p className="text-sm text-gray-600">
                    Lead: {task.leadId?.customerId?.name || 'Unknown'}
                  </p>
                  {task.dueDate && (
                    <p className="text-sm text-gray-600">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2 ml-4">
              <button
                onClick={() => handleEdit(task)}
                className="text-blue-600 hover:text-blue-800"
              >
                <FiEdit size={18} />
              </button>
              <button
                onClick={() => handleDelete(task._id)}
                className="text-red-600 hover:text-red-800"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {editingTask ? 'Edit Task' : 'New Task'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lead</label>
                <select
                  value={formData.leadId}
                  onChange={(e) => setFormData({ ...formData, leadId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Select a lead</option>
                  {leads.map((l) => (
                    <option key={l._id} value={l._id}>
                      {l.customerId?.name}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                placeholder="Task description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />

              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />

              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option>Pending</option>
                <option>Done</option>
              </select>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  {editingTask ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
