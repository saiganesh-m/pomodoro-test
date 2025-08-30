import React from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';
import { TimerStatus } from '../types/timer';

interface ControlsProps {
  status: TimerStatus;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSettingsOpen: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  status,
  onStart,
  onPause,
  onReset,
  onSettingsOpen,
}) => {
  return (
    <div className="flex items-center justify-center gap-4">
      {/* Main Control Button */}
      <button
        onClick={status === 'running' ? onPause : onStart}
        className="bg-white hover:bg-gray-50 text-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 group"
      >
        {status === 'running' ? (
          <Pause size={32} className="text-gray-700 group-hover:text-gray-900" />
        ) : (
          <Play size={32} className="text-gray-700 group-hover:text-gray-900 ml-1" />
        )}
      </button>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800 rounded-xl p-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
      >
        <RotateCcw size={24} />
      </button>

      {/* Settings Button */}
      <button
        onClick={onSettingsOpen}
        className="bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800 rounded-xl p-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
      >
        <Settings size={24} />
      </button>
    </div>
  );
};