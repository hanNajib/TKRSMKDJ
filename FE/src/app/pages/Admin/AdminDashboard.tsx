import AdminLayout from "../../../shared/Layouts/AdminLayout";
import { 
  Activity} from "lucide-react";

const AdminDashboard = () => {

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-6">
        
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Selamat Datang, Admin TKR!</h2>
              <p className="text-blue-100">
                Kelola website TKR SMKN 8 Jember dengan mudah dan efisien
              </p>
            </div>
            <div className="hidden md:block">
              <Activity className="w-16 h-16 text-blue-200" />
            </div>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
