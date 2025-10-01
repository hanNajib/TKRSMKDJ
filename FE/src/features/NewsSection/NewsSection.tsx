import NewsCard from "../../shared/ui/Card/NewsCard";
import { useNews } from "../../shared/hooks/useNews";
import { Loader2 } from "lucide-react";

export default function NewsSection() {
  const { data: newsResponse, isLoading, error } = useNews(1, 6);
  
  if (isLoading) {
    return (
      <section className="bg-white dark:bg-gray-900 py-16 sm:py-20 lg:py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                Berita Terkini
              </span>
            </h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 rounded-full"></div>
              <div className="h-0.5 w-8 bg-gradient-to-r from-blue-400 to-indigo-400 dark:from-blue-300 dark:to-indigo-300 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
              <div className="h-0.5 w-8 bg-gradient-to-r from-indigo-400 to-blue-400 dark:from-indigo-300 dark:to-blue-300 rounded-full"></div>
              <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400 rounded-full"></div>
            </div>
          </div>
          
          {/* Loading State */}
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400" />
            <span className="ml-3 text-gray-600 dark:text-gray-400">Memuat berita...</span>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white dark:bg-gray-900 py-16 sm:py-20 lg:py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
                Berita Terkini
              </span>
            </h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 rounded-full"></div>
              <div className="h-0.5 w-8 bg-gradient-to-r from-blue-400 to-indigo-400 dark:from-blue-300 dark:to-indigo-300 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
              <div className="h-0.5 w-8 bg-gradient-to-r from-indigo-400 to-blue-400 dark:from-indigo-300 dark:to-blue-300 rounded-full"></div>
              <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400 rounded-full"></div>
            </div>
          </div>
          
          {/* Error State */}
          <div className="text-center py-12">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-2">
                Gagal Memuat Berita
              </h3>
              <p className="text-red-600 dark:text-red-300">
                Terjadi kesalahan saat memuat berita. Silakan coba lagi nanti.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const newsData = newsResponse?.data || [];

  return (
    <section className="bg-white dark:bg-gray-900 py-16 sm:py-20 lg:py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              Berita Terkini
            </span>
          </h2>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-r from-blue-400 to-indigo-400 dark:from-blue-300 dark:to-indigo-300 rounded-full"></div>
            <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
            <div className="h-0.5 w-8 bg-gradient-to-r from-indigo-400 to-blue-400 dark:from-indigo-300 dark:to-blue-300 rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400 rounded-full"></div>
          </div>
        </div>

        {/* News Grid */}
        {newsData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {newsData.map((news, index) => (
              <NewsCard 
                key={news.id || news.slug} 
                {...news} 
                isFeatured={index === 0} // Berita pertama (terbaru) menjadi featured
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Belum Ada Berita
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Belum ada berita yang tersedia saat ini.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
