"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FilePlus, History, User, X, Users } from 'lucide-react';

function decodeJWT(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = decodeJWT(token);
      if (decoded && decoded.role === 'admin') {
        setIsAdmin(true);
      }
    }
  }, []);
  
  const menu = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ...(isAdmin 
      ? [{ name: 'Daftar Member', path: '/member', icon: Users }]
      : [{ name: 'Buat Laporan', path: '/buat-laporan', icon: FilePlus }]),
    { name: 'Riwayat', path: '/riwayat', icon: History },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/30 backdrop-blur-3xl border-r border-white/50 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#C8102E] to-red-400 rounded-xl shadow-lg shadow-red-200"></div>
          <span className="text-xl font-bold text-gray-800 tracking-tight">LAMA</span>
        </div>
        <button onClick={toggleSidebar} className="lg:hidden p-2 text-gray-400"><X /></button>
      </div>

      <nav className="mt-6 px-4 space-y-2">
        {menu.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all ${
              pathname === item.path 
              ? 'bg-white/50 text-[#C8102E] shadow-sm backdrop-blur-md' 
              : 'text-gray-600 hover:bg-white/40 hover:text-[#C8102E]'
            }`}
          >
            <item.icon size={20} />
            {item.name}
          </Link>
        ))}
      </nav>

    </aside>
  );
};

export default Sidebar;
