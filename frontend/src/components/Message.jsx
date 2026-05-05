import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Volume2, Check } from 'lucide-react';

function Message({ message }) {
  const [copiedCode, setCopiedCode] = useState(null);

  const copyToClipboard = async (text, codeId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(codeId);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const speakText = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const renderers = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');

      return !inline && match ? (
        <div className="code-block">
          <div className="code-header">
            <span className="language">{match[1]}</span>
            <button onClick={() => copyToClipboard(String(children))} className="copy-btn">
              {copiedCode ? <Check size={12} /> : <Copy size={12} />}
            </button>
          </div>
          <SyntaxHighlighter
            style={oneDark}
            language={match[1]}
            PreTag="div"
            {...props}
          >
            {String(children).replace(/\n$/, '')}
          </SyntaxHighlighter>
        </div>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
  };

  return (
    <div className={`message ${message.role}`}>
      <div className="message-content">
        {message.role === 'assistant' && (
          <button onClick={() => speakText(message.text)} className="speak-btn" title="Listen">
            <Volume2 size={14} />
          </button>
        )}
        <ReactMarkdown components={renderers}>
          {message.text}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export default Message;