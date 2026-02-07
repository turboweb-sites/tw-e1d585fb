import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: {
    text: string;
    sender: 'bot' | 'user';
    timestamp: string;
    buttons?: Array<{ text: string; action: string }>;
  };
  onButtonClick: (action: string) => void;
  isLast: boolean;
}

export default function ChatMessage({ message, onButtonClick, isLast }: ChatMessageProps) {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex gap-2 mb-4 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}
      
      <div className={`max-w-[75%] ${isBot ? '' : 'flex flex-col items-end'}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 shadow-md ${
            isBot
              ? 'bg-white text-gray-800 rounded-tl-none'
              : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-tr-none'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.text}</p>
        </div>
        
        {message.buttons && message.buttons.length > 0 && (
          <div className="mt-2 flex flex-col gap-1.5 w-full">
            {message.buttons.map((button, idx) => (
              <button
                key={idx}
                onClick={() => onButtonClick(button.action)}
                className="bg-white hover:bg-gray-50 text-blue-600 font-medium py-2.5 px-4 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md text-sm border border-gray-200 active:scale-95"
              >
                {button.text}
              </button>
            ))}
          </div>
        )}
        
        <div className={`text-[10px] mt-1 ${isBot ? 'text-gray-500' : 'text-gray-400'}`}>
          {message.timestamp}
        </div>
      </div>

      {!isBot && (
        <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
}