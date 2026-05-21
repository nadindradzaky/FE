"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import api from "@/service/api";

export default function RegisterPage() {
   const [formData, setFormData] = useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
   });
   const [showPassword, setShowPassword] = useState(false);
   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const [success, setSuccess] = useState("");

   const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
      setError("");
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      setSuccess("");

      if (formData.password !== formData.confirmPassword) {
         setError("Kata sandi tidak cocok!");
         return;
      }

      if (formData.password.length < 8) {
         setError("Kata sandi minimal 8 karakter!");
         return;
      }

      setLoading(true);

      try {
         const res = await api.post("/api/auth/register", {
            name: formData.name,
            email: formData.email,
            password: formData.password,
         });

         // Otomatis login setelah register
         const loginRes = await api.post("/api/auth/login", {
            email: formData.email,
            password: formData.password,
         });
         localStorage.setItem("token", loginRes.data.token);

         setSuccess("Registrasi berhasil! Mengalihkan ke Dashboard...");
         setTimeout(() => {
            window.location.href = "/dashboard";
         }, 1000);
      } catch (err) {
         setError(
            err.response?.data?.message || "Registrasi gagal. Coba lagi."
         );
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="min-h-screen bg-transparent flex flex-col">
         {/* Header */}
         <header className="px-5 py-4 flex items-center gap-2 glass border-b-0">
            <svg
               width="28"
               height="28"
               viewBox="0 0 24 24"
               fill="none"
               xmlns="http://www.w3.org/2000/svg"
            >
               <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  fill="#C8102E"
               />
            </svg>
            <span className="text-xl font-bold text-[#C8102E]">
               Lama (Laporan Masyarakat)
            </span>
         </header>

         {/* Main Content */}
         <main className="flex-1 flex items-start justify-center px-4 pb-8 pt-2">
            <div className="w-full max-w-md glass rounded-3xl p-8 relative overflow-hidden">
               {/* Robot Mascot */}
               <div className="flex justify-center mb-4">
                  <div className="w-28 h-28 relative">
                     <Image
                        src="/robot-mascot.png"
                        alt="Mascot"
                        fill
                        className="object-contain"
                        priority
                     />
                  </div>
               </div>

               {/* Title */}
               <h1 className="text-2xl font-bold text-[#C8102E] mb-1">
                  Buat Akun Baru
               </h1>
               <p className="text-gray-500 text-sm mb-6">
                  Lengkapi data diri Anda untuk memulai.
               </p>

               {/* Error / Success Messages */}
               {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
                     {error}
                  </div>
               )}
               {success && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-600 text-sm rounded-xl">
                     {success}
                  </div>
               )}

               {/* Form */}
               <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Nama Lengkap */}
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Nama Lengkap
                     </label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                              <circle cx="12" cy="7" r="4" />
                           </svg>
                        </span>
                        <input
                           id="register-name"
                           type="text"
                           name="name"
                           value={formData.name}
                           onChange={handleChange}
                           placeholder="Contoh: Budi Santoso"
                           required
                           className="w-full pl-10 pr-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 border-white/50 focus:bg-white/60"
                        />
                     </div>
                  </div>

                  {/* Email */}
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Email
                     </label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <rect
                                 x="2"
                                 y="4"
                                 width="20"
                                 height="16"
                                 rx="2"
                              />
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                           </svg>
                        </span>
                        <input
                           id="register-email"
                           type="email"
                           name="email"
                           value={formData.email}
                           onChange={handleChange}
                           placeholder="nama@email.com"
                           required
                           className="w-full pl-10 pr-4 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 border-white/50 focus:bg-white/60"
                        />
                     </div>
                  </div>

                  {/* Kata Sandi */}
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Kata Sandi
                     </label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <rect
                                 x="3"
                                 y="11"
                                 width="18"
                                 height="11"
                                 rx="2"
                                 ry="2"
                              />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                           </svg>
                        </span>
                        <input
                           id="register-password"
                           type={showPassword ? "text" : "password"}
                           name="password"
                           value={formData.password}
                           onChange={handleChange}
                           placeholder="Min. 8 karakter"
                           required
                           className="w-full pl-10 pr-12 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 border-white/50 focus:bg-white/60"
                        />
                        <button
                           type="button"
                           onClick={() => setShowPassword(!showPassword)}
                           className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                           {showPassword ? (
                              <svg
                                 width="20"
                                 height="20"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                 <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                 <line
                                    x1="1"
                                    y1="1"
                                    x2="23"
                                    y2="23"
                                 />
                              </svg>
                           ) : (
                              <svg
                                 width="20"
                                 height="20"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                 <circle cx="12" cy="12" r="3" />
                              </svg>
                           )}
                        </button>
                     </div>
                  </div>

                  {/* Konfirmasi Kata Sandi */}
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                        Konfirmasi Kata Sandi
                     </label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                           <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <rect
                                 x="3"
                                 y="11"
                                 width="18"
                                 height="11"
                                 rx="2"
                                 ry="2"
                              />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                              <circle cx="12" cy="16" r="1" />
                           </svg>
                        </span>
                        <input
                           id="register-confirm-password"
                           type={showConfirmPassword ? "text" : "password"}
                           name="confirmPassword"
                           value={formData.confirmPassword}
                           onChange={handleChange}
                           placeholder="Ulangi kata sandi"
                           required
                           className="w-full pl-10 pr-12 py-3 border border-white/50 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all bg-white/40 border-white/50 focus:bg-white/60"
                        />
                        <button
                           type="button"
                           onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                           }
                           className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                           {showConfirmPassword ? (
                              <svg
                                 width="20"
                                 height="20"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                 <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                 <line
                                    x1="1"
                                    y1="1"
                                    x2="23"
                                    y2="23"
                                 />
                              </svg>
                           ) : (
                              <svg
                                 width="20"
                                 height="20"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                 <circle cx="12" cy="12" r="3" />
                              </svg>
                           )}
                        </button>
                     </div>
                  </div>

                  {/* Submit Button */}
                  <button
                     id="register-submit"
                     type="submit"
                     disabled={loading}
                     className="w-full py-3.5 bg-[#C8102E] hover:bg-[#9c0b23] text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                     {loading ? (
                        <svg
                           className="animate-spin h-5 w-5"
                           viewBox="0 0 24 24"
                        >
                           <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                           />
                           <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                           />
                        </svg>
                     ) : (
                        <>
                           Daftar
                           <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                           </svg>
                        </>
                     )}
                  </button>
               </form>

               {/* Login Link */}
               <p className="text-center text-sm text-gray-500 mt-6">
                  Sudah punya akun?{" "}
                  <Link
                     href="/login"
                     className="text-[#C8102E] font-semibold hover:underline"
                  >
                     Masuk
                  </Link>
               </p>
            </div>
         </main>

         {/* Footer */}
         <footer className="py-4 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">
               © 2026 Lama (Laporan Masyarakat)
            </p>
         </footer>
      </div>
   );
}
