
import React from 'react';
import { Bot, User } from 'lucide-react';
import { Message, MessageRole } from '../types';

interface ChatBubbleProps {
  message: Message;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isBot = message.role === MessageRole.BOT;

  return (
    <div className={`flex gap-3 mb-6 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
      <div className={`
        flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
        ${isBot ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-600'}
      `}>
        {isBot ? <Bot size={18} /> : <User size={18} />}
      </div>
      
      <div className={`
        max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
        ${isBot ? 'bg-white border border-slate-100 text-slate-800' : 'bg-indigo-600 text-white'}
      `}>
        <div className="whitespace-pre-wrap">
          {message.text}
        </div>
        <div className={`text-[10px] mt-2 opacity-60 ${isBot ? 'text-slate-400' : 'text-indigo-100'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
