import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import InputArea from './components/InputArea';
import { useChatHistory } from './hooks/useChatHistory';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const chatEndRef = useRef(null);
  
  const {
    chats,
    currentMessages,
    createNewChat,
    sendMessage,
    deleteChat,
    selectChat
  } = useChatHistory(currentChatId);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSendMessage = async (message, files) => {
    if (!message.trim() && files.length === 0) return;
    
    setIsLoading(true);
    try {
      let chatId = currentChatId;
      if (!chatId) {
        chatId = createNewChat();
        setCurrentChatId(chatId);
      }
      
      await sendMessage(chatId, message, files);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    const newChatId = createNewChat();
    setCurrentChatId(newChatId);
    setIsSidebarOpen(false);
  };

  const handleSelectChat = (chatId) => {
    selectChat(chatId);
    setCurrentChatId(chatId);
    setIsSidebarOpen(false);
  };

  const handleDeleteChat = (chatId) => {
    deleteChat(chatId);
    if (chatId === currentChatId) {
      setCurrentChatId(null);
    }
  };

  const themeValue = {
    isDarkMode,
    toggleTheme: () => setIsDarkMode(!isDarkMode)
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <div className={`flex h-screen overflow-hidden transition-colors duration-200 ${
        isDarkMode 
          ? 'bg-gray-900 text-gray-100' 
          : 'bg-gray-50 text-gray-900'
      }`}>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#40414f',
            color: '#ececf1',
            border: '1px solid #565869'
          }
        }}
      />
      
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        transition-all duration-300 ease-in-out h-full
        ${isSidebarOpen ? 'w-64' : 'w-0'} overflow-hidden
      `}>
        <Sidebar
          chats={chats}
          currentChatId={currentChatId}
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          onDeleteChat={handleDeleteChat}
          onClose={() => setIsSidebarOpen(false)}
          isCollapsed={!isSidebarOpen}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat area */}
        <div className="flex-1 overflow-hidden">
          <ChatArea
            messages={currentMessages}
            isLoading={isLoading}
            onToggleSidebar={handleToggleSidebar}
            chatEndRef={chatEndRef}
          />
        </div>

        {/* Input area */}
        <InputArea
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
      </div>
    </div>
    </ThemeContext.Provider>
  );
}

export default App;