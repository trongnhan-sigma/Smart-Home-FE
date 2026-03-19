import { useApp } from '../context/AppContext';
import { SensorCard } from '../components/SensorCard';
import { DeviceCard } from '../components/DeviceCard';
import { Activity, AlertTriangle, Users } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';

export function Dashboard() {
  const { sensorData, devices, alerts, activityLogs, toggleDevice, familyMembers } = useApp();
  const [historicalData, setHistoricalData] = useState<any[]>([]);

  useEffect(() => {
    // Generate mock historical data
    const data = [];
    for (let i = 30; i >= 0; i--) {
      data.push({
        time: `${i}m`,
        temperature: 25 + Math.random() * 10,
        humidity: 60 + Math.random() * 20,
        gas: 100 + Math.random() * 100,
      });
    }
    setHistoricalData(data);
  }, []);

  const getSensorStatus = (sensor: 'temperature' | 'humidity' | 'gas', value: number) => {
    if (sensor === 'temperature') {
      if (value > 35 || value < 18) return 'danger';
      if (value > 32 || value < 20) return 'warning';
    } else if (sensor === 'humidity') {
      if (value > 80 || value < 40) return 'danger';
      if (value > 75 || value < 45) return 'warning';
    } else if (sensor === 'gas') {
      if (value > 300) return 'danger';
      if (value > 250) return 'warning';
    }
    return 'normal';
  };

  const activeDevices = devices.filter(d => d.status).length;
  const recentAlerts = alerts.filter(a => a.type !== 'info').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Tổng quan hệ thống quản lý nhà thông minh</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Thời gian hiện tại</p>
          <p className="font-semibold text-gray-900">{new Date().toLocaleString('vi-VN')}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{activeDevices}/{devices.length}</span>
          </div>
          <p className="text-blue-100">Thiết bị đang hoạt động</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{familyMembers.length}</span>
          </div>
          <p className="text-green-100">Thành viên gia đình</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{recentAlerts}</span>
          </div>
          <p className="text-orange-100">Cảnh báo chưa xử lý</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-lg font-semibold">Ổn định</span>
          </div>
          <p className="text-purple-100">Kết nối MQTT</p>
          <p className="text-xs text-purple-200 mt-1">Độ trễ: ~1.2s</p>
        </div>
      </div>

      {/* Sensor Data */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Dữ liệu cảm biến</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SensorCard 
            type="temperature" 
            value={sensorData.temperature} 
            unit="°C"
            status={getSensorStatus('temperature', sensorData.temperature)}
          />
          <SensorCard 
            type="humidity" 
            value={sensorData.humidity} 
            unit="%"
            status={getSensorStatus('humidity', sensorData.humidity)}
          />
          <SensorCard 
            type="gas" 
            value={sensorData.gas} 
            unit="ppm"
            status={getSensorStatus('gas', sensorData.gas)}
          />
        </div>
      </div>

      {/* Historical Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Biểu đồ lịch sử (30 phút gần nhất)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={historicalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="temperature" stroke="#3b82f6" fill="#93c5fd" name="Nhiệt độ (°C)" />
            <Area type="monotone" dataKey="humidity" stroke="#10b981" fill="#6ee7b7" name="Độ ẩm (%)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Devices & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Thiết bị nhanh</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {devices.slice(0, 4).map(device => (
              <DeviceCard 
                key={device.id} 
                device={device} 
                onToggle={() => toggleDevice(device.id)}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Hoạt động gần đây</h2>
          <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
            {activityLogs.slice(0, 5).map(log => (
              <div key={log.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{log.action}</p>
                  <p className="text-xs text-gray-500">
                    {log.user} • {new Date(log.timestamp).toLocaleTimeString('vi-VN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
