
import React from 'react';
import { ChatMessage as ChatMessageType } from '../types';
import TravelPlan from './TravelPlan';
import { UserIcon } from './icons/UserIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  const renderContent = () => {
    if (typeof message.content === 'string') {
      // Basic markdown for lists
      const parts = message.content.split('\n');
      return (
        <div>
          {parts.map((part, index) => {
            if (part.trim().startsWith('* ') || part.trim().startsWith('- ') || /^\d+\./.test(part.trim())) {
              return <p key={index} className="ml-4">{part}</p>;
            }
            return <p key={index}>{part || <br />}</p>;
          })}
        </div>
      );
    }
    return <TravelPlan data={message.content} />;
  };

  return (
    <div className={`flex items-start gap-4 ${isModel ? '' : 'flex-row-reverse'}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isModel ? 'bg-blue-500' : 'bg-slate-400'}`}>
        {isModel ? <SparklesIcon className="w-6 h-6 text-white" /> : <UserIcon className="w-6 h-6 text-white" />}
      </div>
      <div
        className={`max-w-2xl rounded-lg px-4 py-3 shadow ${
          isModel ? 'bg-white text-slate-700' : 'bg-blue-500 text-white'
        }`}
      >
        <div className="prose prose-sm max-w-none">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
