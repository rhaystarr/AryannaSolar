import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';
import { User, Sparkles, Send, RefreshCw, HelpCircle, AlertCircle, BookmarkCheck, BrainCircuit } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  "Explain the 30% Federal Investment Tax Credit (ITC).",
  "Is double smart battery storage worth the investment?",
  "N-Type TOPCon panels vs traditional Monocrystalline panels.",
  "How does grid net metering offset nighttime electricity charges?"
];

export default function AiAdvisor() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a friendly greeting message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome-msg',
        sender: 'assistant',
        text: "Greetings! I am your intelligent **Helios AI Solar Engineering Advisor**. I can help you evaluate optimal panel options, understand smart LFP battery backup lifecycles, and explain state net metering or federal tax credits. \n\nHow can I help you design your clean energy system today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Handle autoscroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setUserInput('');

    try {
      // Build conversation history for the model
      const history = messages
        .filter(m => m.id !== 'welcome-msg') // Skip index greeting
        .map(m => ({
          role: m.sender,
          text: m.text
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history
        })
      });

      if (!res.ok) {
        throw new Error('Failed to reach AI Solar Advisor proxy');
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.text || "I apologize, solar signal interference occurred. Let me write another report for you.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);

    } catch (e: any) {
      console.error(e);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: "Hello! It appears there is some connectivity interference with the Gemini proxy, or the API keys are configuring. Please rest assured that our engineering team can review your solar profile directly! Feel free to book an assessment consultation block.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  const clearChatHistory = () => {
    setMessages([
      {
        id: 'welcome-msg',
        sender: 'assistant',
        text: "Clean chat history slate initialized! Ask me anything about regional net metering schemes, TOPCon panel warranties, or home microgrid conversions.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Human-oriented bold and bullet parse formatter for standard plain strings
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      let trimmed = line.trim();
      let isBullet = trimmed.startsWith('*') || trimmed.startsWith('-');
      let isHeader = trimmed.startsWith('###') || trimmed.startsWith('##');
      
      // Parse markdown bold flags manually `**some text**` -> `<strong>some text</strong>`
      const segments: React.ReactNode[] = [];
      let currentString = line;
      let boldRegex = /\*\*(.*?)\*\*/g;
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(line)) !== null) {
        // Text before the bold part
        segments.push(line.substring(lastIndex, match.index));
        // Bold part
        segments.push(<strong key={match.index} className="text-amber-300 font-bold">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      segments.push(line.substring(lastIndex));

      if (isHeader) {
        return (
          <h4 key={i} className="text-sm font-bold text-white mt-3 mb-1 uppercase tracking-wide border-b border-slate-900 pb-0.5">
            {segments}
          </h4>
        );
      }
      if (isBullet) {
        return (
          <li key={i} className="ml-4 list-disc text-xs text-slate-300 pl-1 leading-relaxed mt-1 list-none flex items-start gap-1.5">
            <span className="text-amber-400 select-none shrink-0">•</span>
            <span>{segments}</span>
          </li>
        );
      }
      return (
        <p key={i} className="text-xs text-slate-200 leading-relaxed mb-2.5">
          {segments}
        </p>
      );
    });
  };

  return (
    <div id="ai-advisor-container" className="bg-slate-950 border border-slate-800 rounded-2xl p-5 lg:p-6 text-slate-100 shadow-2xl flex flex-col justify-between h-[520px]">
      
      {/* Top Console header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-900 mb-4 shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
            <BrainCircuit className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block">Server-Side Intelligent Assistant</span>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-sans">
              Helios AI Site Advisor
            </h3>
          </div>
        </div>

        <button
          id="btn-clear-chat"
          onClick={clearChatHistory}
          disabled={messages.length <= 1}
          className="text-[10px] font-mono text-slate-500 hover:text-slate-300 px-2 py-1 rounded bg-slate-900 border border-slate-900/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          Reset Logs
        </button>
      </div>

      {/* Main chats window */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1.5 mb-4 custom-scrollbar">
        {messages.map((m) => {
          const isAi = m.sender === 'assistant';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              {isAi && (
                <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/30 font-mono mt-0.5 shrink-0">
                  <BrainCircuit className="h-3.5 w-3.5" />
                </div>
              )}
              
              <div className={`max-w-[82%] p-3.5 rounded-2xl border ${
                isAi 
                  ? 'bg-slate-900/60 border-slate-800/80 rounded-tl-none font-sans text-slate-200'
                  : 'bg-indigo-950/40 border-indigo-500/30 rounded-tr-none text-slate-100 text-xs'
              }`}>
                {isAi ? (
                  <div>{formatText(m.text)}</div>
                ) : (
                  <p className="leading-relaxed">{m.text}</p>
                )}
                <span className="text-[9px] text-slate-500 font-mono block text-right mt-1.5 leading-none">
                  {m.timestamp}
                </span>
              </div>

              {!isAi && (
                <div className="p-1.5 bg-indigo-500/15 text-indigo-400 rounded-full border border-indigo-500/30 mt-0.5 shrink-0">
                  <User className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/30 animate-spin shrink-0">
              <RefreshCw className="h-3.5 w-3.5" />
            </div>
            <div className="bg-slate-900/40 border border-slate-900 p-3.5 rounded-2xl rounded-tl-none flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Synthesizing topographic response...</span>
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-400"></span>
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts widget under list */}
      {messages.length === 1 && (
        <div className="shrink-0 mb-3 bg-slate-900/30 border border-slate-900 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block mb-2">Quick Evaluation Prompts</span>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((promptText, idx) => (
              <button
                key={idx}
                id={`btn-suggest-prompt-${idx}`}
                onClick={() => handleSendMessage(promptText)}
                className="text-[10.5px] bg-slate-950 hover:bg-slate-900/80 text-amber-300/95 border border-slate-800/80 hover:border-slate-700 px-2.5 py-1.5 rounded-lg text-left leading-normal font-sans transition-all flex-1 min-w-[45%]"
              >
                {promptText}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Submit form */}
      <form onSubmit={handleFormSubmit} className="flex gap-2 shrink-0">
        <input
          id="input-ai-chat"
          type="text"
          value={userInput}
          disabled={isLoading}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Ask about incentives, net metering, TOPCon silicon, etc..."
          className="flex-1 bg-slate-900 border border-slate-800 px-3.5 py-2.5 rounded-xl text-slate-100 text-xs focus:outline-none focus:border-amber-500/60 font-sans focus:ring-1 focus:ring-amber-500/20 disabled:opacity-40"
        />
        <button
          id="btn-send-ai-message"
          type="submit"
          disabled={isLoading || !userInput.trim()}
          className="px-4 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 disabled:text-slate-600 rounded-xl font-bold transition-all flex items-center justify-center shrink-0 hover:scale-103"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
