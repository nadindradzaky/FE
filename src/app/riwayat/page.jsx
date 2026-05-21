"use client";

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import LaporanCard from '@/components/LaporanCard';
import { History, Loader2, Filter } from 'lucide-react';
import api from '@/service/api';

export default function RiwayatPage() {
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    let isMounted = true;
    const fetchRiwayat = async () => {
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
    fetchRiwayat();
    return () => { isMounted = false; };
  }, []);  const filteredLaporan = laporan.filter(item => {
    if (filter === 'Semua') return true;
    return item.status?.toLowerCase() === filter.toLowerCase();
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-2">
            <History className="text-[#C8102E]" />
            Riwayat Laporan Anda
          </h2>
          <p className="text-gray-500 mt-1">Lacak status laporan yang pernah Anda kirimkan.</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <div className="flex items-center px-3 py-2 glass rounded-xl mr-2">
            <Filter size={16} className="text-gray-500" />
          </div>
          {['Semua', 'Pending', 'Diproses', 'Selesai', 'Ditolak'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                filter === status 
                ? 'bg-[#C8102E] text-white shadow-md' 
                : 'glass text-gray-600 hover:bg-white/60'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32">
          <Loader2 className="animate-spin text-[#C8102E] mb-4" size={48} />
          <p className="text-gray-500 font-medium tracking-wide">Memuat riwayat...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 p-8 rounded-3xl text-center border border-red-100 max-w-2xl mx-auto">
          <p className="text-red-600 font-medium">Gagal mengambil riwayat laporan. Pastikan Anda terkoneksi ke internet.</p>
          <button onClick={fetchRiwayat} className="mt-4 px-6 py-2 bg-red-100 text-red-700 rounded-xl font-medium hover:bg-red-200 transition-colors">Coba Lagi</button>
        </div>
      ) : filteredLaporan.length === 0 ? (
        <div className="glass p-16 rounded-3xl text-center max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-gray-100/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <History size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Belum ada riwayat</h3>
          <p className="text-gray-500 mb-6">
            {filter === 'Semua' 
              ? 'Anda belum pernah mengirim laporan apa pun.' 
              : `Tidak ada laporan dengan status ${filter}.`}
          </p>
          {filter !== 'Semua' && (
            <button onClick={() => setFilter('Semua')} className="px-6 py-2 bg-white/50 text-gray-700 rounded-xl font-medium hover:bg-white/80 transition-colors border border-white/50">
              Lihat Semua
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredLaporan.map((item) => (
            <LaporanCard key={item.id} data={item} />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
