import React, { useState, useEffect } from 'react';
import { X, Send, User as UserIcon, Loader2, MessageSquare } from 'lucide-react';
import api from '@/service/api';

const KomentarModal = ({ isOpen, onClose, laporanId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && laporanId) {
      fetchComments();
    }
  }, [isOpen, laporanId]);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/comments/${laporanId}`);
      setComments(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (err) {
      console.error("Gagal mengambil komentar", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      // Ingat kita butuh token di frontend axios instance agar verifyToken pass
      const token = localStorage.getItem("token");
      await api.post('/comments', {
        laporan_id: laporanId,
        content: newComment
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setNewComment('');
      fetchComments(); // refresh comments
    } catch (err) {
      console.error("Gagal mengirim komentar", err);
      alert("Gagal mengirim komentar. Pastikan Anda sudah login.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Box */}
      <div className="glass rounded-3xl w-full max-w-lg max-h-[85vh] flex flex-col relative z-10 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="p-5 border-b border-white/50 flex items-center justify-between bg-white/30 backdrop-blur-xl">
          <h3 className="font-bold text-gray-800 flex items-center gap-2 text-lg">
            <MessageSquare size={18} className="text-[#C8102E]" />
            Komentar
          </h3>
          <button 
            onClick={onClose}
            className="p-2 bg-white/40 hover:bg-white/70 rounded-full text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Comment List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="animate-spin text-[#C8102E]" size={32} />
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              Belum ada komentar. Jadilah yang pertama!
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="bg-white/40 border border-white/60 p-4 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-tr from-[#C8102E] to-red-400 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                    <UserIcon size={12} />
                  </div>
                  <span className="font-bold text-sm text-gray-800">{comment.user_name}</span>
                  <span className="text-xs text-gray-400 ml-auto">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-700 pl-8 leading-relaxed">
                  {comment.content}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Comment Input Form */}
        <div className="p-4 bg-white/30 border-t border-white/50 backdrop-blur-xl">
          <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Tulis komentar Anda..."
              className="flex-1 max-h-32 min-h-[44px] bg-white/50 border border-white/60 focus:bg-white/80 focus:ring-2 focus:ring-[#C8102E]/30 rounded-2xl px-4 py-3 text-sm resize-none outline-none transition-all"
              rows={1}
            />
            <button 
              type="submit"
              disabled={submitting || !newComment.trim()}
              className="p-3 bg-[#C8102E] hover:bg-[#9c0b23] text-white rounded-2xl disabled:opacity-50 transition-colors flex-shrink-0"
            >
              {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default KomentarModal;
