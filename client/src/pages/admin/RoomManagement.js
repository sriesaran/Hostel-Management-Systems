import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import Modal from '../../components/Modal';

const emptyRoom = { roomNumber: '', capacity: 2, type: 'double', floor: 1 };

export default function RoomManagement() {
  const [rooms, setRooms] = useState([]);
  const [modal, setModal] = useState(null); // null | 'create' | room object
  const [form, setForm] = useState(emptyRoom);

  const load = () => { api.get('/rooms').then(r => setRooms(r.data)); };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(emptyRoom); setModal('create'); };
  const openEdit = (room) => { setForm({ roomNumber: room.roomNumber, capacity: room.capacity, type: room.type, floor: room.floor }); setModal(room); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modal === 'create') await api.post('/rooms', form);
      else await api.put(`/rooms/${modal._id}`, form);
      setModal(null);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving room');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this room?')) return;
    try {
      await api.delete(`/rooms/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Cannot delete room');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Room Management</h2>
        <button onClick={openCreate} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700">+ Add Room</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rooms.map(room => {
          const occupancy = room.occupants.length;
          const pct = Math.round((occupancy / room.capacity) * 100);
          const isFull = occupancy >= room.capacity;
          return (
            <div key={room._id} className="bg-white rounded-xl shadow-sm p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Room {room.roomNumber}</h3>
                  <p className="text-xs text-gray-500 capitalize">{room.type} · Floor {room.floor}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${isFull ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  {isFull ? 'Full' : 'Available'}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Occupancy</span>
                  <span>{occupancy}/{room.capacity}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${isFull ? 'bg-red-500' : 'bg-red-500'}`} style={{ width: `${pct}%` }} />
                </div>
              </div>

              {room.occupants.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Occupants:</p>
                  {room.occupants.map(o => (
                    <p key={o._id} className="text-xs text-gray-500">• {o.name}</p>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <button onClick={() => openEdit(room)} className="flex-1 text-sm text-red-600 border border-red-200 rounded-lg py-1.5 hover:bg-red-50">Edit</button>
                <button onClick={() => handleDelete(room._id)} className="flex-1 text-sm text-red-600 border border-red-200 rounded-lg py-1.5 hover:bg-red-50">Delete</button>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <Modal title={modal === 'create' ? 'Add New Room' : `Edit Room ${modal.roomNumber}`} onClose={() => setModal(null)}>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
              <input required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.roomNumber} onChange={e => setForm({ ...form, roomNumber: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
              <input type="number" min="1" max="6" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.capacity} onChange={e => setForm({ ...form, capacity: Number(e.target.value) })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="triple">Triple</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Floor</label>
              <input type="number" min="1" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                value={form.floor} onChange={e => setForm({ ...form, floor: Number(e.target.value) })} />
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
