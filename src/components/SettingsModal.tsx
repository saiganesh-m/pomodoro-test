import React from 'react';
import { X, Clock, Zap, Coffee } from 'lucide-react';
import { TimerSettings } from '../types/timer';
import { formatMinutes } from '../utils/time';

interface SettingsModalProps {
  isOpen: boolean;
  settings: TimerSettings;
  onClose: () => void;
  onSettingsChange: (newSettings: TimerSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  settings,
  onClose,
  onSettingsChange,
}) => {
  if (!isOpen) return null;

  const updateSetting = (key: keyof TimerSettings, value: number | boolean) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">Timer Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-200"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Timer Durations */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Clock size={20} className="text-red-500" />
              Timer Durations
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span className="text-gray-700">Pomodoro</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={settings.pomodoroMinutes}
                    onChange={(e) => updateSetting('pomodoroMinutes', parseInt(e.target.value))}
                    className="w-16 px-2 py-1 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-red-400 focus:border-transparent"
                  />
                  <span className="text-gray-600 text-sm">min</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                  <span className="text-gray-700">Short Break</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={settings.shortBreakMinutes}
                    onChange={(e) => updateSetting('shortBreakMinutes', parseInt(e.target.value))}
                    className="w-16 px-2 py-1 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                  />
                  <span className="text-gray-600 text-sm">min</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <span className="text-gray-700">Long Break</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={settings.longBreakMinutes}
                    onChange={(e) => updateSetting('longBreakMinutes', parseInt(e.target.value))}
                    className="w-16 px-2 py-1 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  />
                  <span className="text-gray-600 text-sm">min</span>
                </div>
              </div>
            </div>
          </div>

          {/* Auto-start Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Zap size={20} className="text-yellow-500" />
              Auto-start
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Auto-start breaks</span>
                <input
                  type="checkbox"
                  checked={settings.autoStartBreaks}
                  onChange={(e) => updateSetting('autoStartBreaks', e.target.checked)}
                  className="w-5 h-5 text-teal-500 border-gray-300 rounded focus:ring-teal-400"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span className="text-gray-700">Auto-start pomodoros</span>
                <input
                  type="checkbox"
                  checked={settings.autoStartPomodoros}
                  onChange={(e) => updateSetting('autoStartPomodoros', e.target.checked)}
                  className="w-5 h-5 text-red-500 border-gray-300 rounded focus:ring-red-400"
                />
              </label>
            </div>
          </div>

          {/* Long Break Interval */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Coffee size={20} className="text-blue-500" />
              Long Break Interval
            </h3>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Every</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="2"
                  max="10"
                  value={settings.longBreakInterval}
                  onChange={(e) => updateSetting('longBreakInterval', parseInt(e.target.value))}
                  className="w-16 px-2 py-1 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
                <span className="text-gray-600 text-sm">sessions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-red-400 to-orange-400 hover:from-red-500 hover:to-orange-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};