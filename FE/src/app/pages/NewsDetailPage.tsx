import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from "../../shared/Layouts/DefaultLayouts";
import { ArrowLeft, Clock, User, Calendar, Share2, BookOpen, Tag } from "lucide-react";
import { useNewsBySlug, useRelatedNews } from "../../shared/hooks/useNews";

const NewsDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { 
    data: newsResponse, 
    isLoading: newsLoading, 
    error: newsError 
  } = useNewsBySlug(slug || '');

  const news = newsResponse?.data;

  const { 
    data: relatedResponse, 
    isLoading: relatedLoading 
  } = useRelatedNews(news?.id || '', 6);

  const relatedNews = relatedResponse?.data || [];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long', 
      year: 'numeric'
    });
  };

  if (newsLoading) {
    return (
      <DefaultLayout>
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
          <div className="container mx-auto max-w-7xl min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300">Memuat artikel...</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Mohon tunggu sebentar</p>
            </div>
          </div>
        </div>
      </DefaultLayout>
    );
  }

  // Error state
  if (newsError) {
    return (
      <DefaultLayout>
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
          <div className="container mx-auto mt-16 max-w-7xl min-h-screen flex items-center justify-center px-4">
            <div className="text-center bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-xl border border-slate-100 dark:border-slate-700 max-w-md">
              <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900 dark:to-orange-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10 text-red-500 dark:text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Terjadi Kesalahan
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Gagal memuat artikel. Silakan coba lagi atau kembali ke halaman sebelumnya.
              </p>
              <button
                onClick={() => navigate('/berita')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Daftar Berita
              </button>
            </div>
          </div>
        </div>
      </DefaultLayout>
    );
  }

  // News not found
  if (!news) {
    return (
      <DefaultLayout>
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
          <div className="container mx-auto mt-16 max-w-7xl min-h-screen flex items-center justify-center px-4">
            <div className="text-center bg-white dark:bg-slate-800 rounded-2xl p-12 shadow-xl border border-slate-100 dark:border-slate-700 max-w-md">
              <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900 dark:to-orange-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10 text-red-500 dark:text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Berita Tidak Ditemukan
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Maaf, artikel yang Anda cari tidak dapat ditemukan. Mungkin artikel telah dipindahkan atau URL tidak valid.
              </p>
              <button
                onClick={() => navigate('/berita')}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Daftar Berita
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
              onClick={() => navigate('/berita')}
              className="group inline-flex items-center gap-3 px-6 py-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-300 rounded-xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-semibold">Kembali ke Daftar Berita</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-3">

              <article className="max-w-none bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                <header className="mb-10">
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full">
                      <Tag className="w-3 h-3" />
                      {news.category}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-8 tracking-tight">
                    {news.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-6 py-6 border-y border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 px-6 rounded-lg">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Calendar className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                      <span className="font-medium">{formatDate(news.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <User className="w-4 h-4 text-green-500 dark:text-green-400" />
                      <span className="font-medium">{news.author}</span>
                    </div>
                  </div>
                </header>

                {/* Article Image */}
                <div className="mb-12">
                  <div className="relative group mb-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                    <img 
                      src={news.imageUrl || news.image || "https://i.ytimg.com/vi/4_YcgaZIXu0/maxresdefault.jpg"} 
                      alt={news.title}
                      className="relative w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-[1.02]" 
                      loading="lazy" 
                    />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 text-center italic">
                    📸 Sumber: Dokumentasi TKR SMKN 8 Jember
                  </p>
                </div>

                {/* Article Content */}
                <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                  <div className="text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed text-lg space-y-6">
                    {news.content.split('\n\n').map((paragraph, index) => {
                      // Handle headings
                      if (paragraph.trim().endsWith(':') || paragraph.includes('Persiapan') || paragraph.includes('Materi') || paragraph.includes('Dukungan') || paragraph.includes('Prestasi') || paragraph.includes('Target') || paragraph.includes('Apresiasi')) {
                        return (
                          <h3 key={index} className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-8 mb-4 border-l-4 border-blue-500 dark:border-blue-400 pl-4">
                            {paragraph}
                          </h3>
                        );
                      }
                      
                      // Handle bullet points
                      if (paragraph.includes('- ')) {
                        const items = paragraph.split('- ').filter(item => item.trim());
                        return (
                          <ul key={index} className="space-y-2 my-6">
                            {items.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-start gap-3">
                                <span className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full mt-3 flex-shrink-0"></span>
                                <span className="text-slate-700 dark:text-slate-300">{item.trim()}</span>
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      
                      // Handle quotes
                      if (paragraph.includes('"')) {
                        return (
                          <blockquote key={index} className="border-l-4 border-blue-500 dark:border-blue-400 pl-6 py-4 bg-blue-50 dark:bg-slate-800 rounded-r-lg my-6 italic text-slate-700 dark:text-slate-300">
                            {paragraph}
                          </blockquote>
                        );
                      }
                      
                      // Regular paragraphs (including the first one)
                      return (
                        <p key={index} className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Share Section */}
                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 p-6 rounded-xl border border-blue-100 dark:border-slate-600">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                          <Share2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Bagikan Artikel</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Sebarkan informasi bermanfaat ini</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                          Facebook
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg transition-all duration-300 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                          </svg>
                          Twitter
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-300 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                          </svg>
                          WhatsApp
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-600 hover:bg-slate-700 dark:bg-slate-500 dark:hover:bg-slate-400 text-white rounded-lg transition-all duration-300 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy Link
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-6">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">ARTIKEL TERKAIT</h3>
                </div>
                <div className="space-y-4">
                  {relatedLoading ? (
                    // Loading state for related articles
                    Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="flex gap-4 p-3 animate-pulse">
                        <div className="w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-lg flex-shrink-0"></div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    relatedNews.map((article, index) => (
                      <button
                        key={article.id || index}
                        onClick={() => {
                          // Navigate to the new article
                          const articleSlug = article.slug || article.href?.replace('/berita/', '');
                          if (articleSlug) {
                            navigate(`/berita/${articleSlug}`);
                          }
                        }}
                        className='group block w-full text-left hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-slate-700 dark:hover:to-slate-600 rounded-xl p-3 transition-all duration-300 border border-transparent hover:border-blue-100 dark:hover:border-slate-600'
                      >
                        <div className="flex gap-4">
                          <div className="relative">
                            <img 
                              src={article.image || "https://i.ytimg.com/vi/4_YcgaZIXu0/maxresdefault.jpg"} 
                              alt={article.title} 
                              loading='lazy' 
                              className='w-16 h-16 object-cover object-center rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300' 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className='text-slate-800 dark:text-slate-200 line-clamp-2 text-sm font-semibold mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug'>
                              {article.title}
                            </p>
                            <div className="flex items-center gap-2">
                              <Clock className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                              <span className='text-xs text-slate-500 dark:text-slate-400 font-medium'>
                                {formatDate(article.date || article.createdAt || '')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6 border border-blue-100 dark:border-slate-600">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">KATEGORI</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Prestasi', 'Pendidikan', 'Kerjasama', 'Pelatihan', 'Alumni', 'Kurikulum'].map((category) => (
                    <span
                      key={category}
                      className="px-3 py-1.5 bg-white/80 dark:bg-slate-600/80 backdrop-blur text-slate-700 dark:text-slate-200 rounded-full text-sm font-medium hover:bg-white dark:hover:bg-slate-600 hover:shadow-md cursor-pointer transition-all border border-white/50 dark:border-slate-500/50"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </DefaultLayout>
  )
}

export default NewsDetailPage;