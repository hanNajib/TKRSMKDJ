import { useNews, useFeaturedNews, useNewsCategories } from "../../shared/hooks/useNews";
import { useState } from "react";

const BeritaPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>();

  // Fetch news with pagination and filters
  const { 
    data: newsResponse, 
    isLoading: newsLoading, 
    error: newsError,
    refetch: refetchNews
  } = useNews(currentPage, 12, selectedCategory);

  // Fetch featured news for hero section
  const { 
    data: featuredResponse, 
    isLoading: featuredLoading 
  } = useFeaturedNews();

  // Fetch categories for filter
  const { 
    data: categoriesResponse, 
    isLoading: categoriesLoading 
  } = useNewsCategories();

  const news = newsResponse?.data || [];
  const featuredNews = featuredResponse?.data || [];
  const categories = categoriesResponse?.data || [];
  const pagination = newsResponse?.meta;

  const handleCategoryChange = (category: string | undefined) => {
    setSelectedCategory(category);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (newsError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading News</h2>
          <p className="text-gray-600 mb-4">Failed to load news articles</p>
          <button 
            onClick={() => refetchNews()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Featured News Section */}
      {featuredLoading ? (
        <div className="animate-pulse bg-gray-200 h-64 rounded-lg mb-8"></div>
      ) : (
        featuredNews.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Berita Utama</h2>
            {/* Render featured news */}
          </div>
        )
      )}

      {/* Categories Filter */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Filter Kategori</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleCategoryChange(undefined)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !selectedCategory 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Semua
          </button>
          {categoriesLoading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="animate-pulse bg-gray-200 h-8 w-20 rounded-full"></div>
            ))
          ) : (
            categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))
          )}
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {newsLoading ? (
          // Loading skeleton
          Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))
        ) : (
          news.map((article) => (
            <div key={article.id || article.href} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={article.image || article.imageUrl} 
                alt={article.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <span className="text-xs text-blue-600 font-medium">{article.category}</span>
                <h3 className="text-lg font-bold mt-2 mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                  {article.content.split('\n\n')[0]}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{article.author}</span>
                  <span>{new Date(article.date).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-4 py-2 text-sm font-medium rounded-lg ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === pagination.totalPages}
            className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BeritaPage;
