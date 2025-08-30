import React, { useState } from 'react';
import { Timer } from './components/Timer';
import { Controls } from './components/Controls';
import { SettingsModal } from './components/SettingsModal';
import { StatusBar } from './components/StatusBar';
import { useTimer } from './hooks/useTimer';
import { Clock } from 'lucide-react';

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const {
    timerState,
    settings,
    setSettings,
    switchMode,
    startTimer,
    pauseTimer,
    resetTimer,
  } = useTimer();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <header className="text-center py-8">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="bg-gradient-to-r from-red-400 to-orange-400 p-3 rounded-2xl shadow-lg">
            <Clock size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Pomodoro Focus
          </h1>
        </div>
        <p className="text-gray-600 text-lg">
          Boost your productivity with the Pomodoro Technique
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4">
        <div className="space-y-8">
          {/* Status Bar */}
          <StatusBar 
            status={timerState.status}
            mode={timerState.mode}
            sessions={timerState.sessions}
          />

          {/* Timer */}
          <Timer
            timerState={timerState}
            onModeSwitch={switchMode}
          />

          {/* Controls */}
          <Controls
            status={timerState.status}
            onStart={startTimer}
            onPause={pauseTimer}
            onReset={resetTimer}
            onSettingsOpen={() => setShowSettings(true)}
          />
        </div>

        {/* Productivity Tips */}
        <div className="mt-16 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              ✨ Productivity Tips
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Focus on one task during each Pomodoro session</li>
              <li>• Use breaks to step away from your workspace</li>
              <li>• Stay hydrated and stretch during breaks</li>
              <li>• Track your completed sessions to see progress</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        settings={settings}
        onClose={() => setShowSettings(false)}
        onSettingsChange={setSettings}
      />
    </div>
  );
}

export default App;