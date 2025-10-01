import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Bell,
  User,
  LogOut,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  Settings
} from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import Sidebar from '../ui/Sidebar/Sidebar';
import { logout, getCurrentUser } from '../api/authApi';

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function AdminLayout({ children, title = "Dashboard" }: AdminLayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('admin-sidebar-collapsed');
      return saved === 'true';
    }
    return false;
  });
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [user] = useState(getCurrentUser());

  useEffect(() => {
    localStorage.setItem('admin-sidebar-collapsed', sidebarCollapsed.toString());
  }, [sidebarCollapsed]);

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if API fails
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar Component */}
      <Sidebar 
        isOpen={sidebarOpen} 
        isCollapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)} 
      />

      <div className={`content-transition ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
        <header className={`fixed top-0 right-0 left-0 ${sidebarCollapsed ? 'lg:left-16' : 'lg:left-64'} bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 z-30 header-transition h-20`}>
          <div className="flex items-center justify-between px-6 h-full">
            <div className="flex items-center gap-3">
              <button
                onClick={toggleSidebarCollapse}
                className="hidden lg:flex p-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 ease-in-out group transform hover:scale-105"
                title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="w-5 h-5 group-hover:scale-110 transition-all duration-300 ease-in-out" />
                ) : (
                  <PanelLeftClose className="w-5 h-5 group-hover:scale-110 transition-all duration-300 ease-in-out" />
                )}
              </button>

              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="border-l border-gray-200 dark:border-gray-700 pl-4 ml-1 sidebar-item">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white transition-all duration-300">{title}</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 transition-all duration-300">
                  Kelola konten dan data sekolah
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <ThemeToggle />

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="hidden md:block text-sm font-medium">
                    {user?.name || 'Admin TKR'}
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {user?.name || 'Admin TKR'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {user?.email || 'admin@smkn8jember.sch.id'}
                      </p>
                    </div>
                    <a
                      href="/admin/profile"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </a>
                    <a
                      href="/admin/settings"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </a>
                    <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content with top padding for fixed header */}
        <main className="pt-28 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
