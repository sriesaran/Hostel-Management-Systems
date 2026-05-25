import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import Modal from '../../components/Modal';

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [allocateStudent, setAllocateStudent] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [search, setSearch] = useState('');

  const load = () => {
    api.get('/students').then(r => setStudents(r.data));
    api.get('/rooms').then(r => setRooms(r.data));
  };
  useEffect(() => { load(); }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put(`/students/${editStudent._id}`, editStudent);
    setEditStudent(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    await api.delete(`/students/${id}`);
    load();
  };

  const handleAllocate = async () => {
    if (!selectedRoom) return;
    try {
      await api.post(`/students/${allocateStudent._id}/allocate-room`, { roomId: selectedRoom });
      setAllocateStudent(null);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Allocation failed');
    }
  };

  const handleFeeToggle = async (student) => {
    const newStatus = student.feesStatus === 'paid' ? 'unpaid' : 'paid';
    await api.patch(`/students/${student._id}/fees`, { feesStatus: newStatus });
    load();
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Student Management</h2>
        <input
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          placeholder="Search students..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-gray-600 uppercase text-xs">
              <tr>
                {['Name', 'Email', 'Course', 'Room', 'Fees', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(s => (
                <tr key={s._id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{s.name}</td>
                  <td className="px-4 py-3 text-gray-500">{s.email}</td>
                  <td className="px-4 py-3 text-gray-500">{s.course || '-'}</td>
                  <td className="px-4 py-3 text-gray-500">{s.roomId?.roomNumber || 'Unassigned'}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleFeeToggle(s)}
                      className={`text-xs px-2 py-1 rounded-full font-medium ${s.feesStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                    >
                      {s.feesStatus}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => setEditStudent({ ...s, roomId: s.roomId?._id || '' })} className="text-red-600 hover:underline text-xs">Edit</button>
                      <button onClick={() => { setAllocateStudent(s); setSelectedRoom(''); }} className="text-green-600 hover:underline text-xs">Allocate</button>
                      <button onClick={() => handleDelete(s._id)} className="text-red-600 hover:underline text-xs">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No students found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editStudent && (
        <Modal title="Edit Student" onClose={() => setEditStudent(null)}>
          <form onSubmit={handleUpdate} className="space-y-3">
            {['name', 'email', 'phone', 'course'].map(f => (
              <div key={f}>
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{f}</label>
                <input
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  value={editStudent[f] || ''}
                  onChange={e => setEditStudent({ ...editStudent, [f]: e.target.value })}
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fee Status</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={editStudent.feesStatus}
                onChange={e => setEditStudent({ ...editStudent, feesStatus: e.target.value })}
              >
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm hover:bg-red-700">Save</button>
              <button type="button" onClick={() => setEditStudent(null)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-200">Cancel</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Allocate Room Modal */}
      {allocateStudent && (
        <Modal title={`Allocate Room — ${allocateStudent.name}`} onClose={() => setAllocateStudent(null)}>
          <div className="space-y-4">
            <p className="text-sm text-gray-500">Current room: <strong>{allocateStudent.roomId?.roomNumber || 'None'}</strong></p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Room</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={selectedRoom}
                onChange={e => setSelectedRoom(e.target.value)}
              >
                <option value="">-- Select a room --</option>
                {rooms.filter(r => r.occupants.length < r.capacity).map(r => (
                  <option key={r._id} value={r._id}>
                    Room {r.roomNumber} ({r.type}) — {r.occupants.length}/{r.capacity} occupied
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={handleAllocate} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm hover:bg-green-700">Allocate</button>
              <button onClick={() => setAllocateStudent(null)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-200">Cancel</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
