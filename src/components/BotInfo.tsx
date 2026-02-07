import { Bot, Circle } from 'lucide-react';

export default function BotInfo() {
  return (
    <div className="bg-[#2b5278] text-white p-4 flex items-center justify-between sticky top-0 z-10 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-2xl shadow-lg">
          🤖
        </div>
        <div>
          <div className="font-semibold text-lg flex items-center gap-2">
            Weight Loss Coach Bot
            <Bot className="w-4 h-4" />
          </div>
          <div className="text-xs text-blue-200 flex items-center gap-1">
            <Circle className="w-2 h-2 fill-green-400 text-green-400" />
            online
          </div>
        </div>
      </div>
    </div>
  );
}