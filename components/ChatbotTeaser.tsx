import React, { useState, useEffect } from 'react';
import { BotIcon } from './icons/FeatureIcons';

const TypingIndicator = () => (
    <div className="flex space-x-1 animate-typing-dot">
        <span className="h-1.5 w-1.5 bg-white rounded-full" style={{ animationDelay: '0s' }}></span>
        <span className="h-1.5 w-1.5 bg-white rounded-full" style={{ animationDelay: '0.2s' }}></span>
        <span className="h-1.5 w-1.5 bg-white rounded-full" style={{ animationDelay: '0.4s' }}></span>
    </div>
);

const ChatbotTeaser: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const greeting = "Hi there! I'm the KLH Campus Assistant. Ask me anything!";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < greeting.length) {
        setMessages([greeting.substring(0, i + 1)]);
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
           setMessages(prev => [...prev, "When is the next tech fest?"]);
        }, 1000);
         setTimeout(() => {
           setMessages(prev => [...prev, "Searching for 'tech fest'"]);
        }, 2500);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section id="chatbot" className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Meet Your Smart Campus Assistant</h2>
          <p className="text-lg text-gray-400 mt-4">
            Lost your ID? Need event details? Just ask our AI-powered chatbot for instant answers, 24/7.
          </p>
          <button className="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-600/40 animate-bounce-subtle">
            Try the Chatbot
          </button>
        </div>
        <div className="lg:w-1/2 w-full max-w-md perspective-container">
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-4 border border-gray-700 tilt-card">
            <div className="flex items-center border-b border-gray-700 pb-3 mb-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center mr-3">
                <BotIcon />
              </div>
              <div className="flex-grow">
                <p className="font-semibold text-white">Campus Bot</p>
                <p className="text-sm text-green-400">Online</p>
              </div>
               <div className="text-xs text-gray-500">Powered by <span className="font-semibold text-indigo-400">AI</span></div>
            </div>
            <div className="space-y-4 h-48 flex flex-col">
              {messages.length > 0 && (
                <div className="flex">
                    <div className="bg-indigo-500 text-white p-3 rounded-lg rounded-bl-none max-w-xs">
                        <p>{messages[0]}</p>
                    </div>
                </div>
              )}
               {messages.length > 1 && (
                <div className="flex justify-end">
                    <div className="bg-gray-600 text-white p-3 rounded-lg rounded-br-none max-w-xs">
                        <p>{messages[1]}</p>
                    </div>
                </div>
              )}
              {messages.length > 2 && (
                <div className="flex">
                    <div className="bg-indigo-500 text-white p-3 rounded-lg rounded-bl-none max-w-xs flex items-center">
                        <p className="mr-2">{messages[2]}</p>
                        <TypingIndicator />
                    </div>
                </div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="bg-gray-700 rounded-full p-2 flex items-center">
                <input type="text" placeholder="Type a message..." className="bg-transparent w-full text-white placeholder-gray-400 focus:outline-none px-2" />
                <button className="bg-indigo-600 p-2 rounded-full hover:bg-indigo-500 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatbotTeaser;