import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    api.get('/auth/me').then(r => setProfile(r.data));
    api.get('/complaints/my').then(r => setComplaints(r.data));
    api.get('/notices').then(r => setNotices(r.data.slice(0, 3)));
  }, []);

  const pendingComplaints = complaints.filter(c => c.status !== 'resolved').length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Welcome, {user?.name} 👋</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Room" value={profile?.roomId?.roomNumber || 'N/A'} icon="🏠" color="blue" />
        <StatCard title="Fee Status" value={profile?.feesStatus || '-'} icon="💰" color={profile?.feesStatus === 'paid' ? 'green' : 'red'} />
        <StatCard title="Pending Complaints" value={pendingComplaints} icon="📋" color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-700 mb-4">My Profile</h3>
          {profile && (
            <div className="space-y-2 text-sm">
              {[
                ['Name', profile.name],
                ['Email', profile.email],
                ['Phone', profile.phone || '-'],
                ['Course', profile.course || '-'],
                ['Room', profile.roomId ? `Room ${profile.roomId.roomNumber} (${profile.roomId.type})` : 'Not assigned'],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between border-b pb-2 last:border-0">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Notices */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Recent Notices</h3>
          {notices.length === 0 ? (
            <p className="text-gray-400 text-sm">No notices available</p>
          ) : (
            <div className="space-y-3">
              {notices.map(n => (
                <div key={n._id} className="border-l-4 border-red-400 pl-3">
                  <p className="text-sm font-medium text-gray-700">{n.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* My Complaints */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="font-semibold text-gray-700 mb-4">My Recent Complaints</h3>
        {complaints.length === 0 ? (
          <p className="text-gray-400 text-sm">No complaints raised yet</p>
        ) : (
          <div className="space-y-2">
            {complaints.slice(0, 3).map(c => (
              <div key={c._id} className="flex items-center justify-between border-b pb-2 last:border-0">
                <div>
                  <p className="text-sm text-gray-700">{c.issue}</p>
                  {c.adminReply && <p className="text-xs text-red-600 mt-0.5">Reply: {c.adminReply}</p>}
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ml-2 ${
                  c.status === 'resolved' ? 'bg-green-100 text-green-700' :
                  c.status === 'in-progress' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>{c.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
