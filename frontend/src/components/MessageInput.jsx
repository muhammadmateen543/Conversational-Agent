import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Mic, MicOff, Paperclip, FileText } from 'lucide-react';

function MessageInput({ onSendMessage, disabled }) {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-resize textarea with hidden scrollbar
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = 200;

      // Always set to max height and enable scrolling
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
      textareaRef.current.style.overflowY = 'auto';
    }
  }, [input]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input.trim() || file) {
      let fileContent = null;
      if (file) {
        try {
          const formData = new FormData();
          formData.append('file', file);
          const response = await axios.post('http://localhost:3001/api/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
          fileContent = response.data.content;
        } catch (error) {
          console.error('Error uploading file:', error);
          alert('Error uploading file. Please try again.');
          setFile(null);
          return;
        }
      }
      await onSendMessage(input, fileContent);
      setInput('');
      setFile(null);
    }
  };

  const startRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => {
      setIsRecording(true);
    };

    recognitionRef.current.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => prev + transcript);
    };

    recognitionRef.current.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current.start();
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      {file && (
        <div className="file-preview">
          <FileText size={16} />
          <span>{file.name}</span>
          <span>({file.size} bytes)</span>
          <button type="button" onClick={() => setFile(null)}>×</button>
        </div>
      )}
      <div className="input-container">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Slate..."
          disabled={disabled}
          rows={1}
          style={{
            resize: 'none',
            minHeight: '20px',
            maxHeight: '200px'
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              if (input.trim() || file) {
                // Submit the form
                e.target.form.requestSubmit();
              }
            }
          }}
        />
        <div className="input-buttons">
          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            className="file-btn"
            disabled={disabled}
            title="Attach file"
          >
            <Paperclip size={18} />
          </button>
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            className={`voice-btn ${isRecording ? 'recording' : ''}`}
            disabled={disabled}
            title={isRecording ? 'Stop recording' : 'Start voice input'}
          >
            {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          <button
            type="submit"
            className="send-btn"
            disabled={disabled || (!input.trim() && !file)}
            title="Send message"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileSelect}
        accept=".txt,.md,.js,.py,.html,.css,.json"
      />
    </form>
  );
}

export default MessageInput;