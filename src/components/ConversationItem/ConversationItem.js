import React from 'react';

const ConversationItem = ({ 
  conversation, 
  isActive, 
  onClick, 
  onDelete 
}) => {
  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this conversation?')) {
      onDelete(conversation.id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return 'Today';
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return `${days} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div 
      className={`group flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-all duration-200
        ${isActive 
          ? 'bg-primary-500/20 border-l-2 border-primary-500' 
          : 'hover:bg-dark-200 border-l-2 border-transparent'
        }`}
      onClick={onClick}
    >
      <div className="flex-shrink-0 w-5 h-5 text-gray-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">
          {conversation.title || 'New Quiz Session'}
        </p>
        <p className="text-xs text-gray-500">
          {formatDate(conversation.createdAt)}
        </p>
      </div>
      
      <button 
        className="flex-shrink-0 w-7 h-7 p-1 text-gray-500 rounded-md opacity-0 group-hover:opacity-100 hover:bg-red-500/20 hover:text-red-400 transition-all"
        onClick={handleDelete}
        title="Delete conversation"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  );
};

export default ConversationItem;
