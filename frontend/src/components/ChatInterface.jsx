import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Message from './Message';
import MessageInput from './MessageInput';
import { Menu } from 'lucide-react';

function ChatInterface({ currentChatId, chats, onUpdateMessages, onToggleSidebar }) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (currentChatId) {
      const currentChat = chats.find(chat => chat.id === currentChatId);
      setMessages(currentChat ? currentChat.messages : []);
    } else {
      setMessages([]);
    }
  }, [currentChatId, chats]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSuggestionClick = (suggestion) => {
    // This would typically set the input value, but since we don't have direct access
    // to the MessageInput component's state, we'll just trigger a message
    const suggestions = {
      advice: "Can you give me advice on improving my productivity?",
      writing: "Help me write a professional email to my boss about a project update.",
      coding: "Can you review this JavaScript code and suggest improvements?",
      data: "Explain how machine learning algorithms work in simple terms."
    };
    sendMessage(suggestions[suggestion] || suggestion);
  };

  const sendMessage = async (text, fileContent = null) => {
    // Generate a new chat ID if this is the first message
    let chatIdToUse = currentChatId;
    if (!chatIdToUse) {
      chatIdToUse = Date.now().toString();
      // Update the current chat ID (this will be handled by the parent component)
    }

    const userMessage = { role: 'user', text: fileContent ? `${text}\n\nFile content:\n${fileContent}` : text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);

    // For the first message, we need to handle chat creation
    // The updateChatMessages function will handle creating the chat if it doesn't exist
    onUpdateMessages(chatIdToUse, newMessages);

    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/chat', {
        message: userMessage.text,
      });
      const aiMessage = { role: 'assistant', text: response.data.response };
      const updatedMessages = [...newMessages, aiMessage];
      setMessages(updatedMessages);
      onUpdateMessages(chatIdToUse, updatedMessages);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        role: 'assistant',
        text: error.code === 'ECONNREFUSED'
          ? 'Unable to connect to the AI service. Please make sure the backend server is running.'
          : 'Sorry, there was an error processing your request.'
      };
      const updatedMessages = [...newMessages, errorMessage];
      setMessages(updatedMessages);
      onUpdateMessages(chatIdToUse, updatedMessages);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <button className="sidebar-toggle" onClick={onToggleSidebar}>
          <Menu size={20} />
        </button>
        <div>
          <h1>Slate</h1>
          <div className="model-info">Slate 1.0</div>
        </div>
        <div className="header-actions">
          <button className="header-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-container">
            <div className="welcome-message">
              <h2>How can I help you today?</h2>
              <div className="suggestions-grid">
                <button className="suggestion-card" onClick={() => handleSuggestionClick('advice')}>
                  <div className="suggestion-icon">💡</div>
                  <div className="suggestion-text">
                    <div className="suggestion-title">Get advice</div>
                    <div className="suggestion-desc">on any topic</div>
                  </div>
                </button>
                <button className="suggestion-card" onClick={() => handleSuggestionClick('writing')}>
                  <div className="suggestion-icon">📝</div>
                  <div className="suggestion-text">
                    <div className="suggestion-title">Help me write</div>
                    <div className="suggestion-desc">emails, essays, etc.</div>
                  </div>
                </button>
                <button className="suggestion-card" onClick={() => handleSuggestionClick('coding')}>
                  <div className="suggestion-icon">🔧</div>
                  <div className="suggestion-text">
                    <div className="suggestion-title">Code review</div>
                    <div className="suggestion-desc">and debugging</div>
                  </div>
                </button>
                <button className="suggestion-card" onClick={() => handleSuggestionClick('data')}>
                  <div className="suggestion-icon">📊</div>
                  <div className="suggestion-text">
                    <div className="suggestion-title">Analyze data</div>
                    <div className="suggestion-desc">and explain concepts</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        ) : (
          messages.map((message, index) => (
            <Message key={index} message={message} />
          ))
        )}
        {isLoading && (
          <div className="message assistant loading">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSendMessage={sendMessage} disabled={isLoading} />
    </div>
  );
}

export default ChatInterface;