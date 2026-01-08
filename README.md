# Test Automation Assistant

A stunning, production-grade Test Automation assistant built with React.js and Tailwind CSS. Features a responsive design, dark/light mode toggle, file attachments, chat history, and proper error handling.

## Features

- 🎨 **Stunning UI** - Modern interface with dark/light theme toggle
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🌙 **Theme Toggle** - Switch between dark and light modes
- 📁 **File Attachments** - Support for multiple file types with drag & drop
- 💬 **Smart Chat History** - Organized by Today, Yesterday, Previous 7 Days, Previous 30 Days, and Older
- 🔔 **Toast Notifications** - Proper error handling and user feedback
- ⚡ **Fast & Smooth** - Optimized performance with smooth animations
- 🎯 **Production Ready** - Clean code structure and best practices
- 🤖 **Test Automation Focus** - Specialized for test automation discussions

## Chat History Organization

- **Today** - Conversations from today
- **Yesterday** - Conversations from yesterday  
- **Previous 7 Days** - Conversations from the last week
- **Previous 30 Days** - Conversations from the last month
- **Older** - All conversations older than 30 days

## Theme Support

- **Dark Mode** - Default dark theme for comfortable viewing
- **Light Mode** - Clean light theme option
- **Theme Toggle** - Easy switching with sun/moon icon in sidebar
- **Persistent Preferences** - Theme choice remembered across sessions

## Tech Stack

- **React.js** (JavaScript/JSX)
- **Tailwind CSS** - For styling and responsive design
- **Heroicons** - Beautiful SVG icons
- **React Hot Toast** - Toast notifications
- **Custom Hooks** - For state management

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## File Structure

```
src/
├── components/
│   ├── Sidebar.js          # Chat history sidebar with theme toggle
│   ├── ChatArea.js         # Main chat interface
│   └── InputArea.js        # Message input with file upload
├── hooks/
│   └── useChatHistory.js   # Chat state management
├── utils/
│   ├── helpers.js          # Utility functions
│   └── api.js             # API integration (simulated)
├── App.js                 # Main app component with theme context
├── index.js              # React entry point
└── index.css             # Global styles with theme support

```

## API Integration

The app currently uses simulated responses. To integrate with your backend:

1. Update `src/utils/api.js`
2. Replace `simulateAPIResponse` with actual API calls
3. Handle authentication and error states

## Supported File Types

- Text files (.txt, .csv, .json)
- Images (.jpg, .jpeg, .png, .gif, .webp)
- Documents (.pdf)

## Customization

- **Colors**: Edit `tailwind.config.js` for theme customization
- **Icons**: Replace Heroicons with your preferred icon library
- **Layout**: Modify components for different layouts
- **API**: Update `api.js` for your backend integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.