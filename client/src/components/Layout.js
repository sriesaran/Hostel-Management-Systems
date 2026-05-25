import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: '📊' },
  { to: '/admin/students', label: 'Students', icon: '👥' },
  { to: '/admin/rooms', label: 'Rooms', icon: '🏠' },
  { to: '/admin/complaints', label: 'Complaints', icon: '📋' },
  { to: '/admin/notices', label: 'Notices', icon: '📢' },
];

const studentLinks = [
  { to: '/student', label: 'Dashboard', icon: '📊' },
  { to: '/student/fees', label: 'Fee Status', icon: '💰' },
  { to: '/student/complaints', label: 'Complaints', icon: '📋' },
  { to: '/student/notices', label: 'Notices', icon: '📢' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-red-900 text-white transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 flex flex-col`}>
        <div className="p-5 border-b border-red-700">
          <h1 className="text-2xl font-bold">🏨 HostelHub</h1>
          <p className="text-red-300 text-sm mt-1 capitalize">{user?.role} Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/admin' || link.to === '/student'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-red-600 text-white' : 'text-red-200 hover:bg-red-800'}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-red-700">
          <div className="text-sm text-red-300 mb-2">{user?.name}</div>
          <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between md:justify-end">
          <button className="md:hidden text-gray-600 text-2xl" onClick={() => setSidebarOpen(true)}>☰</button>
          <div className="text-sm text-gray-600">Welcome, <span className="font-semibold text-red-700">{user?.name}</span></div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
