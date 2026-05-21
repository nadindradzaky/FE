"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Camera, Send, FileText, MapPin, Tag, AlertCircle, Navigation } from 'lucide-react';
import api from '@/service/api';

export default function BuatLaporanPage() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location_name: '',
    latitude: '',
    longitude: '',
    isAnonymous: false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Browser Anda tidak mendukung fitur lokasi (GPS).");
      return;
    }
    
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          latitude: latitude.toString(),
          longitude: longitude.toString(),
          location_name: `[GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}]` // Set default text as coordinate
        }));
        setLoading(false);
      },
      (error) => {
        alert("Gagal mendapatkan lokasi GPS. Pastikan izin lokasi diberikan.");
        setLoading(false);
      }
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('category_id', formData.category === 'infrastruktur' ? 1 : formData.category === 'sanitasi' ? 2 : formData.category === 'bencana' ? 3 : formData.category === 'fasilitas' ? 4 : 5); // Simple mapping
      data.append('description', formData.description);
      data.append('location_name', formData.location_name);
      data.append('latitude', formData.latitude);
      data.append('longitude', formData.longitude);
      data.append('isAnonymous', formData.isAnonymous);
      if (imageFile) {
        data.append('image', imageFile);
      }

      const token = localStorage.getItem("token");
      await api.post('/laporan', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      setSuccess('Laporan berhasil dikirim! Terima kasih atas partisipasi Anda.');
      setFormData({ title: '', category: '', description: '', location_name: '', latitude: '', longitude: '', isAnonymous: false });
      setImageFile(null);
      setImagePreview('');
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengirim laporan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-gray-800">Buat Laporan Baru</h2>
          <p className="text-gray-500">Laporkan masalah lingkungan di sekitar Anda agar segera ditindaklanjuti.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-start gap-3">
            <AlertCircle className="shrink-0 mt-0.5" size={18} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}
        
        {success && (
          <div className="mb-6 p-4 bg-green-50/80 border border-green-200 text-green-700 rounded-2xl flex items-start gap-3 backdrop-blur-md">
            <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <p className="text-sm font-medium">{success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8 space-y-6">
          
          {/* Judul */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-2">
              <FileText size={14} className="text-[#C8102E]" />
              Judul Laporan
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Contoh: Jalan berlubang di Jl. Sudirman"
              required
              className="w-full px-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 focus:bg-white/60"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Kategori */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Tag size={14} className="text-[#C8102E]" />
                Kategori
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 focus:bg-white/60 appearance-none"
              >
                <option value="">Pilih Kategori</option>
                <option value="infrastruktur">Infrastruktur & Jalan</option>
                <option value="sanitasi">Sanitasi & Lingkungan</option>
                <option value="bencana">Dampak Bencana Alam</option>
                <option value="fasilitas">Fasilitas Sosial</option>
                <option value="lainnya">Lainnya</option>
              </select>
            </div>

            {/* Lokasi */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="text-[#C8102E]" />
                  Lokasi Kejadian
                </span>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  className="text-xs text-[#C8102E] flex items-center gap-1 hover:underline font-bold"
                >
                  <Navigation size={12} /> Gunakan GPS
                </button>
              </label>
              <input
                type="text"
                name="location_name"
                value={formData.location_name}
                onChange={handleChange}
                placeholder="Alamat lengkap / Patokan"
                required
                className="w-full px-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 focus:bg-white/60"
              />
            </div>
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Deskripsi Detail
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Ceritakan secara detail masalah yang terjadi..."
              required
              className="w-full px-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 focus:bg-white/60 resize-none"
            ></textarea>
          </div>

          {/* Gambar/Foto */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Camera size={14} className="text-[#C8102E]" />
              Upload Foto Bukti
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full px-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 focus:bg-white/60 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#C8102E] file:text-white hover:file:bg-[#9c0b23] cursor-pointer"
            />
            {imagePreview && (
              <div className="mt-3 rounded-xl overflow-hidden border border-white/40 h-40 w-full max-w-sm relative">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Anonim Checkbox */}
          <div className="flex items-center gap-3 py-2">
            <div className="relative flex items-start">
              <div className="flex h-6 items-center">
                <input
                  id="isAnonymous"
                  name="isAnonymous"
                  type="checkbox"
                  checked={formData.isAnonymous}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-gray-300 text-[#C8102E] focus:ring-[#C8102E]"
                />
              </div>
              <div className="ml-3 text-sm leading-6">
                <label htmlFor="isAnonymous" className="font-medium text-gray-800">Kirim sebagai Anonim</label>
                <p className="text-gray-500 text-xs">Identitas Anda akan disembunyikan dari publik.</p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#C8102E] hover:bg-[#9c0b23] text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <>
                  <Send size={18} />
                  Kirim Laporan
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
