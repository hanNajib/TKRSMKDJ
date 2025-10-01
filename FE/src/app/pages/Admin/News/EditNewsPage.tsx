import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DefaultLayout from "../../../../shared/Layouts/DefaultLayouts";
import { ArrowLeft, Calendar, User, Tag, Save, Eye, FileText, Trash2, Image as ImageIcon, Upload, X } from "lucide-react";
import { newsApi } from '../../../../shared/api/newsApi';
import type { NewsCardProps } from '../../../../shared/ui/Card/type';
import Editor from 'react-simple-wysiwyg';

const EditNewsPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [news, setNews] = useState<NewsCardProps | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [previewImage, setPreviewImage] = useState<string>('');
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    image: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      
      try {
        const [newsResponse, categoriesResponse] = await Promise.all([
          newsApi.getNewsBySlug(id),
          newsApi.getCategories()
        ]);
        
        const newsData = newsResponse.data;
        setNews(newsData);
        setCategories(categoriesResponse.data);
        
        setFormData({
          title: newsData.title || '',
          content: newsData.content || '',
          category: newsData.category || '',
          image: newsData.image || ''
        });

        // Set preview image if exists
        if (newsData.image) {
          setPreviewImage(newsData.image);
        }
      } catch (error) {
        console.error('Error fetching news:', error);
        alert('Gagal memuat data berita.');
        navigate('/admin/news');
      } finally {
        setInitialLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // File upload handlers
  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreviewImage(result);
        setFormData(prev => ({
          ...prev,
          image: result
        }));
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const removeImage = () => {
    setPreviewImage('');
    setFormData(prev => ({
      ...prev,
      image: ''
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    
    setLoading(true);
    
    try {
      await newsApi.updateNews(id, formData);
      navigate('/admin/news');
    } catch (error) {
      console.error('Error updating news:', error);
      alert('Gagal mengupdate berita. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !news) return;
    
    const confirmed = window.confirm(`Apakah Anda yakin ingin menghapus berita "${news.title}"?`);
    if (!confirmed) return;
    
    setLoading(true);
    
    try {
      await newsApi.deleteNews(id);
      navigate('/admin/news');
    } catch (error) {
      console.error('Error deleting news:', error);
      alert('Gagal menghapus berita. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long', 
      year: 'numeric'
    });
  };

  const renderPreview = () => {
    return (
      <article className="max-w-none bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
        <header className="mb-10">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full">
              <Tag className="w-3 h-3" />
              {formData.category || 'Kategori'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-8 tracking-tight">
            {formData.title || 'Judul Berita'}
          </h1>

          <div className="flex flex-wrap items-center gap-6 py-6 border-y border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-6 rounded-lg">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Calendar className="w-4 h-4 text-blue-500 dark:text-blue-400" />
              <span className="font-medium">{news ? formatDate(news.createdAt || news.date || new Date().toISOString()) : formatDate(new Date().toISOString())}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <User className="w-4 h-4 text-green-500 dark:text-green-400" />
              <span className="font-medium">{news?.author || 'Admin TKR'}</span>
            </div>
          </div>
        </header>

        {/* Article Image */}
        {previewImage && (
          <div className="mb-12">
            <div className="relative group mb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <img 
                src={previewImage} 
                alt={formData.title}
                className="relative w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-[1.02]" 
                loading="lazy" 
              />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 text-center italic">
              📸 Sumber: Gambar yang diupload
            </p>
          </div>
        )}

        {/* Article Content */}
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
          <div className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
            {formData.content ? (
              <div 
                dangerouslySetInnerHTML={{ __html: formData.content }}
                className="prose prose-lg prose-slate dark:prose-invert max-w-none"
              />
            ) : (
              <p className="text-slate-400 italic">Konten berita akan muncul di sini...</p>
            )}
          </div>
        </div>
      </article>
    );
  };

  if (initialLoading) {
    return (
      <DefaultLayout>
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
          <div className="container mx-auto max-w-7xl min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300">Memuat data berita...</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Mohon tunggu sebentar</p>
            </div>
          </div>
        </div>
      </DefaultLayout>
    );
  }

  if (!news) {
    return (
      <DefaultLayout>
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
          <div className="container mx-auto max-w-7xl min-h-screen flex items-center justify-center px-4">
            <div className="text-center bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-xl border border-slate-100 dark:border-slate-700 max-w-md">
              <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900 dark:to-orange-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-red-500 dark:text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Berita Tidak Ditemukan
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Maaf, berita yang ingin Anda edit tidak dapat ditemukan.
              </p>
              <button
                onClick={() => navigate('/admin/news')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Admin News
              </button>
            </div>
          </div>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          
          {/* Back Button */}
          <div className="mb-8">
            <button
              onClick={() => navigate('/admin/news')}
              className="group inline-flex items-center gap-3 px-6 py-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-300 rounded-xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-semibold">Kembali ke Admin News</span>
            </button>
          </div>

          {/* Page Title */}
          <div className="mb-8">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    ✏️ Edit Berita
                  </h1>
                  <p className="text-slate-600 dark:text-slate-400">
                    Perbarui informasi untuk berita: <strong>{news.title}</strong>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPreview(!isPreview)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      isPreview 
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700' 
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    {isPreview ? <FileText className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {isPreview ? 'Edit' : 'Preview'}
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-3">
              {isPreview ? renderPreview() : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Basic Information */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-500" />
                      Informasi Dasar
                    </h2>
                    
                    <div className="space-y-6">
                      {/* Title */}
                      <div>
                        <label htmlFor="title" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                          Judul Berita *
                        </label>
                        <input
                          type="text"
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white text-lg"
                          placeholder="Masukkan judul berita yang menarik..."
                        />
                      </div>

                      {/* Category */}
                      <div>
                        <label htmlFor="category" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                          Kategori *
                        </label>
                        <input
                          type="text"
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          list="category-options"
                          required
                          className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white"
                          placeholder="Masukkan kategori atau pilih dari daftar..."
                        />
                        <datalist id="category-options">
                          {categories.map((category) => (
                            <option key={category} value={category} />
                          ))}
                        </datalist>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                          Anda dapat mengetik kategori baru atau memilih dari daftar yang tersedia
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                      <ImageIcon className="w-5 h-5 text-green-500" />
                      Gambar Berita
                    </h2>
                    
                    <div className="space-y-6">
                      {/* Drag & Drop Upload Area */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                          Upload Gambar (Drag & Drop atau Klik)
                        </label>
                        
                        <div
                          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${
                            isDragOver
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                          }`}
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                          onClick={() => document.getElementById('fileInput')?.click()}
                        >
                          <input
                            id="fileInput"
                            type="file"
                            accept="image/*"
                            onChange={handleFileInputChange}
                            className="hidden"
                          />
                          
                          {previewImage ? (
                            <div className="relative">
                              <img
                                src={previewImage}
                                alt="Preview"
                                className="max-w-full max-h-64 mx-auto rounded-lg shadow-lg"
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeImage();
                                }}
                                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                              <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                                Klik untuk mengganti gambar atau drag file baru
                              </div>
                            </div>
                          ) : (
                            <div className="py-8">
                              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                              <div className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Drag & drop gambar di sini
                              </div>
                              <div className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                                atau klik untuk memilih file
                              </div>
                              <div className="text-xs text-slate-400 dark:text-slate-500">
                                Format: JPG, PNG, GIF (Maks. 5MB)
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Alternative: Image URL */}
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-slate-200 dark:border-slate-600" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-purple-500" />
                      Konten Berita
                    </h2>
                    
                    <div>
                      <label htmlFor="content" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                        Isi Berita *
                      </label>
                      
                      {/* Optimized Rich Text Editor - Professional Grade */}
                      <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg">
                        <style>
                          {`
                            /* Editor Container */
                            .rsw-editor {
                              font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif !important;
                              font-size: 15px !important;
                              line-height: 1.7 !important;
                              color: #1f2937 !important;
                              padding: 1.5rem !important;
                              background: #ffffff !important;
                              min-height: 400px !important;
                              border: none !important;
                              outline: none !important;
                            }
                            
                            /* Dark Mode */
                            .dark .rsw-editor {
                              color: #e5e7eb !important;
                              background: #1f2937 !important;
                            }
                            
                            /* Typography Styles */
                            .rsw-editor h1 {
                              font-size: 2.25rem !important;
                              font-weight: 800 !important;
                              line-height: 1.2 !important;
                              margin: 1.5rem 0 1rem 0 !important;
                              color: #111827 !important;
                              border-bottom: 2px solid #e5e7eb !important;
                              padding-bottom: 0.5rem !important;
                            }
                            .dark .rsw-editor h1 {
                              color: #f9fafb !important;
                              border-bottom-color: #374151 !important;
                            }
                            
                            .rsw-editor h2 {
                              font-size: 1.75rem !important;
                              font-weight: 700 !important;
                              line-height: 1.3 !important;
                              margin: 1.25rem 0 0.75rem 0 !important;
                              color: #1f2937 !important;
                            }
                            .dark .rsw-editor h2 {
                              color: #f3f4f6 !important;
                            }
                            
                            .rsw-editor h3 {
                              font-size: 1.35rem !important;
                              font-weight: 600 !important;
                              line-height: 1.4 !important;
                              margin: 1rem 0 0.5rem 0 !important;
                              color: #374151 !important;
                            }
                            .dark .rsw-editor h3 {
                              color: #e5e7eb !important;
                            }
                            
                            .rsw-editor p {
                              font-size: 15px !important;
                              line-height: 1.7 !important;
                              margin: 0.75rem 0 !important;
                              color: #374151 !important;
                              text-align: justify !important;
                            }
                            .dark .rsw-editor p {
                              color: #d1d5db !important;
                            }
                            
                            /* Lists */
                            .rsw-editor ul, .rsw-editor ol {
                              margin: 1rem 0 !important;
                              padding-left: 2rem !important;
                            }
                            .rsw-editor li {
                              margin: 0.5rem 0 !important;
                              font-size: 15px !important;
                              line-height: 1.7 !important;
                              color: #374151 !important;
                            }
                            .dark .rsw-editor li {
                              color: #d1d5db !important;
                            }
                            
                            /* Links */
                            .rsw-editor a {
                              color: #2563eb !important;
                              text-decoration: underline !important;
                              font-weight: 500 !important;
                              transition: color 0.2s ease !important;
                            }
                            .rsw-editor a:hover {
                              color: #1d4ed8 !important;
                            }
                            .dark .rsw-editor a {
                              color: #60a5fa !important;
                            }
                            .dark .rsw-editor a:hover {
                              color: #93c5fd !important;
                            }
                            
                            /* Blockquotes */
                            .rsw-editor blockquote {
                              border-left: 4px solid #3b82f6 !important;
                              background: #f8fafc !important;
                              padding: 1rem 1.5rem !important;
                              margin: 1.5rem 0 !important;
                              font-style: italic !important;
                              color: #4b5563 !important;
                              border-radius: 0 8px 8px 0 !important;
                            }
                            .dark .rsw-editor blockquote {
                              background: #374151 !important;
                              color: #9ca3af !important;
                              border-left-color: #60a5fa !important;
                            }
                            
                            /* Strong/Bold */
                            .rsw-editor strong, .rsw-editor b {
                              font-weight: 700 !important;
                              color: #111827 !important;
                            }
                            .dark .rsw-editor strong, .dark .rsw-editor b {
                              color: #f9fafb !important;
                            }
                            
                            /* Emphasis/Italic */
                            .rsw-editor em, .rsw-editor i {
                              font-style: italic !important;
                              color: #4b5563 !important;
                            }
                            .dark .rsw-editor em, .dark .rsw-editor i {
                              color: #d1d5db !important;
                            }
                            
                            /* Toolbar Optimization */
                            .rsw-toolbar {
                              border-bottom: 1px solid #e5e7eb !important;
                              background: linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #f1f5f9 100%) !important;
                              padding: 0.875rem !important;
                              border-radius: 12px 12px 0 0 !important;
                              box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
                              display: flex !important;
                              align-items: center !important;
                              justify-content: center !important;
                              flex-wrap: wrap !important;
                              gap: 6px !important;
                            }
                            .dark .rsw-toolbar {
                              background: linear-gradient(135deg, #374151 0%, #4b5563 50%, #374151 100%) !important;
                              border-bottom-color: #4b5563 !important;
                              box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
                            }
                            
                            .rsw-toolbar button {
                              margin: 0 !important;
                              padding: 10px 14px !important;
                              border-radius: 8px !important;
                              border: 1.5px solid #d1d5db !important;
                              background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%) !important;
                              color: #374151 !important;
                              font-size: 13px !important;
                              font-weight: 600 !important;
                              font-family: ui-sans-serif, system-ui, sans-serif !important;
                              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04) !important;
                              cursor: pointer !important;
                              min-width: 36px !important;
                              position: relative !important;
                              overflow: hidden !important;
                              display: flex !important;
                              align-items: center !important;
                              justify-content: center !important;
                            }
                            .dark .rsw-toolbar button {
                              background: linear-gradient(135deg, #1f2937 0%, #111827 100%) !important;
                              color: #e5e7eb !important;
                              border-color: #4b5563 !important;
                              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.1) !important;
                            }
                            
                            /* Button Hover Effects */
                            .rsw-toolbar button:hover {
                              background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%) !important;
                              border-color: #9ca3af !important;
                              transform: translateY(-2px) scale(1.02) !important;
                              box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15), 0 4px 6px rgba(0, 0, 0, 0.08) !important;
                              color: #1f2937 !important;
                            }
                            .dark .rsw-toolbar button:hover {
                              background: linear-gradient(135deg, #374151 0%, #4b5563 100%) !important;
                              border-color: #6b7280 !important;
                              color: #f3f4f6 !important;
                              box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4), 0 4px 6px rgba(0, 0, 0, 0.2) !important;
                            }
                            
                            /* Button Active State */
                            .rsw-toolbar button.active,
                            .rsw-toolbar button[data-active="true"] {
                              background: linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%) !important;
                              color: white !important;
                              border-color: #2563eb !important;
                              box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4), 0 4px 10px rgba(59, 130, 246, 0.2) !important;
                              transform: translateY(-1px) !important;
                            }
                            .dark .rsw-toolbar button.active,
                            .dark .rsw-toolbar button[data-active="true"] {
                              background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%) !important;
                              border-color: #1d4ed8 !important;
                              box-shadow: 0 8px 25px rgba(37, 99, 235, 0.5), 0 4px 10px rgba(37, 99, 235, 0.3) !important;
                            }
                            
                            /* Button Active Hover */
                            .rsw-toolbar button.active:hover,
                            .rsw-toolbar button[data-active="true"]:hover {
                              background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%) !important;
                              transform: translateY(-2px) scale(1.02) !important;
                              box-shadow: 0 12px 30px rgba(59, 130, 246, 0.5), 0 6px 15px rgba(59, 130, 246, 0.3) !important;
                            }
                            
                            /* Button Focus State */
                            .rsw-toolbar button:focus {
                              outline: 2px solid #3b82f6 !important;
                              outline-offset: 2px !important;
                              z-index: 10 !important;
                            }
                            .dark .rsw-toolbar button:focus {
                              outline-color: #60a5fa !important;
                            }
                            
                            /* Button Press Animation */
                            .rsw-toolbar button:active {
                              transform: translateY(0) scale(0.98) !important;
                              transition: transform 0.1s ease-out !important;
                            }
                            
                            /* Button Text Styling */
                            .rsw-toolbar button span,
                            .rsw-toolbar button::before,
                            .rsw-toolbar button::after {
                              position: relative !important;
                              z-index: 2 !important;
                            }
                            
                            /* Special Button Types */
                            .rsw-toolbar button[title*="Bold"] {
                              font-weight: 800 !important;
                            }
                            .rsw-toolbar button[title*="Italic"] {
                              font-style: italic !important;
                            }
                            .rsw-toolbar button[title*="Underline"] {
                              text-decoration: underline !important;
                            }
                            
                            /* Button Icons Enhancement */
                            .rsw-toolbar button svg {
                              width: 16px !important;
                              height: 16px !important;
                              stroke-width: 2.5 !important;
                              transition: all 0.2s ease !important;
                            }
                            .rsw-toolbar button:hover svg {
                              stroke-width: 3 !important;
                              transform: scale(1.1) !important;
                            }
                            
                            /* Dropdown Buttons */
                            .rsw-toolbar select {
                              margin: 0 !important;
                              padding: 10px 14px !important;
                              border-radius: 8px !important;
                              border: 1.5px solid #d1d5db !important;
                              background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%) !important;
                              color: #374151 !important;
                              font-size: 13px !important;
                              font-weight: 600 !important;
                              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08) !important;
                              cursor: pointer !important;
                              min-width: 120px !important;
                              text-align: center !important;
                            }
                            .dark .rsw-toolbar select {
                              background: linear-gradient(135deg, #1f2937 0%, #111827 100%) !important;
                              color: #e5e7eb !important;
                              border-color: #4b5563 !important;
                            }
                            
                            .rsw-toolbar select:hover {
                              border-color: #9ca3af !important;
                              transform: translateY(-1px) !important;
                              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12) !important;
                            }
                            .dark .rsw-toolbar select:hover {
                              border-color: #6b7280 !important;
                            }
                            
                            .rsw-toolbar select:focus {
                              outline: 2px solid #3b82f6 !important;
                              outline-offset: 2px !important;
                              border-color: #3b82f6 !important;
                            }
                            
                            /* Separator styling */
                            .rsw-toolbar .separator {
                              width: 1px !important;
                              height: 24px !important;
                              background: #d1d5db !important;
                              margin: 0 6px !important;
                            }
                            .dark .rsw-toolbar .separator {
                              background: #4b5563 !important;
                            }
                            
                            /* Focus state */
                            .rsw-editor:focus {
                              outline: 2px solid #3b82f6 !important;
                              outline-offset: -2px !important;
                            }
                            
                            /* Placeholder */
                            .rsw-editor:empty:before {
                              content: "Edit isi berita di sini... Gunakan toolbar untuk memformat text dengan heading, bold, italic, lists, dan lainnya." !important;
                              color: #9ca3af !important;
                              font-style: italic !important;
                            }
                            .dark .rsw-editor:empty:before {
                              color: #6b7280 !important;
                            }
                          `}
                        </style>
                        <Editor 
                          value={formData.content} 
                          onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                          containerProps={{
                            style: {
                              resize: 'vertical',
                              minHeight: '450px',
                              maxHeight: '800px'
                            }
                          }}
                        />
                      </div>
                      
                      <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">i</span>
                            </div>
                          </div>
                          <div className="text-sm text-blue-800 dark:text-blue-200">
                            <p className="font-semibold mb-1">Tips Editor Professional:</p>
                            <ul className="space-y-1 text-xs">
                              <li>• <strong>H1-H3:</strong> Gunakan untuk struktur heading yang jelas</li>
                              <li>• <strong>Bold/Italic:</strong> Tekankan poin penting dalam artikel</li>
                              <li>• <strong>Lists:</strong> Organisir informasi dengan bullet/numbered lists</li>
                              <li>• <strong>Blockquote:</strong> Highlight kutipan atau informasi penting</li>
                              <li>• <strong>Links:</strong> Tambahkan referensi eksternal untuk kredibilitas</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-end space-x-4">
                      <button
                        type="button"
                        onClick={() => navigate('/admin/news')}
                        className="px-8 py-3 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors font-medium"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-semibold shadow-lg hover:shadow-xl flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" />
                        {loading ? 'Menyimpan...' : 'Update Berita'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                
                {/* Publishing Info */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    Info Publikasi
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Status:</span>
                      <span className="text-green-600 dark:text-green-400 font-medium">Published</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Dibuat:</span>
                      <span className="text-slate-900 dark:text-slate-100 font-medium">{formatDate(news.createdAt || news.date || new Date().toISOString())}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Penulis:</span>
                      <span className="text-slate-900 dark:text-slate-100 font-medium">{news.author || 'Admin TKR'}</span>
                    </div>
                  </div>
                </div>

                {/* Guidelines */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-4">📋 Panduan Edit</h3>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      Pastikan informasi yang diupdate akurat
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      Periksa ejaan dan tata bahasa
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      Gunakan preview sebelum menyimpan
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      Backup konten penting sebelum edit
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default EditNewsPage;
