"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { User, Mail, Shield, Camera, Save, LogOut, Loader2, AlertCircle, Calendar, Star, Crown, Image as ImageIcon, Users } from 'lucide-react';
import api from '@/service/api';
import LaporanCard from '@/components/LaporanCard';

export default function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfileData(res.data);
    } catch (err) {
      setError("Gagal memuat profil. Silakan coba login kembali.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center py-32">
          <Loader2 className="animate-spin text-[#C8102E] mb-4" size={40} />
          <p className="text-gray-500 font-medium tracking-wide">Memuat profil...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !profileData) {
    return (
      <DashboardLayout>
        <div className="bg-red-50 border border-red-200 text-red-600 p-6 rounded-2xl flex items-center gap-4">
          <AlertCircle size={24} />
          <p className="font-semibold">{error}</p>
        </div>
      </DashboardLayout>
    );
  }

  const { user, reports, total_reports } = profileData;
  const joinDate = new Date(user.created_at).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  // === RENDER ADMIN PROFILE ===
  if (user.role === 'admin') {
    return (
      <DashboardLayout>
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-2">
              <Shield className="text-[#C8102E]" size={28} />
              Profil Administrator
            </h2>
            <p className="text-gray-500 mt-1">Kelola akun dan pantau sistem LAMA.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Admin Profile Card */}
            <div className="lg:col-span-1">
              <div className="glass rounded-3xl p-8 text-center flex flex-col items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-br from-[#C8102E]/20 to-pink-300/20"></div>
                
                <div className="relative mb-4 mt-6 z-10">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#C8102E] to-red-400 p-1 shadow-xl">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                      <Shield size={44} className="text-[#C8102E]" />
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-800 z-10">{user.name}</h3>
                <div className="flex items-center gap-1 text-xs font-bold text-[#C8102E] uppercase tracking-wider mt-2 mb-4 z-10 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                  <Crown size={12} /> Administrator
                </div>
                
                <div className="w-full h-px bg-white/50 my-3 z-10"></div>
                
                <div className="w-full text-left text-sm text-gray-600 space-y-3 z-10 px-1">
                  <div className="flex items-center gap-3 bg-white/40 p-3 rounded-xl border border-white/60">
                    <Mail size={14} className="text-[#C8102E]" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/40 p-3 rounded-xl border border-white/60">
                    <Calendar size={14} className="text-[#C8102E]" />
                    <span>Sejak {joinDate}</span>
                  </div>
                </div>

                <button onClick={handleLogout} className="mt-6 w-full flex items-center justify-center gap-2 text-red-600 font-semibold hover:bg-red-50 py-3.5 rounded-xl transition-colors border border-red-100 cursor-pointer z-10">
                  <LogOut size={16} /> Keluar Akun
                </button>
              </div>
            </div>

            {/* Admin Stats & Config */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass rounded-3xl p-8 h-full">
                <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-white/40 pb-4 flex items-center gap-2">
                  <Shield size={20} className="text-[#C8102E]"/>
                  Informasi Akun
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/40 p-6 rounded-2xl border border-white/60 flex flex-col justify-center gap-3">
                    <div className="w-12 h-12 bg-red-50 text-[#C8102E] rounded-xl flex items-center justify-center border border-red-100"><Users size={24} /></div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Pengguna Terdaftar</p>
                      <p className="text-2xl font-black text-gray-800">Sistem Aktif</p>
                    </div>
                  </div>
                  <div className="bg-white/40 p-6 rounded-2xl border border-white/60 flex flex-col justify-center gap-3">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-100"><Shield size={24} /></div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Status Server</p>
                      <p className="text-2xl font-black text-emerald-600">Online</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-5 bg-red-50/60 rounded-2xl border border-red-100">
                   <p className="text-sm text-gray-700 font-medium leading-relaxed">
                     Sebagai Admin, Anda memiliki kontrol penuh untuk mengelola status seluruh laporan melalui Dashboard utama, dan melihat data pendaftar melalui halaman Daftar Member.
                   </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // === RENDER NORMAL USER PROFILE ===
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-2">
            <User className="text-[#C8102E]" />
            Profil Saya
          </h2>
          <p className="text-gray-500 mt-1">Kelola akun dan lihat riwayat laporan yang pernah Anda buat.</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Kolom Kiri: Profil Singkat (Col-Span 4) */}
          <div className="xl:col-span-4 space-y-6">
            <div className="glass rounded-3xl p-8 text-center flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-br from-[#C8102E]/20 to-pink-300/20"></div>
              
              <div className="relative mb-4 mt-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#C8102E] to-red-400 p-1 shadow-xl">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden text-4xl font-black text-[#C8102E]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
              <p className="text-xs font-bold text-[#C8102E] uppercase tracking-wider mt-1 mb-4">Warga Masyarakat</p>
              
              <div className="w-full h-px bg-white/50 my-3"></div>
              
              <div className="w-full text-left text-sm text-gray-600 space-y-3 px-1">
                <div className="flex justify-between items-center bg-white/40 p-3.5 rounded-xl border border-white/60">
                  <span className="text-gray-500 flex items-center gap-2"><Calendar size={14}/> Bergabung</span>
                  <span className="font-bold text-gray-800">{joinDate}</span>
                </div>
                <div className="flex justify-between items-center bg-white/40 p-3.5 rounded-xl border border-white/60">
                  <span className="text-gray-500 flex items-center gap-2"><ImageIcon size={14}/> Laporan Anda</span>
                  <span className="font-bold text-[#C8102E] text-lg">{total_reports}</span>
                </div>
              </div>

              <button onClick={handleLogout} className="mt-6 w-full flex items-center justify-center gap-2 text-red-600 font-semibold hover:bg-red-50 py-3.5 rounded-xl transition-colors border border-red-100 cursor-pointer">
                <LogOut size={16} /> Keluar Akun
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Galeri Postingan (Col-Span 8) */}
          <div className="xl:col-span-8">
            <div className="glass rounded-3xl p-8 min-h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Star size={20} className="text-[#C8102E]" />
                  Postingan Anda
                </h3>
              </div>

              {reports.length === 0 ? (
                <div className="text-center py-20 bg-white/30 rounded-2xl border border-white/50 border-dashed">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 shadow-sm">
                    <ImageIcon size={24} />
                  </div>
                  <h4 className="text-gray-800 font-bold mb-1">Belum ada postingan</h4>
                  <p className="text-gray-500 text-sm">Anda belum pernah membuat laporan apapun.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {reports.map(report => (
                    <LaporanCard key={report.id} data={report} />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
