import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import logoSmk from '../../../assets/Logosmkn8jember.png';
import { adminNavLinks } from '../../../app/Router';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, isCollapsed, onClose, className = '' }) => {

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity duration-300 ease-in-out"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-800 shadow-lg z-50 transform transition-all duration-300 ease-in-out ${
          isCollapsed ? 'w-16' : 'w-64'
        } ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 ${className}`}
        style={{
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {/* Header */}
        <div className={`flex items-center h-20 px-6 border-b border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out ${
          isCollapsed ? 'justify-center' : 'justify-between'
        }`}>
          {/* Logo dan text untuk expanded state */}
          <div className={`flex items-center gap-3 transition-all duration-300 ease-in-out overflow-hidden ${
            isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
          }`}>
            <div className="w-8 h-8 flex-shrink-0">
              <img 
                src={logoSmk} 
                alt="SMKN 8 Jember Logo" 
                className="w-full h-full object-contain aspect-square transition-transform duration-200" 
              />
            </div>
            <div className={`transition-all duration-300 ease-in-out ${
              isCollapsed ? 'transform translate-x-4 opacity-0' : 'transform translate-x-0 opacity-100'
            }`}>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white whitespace-nowrap">Admin Panel</h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">TKR SMKN 8 Jember</p>
            </div>
          </div>
          
          {/* Logo untuk collapsed state */}
          <div className={`w-8 h-8 flex-shrink-0 transition-all duration-300 ease-in-out ${
            isCollapsed ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute'
          }`}>
            <img 
              src={logoSmk} 
              alt="SMKN 8 Jember Logo" 
              className="w-full h-full object-contain aspect-square"
            />
          </div>
          
          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className={`lg:hidden p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all duration-200 ${
              isCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {adminNavLinks.map((link) => {
            const Icon = link.icon;
            return (
              <div key={link.name} className="relative group">
                <Link
                  to={link.href}
                  className={`flex items-center px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-all duration-300 ease-in-out ${
                    isCollapsed ? '' : 'gap-3'
                  } hover:scale-[1.02] hover:shadow-sm`}
                  style={{
                    justifyContent: isCollapsed ? 'center' : 'flex-start',
                    transitionProperty: 'all',
                    transitionDuration: '300ms',
                    transitionDelay: '150ms', // Delay justify-center change
                    transitionTimingFunction: 'ease-in-out'
                  }}
                  onClick={onClose}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 transition-all duration-200 ease-in-out group-hover:scale-110 group-hover:text-blue-500`} />
                  
                  {/* Text dengan animasi yang lebih smooth dan delayed */}
                  <span className={`font-medium whitespace-nowrap transition-all duration-250 ease-in-out overflow-hidden ${
                    isCollapsed 
                      ? 'w-0 opacity-0 transform scale-95 translate-x-4' 
                      : 'w-auto opacity-100 transform scale-100 translate-x-0'
                  }`}
                  style={{
                    transitionDelay: isCollapsed ? '0ms' : '200ms' // Delay appearance when expanding
                  }}>
                    {link.name}
                  </span>
                </Link>
                
                {/* Tooltip for collapsed state */}
                <div className={`absolute left-full ml-3 top-1/2 transform -translate-y-1/2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg shadow-xl whitespace-nowrap pointer-events-none transition-all duration-300 ease-in-out ${
                  isCollapsed 
                    ? 'z-[9999] opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 translate-x-3 group-hover:translate-x-0' 
                    : 'z-[-1] opacity-0 scale-90 translate-x-3'
                }`}>
                  {link.name}
                  <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-gray-900 dark:border-r-gray-700"></div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className={`border-t border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out overflow-hidden ${
          isCollapsed ? 'h-0 p-0 opacity-0' : 'h-auto p-4 opacity-100'
        }`}>
          <div className={`text-center text-xs text-gray-500 dark:text-gray-400 transition-all duration-300 ease-in-out ${
            isCollapsed ? 'transform translate-y-4' : 'transform translate-y-0'
          }`}>
            <p>© 2025 TKR SMKN 8 Jember</p>
            <p>Admin Dashboard v1.0</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;