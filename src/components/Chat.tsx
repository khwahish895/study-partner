import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Paperclip, Smile, MoreVertical, Search, Circle } from 'lucide-react';

const CHATS = [
  { id: 1, name: 'Alex Chen', lastMsg: 'Hey, are we still on for calculus?', time: '2m ago', online: true },
  { id: 2, name: 'Sarah Miller', lastMsg: 'The React docs are great!', time: '1h ago', online: true },
  { id: 3, name: 'Study Group: AI', lastMsg: 'James: Check this paper out.', time: '3h ago', online: false },
  { id: 4, name: 'James Wilson', lastMsg: 'Thanks for the help today.', time: '1d ago', online: false },
];

export const Chat = ({ initialChatId }: { initialChatId?: number }) => {
  const [selectedChat, setSelectedChat] = useState(
    initialChatId ? CHATS.find(c => c.id === initialChatId) || CHATS[0] : CHATS[0]
  );
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<{ [key: number]: any[] }>({
    1: [
      { id: 1, text: "Hey! I was looking at the calculus problems we discussed. I think I found a better way to solve the third one.", sender: 'other' },
      { id: 2, text: "Awesome! Can you show me? I was struggling with that one for a while.", sender: 'me' }
    ],
    2: [
      { id: 1, text: "The React docs are great!", sender: 'other' }
    ],
    3: [
      { id: 1, text: "James: Check this paper out.", sender: 'other' }
    ],
    4: [
      { id: 1, text: "Thanks for the help today.", sender: 'other' }
    ]
  });

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'me'
    };

    setChatMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage]
    }));
    setMessage('');
  };

  const currentMessages = chatMessages[selectedChat.id] || [];

  return (
    <div className="container mx-auto px-6 pt-32 pb-40 h-[calc(100vh-100px)]">
      <div className="glass-card h-full flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-white/10 flex flex-col">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="Search chats..."
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:border-neon-blue/50"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {CHATS.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`w-full p-6 flex items-center gap-4 hover:bg-white/5 transition-colors text-left ${
                  selectedChat.id === chat.id ? 'bg-white/5 border-l-2 border-neon-blue' : ''
                }`}
              >
                <div className="relative">
                  <img 
                    src={`https://picsum.photos/seed/user${chat.id}/50/50`} 
                    className="w-12 h-12 rounded-2xl object-cover"
                    alt={chat.name}
                    referrerPolicy="no-referrer"
                  />
                  {chat.online && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-dark-bg" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-bold truncate">{chat.name}</h4>
                    <span className="text-[10px] text-white/40">{chat.time}</span>
                  </div>
                  <p className="text-xs text-white/40 truncate">{chat.lastMsg}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src={`https://picsum.photos/seed/user${selectedChat.id}/50/50`} 
                className="w-10 h-10 rounded-xl"
                alt={selectedChat.name}
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-bold">{selectedChat.name}</h3>
                <div className="flex items-center gap-1 text-[10px] text-green-400">
                  <Circle className="w-2 h-2 fill-current" />
                  Online
                </div>
              </div>
            </div>
            <button className="p-2 hover:bg-white/10 rounded-xl transition-colors">
              <MoreVertical className="w-5 h-5 text-white/40" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] text-white/40 uppercase tracking-widest">
                Today
              </span>
            </div>
            
            {currentMessages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 max-w-[70%] ${msg.sender === 'me' ? 'ml-auto flex-row-reverse' : ''}`}>
                {msg.sender === 'other' && (
                  <img 
                    src={`https://picsum.photos/seed/user${selectedChat.id}/40/40`} 
                    className="w-8 h-8 rounded-lg self-end"
                    alt=""
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className={`${
                  msg.sender === 'me' 
                  ? 'bg-neon-blue text-black rounded-2xl rounded-br-none' 
                  : 'glass-card rounded-bl-none'
                } p-4 text-sm font-medium`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-6 border-t border-white/10">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-4"
            >
              <button type="button" className="p-2 text-white/40 hover:text-white transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 text-sm outline-none focus:border-neon-blue/50"
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white/40 hover:text-neon-blue transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              <button 
                type="submit"
                className="p-3 bg-neon-blue text-black rounded-2xl hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
