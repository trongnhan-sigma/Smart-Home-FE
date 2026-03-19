import { useApp } from '../context/AppContext';
import { AlertTriangle, Info, XCircle, Clock, Activity } from 'lucide-react';
import { cn } from '../components/ui/utils';

export function Alerts() {
  const { alerts, activityLogs } = useApp();

  const alertsByType = {
    danger: alerts.filter(a => a.type === 'danger'),
    warning: alerts.filter(a => a.type === 'warning'),
    info: alerts.filter(a => a.type === 'info'),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Cảnh báo & Nhật ký</h1>
        <p className="text-gray-600 mt-1">Theo dõi cảnh báo và lịch sử hoạt động hệ thống</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Tổng cảnh báo</p>
          <p className="text-2xl font-bold text-gray-900">{alerts.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Nguy hiểm</p>
          <p className="text-2xl font-bold text-red-600">{alertsByType.danger.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Cảnh báo</p>
          <p className="text-2xl font-bold text-yellow-600">{alertsByType.warning.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Thông tin</p>
          <p className="text-2xl font-bold text-blue-600">{alertsByType.info.length}</p>
        </div>
      </div>

      {/* Alerts List */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          Danh sách cảnh báo
        </h2>
        
        <div className="space-y-3">
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Info className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Không có cảnh báo nào</p>
            </div>
          ) : (
            alerts.map(alert => {
              const icons = {
                danger: XCircle,
                warning: AlertTriangle,
                info: Info,
              };
              
              const colors = {
                danger: 'bg-red-50 border-red-200 text-red-700',
                warning: 'bg-yellow-50 border-yellow-200 text-yellow-700',
                info: 'bg-blue-50 border-blue-200 text-blue-700',
              };

              const iconColors = {
                danger: 'text-red-500',
                warning: 'text-yellow-500',
                info: 'text-blue-500',
              };

              const Icon = icons[alert.type];

              return (
                <div
                  key={alert.id}
                  className={cn('border-l-4 rounded-lg p-4', colors[alert.type])}
                >
                  <div className="flex items-start gap-3">
                    <Icon className={cn('w-5 h-5 mt-1 flex-shrink-0', iconColors[alert.type])} />
                    <div className="flex-1">
                      <p className="font-medium">{alert.message}</p>
                      {alert.sensor && alert.value !== undefined && (
                        <p className="text-sm mt-1">
                          Cảm biến: {alert.sensor} • Giá trị: {alert.value.toFixed(1)}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2 text-xs opacity-75">
                        <Clock className="w-3 h-3" />
                        <span>{alert.timestamp.toLocaleString('vi-VN')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Activity Logs */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="w-6 h-6 text-blue-500" />
          Nhật ký hoạt động
        </h2>
        
        <div className="space-y-3">
          {activityLogs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Không có hoạt động nào</p>
            </div>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              
              {activityLogs.map((log, index) => (
                <div key={log.id} className="relative pl-12 pb-6 last:pb-0">
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow"></div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-medium text-gray-900">{log.action}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      {log.user && (
                        <span className="flex items-center gap-1">
                          👤 {log.user}
                        </span>
                      )}
                      {log.device && (
                        <span className="text-gray-400">•</span>
                      )}
                      {log.device && (
                        <span className="text-gray-500">ID: {log.device}</span>
                      )}
                      <span className="text-gray-400">•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {log.timestamp.toLocaleString('vi-VN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg p-6">
          <h3 className="font-semibold mb-3">Trạng thái hệ thống</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-green-100">Kết nối MQTT</span>
              <span className="font-semibold">✓ Ổn định</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-green-100">Cảm biến</span>
              <span className="font-semibold">✓ Hoạt động</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-green-100">Face AI</span>
              <span className="font-semibold">✓ Hoạt động</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-green-100">Voice AI</span>
              <span className="font-semibold">✓ Hoạt động</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
          <h3 className="font-semibold mb-3">Hiệu năng</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-blue-100">Độ trễ trung bình</span>
              <span className="font-semibold">1.2s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-blue-100">Thời gian phản hồi</span>
              <span className="font-semibold">~2.1s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-blue-100">Uptime</span>
              <span className="font-semibold">99.8%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-blue-100">Chu kỳ cảm biến</span>
              <span className="font-semibold">5s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
