import React, { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import {
  PaperAirplaneIcon,
  PaperClipIcon,
  XMarkIcon,
  DocumentTextIcon,
  PhotoIcon,
  DocumentIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../App';

const InputArea = ({ onSendMessage, isLoading }) => {
  const { isDarkMode } = useTheme();
  const [message, setMessage] = useState('');
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [showFileOptions, setShowFileOptions] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const fileTypes = [
    { name: 'Images', icon: PhotoIcon, accept: '.jpg,.jpeg,.png,.gif,.webp,.svg' },
    { name: 'Files', icon: DocumentIcon, accept: '.txt,.csv,.json,.pdf,.doc,.docx' },
    { name: 'Deep Research', icon: MagnifyingGlassIcon, accept: '.py,.js,.jsx,.ts,.tsx,.java,.cpp,.c' },
    { name: 'Data Analysis', icon: DocumentTextIcon, accept: '.csv,.json,.xlsx,.xml,.sql' }
  ];

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = [
    'text/plain',
    'text/csv',
    'application/json',
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp'
  ];

  const handleFileTypeSelect = (fileType) => {
    const input = fileInputRef.current;
    if (input) {
      input.accept = fileType.accept;
      input.click();
    }
    setShowFileOptions(false);
  };

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    
    const validFiles = files.filter(file => {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`File "${file.name}" is too large. Maximum size is 10MB.`);
        return false;
      }
      
      if (!ALLOWED_TYPES.includes(file.type)) {
        toast.error(`File type "${file.type}" is not supported.`);
        return false;
      }
      
      return true;
    });

    if (attachedFiles.length + validFiles.length > 5) {
      toast.error('Maximum 5 files allowed per message.');
      return;
    }

    setAttachedFiles(prev => [...prev, ...validFiles]);
    event.target.value = '';
  };

  const removeFile = (index) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!message.trim() && attachedFiles.length === 0) {
      toast.error('Please enter a message or attach a file.');
      return;
    }

    if (isLoading) return;

    try {
      await onSendMessage(message, attachedFiles);
      setMessage('');
      setAttachedFiles([]);
      textareaRef.current?.focus();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  };

  React.useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  return (
    <div className={`p-4 transition-colors duration-200 ${
      isDarkMode 
        ? 'bg-gray-900' 
        : 'bg-gray-50'
    }`}>
      <div className="max-w-4xl mx-auto">
        {/* Attached files */}
        {attachedFiles.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {attachedFiles.map((file, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-600' 
                    : 'bg-white border-gray-300'
                }`}
              >
                <PaperClipIcon className="w-4 h-4" />
                <span className="text-sm truncate max-w-32">{file.name}</span>
                <span className={`text-xs ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {(file.size / 1024).toFixed(1)}KB
                </span>
                <button
                  onClick={() => removeFile(index)}
                  className="p-1 hover:bg-red-600 rounded transition-colors"
                >
                  <XMarkIcon className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input form */}
        <form onSubmit={handleSubmit} className="relative">
          <div className={`flex items-end gap-2 border rounded-xl p-3 transition-colors ${
            isDarkMode 
              ? 'bg-gray-800 border-gray-600' 
              : 'bg-white border-gray-300'
          }`}>
            {/* File attachment with options */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFileOptions(!showFileOptions)}
                disabled={isLoading}
                className={`p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  isDarkMode 
                    ? 'hover:bg-gray-700 text-gray-300' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                title="Attach files"
              >
                <PaperClipIcon className="w-5 h-5" />
              </button>
              
              {showFileOptions && (
                <div className={`absolute bottom-full left-0 mb-2 w-40 rounded-xl shadow-xl border ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-600' 
                    : 'bg-white border-gray-200'
                }`}>
                  {fileTypes.map((fileType, index) => {
                    const IconComponent = fileType.icon;
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleFileTypeSelect(fileType)}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-left transition-colors text-sm ${
                          isDarkMode 
                            ? 'hover:bg-gray-700 text-gray-200' 
                            : 'hover:bg-gray-50 text-gray-700'
                        } ${index === 0 ? 'rounded-t-xl' : ''} ${index === fileTypes.length - 1 ? 'rounded-b-xl' : ''}`}
                      >
                        <IconComponent className="w-4 h-4" />
                        <span>{fileType.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Text input */}
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Test Automation Assistant..."
              disabled={isLoading}
              className={`flex-1 bg-transparent border-none outline-none resize-none min-h-[24px] max-h-[200px] disabled:opacity-50 ${
                isDarkMode 
                  ? 'text-gray-100 placeholder-gray-400' 
                  : 'text-gray-900 placeholder-gray-500'
              }`}
              rows={1}
            />

            {/* Send button */}
            <button
              type="submit"
              disabled={isLoading || (!message.trim() && attachedFiles.length === 0)}
              className="p-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
              title="Send message"
            >
              <PaperAirplaneIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </form>

        {/* Footer text */}
        <p className={`text-xs text-center mt-3 ${
          isDarkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          Test Automation Assistant can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

export default InputArea;