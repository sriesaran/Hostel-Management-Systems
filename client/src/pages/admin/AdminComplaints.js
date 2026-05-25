import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import Modal from '../../components/Modal';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-red-100 text-red-700',
  resolved: 'bg-green-100 text-green-700',
};

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState('');
  const [status, setStatus] = useState('');
  const [filter, setFilter] = useState('all');

  const load = () => { api.get('/complaints').then(r => setComplaints(r.data)); };
  useEffect(() => { load(); }, []);

  const openModal = (c) => { setSelected(c); setReply(c.adminReply || ''); setStatus(c.status); };

  const handleUpdate = async () => {
    await api.put(`/complaints/${selected._id}`, { status, adminReply: reply });
    setSelected(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this complaint?')) return;
    await api.delete(`/complaints/${id}`);
    load();
  };

  const filtered = filter === 'all' ? complaints : complaints.filter(c => c.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-2xl font-bold text-gray-800">Complaints</h2>
        <div className="flex gap-2">
          {['all', 'pending', 'in-progress', 'resolved'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`text-xs px-3 py-1.5 rounded-full capitalize font-medium transition-colors ${filter === f ? 'bg-red-600 text-white' : 'bg-white text-gray-600 border hover:bg-slate-50'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-gray-600 uppercase text-xs">
              <tr>
                {['Student', 'Issue', 'Category', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(c => (
                <tr key={c._id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{c.studentId?.name}</td>
                  <td className="px-4 py-3 text-gray-500 max-w-xs truncate">{c.issue}</td>
                  <td className="px-4 py-3 text-gray-500 capitalize">{c.category}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[c.status]}`}>{c.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openModal(c)} className="text-red-600 hover:underline text-xs">Respond</button>
                      <button onClick={() => handleDelete(c._id)} className="text-red-600 hover:underline text-xs">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No complaints found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal title="Respond to Complaint" onClose={() => setSelected(null)}>
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">From: <strong>{selected.studentId?.name}</strong></p>
              <p className="text-sm text-gray-700">{selected.issue}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Update Status</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={status} onChange={e => setStatus(e.target.value)}>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admin Reply</label>
              <textarea rows={3} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={reply} onChange={e => setReply(e.target.value)} placeholder="Write your response..." />
            </div>
            <div className="flex gap-2">
              <button onClick={handleUpdate} className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm hover:bg-red-700">Update</button>
              <button onClick={() => setSelected(null)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-200">Cancel</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
