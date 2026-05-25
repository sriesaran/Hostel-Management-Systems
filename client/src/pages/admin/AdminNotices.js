import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import Modal from '../../components/Modal';

const emptyForm = { title: '', content: '' };

export default function AdminNotices() {
  const [notices, setNotices] = useState([]);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => { api.get('/notices').then(r => setNotices(r.data)); };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(emptyForm); setModal('create'); };
  const openEdit = (n) => { setForm({ title: n.title, content: n.content }); setModal(n); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (modal === 'create') await api.post('/notices', form);
    else await api.put(`/notices/${modal._id}`, form);
    setModal(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this notice?')) return;
    await api.delete(`/notices/${id}`);
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Notices & Announcements</h2>
        <button onClick={openCreate} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700">+ Post Notice</button>
      </div>

      <div className="space-y-3">
        {notices.map(n => (
          <div key={n._id} className="bg-white rounded-xl shadow-sm p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{n.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{n.content}</p>
                <p className="text-xs text-gray-400 mt-2">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(n)} className="text-red-600 hover:underline text-sm">Edit</button>
                <button onClick={() => handleDelete(n._id)} className="text-red-600 hover:underline text-sm">Delete</button>
              </div>
            </div>
          </div>
        ))}
        {notices.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400">No notices posted yet</div>
        )}
      </div>

      {modal && (
        <Modal title={modal === 'create' ? 'Post New Notice' : 'Edit Notice'} onClose={() => setModal(null)}>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
              <textarea required rows={4} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm hover:bg-red-700">Save</button>
              <button type="button" onClick={() => setModal(null)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-200">Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
