import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      aria-label="Offline mód"
      className="fixed bottom-3 left-3 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/95 text-white shadow-md"
    >
      <WifiOff className="h-5 w-5" strokeWidth={2.5} />
    </div>
  );
};
