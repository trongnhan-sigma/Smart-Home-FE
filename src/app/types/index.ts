export interface SensorData {
  temperature: number;
  humidity: number;
  gas: number;
  timestamp: Date;
}

export interface Device {
  id: string;
  name: string;
  type: 'light' | 'fan' | 'pump';
  status: boolean;
  room: string;
}

export interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  message: string;
  timestamp: Date;
  sensor?: string;
  value?: number;
}

export interface ActivityLog {
  id: string;
  action: string;
  device?: string;
  timestamp: Date;
  user?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  imageUrl: string;
  lastSeen?: Date;
}

export interface Threshold {
  sensor: 'temperature' | 'humidity' | 'gas';
  min: number;
  max: number;
  autoAction?: {
    device: string;
    action: boolean;
  };
}
