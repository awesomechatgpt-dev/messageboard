
import React from 'react';
import { BoardSummary } from '../types';

interface BoardStatsProps {
  summary: BoardSummary | null;
  totalMessages: number;
  isLoading: boolean;
}

const BoardStats: React.FC<BoardStatsProps> = ({ summary, totalMessages, isLoading }) => {
  return (
    <div className="sticky top-8 space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <i className="fas fa-robot text-blue-500"></i>
          AI Intelligence
        </h3>
        
        {isLoading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-full"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          </div>
        ) : summary ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Topic</p>
              <p className="text-sm font-medium text-slate-700">{summary.topic}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Community Mood</p>
              <p className="text-sm font-medium text-slate-700">{summary.mood}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Quick Insight</p>
              <p className="text-xs text-slate-600 italic leading-relaxed">
                "{summary.latestInsights}"
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Post some messages to get AI insights!</p>
        )}
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-100">
        <h3 className="text-sm font-bold opacity-80 uppercase tracking-widest mb-4">Board Activity</h3>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-black">{totalMessages}</span>
          <span className="text-sm font-medium mb-1.5 opacity-90 underline underline-offset-4 decoration-2">Messages Shared</span>
        </div>
        <p className="mt-4 text-xs opacity-70">Live community feed powered by users like you.</p>
      </div>
    </div>
  );
};

export default BoardStats;
