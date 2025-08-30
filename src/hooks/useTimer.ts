import { useState, useEffect, useCallback } from 'react';
import { TimerMode, TimerStatus, TimerState, TimerSettings } from '../types/timer';
import { minutesToSeconds } from '../utils/time';
import { audioManager } from '../utils/audio';

const DEFAULT_SETTINGS: TimerSettings = {
  pomodoroMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  longBreakInterval: 4,
};

export const useTimer = () => {
  const [settings, setSettings] = useState<TimerSettings>(DEFAULT_SETTINGS);
  const [timerState, setTimerState] = useState<TimerState>({
    mode: 'pomodoro',
    status: 'idle',
    timeLeft: minutesToSeconds(DEFAULT_SETTINGS.pomodoroMinutes),
    totalTime: minutesToSeconds(DEFAULT_SETTINGS.pomodoroMinutes),
    sessions: 0,
  });

  const getTimerDuration = useCallback((mode: TimerMode): number => {
    switch (mode) {
      case 'pomodoro':
        return minutesToSeconds(settings.pomodoroMinutes);
      case 'shortBreak':
        return minutesToSeconds(settings.shortBreakMinutes);
      case 'longBreak':
        return minutesToSeconds(settings.longBreakMinutes);
    }
  }, [settings]);

  const switchMode = useCallback((newMode: TimerMode) => {
    const newDuration = getTimerDuration(newMode);
    setTimerState(prev => ({
      ...prev,
      mode: newMode,
      status: 'idle',
      timeLeft: newDuration,
      totalTime: newDuration,
    }));
  }, [getTimerDuration]);

  const startTimer = useCallback(() => {
    setTimerState(prev => ({ ...prev, status: 'running' }));
  }, []);

  const pauseTimer = useCallback(() => {
    setTimerState(prev => ({ ...prev, status: 'paused' }));
  }, []);

  const resetTimer = useCallback(() => {
    const duration = getTimerDuration(timerState.mode);
    setTimerState(prev => ({
      ...prev,
      status: 'idle',
      timeLeft: duration,
      totalTime: duration,
    }));
  }, [getTimerDuration, timerState.mode]);

  const completeSession = useCallback(() => {
    audioManager.playNotification();
    
    setTimerState(prev => {
      const newSessions = prev.mode === 'pomodoro' ? prev.sessions + 1 : prev.sessions;
      let nextMode: TimerMode;
      
      if (prev.mode === 'pomodoro') {
        // After a pomodoro, decide between short or long break
        nextMode = newSessions % settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak';
      } else {
        // After any break, go back to pomodoro
        nextMode = 'pomodoro';
      }
      
      const nextDuration = getTimerDuration(nextMode);
      const autoStart = 
        (nextMode === 'pomodoro' && settings.autoStartPomodoros) ||
        (nextMode !== 'pomodoro' && settings.autoStartBreaks);
      
      return {
        mode: nextMode,
        status: autoStart ? 'running' : 'completed',
        timeLeft: nextDuration,
        totalTime: nextDuration,
        sessions: newSessions,
      };
    });
  }, [settings, getTimerDuration]);

  // Timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timerState.status === 'running' && timerState.timeLeft > 0) {
      interval = setInterval(() => {
        setTimerState(prev => {
          if (prev.timeLeft <= 1) {
            // Timer completed
            return prev;
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [timerState.status, timerState.timeLeft]);

  // Handle timer completion
  useEffect(() => {
    if (timerState.status === 'running' && timerState.timeLeft === 0) {
      completeSession();
    }
  }, [timerState.status, timerState.timeLeft, completeSession]);

  // Update timer duration when settings change
  useEffect(() => {
    if (timerState.status === 'idle') {
      const newDuration = getTimerDuration(timerState.mode);
      setTimerState(prev => ({
        ...prev,
        timeLeft: newDuration,
        totalTime: newDuration,
      }));
    }
  }, [settings, timerState.mode, timerState.status, getTimerDuration]);

  return {
    timerState,
    settings,
    setSettings,
    switchMode,
    startTimer,
    pauseTimer,
    resetTimer,
  };
};