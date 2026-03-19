import { Lightbulb, Fan, Droplet, Power } from 'lucide-react';
import { cn } from './ui/utils';
import { Device } from '../types';

interface DeviceCardProps {
  device: Device;
  onToggle: () => void;
}

export function DeviceCard({ device, onToggle }: DeviceCardProps) {
  const icons = {
    light: Lightbulb,
    fan: Fan,
    pump: Droplet,
  };

  const Icon = icons[device.type];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "w-14 h-14 rounded-xl flex items-center justify-center transition-all",
          device.status 
            ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-200" 
            : "bg-gray-100 text-gray-400"
        )}>
          <Icon className="w-7 h-7" />
        </div>
        
        <button
          onClick={onToggle}
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-all",
            device.status
              ? "bg-green-100 text-green-600 hover:bg-green-200"
              : "bg-gray-100 text-gray-400 hover:bg-gray-200"
          )}
        >
          <Power className="w-5 h-5" />
        </button>
      </div>

      <h3 className="font-semibold text-gray-900 mb-1">{device.name}</h3>
      <p className="text-sm text-gray-500 mb-3">{device.room}</p>

      <div className="flex items-center justify-between pt-3 border-t">
        <span className="text-sm text-gray-600">Trạng thái</span>
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-2 h-2 rounded-full",
            device.status ? "bg-green-500 animate-pulse" : "bg-gray-300"
          )}></div>
          <span className={cn(
            "text-sm font-medium",
            device.status ? "text-green-600" : "text-gray-500"
          )}>
            {device.status ? 'Đang bật' : 'Đã tắt'}
          </span>
        </div>
      </div>
    </div>
  );
}
