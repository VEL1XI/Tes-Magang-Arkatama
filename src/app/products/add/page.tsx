"use client";

import { useState, FormEvent } from "react";
import { addProduct } from "@/lib/api";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";

function AddProductContent() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = "Judul produk wajib diisi";
    if (!description.trim()) errs.description = "Deskripsi wajib diisi";
    if (!price || parseFloat(price) <= 0) errs.price = "Harga harus valid";
    return errs;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await addProduct({
        title: title.trim(),
        description: description.trim(),
        price: parseFloat(price),
        category: category.trim() || "general",
        brand: brand.trim() || "Unknown",
        stock: parseInt(stock) || 0,
        thumbnail: imagePreview || undefined,
      });
      setSuccess(true);
      setTimeout(() => router.push("/products"), 1500);
    } catch (err) {
      console.error("Gagal menambahkan produk:", err);
      setErrors({ form: "Gagal menambahkan produk. Silakan coba lagi." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8 max-w-3xl mx-auto">
          <div className="mb-8">
            <button onClick={() => router.back()} className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              Kembali
            </button>
            <h1 className="text-2xl font-bold text-white">Tambah Produk</h1>
            <p className="text-slate-400 text-sm mt-1">Tambahkan produk baru ke katalog Anda</p>
          </div>

          {success && (
            <div className="mb-6 flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Produk berhasil ditambahkan! Mengalihkan...
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl p-6 space-y-6">
              {errors.form && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{errors.form}</div>
              )}

              <div>
                <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">Judul Produk <span className="text-red-400">*</span></label>
                <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Masukkan judul produk"
                  className={`w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60 transition-all duration-200 ${errors.title ? "border-red-500/60" : "border-slate-700/50"}`} />
                {errors.title && <p className="text-red-400 text-xs mt-1.5">{errors.title}</p>}
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">Deskripsi <span className="text-red-400">*</span></label>
                <textarea id="description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Masukkan deskripsi produk"
                  className={`w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-white placeholder-slate-500 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60 transition-all duration-200 ${errors.description ? "border-red-500/60" : "border-slate-700/50"}`} />
                {errors.description && <p className="text-red-400 text-xs mt-1.5">{errors.description}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-2">Harga (Rp) <span className="text-red-400">*</span></label>
                  <input id="price" type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-800/50 border text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60 transition-all duration-200 ${errors.price ? "border-red-500/60" : "border-slate-700/50"}`} />
                  {errors.price && <p className="text-red-400 text-xs mt-1.5">{errors.price}</p>}
                </div>
                <div>
                  <label htmlFor="stock" className="block text-sm font-medium text-slate-300 mb-2">Stok</label>
                  <input id="stock" type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="0"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60 transition-all duration-200" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">Kategori</label>
                  <input id="category" type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="mis. elektronik"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60 transition-all duration-200" />
                </div>
                <div>
                  <label htmlFor="brand" className="block text-sm font-medium text-slate-300 mb-2">Merek</label>
                  <input id="brand" type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="mis. Samsung"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60 transition-all duration-200" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Gambar Produk (opsional)</label>
                <div className="flex items-start gap-4">
                  <label className="flex-1 group cursor-pointer">
                    <div className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-slate-700/50 hover:border-violet-500/40 transition-all duration-200 bg-slate-800/20 hover:bg-slate-800/40">
                      <svg className="w-8 h-8 text-slate-600 group-hover:text-violet-400 transition-colors mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Klik untuk unggah gambar</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG maksimal 5MB</p>
                    </div>
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                  {imagePreview && (
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setImagePreview(null)} className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-red-500 transition-colors">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => router.back()} className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-sm font-medium border border-slate-700/50 transition-all duration-200">
                Batal
              </button>
              <button type="submit" disabled={loading} className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-violet-500/20 active:scale-[0.98]">
                {loading ? "Menambahkan..." : "Tambah Produk"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default function AddProductPage() {
  return (
    <ProtectedRoute>
      <AddProductContent />
    </ProtectedRoute>
  );
}
