import React, { useState } from 'react';
import { Calendar, User as UserIcon, MessageSquare, ShieldCheck, Loader2, Navigation } from 'lucide-react';
import KomentarModal from './KomentarModal';
import api from '@/service/api';

const LaporanCard = ({ data, isAdmin, onStatusUpdate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState(data.status);
  const [isUpdating, setIsUpdating] = useState(false);

  const statusColor = {
    pending: "bg-yellow-100 text-yellow-700",
    diproses: "bg-blue-100 text-blue-700",
    selesai: "bg-green-100 text-green-700",
    ditolak: "bg-red-100 text-red-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700"
  };

  const handleUpdateStatus = async () => {
    if (newStatus === data.status) return;
    setIsUpdating(true);
    try {
      const token = localStorage.getItem('token');
      await api.patch(`/laporan/${data.id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (onStatusUpdate) onStatusUpdate();
    } catch (err) {
      console.error("Gagal update status", err);
      alert("Gagal mengubah status. Pastikan Anda Admin.");
    } finally {
      setIsUpdating(false);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/400x200';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:3000/uploads/${imagePath}`;
  };

  return (
    <div className="glass rounded-2xl overflow-hidden transition-all hover:shadow-xl hover:shadow-black/5">
      <img 
        src={getImageUrl(data.image)} 
        alt={data.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${statusColor[data.status]}`}>
            {data.status}
          </span>
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <div className="flex items-center">
              <Calendar size={14} className="mr-1" />
              {new Date(data.created_at || data.createdAt).toLocaleDateString()}
            </div>
            {data.latitude && data.longitude && (
              <a 
                href={`https://www.google.com/maps?q=${data.latitude},${data.longitude}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-blue-500 hover:text-blue-700 bg-blue-50/50 hover:bg-blue-100 px-2 py-0.5 rounded-md font-medium border border-blue-100/50 transition-colors"
                title="Buka di Google Maps"
              >
                <Navigation size={10} /> Maps
              </a>
            )}
          </div>
        </div>
        <h4 className="font-bold text-gray-800 text-lg mb-2 line-clamp-1">{data.title}</h4>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4">{data.description}</p>
        <div className="pt-4 border-t border-gray-50 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <UserIcon size={16} />
          </div>
          <span className="text-sm font-medium text-gray-700">{data.user?.nama || data.username || 'Anonim'}</span>
          
          {/* Tombol Komentar */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="ml-auto flex items-center gap-1 text-xs font-semibold px-3 py-1.5 bg-white/50 border border-white/60 hover:bg-white/80 rounded-full text-[#C8102E] transition-all"
          >
            <MessageSquare size={14} />
            Bahas
          </button>
        </div>
      </div>

      {/* Admin Panel */}
      {isAdmin && (
        <div className="bg-red-50/50 border-t border-red-100 p-4 flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#C8102E] uppercase tracking-wider mb-2 sm:mb-0 w-full sm:w-auto">
            <ShieldCheck size={16} />
            Admin
          </div>
          <select 
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            className="flex-1 w-full sm:w-auto px-3 py-2 border border-red-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 bg-white"
          >
            <option value="pending">Pending</option>
            <option value="diproses">Diproses</option>
            <option value="selesai">Selesai</option>
            <option value="ditolak">Ditolak</option>
          </select>
          <button 
            onClick={handleUpdateStatus}
            disabled={isUpdating || newStatus === data.status}
            className="w-full sm:w-auto px-4 py-2 bg-[#C8102E] hover:bg-[#9c0b23] text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
          >
            {isUpdating ? <Loader2 size={16} className="animate-spin" /> : "Simpan"}
          </button>
        </div>
      )}

      <KomentarModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        laporanId={data.id} 
      />
    </div>
  );
};

export default LaporanCard;
