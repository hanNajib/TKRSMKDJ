import DefaultLayout from "../../shared/Layouts/DefaultLayouts"
import NewsCard from "../../shared/ui/Card/NewsCard";
import { useState, useMemo, useEffect } from "react";
import { Search, Calendar, Tag, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useNews, useNewsCategories, useSearchNews } from "../../shared/hooks/useNews";

function BeritaPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // API calls
  const { data: newsResponse, isLoading: newsLoading, error: newsError } = useNews(currentPage, itemsPerPage, selectedCategory !== "Semua" ? selectedCategory : undefined);
  const { data: categoriesResponse, isLoading: categoriesLoading } = useNewsCategories();
  const { data: searchResponse, isLoading: searchLoading } = useSearchNews(searchTerm, currentPage, itemsPerPage);

  // Use search results if searching, otherwise use regular news
  const activeResponse = searchTerm ? searchResponse : newsResponse;
  const isLoading = newsLoading || (searchTerm ? searchLoading : false);
  const error = newsError;

  // Get categories from API
  const categories = useMemo(() => {
    const apiCategories = categoriesResponse?.data || [];
    return ["Semua", ...apiCategories];
  }, [categoriesResponse]);

  // Get news data
  const newsData = activeResponse?.data || [];
  const totalItems = activeResponse?.meta?.total || 0;
  const totalPages = activeResponse?.meta?.totalPages || 1;

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("Semua");
    setSortBy("newest");
    setCurrentPage(1);
  };

  return (
    <DefaultLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20 sm:py-24 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-gradient-to-br from-blue-900/20 to-indigo-900/20"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
            <Tag className="w-4 h-4" />
            Pusat Informasi TKR
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              Berita & Informasi
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Temukan berbagai informasi terkini seputar kegiatan, prestasi, dan perkembangan 
            program studi Teknik Kendaraan Ringan SMKN 8 Jember
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="h-1 w-12 bg-gradient-to-r from-white/60 to-blue-300 rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-blue-300 to-white/60 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white dark:bg-gray-900 py-12 px-4 border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari berita berdasarkan judul, konten, atau penulis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
              />
            </div>
          </form>

          {/* Filter Controls */}
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            
            {/* Category Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-2">Kategori:</span>
              {categoriesLoading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm text-gray-500">Memuat kategori...</span>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort & Clear */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                >
                  <option value="newest">Terbaru</option>
                  <option value="oldest">Terlama</option>
                  <option value="title">Judul A-Z</option>
                </select>
              </div>

              {(searchTerm || selectedCategory !== "Semua" || sortBy !== "newest") && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200"
                >
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* Info Text */}
          <div className="mt-4 text-gray-600 dark:text-gray-400">
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Memuat berita...</span>
              </div>
            ) : (
              <>
                Menampilkan {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, totalItems)} dari {totalItems} berita
                {selectedCategory !== "Semua" && ` dalam kategori "${selectedCategory}"`}
                {searchTerm && ` dengan kata kunci "${searchTerm}"`}
              </>
            )}
          </div>
        </div>
      </section>

      {/* News Content */}
      <section className="bg-gray-50 dark:bg-gray-900 py-12 px-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          
          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-12">
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Memuat Berita
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sedang mengambil data berita terbaru...
              </p>
            </div>
          )}

          {/* Error State */}
          {error && !isLoading && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Gagal Memuat Berita
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Terjadi kesalahan saat mengambil data berita. Silakan coba lagi.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Muat Ulang
              </button>
            </div>
          )}

          {/* No Results */}
          {!isLoading && !error && newsData.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Tidak ada berita ditemukan
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Coba ubah kata kunci pencarian atau filter kategori
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* News Cards */}
          {!isLoading && !error && newsData.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
                {newsData.map((news, index) => (
                  <NewsCard
                    key={news.id || news.slug}
                    {...news}
                    isFeatured={index === 0 && currentPage === 1} // First news on first page is featured
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-col items-center space-y-4">
                  
                  {/* Page Info */}
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Halaman {currentPage} dari {totalPages} ({totalItems} total berita)
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center justify-center space-x-2">
                    
                    {/* Previous Button */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        currentPage === 1
                          ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                          : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Sebelumnya
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                        // Show first page, last page, current page, and pages around current page
                        const showPage = 
                          page === 1 || 
                          page === totalPages || 
                          (page >= currentPage - 1 && page <= currentPage + 1);
                        
                        const showEllipsis = 
                          (page === currentPage - 2 && currentPage > 3) ||
                          (page === currentPage + 2 && currentPage < totalPages - 2);

                        if (showEllipsis) {
                          return (
                            <span key={page} className="px-2 py-1 text-gray-400">
                              ...
                            </span>
                          );
                        }

                        if (!showPage) return null;

                        return (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
                              currentPage === page
                                ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-600'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        currentPage === totalPages
                          ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                          : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      Selanjutnya
                      <ChevronRight className="w-4 h-4" />
                    </button>

                  </div>

                  {/* Quick Jump */}
                  {totalPages > 5 && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span>Lompat ke halaman:</span>
                      <select
                        value={currentPage}
                        onChange={(e) => handlePageChange(Number(e.target.value))}
                        className="px-3 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <option key={page} value={page}>
                            {page}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                </div>
              )}
            </>
          )}
        </div>
      </section>
    </DefaultLayout>
  )
}

export default BeritaPage
