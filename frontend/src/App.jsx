import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const savedChats = localStorage.getItem('ai-agent-chats');
    if (savedChats) {
      setChats(JSON.parse(savedChats));
    }
  }, []);

  const saveChats = (newChats) => {
    setChats(newChats);
    localStorage.setItem('ai-agent-chats', JSON.stringify(newChats));
  };

  const createNewChat = () => {
    // Only create a new chat if the current chat has messages
    const currentChat = chats.find(chat => chat.id === currentChatId);
    if (currentChat && currentChat.messages.length > 0) {
      // Generate a temporary ID for the new empty chat
      // It will get a proper title when the first message is sent
      const tempId = Date.now().toString();
      setCurrentChatId(tempId); // Just set the current chat ID to indicate we're in "new chat" mode
    }
    // If no current chat or current chat has no messages, do nothing
    // The user will see the welcome screen and can start chatting
  };

  const selectChat = (chatId) => {
    setCurrentChatId(chatId);
    setSidebarOpen(false);
  };

  const deleteChat = (chatId) => {
    const newChats = chats.filter(chat => chat.id !== chatId);
    saveChats(newChats);
    if (currentChatId === chatId) {
      setCurrentChatId(newChats.length > 0 ? newChats[0].id : null);
    }
  };

  const updateChatMessages = (chatId, messages) => {
    let newChats = chats;
    let newCurrentChatId = currentChatId;

    // If this is the first message in a chat, generate a title from it
    if (messages.length === 1 && messages[0].role === 'user') {
      const firstMessage = messages[0].text;
      const title = firstMessage.length > 30 ? firstMessage.slice(0, 30) + '...' : firstMessage;

      // If this chat doesn't exist yet (new chat), create it
      const existingChat = chats.find(chat => chat.id === chatId);
      if (!existingChat) {
        const newChat = {
          id: chatId,
          title: title,
          messages: messages,
          createdAt: new Date().toISOString(),
        };
        newChats = [newChat, ...chats];
        newCurrentChatId = chatId; // Set the new chat as current
      } else {
        // Update existing chat with new title and messages
        newChats = chats.map(chat =>
          chat.id === chatId
            ? { ...chat, messages, title }
            : chat
        );
      }
    } else {
      // For subsequent messages, just update the messages
      newChats = chats.map(chat =>
        chat.id === chatId
          ? { ...chat, messages }
          : chat
      );
    }

    saveChats(newChats);
    // Update current chat ID if it changed
    if (newCurrentChatId !== currentChatId) {
      setCurrentChatId(newCurrentChatId);
    }
  };

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        currentChatId={currentChatId}
        onSelectChat={selectChat}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        currentChatMessages={chats.find(chat => chat.id === currentChatId)?.messages || []}
      />
      <div className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)}></div>
      <ChatInterface
        currentChatId={currentChatId}
        chats={chats}
        onUpdateMessages={updateChatMessages}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
    </div>
  );
}

export default App;