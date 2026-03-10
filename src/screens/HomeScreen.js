import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/userAuthSlice';
import {
  loadConversations,
  createConversation,
  selectConversation,
  sendMessage,
  deleteConversation,
  clearActiveConversation,
} from '../redux/slices/conversationsSlice';
import ConversationItem from '../components/ConversationItem';
import EmptyState from '../components/EmptyState';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.userAuth);
  const { conversations, activeConversation, score, questionsAnswered, currentQuestion } = useSelector(
    (state) => state.conversations
  );
  
  const [inputMessage, setInputMessage] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  // Load conversations on mount
  useEffect(() => {
    if (userInfo?.id) {
      dispatch(loadConversations(userInfo.id));
    }
  }, [dispatch, userInfo]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages]);

  const handleStartQuiz = () => {
    dispatch(createConversation({ userId: userInfo.id }));
  };

  const handleSelectConversation = (id) => {
    dispatch(selectConversation(id));
  };

  const handleDeleteConversation = (id) => {
    dispatch(deleteConversation({ conversationId: id, userId: userInfo.id }));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeConversation) return;

    dispatch(sendMessage({
      content: inputMessage.trim(),
      userId: userInfo.id,
    }));
    setInputMessage('');
  };

  const handleLogout = () => {
    dispatch(clearActiveConversation());
    dispatch(logout());
  };

  return (
    <div className="h-screen flex bg-dark-300">
      {/* Sidebar */}
      <aside 
        className={`${sidebarOpen ? 'w-72' : 'w-0'} flex-shrink-0 bg-dark-200 border-r border-gray-800 flex flex-col transition-all duration-300 overflow-hidden`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-800">
          <button
            onClick={handleStartQuiz}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-dark-100 hover:bg-dark-100/80 border border-gray-700 rounded-lg text-white font-medium transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Quiz
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {conversations.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-8">
              No quiz sessions yet
            </p>
          ) : (
            conversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isActive={activeConversation?.id === conversation.id}
                onClick={() => handleSelectConversation(conversation.id)}
                onDelete={handleDeleteConversation}
              />
            ))
          )}
        </div>

        {/* User Info */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
              {userInfo?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{userInfo?.username}</p>
              <p className="text-xs text-gray-500 truncate">{userInfo?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              title="Logout"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 border-b border-gray-800 bg-dark-200">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 text-gray-400 hover:text-white hover:bg-dark-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-white">
              {activeConversation ? activeConversation.title : '90s Music Trivia Quiz'}
            </h1>
          </div>
          
          {activeConversation && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full">
                <span className="text-green-400 text-sm font-medium">Score: {score}/{questionsAnswered}</span>
              </div>
            </div>
          )}
        </header>

        {/* Chat Area */}
        {!activeConversation ? (
          <EmptyState onStartQuiz={handleStartQuiz} />
        ) : (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Initial Question */}
              {activeConversation.messages.length === 0 && currentQuestion && (
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-primary-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">🎵</span>
                  </div>
                  <div className="flex-1 max-w-3xl">
                    <div className="bg-dark-100 rounded-2xl rounded-tl-none p-4 text-gray-200">
                      <p className="font-medium text-primary-400 mb-2">🎤 Quiz Master</p>
                      <p>Welcome to the 90s Music Trivia Quiz! I'll ask you questions about 90s music, and you'll answer them. Let's see how well you know your 90s hits!</p>
                      <p className="mt-3 font-medium">🎵 First Question:</p>
                      <p className="mt-1">{currentQuestion.question}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Chat Messages */}
              {activeConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                      message.role === 'user'
                        ? 'bg-primary-500'
                        : 'bg-gradient-to-br from-primary-500 to-pink-500'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <span className="text-white text-sm font-bold">
                        {userInfo?.username?.[0]?.toUpperCase() || 'U'}
                      </span>
                    ) : (
                      <span className="text-white text-sm">🎵</span>
                    )}
                  </div>
                  <div className={`flex-1 max-w-3xl ${message.role === 'user' ? 'flex justify-end' : ''}`}>
                    <div
                      className={`rounded-2xl p-4 ${
                        message.role === 'user'
                          ? 'bg-primary-500 text-white rounded-tr-none'
                          : 'bg-dark-100 text-gray-200 rounded-tl-none'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <p className="font-medium text-primary-400 mb-2">🎤 Quiz Master</p>
                      )}
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-800 bg-dark-200">
              <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex gap-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your answer..."
                  className="flex-1 px-4 py-3 bg-dark-100 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="px-6 py-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors flex items-center gap-2"
                >
                  <span>Send</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default HomeScreen;
