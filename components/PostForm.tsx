
import React, { useState } from 'react';

interface PostFormProps {
  onPost: (author: string, content: string) => void;
  isSubmitting: boolean;
}

const PostForm: React.FC<PostFormProps> = ({ onPost, isSubmitting }) => {
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;
    onPost(author.trim(), content.trim());
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8 transition-all hover:shadow-md">
      <div className="mb-4">
        <label htmlFor="author" className="block text-sm font-semibold text-slate-700 mb-1">Your Name</label>
        <input
          id="author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Anonymous Otter"
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          disabled={isSubmitting}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="content" className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
          disabled={isSubmitting}
        ></textarea>
      </div>
      <button
        type="submit"
        disabled={isSubmitting || !author || !content}
        className={`w-full py-3 px-6 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
          isSubmitting || !author || !content
            ? 'bg-slate-300 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-lg shadow-blue-200'
        }`}
      >
        {isSubmitting ? (
          <>
            <i className="fas fa-spinner fa-spin"></i>
            Analyzing...
          </>
        ) : (
          <>
            <i className="fas fa-paper-plane text-sm"></i>
            Post Message
          </>
        )}
      </button>
    </form>
  );
};

export default PostForm;
