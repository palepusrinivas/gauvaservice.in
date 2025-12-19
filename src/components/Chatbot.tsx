// @ts-nocheck
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! 👋 Welcome to GAUVA Mobility Services. I'm here to help you with any questions about our services, booking rides, or becoming a driver. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const quickReplies = [
    'How to book a ride?',
    'Download the app',
    'Become a driver',
    'Contact support',
    'Pricing information',
  ];

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase().trim();

    if (message.includes('book') || message.includes('ride') || message.includes('booking')) {
      return "To book a ride, simply download the GAUVA app from Play Store or App Store, create an account, enter your pickup and destination, choose your ride type (Bike, Auto, or Car), and confirm your booking. Our verified drivers will pick you up in minutes! 🚗";
    }

    if (message.includes('download') || message.includes('app')) {
      return "You can download the GAUVA app from:\n\n📱 Play Store: https://play.google.com/store/apps/details?id=com.gauva.userapp\n\n📱 App Store: Coming soon!\n\nOnce downloaded, you can start booking rides instantly!";
    }

    if (message.includes('driver') || message.includes('become') || message.includes('earn')) {
      return "Great! To become a GAUVA driver:\n\n1. Download GAUVA Driver\n2. Register with your basic details\n3. Upload required documents (License, Vehicle papers)\n4. Get verified and start earning!\n\nBenefits:\n✅ Flexible working hours\n✅ Fair earnings\n✅ Low platform charges\n✅ 24/7 support\n\nContact us at driversupport@gauvaservices.in for more details!";
    }

    if (message.includes('contact') || message.includes('support') || message.includes('help')) {
      return "We're here to help! You can reach us through:\n\n📧 Email:\n• info@gauvaservices.in\n• support@gauvaservices.in\n• driversupport@gauvaservices.in\n\n📞 Phone: +91 7095591373\n\n📍 Office: RTC Complex, Opposite Amalapuram, Dr. B. R. Ambedkar District, Andhra Pradesh – 533201\n\nWe're available 24/7!";
    }

    if (message.includes('price') || message.includes('cost') || message.includes('fare') || message.includes('pricing')) {
      return "GAUVA offers transparent and affordable pricing:\n\n💰 Payment Methods:\n• Cash\n• UPI\n• Wallet/Digital payments\n\n💵 Fare includes:\n• Driver base fare\n• Platform facilitation fee\n• Fuel adjustments\n• Tolls (if applicable)\n\n📊 You'll see the estimated fare before confirming your ride. No hidden charges!";
    }

    if (message.includes('service') || message.includes('services')) {
      return "GAUVA offers multiple services:\n\n🚴 Bike - Fast & affordable\n🛺 Auto - Comfortable local rides\n🚗 Car - Family & group travel\n🚌 School Bus Tracking - Real-time tracking\n📦 Parcel Delivery - Fast delivery\n🔄 Rentals - Hourly packages\n\nAll services are available in Amalapuram and nearby towns!";
    }

    if (message.includes('safety') || message.includes('safe')) {
      return "Safety is our top priority! 🛡️\n\n✅ Verified drivers\n✅ Real-time ride tracking\n✅ Share trip details with family\n✅ 24/7 support\n✅ In-app emergency assistance\n\nYour safety is our responsibility!";
    }

    if (message.includes('location') || message.includes('where') || message.includes('available')) {
      return "GAUVA is currently available in:\n\n📍 Amalapuram\n📍 Nearby towns and districts\n\nWe're expanding to:\n• Rajahmundry\n• Kakinada\n• And more cities soon!\n\nStay tuned for updates!";
    }

    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! 👋 How can I help you today? You can ask me about booking rides, becoming a driver, pricing, or any other questions about GAUVA!";
    }

    if (message.includes('thank') || message.includes('thanks')) {
      return "You're welcome! 😊 If you have any more questions, feel free to ask. Have a great day and safe travels with GAUVA!";
    }

    // Default response
    return "Thank you for your question! For more specific information, please contact our support team:\n\n📧 support@gauvaservices.in\n📞 +91 7095591373\n\nOr visit our Contact page for more details. Is there anything else I can help you with?";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-brand-start to-brand-end text-white rounded-full shadow-2xl hover:shadow-3xl flex items-center justify-center z-40 transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce touch-manipulation min-h-[56px] min-w-[56px]"
          aria-label="Open chat"
        >
          <MessageCircle size={24} className="sm:w-7 sm:h-7" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-4 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-96 sm:h-[600px] sm:max-h-[600px] w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] bg-white rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden border border-gray-200 animate-fade-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-start to-brand-end text-white p-3 sm:p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot size={18} className="sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg">GAUVA Support</h3>
                <p className="text-xs text-white/90 hidden sm:block">We're here to help!</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/30 active:bg-white/40 flex items-center justify-center transition-colors touch-manipulation min-h-[44px] min-w-[44px]"
              aria-label="Close chat"
            >
              <X size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 sm:gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'bot' && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-brand-start to-brand-end rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="sm:w-4 sm:h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] sm:max-w-[75%] rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-brand-start to-brand-end text-white'
                      : 'bg-white text-gray-800 shadow-sm'
                  }`}
                >
                  <p className="text-xs sm:text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                  <p className={`text-[10px] sm:text-xs mt-1 ${message.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                {message.sender === 'user' && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={14} className="sm:w-4 sm:h-4 text-gray-600" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 sm:gap-3 justify-start">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-brand-start to-brand-end rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="sm:w-4 sm:h-4 text-white" />
                </div>
                <div className="bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="text-[10px] sm:text-xs bg-white border border-gray-200 rounded-full px-2.5 py-1.5 sm:px-3 sm:py-1.5 hover:bg-brand-start/10 hover:border-brand-start active:bg-brand-start/20 transition-colors touch-manipulation min-h-[32px]"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 sm:p-4 bg-white border-t border-gray-200 flex-shrink-0">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2.5 sm:px-4 sm:py-2.5 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-start focus:border-transparent text-sm sm:text-base touch-manipulation min-h-[44px]"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-r from-brand-start to-brand-end text-white rounded-full flex items-center justify-center hover:shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation min-h-[44px] min-w-[44px]"
                aria-label="Send message"
              >
                <Send size={18} className="sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

