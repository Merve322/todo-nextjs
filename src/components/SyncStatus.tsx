'use client';

import React from 'react';
import { SyncState } from '../types/todo';
import { Wifi, WifiOff, RefreshCw, CheckCircle } from 'lucide-react';

interface SyncStatusProps {
  syncState: SyncState;
  onSync: () => void;
  isSyncing: boolean;
}

const SyncStatus: React.FC<SyncStatusProps> = ({ syncState, onSync, isSyncing }) => {
  const { isOnline, pendingSync, lastSynced } = syncState;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 mb-6 shadow-sm border">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Online/Offline Status */}
          <div className={`flex items-center gap-2 ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
            {isOnline ? <Wifi size={20} /> : <WifiOff size={20} />}
            <span className="font-medium">
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          {/* Pending Sync Count */}
          {pendingSync.length > 0 && (
            <div className="flex items-center gap-2 text-orange-600">
              <RefreshCw size={16} />
              <span className="text-sm">
                {pendingSync.length} pending sync{pendingSync.length !== 1 ? 's' : ''}
              </span>
            </div>
          )}

          {/* Last Synced */}
          {lastSynced && isOnline && pendingSync.length === 0 && (
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle size={16} />
              <span className="text-sm">
                Synced {lastSynced.toLocaleTimeString()}
              </span>
            </div>
          )}
        </div>

        {/* Sync Button */}
        {isOnline && pendingSync.length > 0 && (
          <button
            onClick={onSync}
            disabled={isSyncing}
            className={`flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium transition ${
              isSyncing 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} />
            {isSyncing ? 'Syncing...' : 'Sync Now'}
          </button>
        )}
      </div>

      {/* Offline Warning */}
      {!isOnline && (
        <div className="mt-2 text-sm text-amber-700 bg-amber-50 px-3 py-2 rounded border border-amber-200">
          🔄 You're offline. Changes will be saved locally and synced when you're back online.
        </div>
      )}
    </div>
  );
};

export default SyncStatus;