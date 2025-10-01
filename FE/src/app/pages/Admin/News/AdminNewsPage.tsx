import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from "../../../../shared/Layouts/AdminLayout";
import { 
  Plus, 
  Search, 
  Eye, 
  Calendar, 
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  RefreshCw,
  Edit,
  Trash2
} from "lucide-react";
import { newsApi } from '../../../../shared/api/newsApi';
import type { NewsCardProps } from '../../../../shared/ui/Card/type';

interface AdminNewsData extends NewsCardProps {
  excerpt?: string;
  status?: 'published' | 'draft' | 'archived';
  tags?: string[];
  views?: number;
}

const AdminNewsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [newsData, setNewsData] = useState<AdminNewsData[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalNews, setTotalNews] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);

  // Fetch news data
  const fetchNews = async () => {
    setLoading(true);
    try {
      let response;
      
      if (searchTerm) {
        // Use search API if there's a search term
        response = await newsApi.searchNews(searchTerm, currentPage, 10);
      } else {
        // Use regular news API with category filter if specified
        const category = categoryFilter !== 'all' ? categoryFilter : undefined;
        response = await newsApi.getNews(currentPage, 10, category);
      }
      
      setNewsData(response.data as AdminNewsData[]);
      setTotalPages(response.meta.totalPages);
      setTotalNews(response.meta.total);
    } catch (error) {
      console.error('Error fetching news:', error);
      // Fallback to dummy data if API fails
      setNewsData([
        {
          id: '1',
          title: "Siswa TKR SMKN 8 Jember Raih Juara 1 Kompetisi Nasional Otomotif",
          content: "Prestasi membanggakan kembali diraih oleh siswa TKR SMKN 8 Jember...",
          status: "published",
          date: "2025-01-15",
          author: "Admin TKR",
          views: 1250,
          category: "Prestasi",
          image: "https://i.ytimg.com/vi/4_YcgaZIXu0/maxresdefault.jpg"
        },
        {
          id: '2',
          title: "Kerjasama Industri dengan PT. Astra International Tbk",
          content: "SMKN 8 Jember menjalin kerjasama strategis dengan PT. Astra International...",
          status: "draft",
          date: "2025-01-14",
          author: "Admin TKR",
          views: 0,
          category: "Kerjasama",
          image: "https://i.ytimg.com/vi/4_YcgaZIXu0/maxresdefault.jpg"
        },
        {
          id: '3',
          title: "Pelatihan Teknologi Otomotif Terbaru untuk Siswa TKR",
          content: "Program pelatihan teknologi otomotif terkini dilaksanakan untuk meningkatkan...",
          status: "published",
          date: "2025-01-13",
          author: "Admin TKR",
          views: 890,
          category: "Pelatihan",
          image: "https://i.ytimg.com/vi/4_YcgaZIXu0/maxresdefault.jpg"
        }
      ]);
      setTotalPages(1);
      setTotalNews(3);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await newsApi.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories(['Prestasi', 'Kerjasama', 'Pelatihan', 'Workshop', 'Kunjungan']);
    }
  };

  // Load data on component mount and when filters change
  useEffect(() => {
    fetchNews();
  }, [currentPage, categoryFilter]);

  // Load categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCurrentPage(1); // Reset to first page when searching
      fetchNews();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handleCreateNews = () => {
    navigate('/admin/news/add');
  };

  const handleDeleteNews = async (id: string, title: string) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus berita "${title}"?`)) {
      return;
    }

    try {
      await newsApi.deleteNews(id);
      // Refresh data after deletion
      fetchNews();
    } catch (error) {
      console.error('Error deleting news:', error);
      alert('Gagal menghapus berita. Silakan coba lagi.');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'draft':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'archived':
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published':
        return 'Dipublikasi';
      case 'draft':
        return 'Draft';
      case 'archived':
        return 'Diarsipkan';
      default:
        return 'Draft';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Kelola Berita</h1>
            <p className="text-gray-600 dark:text-gray-400">Kelola dan publikasikan berita TKR SMKN 8 Jember</p>
          </div>
          <button 
            onClick={handleCreateNews}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah Berita
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Cari berita..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">Semua Kategori</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Info */}
            <div className="flex items-center justify-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {searchTerm ? `Hasil pencarian: "${searchTerm}"` : `Total: ${totalNews} berita`}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-600 dark:text-gray-400">
             
            </div>
            <button
              onClick={fetchNews}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* News List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          {loading ? (
            <div className="p-8 text-center">
              <RefreshCw className="w-8 h-8 mx-auto text-gray-400 animate-spin mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Memuat berita dari API...</p>
            </div>
          ) : newsData.length === 0 ? (
            <div className="p-8 text-center">
              <AlertCircle className="w-8 h-8 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Tidak ada berita ditemukan</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-4 p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                <div className="lg:col-span-6 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Berita
                </div>
                <div className="lg:col-span-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Status
                </div>
                <div className="lg:col-span-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tanggal
                </div>
                <div className="lg:col-span-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Views
                </div>
              </div>

              {/* News Items */}
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {newsData.map((news) => (
                  <div key={news.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                      {/* News Info */}
                      <div className="lg:col-span-6">
                        <div className="flex gap-4">
                          <img
                            src={news.image || news.imageUrl || 'https://via.placeholder.com/80x60?text=No+Image'}
                            alt={news.title}
                            className="w-16 h-12 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <h3 className="font-medium text-gray-900 dark:text-white line-clamp-2 mb-1">
                              {news.title}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                              <User className="w-3 h-3" />
                              {news.author || 'Admin TKR'}
                              <span>•</span>
                              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                                {news.category}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Status */}
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(news.status || 'draft')}
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {getStatusText(news.status || 'draft')}
                          </span>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Calendar className="w-4 h-4" />
                          {new Date(news.date).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </div>
                      </div>

                      {/* Views & Actions */}
                      <div className="lg:col-span-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <Eye className="w-4 h-4" />
                            {(news.views || 0).toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => navigate(`/admin/news/edit/${news.id}`)}
                              className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                              title="Edit berita"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => news.id && handleDeleteNews(news.id, news.title || 'Untitled')}
                              className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                              title="Hapus berita"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Pagination */}
        {!loading && newsData.length > 0 && (
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Menampilkan {((currentPage - 1) * 10) + 1}-{Math.min(currentPage * 10, totalNews)} dari {totalNews} berita
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Info Notice */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                Fitur CRUD Belum Tersedia
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Halaman ini saat ini hanya menampilkan data dari API yang tersedia: <strong>/news</strong>, <strong>/news/search</strong>, dan <strong>/news/categories</strong>. 
                Untuk fitur Create, Update, Delete berita, silakan hubungi developer untuk menambahkan endpoint API yang diperlukan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminNewsPage;
