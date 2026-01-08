// Simulated API responses for demo purposes
const responses = [
  "I understand your question. Let me help you with that.",
  "That's an interesting point. Here's what I think about it:",
  "Based on your input, I can provide the following information:",
  "Great question! Let me break this down for you:",
  "I'd be happy to help you with that. Here's my response:",
  "Thank you for sharing that. Here's my analysis:",
  "That's a thoughtful question. Let me explain:",
  "I can definitely help you with this. Here's what you need to know:",
];

const detailedResponses = {
  code: "Here's a sample code solution:\n\n```javascript\nfunction example() {\n  console.log('Hello, World!');\n  return true;\n}\n```\n\nThis code demonstrates the basic structure you're looking for.",
  
  explain: "Let me explain this concept step by step:\n\n1. First, we need to understand the fundamentals\n2. Then, we can explore the practical applications\n3. Finally, we'll look at some real-world examples\n\nThis approach will give you a comprehensive understanding of the topic.",
  
  help: "I'm here to help! Based on your question, here are some suggestions:\n\n• Consider breaking down the problem into smaller parts\n• Look for existing solutions or patterns\n• Test your approach with simple examples first\n• Don't hesitate to ask for clarification if needed",
  
  default: "Thank you for your message. I've processed your input and here's my response. If you have any files attached, I can see them and will consider them in my analysis. Feel free to ask follow-up questions or request more specific information."
};

export const simulateAPIResponse = async (message, files = []) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  const lowerMessage = message.toLowerCase();
  
  // Check for specific keywords to provide relevant responses
  if (lowerMessage.includes('code') || lowerMessage.includes('function') || lowerMessage.includes('javascript')) {
    return detailedResponses.code;
  }
  
  if (lowerMessage.includes('explain') || lowerMessage.includes('how') || lowerMessage.includes('what')) {
    return detailedResponses.explain;
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('assist') || lowerMessage.includes('support')) {
    return detailedResponses.help;
  }
  
  // File-specific responses
  if (files.length > 0) {
    const fileTypes = files.map(f => f.type).join(', ');
    return `I can see you've attached ${files.length} file(s) of type(s): ${fileTypes}. ${detailedResponses.default}`;
  }
  
  // Random response for general messages
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  return `${randomResponse}\n\n${detailedResponses.default}`;
};

// Replace this with your actual API integration
export const sendMessageToAPI = async (message, files, chatHistory) => {
  // This is where you would integrate with your actual backend API
  // Example:
  /*
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      files,
      chatHistory
    })
  });
  
  if (!response.ok) {
    throw new Error('Failed to send message');
  }
  
  return await response.json();
  */
  
  // For now, use the simulation
  return simulateAPIResponse(message, files);
};