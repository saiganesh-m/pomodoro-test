export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatMinutes = (minutes: number): string => {
  return minutes === 1 ? '1 minute' : `${minutes} minutes`;
};

export const minutesToSeconds = (minutes: number): number => {
  return minutes * 60;
};