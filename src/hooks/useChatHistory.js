import { useState, useCallback } from 'react';
import { generateId } from '../utils/helpers';
import { simulateAPIResponse } from '../utils/api';

export const useChatHistory = (currentChatId) => {
  const [chats, setChats] = useState([]);
  const [currentMessages, setCurrentMessages] = useState([]);

  const createNewChat = useCallback(() => {
    const newChatId = generateId();
    const newChat = {
      id: newChatId,
      title: '',
      createdAt: Date.now(),
      messages: []
    };
    
    setChats(prev => [newChat, ...prev]);
    setCurrentMessages([]);
    return newChatId;
  }, []);

  const sendMessage = useCallback(async (chatId, content, files = []) => {
    const userMessage = {
      role: 'user',
      content,
      files: files.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type
      })),
      timestamp: Date.now()
    };

    // Add user message immediately
    setCurrentMessages(prev => [...prev, userMessage]);
    
    // Update chat in the list
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        const updatedMessages = [...chat.messages, userMessage];
        return {
          ...chat,
          messages: updatedMessages,
          title: chat.title || content.slice(0, 50) + (content.length > 50 ? '...' : '')
        };
      }
      return chat;
    }));

    try {
      // Simulate API call
      const response = await simulateAPIResponse(content, files);
      
      const assistantMessage = {
        role: 'assistant',
        content: response,
        timestamp: Date.now()
      };

      // Add assistant response
      setCurrentMessages(prev => [...prev, assistantMessage]);
      
      // Update chat in the list
      setChats(prev => prev.map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: [...chat.messages, assistantMessage]
          };
        }
        return chat;
      }));
      
    } catch (error) {
      console.error('Error getting response:', error);
      throw error;
    }
  }, []);

  const selectChat = useCallback((chatId) => {
    const chat = chats.find(c => c.id === chatId);
    if (chat) {
      setCurrentMessages(chat.messages);
    }
  }, [chats]);

  const deleteChat = useCallback((chatId) => {
    setChats(prev => prev.filter(chat => chat.id !== chatId));
  }, []);

  return {
    chats,
    currentMessages,
    createNewChat,
    sendMessage,
    deleteChat,
    selectChat
  };
};