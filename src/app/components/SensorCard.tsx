import { Thermometer, Droplets, Wind } from 'lucide-react';
import { cn } from './ui/utils';

interface SensorCardProps {
  type: 'temperature' | 'humidity' | 'gas';
  value: number;
  status?: 'normal' | 'warning' | 'danger';
  unit: string;
}

export function SensorCard({ type, value, status = 'normal', unit }: SensorCardProps) {
  const icons = {
    temperature: Thermometer,
    humidity: Droplets,
    gas: Wind,
  };

  const labels = {
    temperature: 'Nhiệt độ',
    humidity: 'Độ ẩm',
    gas: 'Khí Gas',
  };

  const colors = {
    normal: 'from-blue-500 to-blue-600',
    warning: 'from-yellow-500 to-orange-500',
    danger: 'from-red-500 to-red-600',
  };

  const Icon = icons[type];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "w-12 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center text-white",
          colors[status]
        )}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={cn(
          "px-3 py-1 rounded-full text-xs font-medium",
          status === 'normal' && "bg-green-100 text-green-700",
          status === 'warning' && "bg-yellow-100 text-yellow-700",
          status === 'danger' && "bg-red-100 text-red-700"
        )}>
          {status === 'normal' ? 'Bình thường' : status === 'warning' ? 'Cảnh báo' : 'Nguy hiểm'}
        </div>
      </div>
      
      <h3 className="text-gray-600 text-sm font-medium mb-2">{labels[type]}</h3>
      
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gray-900">
          {value.toFixed(1)}
        </span>
        <span className="text-gray-500">{unit}</span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Cập nhật: vài giây trước</span>
      </div>
    </div>
  );
}
