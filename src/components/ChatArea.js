import React from 'react';
import {
  Bars3Icon,
  UserIcon,
  CpuChipIcon,
  DocumentIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../App';

const ChatArea = ({ messages, isLoading, onToggleSidebar, chatEndRef }) => {
  const { isDarkMode } = useTheme();
  const TypingIndicator = () => (
    <div className="flex items-center gap-2 p-4">
      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
        <CpuChipIcon className="w-5 h-5 text-white" />
      </div>
      <div className="flex gap-1">
        <div className="typing-animation"></div>
        <div className="typing-animation"></div>
        <div className="typing-animation"></div>
      </div>
    </div>
  );

  const MessageBubble = ({ message, isUser }) => (
    <div className={`flex gap-4 p-4 transition-colors duration-200 ${
      isUser 
        ? (isDarkMode ? 'bg-gray-900' : 'bg-gray-50') 
        : (isDarkMode ? 'bg-gray-800' : 'bg-white')
    }`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-blue-600' : 'bg-green-600'
      }`}>
        {isUser ? (
          <UserIcon className="w-5 h-5 text-white" />
        ) : (
          <CpuChipIcon className="w-5 h-5 text-white" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="prose prose-invert max-w-none">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        
        {message.files && message.files.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.files.map((file, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600' 
                    : 'bg-gray-100 border-gray-300'
                }`}
              >
                <DocumentIcon className="w-4 h-4" />
                <span className="text-sm truncate max-w-32">{file.name}</span>
                <span className={`text-xs ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {(file.size / 1024).toFixed(1)}KB
                </span>
              </div>
            ))}
          </div>
        )}
        
        <div className={`text-xs mt-2 ${
          isDarkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );

  const EmptyState = () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CpuChipIcon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">How can I help with Test Automation?</h2>
        <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
          Start a conversation about test automation, frameworks, best practices, or upload test files for analysis.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          {[
            "Explain Selenium WebDriver",
            "Create test automation framework",
            "Best practices for API testing", 
            "Debug test failures"
          ].map((suggestion, index) => (
            <div
              key={index}
              className={`p-3 border rounded-lg transition-colors cursor-pointer text-sm ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-600 hover:bg-gray-700' 
                  : 'bg-white border-gray-300 hover:bg-gray-50'
              }`}
            >
              {suggestion}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`flex items-center gap-3 p-4 transition-colors duration-200 ${
        isDarkMode 
          ? 'bg-gray-900' 
          : 'bg-gray-50'
      }`}>
        <button
          onClick={onToggleSidebar}
          className={`p-2 rounded-lg transition-colors ${
            isDarkMode 
              ? 'hover:bg-gray-800 text-gray-300' 
              : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <Bars3Icon className="w-5 h-5" />
        </button>
        <h1 className="font-semibold">Test Automation Assistant</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <div>
            {messages.map((message, index) => (
              <MessageBubble
                key={index}
                message={message}
                isUser={message.role === 'user'}
              />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatArea;