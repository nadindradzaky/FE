"use client";

import React, { useState, useEffect } from 'react';
import api from '@/service/api';
import DashboardLayout from '@/components/DashboardLayout';
import StatistikCard from '@/components/StatistikCard';
import LaporanCard from '@/components/LaporanCard';
import { LayoutGrid, AlertCircle, Loader2 } from 'lucide-react';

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

export default function DashboardPage() {
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const fetchLaporanRef = React.useRef(null);

  useEffect(() => {
    let isMounted = true;
    const fetchLaporan = async () => {
      try {
        const res = await api.get('/laporan');
        if (isMounted) {
          setLaporan(Array.isArray(res.data) ? res.data : res.data.data || []);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error(err);
          setError(true);
          setLoading(false);
        }
      }
    };
    fetchLaporanRef.current = fetchLaporan;
    fetchLaporan();

    const token = localStorage.getItem('token');
    if (token) {
       const decoded = decodeJWT(token);
       if (decoded && decoded.role === 'admin') {
          setIsAdmin(true);
       }
    }

    return () => { isMounted = false; };
  }, []);  return (
    <DashboardLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-gray-800">Dashboard Statistik</h2>
        <p className="text-gray-500">Pantau perkembangan laporan lingkungan Anda.</p>
      </div>

      {/* Stats Grid */}
      {(() => {
        const total = laporan.length;
        const proses = laporan.filter(l => l.status?.toLowerCase() === 'diproses').length;
        const selesai = laporan.filter(l => l.status?.toLowerCase() === 'selesai').length;
        const pending = laporan.filter(l => l.status?.toLowerCase() === 'pending').length;
        const ditolak = laporan.filter(l => l.status?.toLowerCase() === 'ditolak').length;
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatistikCard title="Total Laporan" value={String(total)} icon={LayoutGrid} gradient="bg-[#C8102E]" />
            <StatistikCard title="Pending" value={String(pending)} icon={AlertCircle} gradient="bg-amber-500" />
            <StatistikCard title="Diproses" value={String(proses)} icon={AlertCircle} gradient="bg-blue-500" />
            <StatistikCard title="Selesai" value={String(selesai)} icon={AlertCircle} gradient="bg-emerald-500" />
          </div>
        );
      })()}

      {/* Laporan Terkini Section */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Laporan Terkini</h3>
        <button className="text-[#C8102E] font-semibold text-sm hover:underline cursor-pointer">Lihat Semua</button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="animate-spin text-[#C8102E] mb-4" size={40} />
          <p className="text-gray-500 font-medium tracking-wide">Memuat data...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 p-8 rounded-3xl text-center border border-red-100">
          <p className="text-red-600 font-medium">Gagal mengambil data dari server.</p>
        </div>
      ) : laporan.length === 0 ? (
        <div className="glass p-12 rounded-3xl text-center">
          <p className="text-gray-500">Belum ada laporan yang tersedia.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {laporan.map((item) => (
            <LaporanCard 
               key={item.id} 
               data={item} 
               isAdmin={isAdmin} 
               onStatusUpdate={() => fetchLaporanRef.current && fetchLaporanRef.current()} 
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
