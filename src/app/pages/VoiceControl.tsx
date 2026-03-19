import { Mic, Volume2, CheckCircle, XCircle, Loader } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export function VoiceControl() {
  const { devices, toggleDevice, addActivityLog } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [commandHistory, setCommandHistory] = useState<Array<{
    id: string;
    command: string;
    response: string;
    success: boolean;
    timestamp: Date;
  }>>([]);

  const handleVoiceCommand = async () => {
    setIsListening(true);
    setTranscript('');
    setResponse('');

    // Simulate listening (in real app, this would use Speech Recognition API)
    setTimeout(() => {
      setIsListening(false);
      setIsProcessing(true);

      // Simulate voice commands
      const commands = [
        'Bật đèn phòng khách',
        'Tắt quạt phòng ngủ',
        'Bật máy bơm nước',
        'Tắt tất cả đèn',
        'Bật quạt',
      ];
      const randomCommand = commands[Math.floor(Math.random() * commands.length)];
      setTranscript(randomCommand);

      // Process command
      setTimeout(() => {
        processCommand(randomCommand);
      }, 1000);
    }, 3000);
  };

  const processCommand = (command: string) => {
    const lowerCommand = command.toLowerCase();
    let success = false;
    let responseText = '';

    // Simple NLP to extract action and device
    if (lowerCommand.includes('bật') || lowerCommand.includes('mở')) {
      // Turn on device
      if (lowerCommand.includes('đèn')) {
        const device = devices.find(d => d.type === 'light' && lowerCommand.includes(d.room.toLowerCase()));
        if (device) {
          if (!device.status) toggleDevice(device.id);
          responseText = `Đã bật ${device.name}`;
          success = true;
        } else {
          responseText = 'Không tìm thấy đèn phù hợp';
        }
      } else if (lowerCommand.includes('quạt')) {
        const device = devices.find(d => d.type === 'fan' && lowerCommand.includes(d.room.toLowerCase()));
        if (device) {
          if (!device.status) toggleDevice(device.id);
          responseText = `Đã bật ${device.name}`;
          success = true;
        } else {
          const anyFan = devices.find(d => d.type === 'fan');
          if (anyFan) {
            if (!anyFan.status) toggleDevice(anyFan.id);
            responseText = `Đã bật ${anyFan.name}`;
            success = true;
          } else {
            responseText = 'Không tìm thấy quạt';
          }
        }
      } else if (lowerCommand.includes('máy bơm') || lowerCommand.includes('bơm nước')) {
        const device = devices.find(d => d.type === 'pump');
        if (device) {
          if (!device.status) toggleDevice(device.id);
          responseText = `Đã bật ${device.name}`;
          success = true;
        }
      }
    } else if (lowerCommand.includes('tắt')) {
      // Turn off device
      if (lowerCommand.includes('tất cả')) {
        devices.forEach(d => {
          if (d.status) toggleDevice(d.id);
        });
        responseText = 'Đã tắt tất cả thiết bị';
        success = true;
      } else if (lowerCommand.includes('đèn')) {
        const device = devices.find(d => d.type === 'light' && lowerCommand.includes(d.room.toLowerCase()));
        if (device) {
          if (device.status) toggleDevice(device.id);
          responseText = `Đã tắt ${device.name}`;
          success = true;
        } else {
          responseText = 'Không tìm thấy đèn phù hợp';
        }
      } else if (lowerCommand.includes('quạt')) {
        const device = devices.find(d => d.type === 'fan' && lowerCommand.includes(d.room.toLowerCase()));
        if (device) {
          if (device.status) toggleDevice(device.id);
          responseText = `Đã tắt ${device.name}`;
          success = true;
        } else {
          const anyFan = devices.find(d => d.type === 'fan');
          if (anyFan) {
            if (anyFan.status) toggleDevice(anyFan.id);
            responseText = `Đã tắt ${anyFan.name}`;
            success = true;
          }
        }
      }
    } else {
      responseText = 'Xin lỗi, tôi không hiểu lệnh này';
    }

    setResponse(responseText);
    setIsProcessing(false);

    // Add to history
    const newCommand = {
      id: Date.now().toString(),
      command,
      response: responseText,
      success,
      timestamp: new Date(),
    };
    setCommandHistory(prev => [newCommand, ...prev].slice(0, 10));

    // Add activity log
    if (success) {
      addActivityLog({
        action: command,
        timestamp: new Date(),
        user: 'Voice AI',
      });
      toast.success(responseText);
    } else {
      toast.error(responseText);
    }

    // Simulate Text-to-Speech
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(responseText);
      utterance.lang = 'vi-VN';
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Điều khiển giọng nói</h1>
        <p className="text-gray-600 mt-1">Sử dụng giọng nói để điều khiển thiết bị thông minh</p>
      </div>

      {/* Voice Control Interface */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8">
        <div className="flex flex-col items-center">
          {/* Microphone Button */}
          <button
            onClick={handleVoiceCommand}
            disabled={isListening || isProcessing}
            className={`
              w-32 h-32 rounded-full flex items-center justify-center transition-all
              ${isListening 
                ? 'bg-gradient-to-br from-red-500 to-pink-500 animate-pulse shadow-2xl shadow-red-300' 
                : isProcessing
                ? 'bg-gradient-to-br from-yellow-500 to-orange-500 shadow-xl shadow-yellow-300'
                : 'bg-gradient-to-br from-blue-500 to-blue-600 hover:shadow-2xl hover:shadow-blue-300'
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {isListening ? (
              <Mic className="w-16 h-16 text-white" />
            ) : isProcessing ? (
              <Loader className="w-16 h-16 text-white animate-spin" />
            ) : (
              <Mic className="w-16 h-16 text-white" />
            )}
          </button>

          {/* Status Text */}
          <div className="mt-6 text-center">
            {isListening && (
              <p className="text-lg font-semibold text-red-600">Đang lắng nghe...</p>
            )}
            {isProcessing && (
              <p className="text-lg font-semibold text-orange-600">Đang xử lý...</p>
            )}
            {!isListening && !isProcessing && (
              <p className="text-lg font-semibold text-gray-600">Nhấn để nói</p>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Ví dụ: "Bật đèn phòng khách" hoặc "Tắt quạt"
            </p>
          </div>

          {/* Transcript & Response */}
          {(transcript || response) && (
            <div className="mt-8 w-full space-y-4">
              {transcript && (
                <div className="bg-white rounded-lg shadow-md p-4">
                  <div className="flex items-start gap-3">
                    <Volume2 className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">Bạn nói:</p>
                      <p className="font-medium text-gray-900">{transcript}</p>
                    </div>
                  </div>
                </div>
              )}

              {response && (
                <div className="bg-white rounded-lg shadow-md p-4">
                  <div className="flex items-start gap-3">
                    {commandHistory[0]?.success ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">Hệ thống:</p>
                      <p className="font-medium text-gray-900">{response}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Command Examples */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Ví dụ lệnh giọng nói</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            'Bật đèn phòng khách',
            'Tắt quạt phòng ngủ',
            'Bật máy bơm nước',
            'Tắt tất cả đèn',
            'Bật đèn bếp',
            'Tắt quạt phòng khách',
          ].map((example, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Mic className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-700">{example}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Command History */}
      {commandHistory.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Lịch sử lệnh</h2>
          <div className="space-y-3">
            {commandHistory.map(cmd => (
              <div key={cmd.id} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                {cmd.success ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{cmd.command}</p>
                  <p className="text-sm text-gray-600 mt-1">{cmd.response}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {cmd.timestamp.toLocaleTimeString('vi-VN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance Info */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl shadow-lg p-6">
        <h3 className="font-semibold mb-2">Hiệu năng AI</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-blue-100">Độ chính xác NLP</p>
            <p className="text-2xl font-bold">96.5%</p>
          </div>
          <div>
            <p className="text-blue-100">Thời gian xử lý</p>
            <p className="text-2xl font-bold">~2.1s</p>
          </div>
        </div>
      </div>
    </div>
  );
}
