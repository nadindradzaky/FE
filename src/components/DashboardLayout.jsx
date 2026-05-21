"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { Search, Bell, Menu } from 'lucide-react';
import api from '@/service/api';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await api.get('/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserName(res.data.user.name);
        setUserRole(res.data.user.role);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-transparent flex text-gray-900">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <main className="flex-1 lg:ml-72 min-w-0 overflow-hidden flex flex-col h-screen">
        {/* Top Navbar */}
        <header className="h-20 bg-white/30 backdrop-blur-2xl border-b border-white/50 sticky top-0 z-40 px-4 lg:px-8 flex items-center justify-between shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-600"><Menu /></button>
          
          <div className="hidden md:flex items-center bg-white/40 border border-white/60 shadow-sm backdrop-blur-md px-4 py-2 rounded-xl w-96">
            <Search size={18} className="text-gray-500 mr-2" />
            <input type="text" placeholder="Cari laporan..." className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-500 text-gray-800" />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-600 hover:bg-white/50 rounded-full relative cursor-pointer">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">Halo, {userName || 'User'}!</p>
                <p className="text-xs text-gray-500 uppercase">{userRole === 'admin' ? 'Administrator' : 'Masyarakat'}</p>
              </div>
              <div className={`w-10 h-10 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-white font-bold text-sm ${userRole === 'admin' ? 'bg-gradient-to-tr from-amber-500 to-yellow-400' : 'bg-gradient-to-tr from-[#C8102E] to-red-400'}`}>
                {userName ? userName.charAt(0).toUpperCase() : '?'}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
