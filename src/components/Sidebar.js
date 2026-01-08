import React from 'react';
import {
  PlusIcon,
  ChatBubbleLeftIcon,
  TrashIcon,
  XMarkIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../App';

const Sidebar = ({ 
  chats, 
  currentChatId, 
  onNewChat, 
  onSelectChat, 
  onDeleteChat, 
  onClose,
  isCollapsed
}) => {
  const { isDarkMode, toggleTheme } = useTheme();

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return 'Previous 7 Days';
    if (diffDays <= 30) return 'Previous 30 Days';
    return 'Older';
  };

  const groupChatsByDate = () => {
    const groups = {};
    chats.forEach(chat => {
      const dateKey = formatDate(chat.createdAt);
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(chat);
    });
    return groups;
  };

  const chatGroups = groupChatsByDate();

  return (
    <div className={`h-full flex flex-col transition-colors duration-200 ${
      isDarkMode 
        ? 'bg-gray-900' 
        : 'bg-white'
    } ${isCollapsed ? 'hidden lg:flex' : 'flex'}`}>
      {/* Header */}
      <div className={`p-4 transition-colors duration-200`}>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold">Test Automation</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode 
                  ? 'hover:bg-gray-800 text-gray-300' 
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? (
                <SunIcon className="w-5 h-5" />
              ) : (
                <MoonIcon className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={onClose}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isDarkMode 
                  ? 'hover:bg-gray-800 text-gray-300' 
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <button
          onClick={onNewChat}
          className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-colors ${
            isDarkMode 
              ? 'border-gray-600 hover:bg-gray-800' 
              : 'border-gray-300 hover:bg-gray-50'
          }`}
        >
          <PlusIcon className="w-5 h-5" />
          <span>New chat</span>
        </button>
      </div>

      {/* Chat history */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
        {Object.keys(chatGroups).length === 0 ? (
          <div className={`text-center mt-8 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <ChatBubbleLeftIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No conversations yet</p>
            <p className="text-sm mt-1">Start a new chat to begin</p>
          </div>
        ) : (
          Object.entries(chatGroups).map(([date, dateChats]) => (
            <div key={date} className="mb-6">
              <h3 className={`text-xs font-medium mb-3 px-2 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {date}
              </h3>
              {dateChats.map(chat => (
                <div
                  key={chat.id}
                  className={`
                    group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors
                    ${currentChatId === chat.id 
                      ? (isDarkMode ? 'bg-gray-800' : 'bg-gray-100') 
                      : (isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100')
                    }
                  `}
                  onClick={() => onSelectChat(chat.id)}
                >
                  <ChatBubbleLeftIcon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 truncate text-sm">
                    {chat.title || 'New conversation'}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-600 rounded transition-all"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;