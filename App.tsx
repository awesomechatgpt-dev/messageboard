
import React, { useState, useEffect, useCallback } from 'react';
import PostForm from './components/PostForm';
import MessageCard from './components/MessageCard';
import BoardStats from './components/BoardStats';
import { Message, BoardSummary } from './types';
import { analyzePost, summarizeBoard } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [summary, setSummary] = useState<BoardSummary | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('nova_messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('nova_messages', JSON.stringify(messages));
  }, [messages]);

  // Update AI summary when messages change
  const refreshSummary = useCallback(async () => {
    if (messages.length === 0) return;
    setIsSummarizing(true);
    try {
      const newSummary = await summarizeBoard(messages);
      setSummary(newSummary);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSummarizing(false);
    }
  }, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => {
      refreshSummary();
    }, 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  const handlePost = async (author: string, content: string) => {
    setIsSubmitting(true);
    try {
      // Analyze with AI first
      const analysis = await analyzePost(content);
      
      const newMessage: Message = {
        id: crypto.randomUUID(),
        author,
        content,
        timestamp: Date.now(),
        sentiment: analysis.sentiment,
        category: analysis.category
      };

      setMessages(prev => [newMessage, ...prev]);
    } catch (err) {
      console.error("Error posting:", err);
      // Fallback post
      const fallbackMsg: Message = {
        id: crypto.randomUUID(),
        author,
        content,
        timestamp: Date.now()
      };
      setMessages(prev => [fallbackMsg, ...prev]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-xl">
              <i className="fas fa-layer-group"></i>
            </div>
            <h1 className="text-xl font-black tracking-tighter text-slate-800">
              NOVA<span className="text-blue-600">BOARD</span>
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Home</a>
            <a href="#" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">About</a>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase hidden sm:block">Status</span>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-green-600 uppercase">Live</span>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
            A place for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">everyone</span> to be heard.
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl font-medium">
            Join the conversation on our minimalist community board. Powered by AI to keep discussions organized and healthy.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Feed and Input - 8 cols */}
          <div className="lg:col-span-8">
            <PostForm onPost={handlePost} isSubmitting={isSubmitting} />
            
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <i className="fas fa-stream text-slate-400"></i>
                Latest Discussions
              </h3>
              <div className="flex gap-2">
                <button 
                  onClick={refreshSummary}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition-all"
                  title="Refresh AI insights"
                >
                  <i className={`fas fa-sync-alt ${isSummarizing ? 'fa-spin' : ''}`}></i>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="bg-white rounded-3xl p-16 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <i className="fas fa-comments text-4xl"></i>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">No messages yet</h4>
                  <p className="text-slate-500 max-w-xs">Be the first to spark a conversation on NovaBoard!</p>
                </div>
              ) : (
                messages.map(msg => (
                  <MessageCard key={msg.id} message={msg} />
                ))
              )}
            </div>
          </div>

          {/* Sidebar - 4 cols */}
          <div className="lg:col-span-4">
            <BoardStats 
              summary={summary} 
              totalMessages={messages.length} 
              isLoading={isSummarizing}
            />
            
            <div className="mt-8 p-6 bg-slate-100 rounded-2xl">
              <h4 className="text-sm font-bold text-slate-700 mb-3">Guidelines</h4>
              <ul className="text-xs text-slate-500 space-y-2">
                <li className="flex gap-2"><i className="fas fa-check text-green-500 mt-0.5"></i> Be respectful to others</li>
                <li className="flex gap-2"><i className="fas fa-check text-green-500 mt-0.5"></i> No spamming or self-promotion</li>
                <li className="flex gap-2"><i className="fas fa-check text-green-500 mt-0.5"></i> AI will categorize your posts</li>
              </ul>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 mt-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-medium">
          <div className="flex items-center gap-2">
             <i className="fas fa-layer-group opacity-50"></i>
             <span>NovaBoard &copy; 2024</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
