import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-red-100 text-red-700',
  resolved: 'bg-green-100 text-green-700',
};

export default function StudentComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ issue: '', category: 'other' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  const load = () => { api.get('/complaints/my').then(r => setComplaints(r.data)); };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/complaints', form);
      setForm({ issue: '', category: 'other' });
      setSuccess('Complaint submitted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">My Complaints</h2>

      {/* Submit Form */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="font-semibold text-gray-700 mb-4">Raise a New Complaint</h3>
        {success && <div className="bg-green-50 text-green-700 border border-green-200 rounded-lg p-3 mb-3 text-sm">{success}</div>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="maintenance">Maintenance</option>
              <option value="food">Food</option>
              <option value="security">Security</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Describe your issue</label>
            <textarea required rows={3} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Describe the issue in detail..."
              value={form.issue} onChange={e => setForm({ ...form, issue: e.target.value })} />
          </div>
          <button type="submit" disabled={submitting}
            className="bg-red-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-red-700 disabled:opacity-60">
            {submitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>

      {/* Complaints List */}
      <div className="space-y-3">
        {complaints.map(c => (
          <div key={c._id} className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded capitalize">{c.category}</span>
                  <span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-gray-700">{c.issue}</p>
                {c.adminReply && (
                  <div className="mt-2 bg-red-50 border border-red-100 rounded-lg p-2">
                    <p className="text-xs font-medium text-red-700">Admin Response:</p>
                    <p className="text-xs text-red-600 mt-0.5">{c.adminReply}</p>
                  </div>
                )}
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ${statusColors[c.status]}`}>{c.status}</span>
            </div>
          </div>
        ))}
        {complaints.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400">No complaints raised yet</div>
        )}
      </div>
    </div>
  );
}
