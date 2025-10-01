import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home, FileText, Users, BarChart3, Settings } from "lucide-react"
import HomePage from "./pages/HomePage"
import BeritaPage from "./pages/NewsPage"
import NewsDetailPage from "./pages/NewsDetailPage"
import AdminDashboard from "./pages/Admin/AdminDashboard"
import AdminNewsPage from "./pages/Admin/News/AdminNewsPage"
import AddNewsPage from "./pages/Admin/News/AddNewsPage"
import EditNewsPage from "./pages/Admin/News/EditNewsPage"
import AuthenticationPage from "./pages/AuthenticationPage"
import ProtectedRoute from "../shared/components/ProtectedRoute"

// Admin navigation links untuk sidebar
export const adminNavLinks = [
  { name: "Dashboard", href: "/admin", icon: Home },
  { name: "Berita", href: "/admin/berita", icon: FileText },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/berita" element={<BeritaPage />} />
        <Route path="/berita/:slug" element={<NewsDetailPage />} />
        <Route path="/login" element={<AuthenticationPage />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/berita" 
          element={
            <ProtectedRoute>
              <AdminNewsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/news" 
          element={
            <ProtectedRoute>
              <AdminNewsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/news/add" 
          element={
            <ProtectedRoute>
              <AddNewsPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/news/edit/:id" 
          element={
            <ProtectedRoute>
              <EditNewsPage />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default Router