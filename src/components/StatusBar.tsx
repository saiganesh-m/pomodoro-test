import React from 'react';
import { TimerStatus, TimerMode } from '../types/timer';

interface StatusBarProps {
  status: TimerStatus;
  mode: TimerMode;
  sessions: number;
}

const STATUS_MESSAGES = {
  idle: 'Ready to start',
  running: 'Stay focused!',
  paused: 'Timer paused',
  completed: 'Great work! Time for a break',
};

const MODE_MESSAGES = {
  pomodoro: STATUS_MESSAGES,
  shortBreak: {
    idle: 'Ready for a short break',
    running: 'Enjoy your break!',
    paused: 'Break paused',
    completed: 'Break complete! Back to work',
  },
  longBreak: {
    idle: 'Ready for a long break',
    running: 'Enjoy your well-deserved break!',
    paused: 'Break paused',
    completed: 'Break complete! Ready for more productivity',
  },
};

export const StatusBar: React.FC<StatusBarProps> = ({ status, mode, sessions }) => {
  const message = MODE_MESSAGES[mode][status];

  return (
    <div className="text-center">
      <div className="text-xl font-medium text-gray-800 mb-2">
        {message}
      </div>
      {status === 'completed' && (
        <div className="text-green-600 font-semibold animate-pulse">
          🎉 Session Complete!
        </div>
      )}
    </div>
  );
};