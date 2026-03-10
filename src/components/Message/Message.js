import React from 'react';

const Message = ({ variant = 'info', children, onClose }) => {
  const variants = {
    error: {
      bg: 'bg-red-500/10 border-red-500/30',
      text: 'text-red-300',
      icon: 'text-red-500',
    },
    success: {
      bg: 'bg-green-500/10 border-green-500/30',
      text: 'text-green-300',
      icon: 'text-green-500',
    },
    warning: {
      bg: 'bg-yellow-500/10 border-yellow-500/30',
      text: 'text-yellow-300',
      icon: 'text-yellow-500',
    },
    info: {
      bg: 'bg-primary-500/10 border-primary-500/30',
      text: 'text-primary-300',
      icon: 'text-primary-500',
    },
  };

  const styles = variants[variant];

  return (
    <div className={`flex items-center gap-3 p-4 rounded-lg border ${styles.bg} ${styles.text} animate-fade-in mb-4`}>
      <div className={`flex-shrink-0 w-5 h-5 ${styles.icon}`}>
        {variant === 'error' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        )}
        {variant === 'success' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        )}
        {variant === 'warning' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        )}
        {variant === 'info' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        )}
      </div>
      <span className="flex-1 text-sm">{children}</span>
      {onClose && (
        <button 
          className={`flex-shrink-0 w-5 h-5 opacity-70 hover:opacity-100 transition-opacity ${styles.icon}`}
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default Message;
