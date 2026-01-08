
import React from 'react';
import { Message } from '../types';

interface MessageCardProps {
  message: Message;
}

const MessageCard: React.FC<MessageCardProps> = ({ message }) => {
  const date = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const day = new Date(message.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <div className="bg-white rounded-2xl p-6 mb-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase">
            {message.author.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-slate-800 leading-tight">{message.author}</h4>
            <span className="text-xs text-slate-400 font-medium">{day} at {date}</span>
          </div>
        </div>
        {message.category && (
          <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-full uppercase tracking-wider">
            {message.category}
          </span>
        )}
      </div>
      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap break-words">
        {message.content}
      </p>
      {message.sentiment && (
        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-tighter">AI Vibe:</span>
          <span className="text-xs py-1 px-2 rounded-lg bg-indigo-50 text-indigo-600 font-medium">
            {message.sentiment}
          </span>
        </div>
      )}
    </div>
  );
};

export default MessageCard;
