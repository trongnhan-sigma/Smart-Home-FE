import { useApp } from '../context/AppContext';
import { Thermometer, Droplets, Wind, Save, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function Settings() {
  const { thresholds, devices, updateThreshold } = useApp();
  const [localThresholds, setLocalThresholds] = useState(thresholds);

  const handleThresholdChange = (sensor: string, field: 'min' | 'max', value: number) => {
    setLocalThresholds(prev => prev.map(t => 
      t.sensor === sensor ? { ...t, [field]: value } : t
    ));
  };

  const handleAutoActionChange = (sensor: string, device: string, action: boolean) => {
    setLocalThresholds(prev => prev.map(t => 
      t.sensor === sensor ? { ...t, autoAction: { device, action } } : t
    ));
  };

  const handleSave = () => {
    localThresholds.forEach(threshold => {
      updateThreshold(threshold.sensor, threshold);
    });
    toast.success('Đã lưu cài đặt thành công!');
  };

  const handleReset = () => {
    setLocalThresholds(thresholds);
    toast.info('Đã khôi phục cài đặt');
  };

  const sensorInfo = {
    temperature: {
      icon: Thermometer,
      label: 'Nhiệt độ',
      unit: '°C',
      color: 'from-red-500 to-orange-500',
    },
    humidity: {
      icon: Droplets,
      label: 'Độ ẩm',
      unit: '%',
      color: 'from-blue-500 to-cyan-500',
    },
    gas: {
      icon: Wind,
      label: 'Khí Gas',
      unit: 'ppm',
      color: 'from-purple-500 to-pink-500',
    },
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Cài đặt</h1>
        <p className="text-gray-600 mt-1">Quản lý ngưỡng cảnh báo và hành động tự động</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Save className="w-5 h-5" />
          Lưu cài đặt
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Khôi phục
        </button>
      </div>

      {/* Threshold Settings */}
      {localThresholds.map(threshold => {
        const info = sensorInfo[threshold.sensor as keyof typeof sensorInfo];
        const Icon = info.icon;

        return (
          <div key={threshold.sensor} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center text-white`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{info.label}</h2>
                <p className="text-sm text-gray-600">Cấu hình ngưỡng an toàn</p>
              </div>
            </div>

            {/* Min/Max Thresholds */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ngưỡng tối thiểu ({info.unit})
                </label>
                <input
                  type="number"
                  value={threshold.min}
                  onChange={(e) => handleThresholdChange(threshold.sensor, 'min', Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Cảnh báo khi giá trị thấp hơn ngưỡng này
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ngưỡng tối đa ({info.unit})
                </label>
                <input
                  type="number"
                  value={threshold.max}
                  onChange={(e) => handleThresholdChange(threshold.sensor, 'max', Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Cảnh báo khi giá trị cao hơn ngưỡng này
                </p>
              </div>
            </div>

            {/* Visual Range Indicator */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Vùng an toàn</span>
                <span>{threshold.min} - {threshold.max} {info.unit}</span>
              </div>
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`absolute h-full bg-gradient-to-r ${info.color}`}
                  style={{
                    left: '0%',
                    width: '100%',
                  }}
                ></div>
              </div>
            </div>

            {/* Auto Action */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Hành động tự động</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`enable-auto-${threshold.sensor}`}
                    checked={!!threshold.autoAction}
                    onChange={(e) => {
                      if (e.target.checked) {
                        handleAutoActionChange(threshold.sensor, devices[0]?.id || '', true);
                      } else {
                        setLocalThresholds(prev => prev.map(t => 
                          t.sensor === threshold.sensor ? { ...t, autoAction: undefined } : t
                        ));
                      }
                    }}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label htmlFor={`enable-auto-${threshold.sensor}`} className="text-sm font-medium text-gray-700">
                    Bật hành động tự động khi vượt ngưỡng
                  </label>
                </div>

                {threshold.autoAction && (
                  <div className="ml-7 pl-4 border-l-2 border-blue-200 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Chọn thiết bị
                      </label>
                      <select
                        value={threshold.autoAction.device}
                        onChange={(e) => handleAutoActionChange(
                          threshold.sensor,
                          e.target.value,
                          threshold.autoAction?.action || true
                        )}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {devices.map(device => (
                          <option key={device.id} value={device.id}>
                            {device.name} ({device.room})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hành động
                      </label>
                      <select
                        value={threshold.autoAction.action ? 'on' : 'off'}
                        onChange={(e) => handleAutoActionChange(
                          threshold.sensor,
                          threshold.autoAction?.device || '',
                          e.target.value === 'on'
                        )}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="on">Bật thiết bị</option>
                        <option value="off">Tắt thiết bị</option>
                      </select>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-900">
                        ℹ️ Khi {info.label.toLowerCase()} vượt ngưỡng, hệ thống sẽ tự động{' '}
                        <strong>{threshold.autoAction.action ? 'bật' : 'tắt'}</strong>{' '}
                        <strong>{devices.find(d => d.id === threshold.autoAction?.device)?.name}</strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* System Info */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-xl shadow-lg p-6">
        <h3 className="font-semibold mb-4">Thông tin hệ thống</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-slate-300">Phiên bản</p>
            <p className="font-semibold">v1.0.0</p>
          </div>
          <div>
            <p className="text-slate-300">Gateway</p>
            <p className="font-semibold">Python 3.9</p>
          </div>
          <div>
            <p className="text-slate-300">MQTT Broker</p>
            <p className="font-semibold">Mosquitto</p>
          </div>
          <div>
            <p className="text-slate-300">Chu kỳ cập nhật</p>
            <p className="font-semibold">5 giây</p>
          </div>
        </div>
      </div>

      {/* Safety Warning */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-sm">!</span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-yellow-900">Lưu ý an toàn</h4>
            <p className="text-sm text-yellow-800 mt-1">
              Đảm bảo các ngưỡng được thiết lập phù hợp với môi trường của bạn. 
              Hệ thống sẽ tự động kích hoạt cảnh báo và thiết bị khi phát hiện vượt ngưỡng.
              Kiểm tra kỹ các hành động tự động trước khi kích hoạt.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
