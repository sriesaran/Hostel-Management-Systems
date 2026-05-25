import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function StudentNotices() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    api.get('/notices').then(r => setNotices(r.data));
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Notices & Announcements</h2>
      {notices.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400">No notices available</div>
      ) : (
        <div className="space-y-3">
          {notices.map(n => (
            <div key={n._id} className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-red-500">
              <h3 className="font-semibold text-gray-800">{n.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{n.content}</p>
              <p className="text-xs text-gray-400 mt-3">
                Posted by {n.postedBy?.name} · {new Date(n.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
