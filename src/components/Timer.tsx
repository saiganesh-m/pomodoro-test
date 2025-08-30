import React from 'react';
import { TimerState, TimerMode } from '../types/timer';
import { formatTime } from '../utils/time';
import { CircularProgress } from './CircularProgress';

interface TimerProps {
  timerState: TimerState;
  onModeSwitch: (mode: TimerMode) => void;
}

const MODE_CONFIG = {
  pomodoro: {
    label: 'Focus Time',
    color: '#FF6B6B',
    bgGradient: 'from-red-50 to-orange-50',
    description: 'Time to focus and be productive',
  },
  shortBreak: {
    label: 'Short Break',
    color: '#4ECDC4',
    bgGradient: 'from-teal-50 to-cyan-50',
    description: 'Take a quick breather',
  },
  longBreak: {
    label: 'Long Break',
    color: '#45B7D1',
    bgGradient: 'from-blue-50 to-indigo-50',
    description: 'Time for a longer rest',
  },
};

export const Timer: React.FC<TimerProps> = ({ timerState, onModeSwitch }) => {
  const currentConfig = MODE_CONFIG[timerState.mode];
  const progress = ((timerState.totalTime - timerState.timeLeft) / timerState.totalTime) * 100;

  return (
    <div className={`transition-all duration-700 bg-gradient-to-br ${currentConfig.bgGradient} rounded-3xl p-8`}>
      {/* Mode Selector */}
      <div className="flex justify-center mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
          {Object.entries(MODE_CONFIG).map(([mode, config]) => (
            <button
              key={mode}
              onClick={() => onModeSwitch(mode as TimerMode)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                timerState.mode === mode
                  ? 'bg-white text-gray-800 shadow-md transform scale-105'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timer Display */}
      <div className="flex flex-col items-center">
        <div className="relative mb-6">
          <CircularProgress
            progress={progress}
            size={280}
            strokeWidth={8}
            color={currentConfig.color}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div 
              className="text-6xl font-light text-gray-800 mb-2 transition-all duration-300"
              style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
            >
              {formatTime(timerState.timeLeft)}
            </div>
            <div className="text-lg text-gray-600 font-medium">
              {currentConfig.description}
            </div>
          </div>
        </div>

        {/* Session Counter */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl px-6 py-3 shadow-lg">
          <div className="text-sm text-gray-600 mb-1">Sessions Completed</div>
          <div className="text-2xl font-bold text-gray-800 text-center">
            {timerState.sessions}
          </div>
        </div>
      </div>
    </div>
  );
};