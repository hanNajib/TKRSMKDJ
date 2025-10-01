import { useNavigate } from 'react-router-dom';
import type { NewsCardProps } from "./type";
import { Newspaper, Star, Calendar, User, ArrowRight, Heart, Share2 } from 'lucide-react';

interface NewsCardComponentProps extends NewsCardProps {
  isFeatured?: boolean;
}

export default function NewsCard({ 
  title, 
  content, 
  date, 
  category, 
  imageUrl, 
  author = "Admin TKR", 
  slug,
  isFeatured = false 
}: NewsCardComponentProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (slug) {
      navigate(`/berita/${slug}`);
    }
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (slug) {
      navigate(`/berita/${slug}`);
    }
  };
  return (
    <article 
      onClick={handleClick}
      className={`group h-full relative overflow-hidden rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/20 dark:border-gray-700/50 shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-300 cursor-pointer ${isFeatured ? 'lg:col-span-2 lg:row-span-2' : ''}`}
    >
      
      <div className="relative overflow-hidden aspect-[16/10]">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 dark:from-blue-500 dark:via-blue-600 dark:to-indigo-700 flex items-center justify-center">
            <Newspaper className="w-12 h-12 text-white/80" />
          </div>
        )}
        
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-full shadow-lg backdrop-blur-sm">
            {category}
          </span>
        </div>

        {isFeatured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-bold text-white bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-lg">
              <Star className="w-3 h-3" fill="currentColor" />
              UTAMA
            </span>
          </div>
        )}

      </div>

      <div className={`p-4 sm:p-6 ${isFeatured ? 'lg:p-8' : ''}`}>
        
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <time dateTime={date}>{new Date(date).toLocaleDateString('id-ID', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</time>
          </div>
          
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{author}</span>
          </div>
        </div>

        <h3 className={`font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 ${isFeatured ? 'text-lg sm:text-xl lg:text-2xl' : 'text-base sm:text-lg'}`}>
          {title}
        </h3>

        <p className={`text-gray-600 dark:text-gray-300 leading-relaxed mb-4 ${isFeatured ? 'text-sm sm:text-base' : 'text-sm'} ${isFeatured ? 'line-clamp-[12]' : 'line-clamp-3'}`}>
          {content}
        </p>

        <div className="flex items-center justify-between">
          <button 
            onClick={handleLinkClick}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200 group/btn"
          >
            <span>Baca Selengkapnya</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
          </button>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200">
              <Heart className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-gray-400 hover:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-400/5 dark:to-indigo-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
    </article>
  );
}
