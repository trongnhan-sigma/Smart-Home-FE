import { Camera, Shield, UserCheck, UserX, Lock, Unlock, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState, useEffect } from 'react';

export function Security() {
  const { familyMembers, addAlert, addActivityLog } = useApp();
  const [cameraActive, setCameraActive] = useState(true);
  const [doorLocked, setDoorLocked] = useState(true);
  const [faceDetected, setFaceDetected] = useState(false);
  const [currentPerson, setCurrentPerson] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [unknownAttempts, setUnknownAttempts] = useState(0);
  const [recognitionLogs, setRecognitionLogs] = useState<Array<{
    id: string;
    person: string;
    success: boolean;
    confidence: number;
    timestamp: Date;
    action: string;
  }>>([
    { id: '1', person: 'Nguyễn Văn A', success: true, confidence: 97.5, timestamp: new Date(Date.now() - 3600000), action: 'Mở cửa' },
    { id: '2', person: 'Trần Thị B', success: true, confidence: 95.2, timestamp: new Date(Date.now() - 7200000), action: 'Mở cửa' },
    { id: '3', person: 'Người lạ', success: false, confidence: 45.3, timestamp: new Date(Date.now() - 10800000), action: 'Từ chối' },
  ]);

  // Simulate face detection
  useEffect(() => {
    if (!cameraActive) return;

    const interval = setInterval(() => {
      // Random face detection simulation
      const shouldDetect = Math.random() > 0.7;
      setFaceDetected(shouldDetect);

      if (shouldDetect) {
        // 80% chance to recognize family member, 20% stranger
        const isKnown = Math.random() > 0.2;
        
        if (isKnown) {
          const member = familyMembers[Math.floor(Math.random() * familyMembers.length)];
          setCurrentPerson(member.name);
          const conf = 90 + Math.random() * 9; // 90-99%
          setConfidence(conf);

          // Auto unlock if confidence > 90%
          if (conf > 90 && doorLocked) {
            setTimeout(() => {
              setDoorLocked(false);
              addActivityLog({
                action: 'Mở cửa tự động',
                timestamp: new Date(),
                user: member.name,
              });

              const newLog = {
                id: Date.now().toString(),
                person: member.name,
                success: true,
                confidence: conf,
                timestamp: new Date(),
                action: 'Mở cửa',
              };
              setRecognitionLogs(prev => [newLog, ...prev].slice(0, 20));

              // Lock again after 5 seconds
              setTimeout(() => {
                setDoorLocked(true);
              }, 5000);
            }, 1000);
          }
          setUnknownAttempts(0);
        } else {
          setCurrentPerson('Người lạ');
          const conf = 30 + Math.random() * 30; // 30-60%
          setConfidence(conf);
          setUnknownAttempts(prev => prev + 1);

          // Alert if unknown person detected for too long
          if (unknownAttempts >= 2) {
            addAlert({
              type: 'danger',
              message: 'Phát hiện người lạ xuất hiện tại cửa chính quá 10 giây',
              timestamp: new Date(),
            });

            const newLog = {
              id: Date.now().toString(),
              person: 'Người lạ',
              success: false,
              confidence: conf,
              timestamp: new Date(),
              action: 'Từ chối - Cảnh báo',
            };
            setRecognitionLogs(prev => [newLog, ...prev].slice(0, 20));
          }
        }
      } else {
        setCurrentPerson(null);
        setConfidence(0);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [cameraActive, doorLocked, unknownAttempts, familyMembers, addAlert, addActivityLog]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">An ninh & Face AI</h1>
        <p className="text-gray-600 mt-1">Giám sát camera và nhận diện khuôn mặt</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <UserCheck className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{recognitionLogs.filter(l => l.success).length}</span>
          </div>
          <p className="text-green-100">Nhận diện thành công</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <UserX className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{recognitionLogs.filter(l => !l.success).length}</span>
          </div>
          <p className="text-red-100">Người lạ bị từ chối</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">92.3%</span>
          </div>
          <p className="text-blue-100">Độ chính xác AI</p>
        </div>

        <div className={`rounded-xl shadow-lg p-6 text-white ${
          doorLocked 
            ? 'bg-gradient-to-br from-gray-600 to-gray-700' 
            : 'bg-gradient-to-br from-green-500 to-green-600'
        }`}>
          <div className="flex items-center justify-between mb-2">
            {doorLocked ? <Lock className="w-8 h-8" /> : <Unlock className="w-8 h-8" />}
            <span className="text-lg font-semibold">{doorLocked ? 'Đã khóa' : 'Đã mở'}</span>
          </div>
          <p className={doorLocked ? 'text-gray-200' : 'text-green-100'}>Trạng thái cửa</p>
        </div>
      </div>

      {/* Live Camera Feed */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Camera trực tiếp - Cửa chính</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${cameraActive ? 'bg-red-500 animate-pulse' : 'bg-gray-300'}`}></div>
              <span className="text-sm text-gray-600">{cameraActive ? 'Đang quét' : 'Tạm dừng'}</span>
            </div>
            <button
              onClick={() => setCameraActive(!cameraActive)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Camera View */}
        <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg aspect-video overflow-hidden">
          {/* Simulated camera feed background */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800')] bg-cover bg-center"></div>
          </div>

          {/* Camera overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            {cameraActive && faceDetected && currentPerson ? (
              <div className="text-center">
                {/* Face detection box */}
                <div className={`relative mx-auto w-48 h-64 border-4 rounded-lg ${
                  currentPerson === 'Người lạ' ? 'border-red-500' : 'border-green-500'
                } shadow-lg`}>
                  <div className="absolute -top-8 left-0 right-0 text-center">
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      currentPerson === 'Người lạ' 
                        ? 'bg-red-500 text-white' 
                        : 'bg-green-500 text-white'
                    }`}>
                      {currentPerson}
                    </span>
                  </div>
                  <div className="absolute -bottom-8 left-0 right-0 text-center">
                    <span className="text-white text-sm font-medium bg-black bg-opacity-50 px-3 py-1 rounded-full">
                      Độ tin cậy: {confidence.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {currentPerson !== 'Người lạ' && confidence > 90 && (
                  <div className="mt-20 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold animate-pulse">
                    ✓ Đang mở cửa...
                  </div>
                )}

                {currentPerson === 'Người lạ' && (
                  <div className="mt-20 bg-red-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 justify-center">
                    <AlertTriangle className="w-5 h-5" />
                    Truy cập bị từ chối
                  </div>
                )}
              </div>
            ) : (
              <div className="text-gray-400 text-center">
                <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>{cameraActive ? 'Đang chờ phát hiện khuôn mặt...' : 'Camera tạm dừng'}</p>
              </div>
            )}
          </div>

          {/* Recording indicator */}
          {cameraActive && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-medium">REC</span>
            </div>
          )}

          {/* Timestamp */}
          <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-xs">
            {new Date().toLocaleString('vi-VN')}
          </div>
        </div>
      </div>

      {/* Family Members */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Thành viên gia đình</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {familyMembers.map(member => (
            <div key={member.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <img 
                src={member.imageUrl} 
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-green-500"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500">
                  {member.lastSeen ? `Truy cập: ${new Date(member.lastSeen).toLocaleString('vi-VN')}` : 'Chưa có dữ liệu'}
                </p>
              </div>
              <UserCheck className="w-5 h-5 text-green-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Recognition Logs */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Lịch sử nhận diện</h2>
        <div className="space-y-3">
          {recognitionLogs.map(log => (
            <div key={log.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              {log.success ? (
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-5 h-5 text-green-600" />
                </div>
              ) : (
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <UserX className="w-5 h-5 text-red-600" />
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">{log.person}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    log.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {log.confidence.toFixed(1)}%
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {log.action} • {log.timestamp.toLocaleString('vi-VN')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Performance */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl shadow-lg p-6">
        <h3 className="font-semibold mb-4">Hiệu năng Face AI</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-purple-100">Độ chính xác</p>
            <p className="text-2xl font-bold">92.3%</p>
          </div>
          <div>
            <p className="text-purple-100">FAR (False Accept)</p>
            <p className="text-2xl font-bold">0.7%</p>
          </div>
          <div>
            <p className="text-purple-100">Xử lý cục bộ</p>
            <p className="text-2xl font-bold">✓ Bật</p>
          </div>
          <div>
            <p className="text-purple-100">Thời gian phản hồi</p>
            <p className="text-2xl font-bold">~1.5s</p>
          </div>
        </div>
      </div>
    </div>
  );
}
