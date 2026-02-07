import { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import BotInfo from './BotInfo';
import { MessageCircle } from 'lucide-react';

interface Message {
  text: string;
  sender: 'bot' | 'user';
  timestamp: string;
  buttons?: Array<{ text: string; action: string }>;
}

export default function TelegramSimulator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "👋 Welcome to Weight Loss Coach Bot!\n\nI'm here to help you achieve your weight loss goals through:\n\n🎯 Daily weight tracking\n🍎 Meal logging\n📊 Progress statistics\n💪 Personalized tips\n\nLet's get started on your journey to a healthier you!",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      buttons: [
        { text: '📊 Track My Weight', action: 'track_weight' },
        { text: '🍽️ Log a Meal', action: 'log_meal' },
        { text: '📈 View My Stats', action: 'view_stats' },
        { text: '💡 Get a Tip', action: 'get_tip' },
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [waitingFor, setWaitingFor] = useState<'none' | 'weight' | 'meal'>('none');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text: string, sender: 'bot' | 'user', buttons?: Array<{ text: string; action: string }>) => {
    const newMessage: Message = {
      text,
      sender,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      buttons,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleBotResponse = (userMessage: string) => {
    const lowerMsg = userMessage.toLowerCase().trim();

    // Handle waiting states first
    if (waitingFor === 'weight') {
      const weight = parseFloat(userMessage.trim());
      if (!isNaN(weight) && weight > 20 && weight < 500) {
        setWaitingFor('none');
        addMessage(
          `✅ Weight logged: ${weight} kg\n\n📉 That's great! Keep tracking daily for best results.\n\nWhat would you like to do next?`,
          'bot',
          [
            { text: '📊 Track My Weight', action: 'track_weight' },
            { text: '📈 View My Stats', action: 'view_stats' },
            { text: '🏠 Main Menu', action: 'start' },
          ]
        );
      } else {
        addMessage(
          "⚠️ Please enter a valid weight in kg (e.g., 75.5)",
          'bot'
        );
      }
      return;
    }

    if (waitingFor === 'meal') {
      setWaitingFor('none');
      addMessage(
        `✅ Meal logged: "${userMessage.trim()}"\n\n🍽️ Estimated: ~450 calories\n\nKeep logging your meals for accurate tracking!\n\nWhat would you like to do next?`,
        'bot',
        [
          { text: '🍽️ Log Another Meal', action: 'log_meal' },
          { text: '📈 View My Stats', action: 'view_stats' },
          { text: '🏠 Main Menu', action: 'start' },
        ]
      );
      return;
    }

    // Command handlers
    if (lowerMsg === '/start' || lowerMsg === 'start') {
      addMessage(
        "👋 Welcome back!\n\nWhat would you like to do today?",
        'bot',
        [
          { text: '📊 Track My Weight', action: 'track_weight' },
          { text: '🍽️ Log a Meal', action: 'log_meal' },
          { text: '📈 View My Stats', action: 'view_stats' },
          { text: '💡 Get a Tip', action: 'get_tip' },
        ]
      );
    } else if (lowerMsg === '/help' || lowerMsg === 'help') {
      addMessage(
        "🤖 Here's what I can help you with:\n\n📊 Track Weight - Log your daily weight\n🍽️ Log Meal - Record what you ate\n📈 View Stats - See your progress\n💡 Get Tip - Daily motivation\n\nJust click the buttons or type a command!",
        'bot',
        [
          { text: '📊 Track My Weight', action: 'track_weight' },
          { text: '🍽️ Log a Meal', action: 'log_meal' },
          { text: '📈 View My Stats', action: 'view_stats' },
        ]
      );
    } else if (lowerMsg.includes('weight') || lowerMsg.includes('track')) {
      handleButtonClick('track_weight');
    } else if (lowerMsg.includes('meal') || lowerMsg.includes('food') || lowerMsg.includes('eat')) {
      handleButtonClick('log_meal');
    } else if (lowerMsg.includes('stat') || lowerMsg.includes('progress')) {
      handleButtonClick('view_stats');
    } else if (lowerMsg.includes('tip') || lowerMsg.includes('motivation')) {
      handleButtonClick('get_tip');
    } else {
      addMessage(
        "🤔 I'm not sure I understand that command.\n\nTry typing /help to see what I can do, or use the buttons below!",
        'bot',
        [
          { text: '❓ Help', action: 'help' },
          { text: '🏠 Main Menu', action: 'start' },
        ]
      );
    }
  };

  const handleButtonClick = (action: string) => {
    // Add user's "click" as a message
    let userMessage = '';
    switch (action) {
      case 'track_weight':
        userMessage = '📊 Track My Weight';
        break;
      case 'log_meal':
        userMessage = '🍽️ Log a Meal';
        break;
      case 'view_stats':
        userMessage = '📈 View My Stats';
        break;
      case 'get_tip':
        userMessage = '💡 Get a Tip';
        break;
      case 'help':
        userMessage = '/help';
        break;
      case 'start':
        userMessage = '/start';
        break;
      default:
        userMessage = action;
    }
    addMessage(userMessage, 'user');

    // Bot response based on action
    setTimeout(() => {
      switch (action) {
        case 'track_weight':
          setWaitingFor('weight');
          addMessage(
            "⚖️ Great! Let's log your weight.\n\nPlease enter your current weight in kg (e.g., 75.5)",
            'bot'
          );
          break;
        case 'log_meal':
          setWaitingFor('meal');
          addMessage(
            "🍽️ Time to log your meal!\n\nPlease describe what you ate:\n(e.g., 'Grilled chicken with rice and vegetables')",
            'bot'
          );
          break;
        case 'view_stats':
          addMessage(
            "📊 Your Progress Summary:\n\n🎯 Starting Weight: 85 kg\n⚖️ Current Weight: 78 kg\n🔥 Weight Lost: 7 kg\n📅 Days Active: 30\n💪 Average Loss: 0.23 kg/day\n\n🌟 You're doing amazing! Keep it up!",
            'bot',
            [
              { text: '📈 Detailed Chart', action: 'detailed_chart' },
              { text: '🏠 Main Menu', action: 'start' },
            ]
          );
          break;
        case 'get_tip':
          const tips = [
            "💧 Drink at least 8 glasses of water today!",
            "🏃‍♂️ A 30-minute walk can burn 150 calories!",
            "🥗 Fill half your plate with vegetables.",
            "😴 Get 7-8 hours of sleep for better metabolism.",
            "🍎 Snack on fruits instead of processed foods.",
            "📝 Keeping a food diary increases success by 2x!",
          ];
          const randomTip = tips[Math.floor(Math.random() * tips.length)];
          addMessage(
            `💡 Daily Tip:\n\n${randomTip}\n\nYou've got this! 💪`,
            'bot',
            [
              { text: '🔄 Another Tip', action: 'get_tip' },
              { text: '🏠 Main Menu', action: 'start' },
            ]
          );
          break;
        case 'detailed_chart':
          addMessage(
            "📈 Your 30-Day Weight Chart:\n\n85kg ━━●━━━━━━━━━━━━\n83kg ━━━━●━━━━━━━━━\n81kg ━━━━━━●━━━━━━━\n79kg ━━━━━━━━●━━━━━\n78kg ━━━━━━━━━━●━━━\n\n🎯 Goal: 75 kg\n📉 Trend: Steady decline\n💯 Success Rate: 85%",
            'bot',
            [
              { text: '🏠 Main Menu', action: 'start' },
            ]
          );
          break;
        case 'help':
          addMessage(
            "🤖 Here's what I can help you with:\n\n📊 Track Weight - Log your daily weight\n🍽️ Log Meal - Record what you ate\n📈 View Stats - See your progress\n💡 Get Tip - Daily motivation\n\nJust click the buttons or type a command!",
            'bot',
            [
              { text: '📊 Track My Weight', action: 'track_weight' },
              { text: '🍽️ Log a Meal', action: 'log_meal' },
              { text: '📈 View My Stats', action: 'view_stats' },
            ]
          );
          break;
        case 'start':
          addMessage(
            "👋 Welcome back!\n\nWhat would you like to do today?",
            'bot',
            [
              { text: '📊 Track My Weight', action: 'track_weight' },
              { text: '🍽️ Log a Meal', action: 'log_meal' },
              { text: '📈 View My Stats', action: 'view_stats' },
              { text: '💡 Get a Tip', action: 'get_tip' },
            ]
          );
          break;
        default:
          addMessage(
            "Let me help you with that! Use the buttons below to navigate.",
            'bot',
            [
              { text: '🏠 Main Menu', action: 'start' },
            ]
          );
      }
    }, 500);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    addMessage(inputValue, 'user');
    const userMsg = inputValue;
    setInputValue('');

    setTimeout(() => {
      handleBotResponse(userMsg);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <BotInfo />

      <div className="flex-1 overflow-y-auto p-4 bg-[#0e1621] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        <div className="max-w-4xl mx-auto">
          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
              onButtonClick={handleButtonClick}
              isLast={index === messages.length - 1}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-[#1e2a35] border-t border-gray-700 p-4 shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-end gap-2">
          <div className="flex-1 bg-[#2b3a47] rounded-3xl px-4 py-2 flex items-center gap-2 shadow-inner">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-sm"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 ${
              inputValue.trim()
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 active:scale-95'
                : 'bg-gray-600 cursor-not-allowed'
            }`}
          >
            <MessageCircle className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}