
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, RefreshCw, Trash2 } from 'lucide-react';
import Layout from './components/Layout';
import ChatBubble from './components/ChatBubble';
import { Message, MessageRole } from './types';
import { aiService } from './services/geminiService';
import { STARTER_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: MessageRole.BOT,
      text: "Hello! I'm your AI For The Newbies guide. I'm here to help you learn the fundamentals of Artificial Intelligence. What would you like to know today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (textToSubmit?: string) => {
    const finalInput = (textToSubmit || input).trim();
    if (!finalInput || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      text: finalInput,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const botMsgId = (Date.now() + 1).toString();
    const botMsg: Message = {
      id: botMsgId,
      role: MessageRole.BOT,
      text: '',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);

    let fullText = '';
    await aiService.sendMessageStream(finalInput, (chunk) => {
      fullText += chunk;
      setMessages(prev => 
        prev.map(m => m.id === botMsgId ? { ...m, text: fullText } : m)
      );
    });

    setIsLoading(false);
  };

  const clearChat = () => {
    aiService.resetChat();
    setMessages([{
      id: 'welcome-' + Date.now(),
      role: MessageRole.BOT,
      text: "Chat cleared! Ready for new AI questions. What's on your mind?",
      timestamp: new Date()
    }]);
  };

  return (
    <Layout>
      <div className="flex-1 flex flex-col h-full relative">
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8">
          <div className="max-w-3xl mx-auto">
            {messages.map(msg => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex gap-2 items-center text-slate-400 text-xs animate-pulse mb-6">
                <Sparkles className="w-4 h-4" />
                <span>AI is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-slate-200 bg-white p-4 md:p-6 sticky bottom-0">
          <div className="max-w-3xl mx-auto">
            {/* Starter Questions */}
            {messages.length < 3 && !isLoading && (
              <div className="flex flex-wrap gap-2 mb-4">
                {STARTER_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(q)}
                    className="text-xs px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 hover:border-indigo-100 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative flex items-center"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about AI..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-24 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                disabled={isLoading}
              />
              <div className="absolute right-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear Conversation"
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`
                    p-2 rounded-lg transition-all
                    ${!input.trim() || isLoading 
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200'}
                  `}
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
            <p className="mt-2 text-[10px] text-center text-slate-400">
              Only AI-related questions will be answered. Try asking "What is deep learning?"
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
