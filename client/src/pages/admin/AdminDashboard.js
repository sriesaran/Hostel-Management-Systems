import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import StatCard from '../../components/StatCard';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    api.get('/students/stats').then(r => setStats(r.data));
    api.get('/complaints').then(r => setComplaints(r.data.slice(0, 5)));
    api.get('/notices').then(r => setNotices(r.data.slice(0, 3)));
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={stats.totalStudents} icon="👥" color="blue" />
          <StatCard title="Total Rooms" value={stats.totalRooms} icon="🏠" color="green" />
          <StatCard title="Occupied Rooms" value={stats.occupiedRooms} icon="🔑" color="yellow" />
          <StatCard title="Fees Pending" value={stats.unpaidFees} icon="💰" color="red" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Complaints */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Recent Complaints</h3>
          {complaints.length === 0 ? (
            <p className="text-gray-400 text-sm">No complaints yet</p>
          ) : (
            <div className="space-y-3">
              {complaints.map(c => (
                <div key={c._id} className="flex items-start justify-between border-b pb-2 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-700">{c.studentId?.name}</p>
                    <p className="text-xs text-gray-500 truncate max-w-xs">{c.issue}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Notices */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Recent Notices</h3>
          {notices.length === 0 ? (
            <p className="text-gray-400 text-sm">No notices posted</p>
          ) : (
            <div className="space-y-3">
              {notices.map(n => (
                <div key={n._id} className="border-b pb-2 last:border-0">
                  <p className="text-sm font-medium text-gray-700">{n.title}</p>
                  <p className="text-xs text-gray-500">{new Date(n.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    pending: 'bg-yellow-100 text-yellow-700',
    'in-progress': 'bg-red-100 text-red-700',
    resolved: 'bg-green-100 text-green-700',
  };
  return <span className={`text-xs px-2 py-1 rounded-full font-medium ${map[status] || ''}`}>{status}</span>;
}
