import React from 'react';
import { MessageSquare, Trash2, Plus, Sparkles } from 'lucide-react';

function Sidebar({ chats, currentChatId, onSelectChat, onNewChat, onDeleteChat, isOpen, onToggle, currentChatMessages = [] }) {
  // Only show chats that have messages
  const chatsWithMessages = chats.filter(chat => chat.messages && chat.messages.length > 0);

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <button
          className="new-chat-btn"
          onClick={onNewChat}
          title="Start a new conversation"
        >
          <Plus size={16} />
          New Chat
        </button>
      </div>
      <div className="chat-list">
        {chatsWithMessages.length === 0 ? (
          <div style={{
            textAlign: 'center',
            color: '#9ca3af',
            fontSize: '14px',
            padding: '20px',
            fontStyle: 'italic'
          }}>
            No conversations yet
          </div>
        ) : (
          chatsWithMessages.map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${chat.id === currentChatId ? 'active' : ''}`}
              onClick={() => onSelectChat(chat.id)}
            >
              <MessageSquare size={16} />
              <span className="chat-title">{chat.title}</span>
              <button
                className="delete-chat-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.id);
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Sidebar;