import React, { createContext, useContext, useState, useEffect } from 'react';
import { SensorData, Device, Alert, ActivityLog, FamilyMember, Threshold } from '../types';

interface AppContextType {
  sensorData: SensorData;
  devices: Device[];
  alerts: Alert[];
  activityLogs: ActivityLog[];
  familyMembers: FamilyMember[];
  thresholds: Threshold[];
  toggleDevice: (deviceId: string) => void;
  addAlert: (alert: Omit<Alert, 'id'>) => void;
  addActivityLog: (log: Omit<ActivityLog, 'id'>) => void;
  updateThreshold: (sensor: string, threshold: Threshold) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [sensorData, setSensorData] = useState<SensorData>({
    temperature: 28.5,
    humidity: 65,
    gas: 150,
    timestamp: new Date(),
  });

  const [devices, setDevices] = useState<Device[]>([
    { id: 'light-1', name: 'Đèn phòng khách', type: 'light', status: false, room: 'Phòng khách' },
    { id: 'light-2', name: 'Đèn phòng ngủ', type: 'light', status: true, room: 'Phòng ngủ' },
    { id: 'light-3', name: 'Đèn bếp', type: 'light', status: false, room: 'Bếp' },
    { id: 'fan-1', name: 'Quạt phòng khách', type: 'fan', status: false, room: 'Phòng khách' },
    { id: 'fan-2', name: 'Quạt phòng ngủ', type: 'fan', status: true, room: 'Phòng ngủ' },
    { id: 'pump-1', name: 'Máy bơm nước', type: 'pump', status: false, room: 'Sân' },
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    { id: '1', type: 'warning', message: 'Nhiệt độ cao hơn ngưỡng an toàn', timestamp: new Date(Date.now() - 3600000), sensor: 'temperature', value: 36 },
    { id: '2', type: 'danger', message: 'Phát hiện người lạ tại cửa chính', timestamp: new Date(Date.now() - 7200000) },
    { id: '3', type: 'info', message: 'Hệ thống khởi động thành công', timestamp: new Date(Date.now() - 86400000) },
  ]);

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    { id: '1', action: 'Bật đèn phòng ngủ', device: 'light-2', timestamp: new Date(Date.now() - 1800000), user: 'Người dùng' },
    { id: '2', action: 'Tắt quạt phòng khách', device: 'fan-1', timestamp: new Date(Date.now() - 3600000), user: 'Voice AI' },
    { id: '3', action: 'Mở cửa', timestamp: new Date(Date.now() - 5400000), user: 'Nguyễn Văn A' },
  ]);

  const [familyMembers] = useState<FamilyMember[]>([
    { id: '1', name: 'Nguyễn Văn A', imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200', lastSeen: new Date(Date.now() - 3600000) },
    { id: '2', name: 'Trần Thị B', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', lastSeen: new Date(Date.now() - 7200000) },
    { id: '3', name: 'Lê Văn C', imageUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200', lastSeen: new Date(Date.now() - 86400000) },
  ]);

  const [thresholds, setThresholds] = useState<Threshold[]>([
    { sensor: 'temperature', min: 18, max: 35, autoAction: { device: 'fan-1', action: true } },
    { sensor: 'humidity', min: 40, max: 80 },
    { sensor: 'gas', min: 0, max: 300 },
  ]);

  // Simulate real-time sensor data updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData({
        temperature: 25 + Math.random() * 10,
        humidity: 60 + Math.random() * 20,
        gas: 100 + Math.random() * 100,
        timestamp: new Date(),
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Check thresholds
  useEffect(() => {
    thresholds.forEach(threshold => {
      let value: number | undefined;
      let exceeded = false;

      if (threshold.sensor === 'temperature') {
        value = sensorData.temperature;
        exceeded = value > threshold.max || value < threshold.min;
      } else if (threshold.sensor === 'humidity') {
        value = sensorData.humidity;
        exceeded = value > threshold.max || value < threshold.min;
      } else if (threshold.sensor === 'gas') {
        value = sensorData.gas;
        exceeded = value > threshold.max;
      }

      if (exceeded && threshold.autoAction) {
        // Auto-trigger device
        setDevices(prev => prev.map(d => 
          d.id === threshold.autoAction?.device 
            ? { ...d, status: threshold.autoAction.action }
            : d
        ));

        // Add alert
        if (value !== undefined) {
          addAlert({
            type: 'warning',
            message: `${threshold.sensor === 'temperature' ? 'Nhiệt độ' : threshold.sensor === 'humidity' ? 'Độ ẩm' : 'Nồng độ khí gas'} vượt ngưỡng (${value.toFixed(1)})`,
            timestamp: new Date(),
            sensor: threshold.sensor,
            value,
          });
        }
      }
    });
  }, [sensorData, thresholds]);

  const toggleDevice = (deviceId: string) => {
    setDevices(prev => prev.map(device => {
      if (device.id === deviceId) {
        const newStatus = !device.status;
        addActivityLog({
          action: `${newStatus ? 'Bật' : 'Tắt'} ${device.name.toLowerCase()}`,
          device: deviceId,
          timestamp: new Date(),
          user: 'Người dùng',
        });
        return { ...device, status: newStatus };
      }
      return device;
    }));
  };

  const addAlert = (alert: Omit<Alert, 'id'>) => {
    setAlerts(prev => [{ ...alert, id: Date.now().toString() }, ...prev].slice(0, 50));
  };

  const addActivityLog = (log: Omit<ActivityLog, 'id'>) => {
    setActivityLogs(prev => [{ ...log, id: Date.now().toString() }, ...prev].slice(0, 100));
  };

  const updateThreshold = (sensor: string, threshold: Threshold) => {
    setThresholds(prev => prev.map(t => t.sensor === sensor ? threshold : t));
  };

  return (
    <AppContext.Provider value={{
      sensorData,
      devices,
      alerts,
      activityLogs,
      familyMembers,
      thresholds,
      toggleDevice,
      addAlert,
      addActivityLog,
      updateThreshold,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
