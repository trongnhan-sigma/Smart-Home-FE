import { Outlet, Link, useLocation } from 'react-router';
import { Home, Power, Mic, Shield, Bell, Settings, Menu } from 'lucide-react';
import { useState } from 'react';
import { cn } from './ui/utils';

const navItems = [
  { path: '/', label: 'Dashboard', icon: Home },
  { path: '/devices', label: 'Thiết bị', icon: Power },
  { path: '/voice', label: 'Giọng nói', icon: Mic },
  { path: '/security', label: 'An ninh', icon: Shield },
  { path: '/alerts', label: 'Cảnh báo', icon: Bell },
  { path: '/settings', label: 'Cài đặt', icon: Settings },
];

export function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full bg-white shadow-lg transition-all duration-300 z-50",
          sidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="flex items-center justify-between p-6 border-b">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                YH
              </div>
              <div>
                <h1 className="font-bold text-lg">Yolo Home</h1>
                <p className="text-xs text-gray-500">Smart Home</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all",
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {sidebarOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Hệ thống đang hoạt động</span>
            </div>
            <p className="text-xs opacity-90">Kết nối MQTT ổn định</p>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300",
          sidebarOpen ? "ml-64" : "ml-20"
        )}
      >
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
