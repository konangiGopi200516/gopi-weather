import React, { useState } from 'react';

interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: Date;
  displayName: string;
}

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onHistoryItemClick: (query: string) => void;
}

const SearchHistory: React.FC<SearchHistoryProps> = ({ history, onHistoryItemClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Show only first 3 items when collapsed, show all when expanded
  const displayHistory = isExpanded ? history : history.slice(0, 3);
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      // Show day name for searches older than 24 hours
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (date.toDateString() === yesterday.toDateString()) {
        return `Yesterday ${date.toLocaleTimeString('en-US', { 
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })}`;
      } else {
        return date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });
      }
    }
  };

  const formatFullTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-xl overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400/50"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="text-xl font-semibold text-white">
                Search History (24 hours)
              </h3>
              <p className="text-blue-200/70 text-sm">
                {history.length} search{history.length !== 1 ? 'es' : ''} in the last 24 hours
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {history.length > 3 && (
              <div className="text-right">
                <div className="text-white text-sm font-medium">
                  {isExpanded ? 'Show less' : `See All (${history.length})`}
                </div>
                <div className="text-blue-200/70 text-xs">
                  {isExpanded ? 'Showing all' : `Showing first 3`}
                </div>
              </div>
            )}
            <svg 
              className={`w-5 h-5 text-blue-200/70 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>
      
      {isExpanded && (
        <div className="border-t border-white/20 p-6">
          {history.length === 0 ? (
            <p className="text-white/60 text-center py-8">No search history yet</p>
          ) : (
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">Recent Searches</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                {displayHistory.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onHistoryItemClick(item.query)}
                    className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="text-white font-medium text-sm">{item.displayName}</span>
                      </div>
                      <span className="text-blue-200/70 text-xs">{formatTime(item.timestamp)}</span>
                    </div>
                    <div className="text-blue-200/60 text-xs">{item.query}</div>
                    <div className="text-blue-200/60 text-xs mt-1">{formatFullTime(item.timestamp)}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="text-blue-200/70">Total Searches</div>
                    <div className="text-white font-semibold">{history.length}</div>
                  </div>
                  <div>
                    <div className="text-blue-200/70">Time Range</div>
                    <div className="text-white font-semibold">24 hours</div>
                  </div>
                  <div>
                    <div className="text-blue-200/70">Latest Search</div>
                    <div className="text-white font-semibold">
                      {history.length > 0 ? formatTime(history[0].timestamp) : 'N/A'}
                    </div>
                  </div>
                  <div>
                    <div className="text-blue-200/70">Status</div>
                    <div className="text-white font-semibold">
                      {history.length > 3 ? `${history.length} items` : 'All shown'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchHistory;
