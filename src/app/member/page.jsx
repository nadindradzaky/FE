"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Users, Mail, Calendar, Shield, Loader2, AlertCircle, User } from 'lucide-react';
import api from '@/service/api';

export default function MemberPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/api/auth/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (isMounted) {
          setUsers(Array.isArray(res.data) ? res.data : []);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || "Gagal mengambil data member. Pastikan Anda login sebagai Admin.");
          setLoading(false);
        }
      }
    };
    fetchUsers();
    return () => { isMounted = false; };
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-2">
          <Users className="text-[#C8102E]" />
          Daftar Member
        </h2>
        <p className="text-gray-500 mt-1">Daftar seluruh akun pengguna yang tercatat dalam sistem LAMA.</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="animate-spin text-[#C8102E] mb-4" size={40} />
          <p className="text-gray-500 font-medium tracking-wide">Memuat data member...</p>
        </div>
      ) : error ? (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-start gap-3">
          <AlertCircle className="shrink-0 mt-0.5" size={18} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      ) : (
        <div className="glass rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/40 border-b border-white/50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">Pengguna</th>
                  <th className="p-4">Peran</th>
                  <th className="p-4">Bergabung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/30">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-white/40 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#C8102E] to-red-400 p-0.5 shrink-0 shadow-sm">
                          <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
                            <span className="text-[#C8102E] font-bold text-sm">
                              {u.name ? u.name.charAt(0).toUpperCase() : '?'}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 text-sm">{u.name}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                            <Mail size={12} /> {u.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {u.role === 'admin' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200">
                          <Shield size={12} /> Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                          <User size={12} /> Masyarakat
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-sm text-gray-600 font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-gray-400" />
                        {new Date(u.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="p-8 text-center text-gray-500 font-medium">
                      Belum ada member yang terdaftar.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
