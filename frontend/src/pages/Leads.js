import React, { useState, useEffect } from 'react';
import { leadService, customerService } from '../services';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [formData, setFormData] = useState({
    customerId: '',
    stage: 'New',
    value: 0,
  });

  useEffect(() => {
    fetchLeads();
    fetchCustomers();
  }, []);

  const fetchLeads = async () => {
    try {
      const params = filter ? { stage: filter } : {};
      const res = await leadService.getLeads(params);
      setLeads(res.data.leads);
    } catch (err) {
      setError('Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await customerService.getCustomers();
      setCustomers(res.data.customers);
    } catch (err) {
      console.error('Failed to load customers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLead) {
        await leadService.updateLead(editingLead._id, formData);
      } else {
        await leadService.createLead(formData);
      }
      setShowForm(false);
      setEditingLead(null);
      setFormData({ customerId: '', stage: 'New', value: 0 });
      fetchLeads();
    } catch (err) {
      setError('Failed to save lead');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadService.deleteLead(id);
        fetchLeads();
      } catch (err) {
        setError('Failed to delete lead');
      }
    }
  };

  const handleEdit = (lead) => {
    setEditingLead(lead);
    setFormData({
      customerId: lead.customerId._id,
      stage: lead.stage,
      value: lead.value,
    });
    setShowForm(true);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  const stages = ['New', 'Contacted', 'Follow-up', 'Proposal Sent', 'Closed Won', 'Closed Lost'];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Leads</h1>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingLead(null);
            setFormData({ customerId: '', stage: 'New', value: 0 });
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FiPlus size={20} />
          New Lead
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* Kanban Board */}
      <div className="overflow-x-auto">
        <div className="flex gap-4">
          {stages.map((stage) => (
            <div key={stage} className="flex-1 min-w-64 bg-gray-100 rounded-lg p-4">
              <h2 className="font-semibold text-gray-800 mb-3">
                {stage} ({leads.filter((l) => l.stage === stage).length})
              </h2>
              <div className="space-y-3">
                {leads
                  .filter((l) => l.stage === stage)
                  .map((lead) => (
                    <div key={lead._id} className="bg-white rounded-lg shadow p-4">
                      <p className="font-medium text-gray-800">
                        {lead.customerId?.name || 'Unknown'}
                      </p>
                      <p className="text-sm text-gray-600">
                        ${lead.value?.toLocaleString() || 0}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleEdit(lead)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FiEdit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(lead._id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {editingLead ? 'Edit Lead' : 'New Lead'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Customer</label>
                <select
                  value={formData.customerId}
                  onChange={(e) =>
                    setFormData({ ...formData, customerId: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a customer</option>
                  {customers.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stage</label>
                <select
                  value={formData.stage}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {stages.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Value ($)</label>
                <input
                  type="number"
                  value={formData.value}
                  onChange={(e) =>
                    setFormData({ ...formData, value: parseFloat(e.target.value) })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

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
                  {editingLead ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;
