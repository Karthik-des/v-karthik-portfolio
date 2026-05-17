import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSparkles, HiXMark } from 'react-icons/hi2';
import { useApp } from '../../context/AppContext';
import { scrollToSection } from '../../utils/scroll';

const replies = {
  default:
    "Hi! I'm Karthik's AI guide. Ask about projects, skills, or how to get in touch.",
  projects:
    'Check out AI Resume Builder, School SaaS, Fuel Ordering, and DPC Ride Sharing in the Projects section!',
  skills:
    'Karthik specializes in React, Node.js, Spring Boot, PostgreSQL, and building full-stack SaaS products.',
  contact:
    'Use the contact form or email karthikvenkatesh7258@gmail.com. Calendly is available too!',
  hire: "Karthik is available for full-stack roles and freelance projects. Let's connect!",
};

function getReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('project')) return replies.projects;
  if (m.includes('skill') || m.includes('tech')) return replies.skills;
  if (m.includes('contact') || m.includes('email') || m.includes('hire')) return replies.contact;
  if (m.includes('available') || m.includes('work')) return replies.hire;
  return replies.default;
}

export function AIAssistant() {
  const { chatOpen, setChatOpen, modalOpen } = useApp();
  const [messages, setMessages] = useState([
    { role: 'assistant', text: replies.default },
  ]);
  const [input, setInput] = useState('');

  if (modalOpen) return null;

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [
      ...m,
      { role: 'user', text: userMsg },
      { role: 'assistant', text: getReply(userMsg) },
    ]);
    setInput('');
    if (userMsg.toLowerCase().includes('project')) setTimeout(() => scrollToSection('projects'), 800);
    if (userMsg.toLowerCase().includes('contact')) setTimeout(() => scrollToSection('contact'), 800);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-24 right-6 z-[170] w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30 cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="AI assistant"
      >
        <HiSparkles className="w-6 h-6 text-white" />
      </motion.button>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            className="fixed bottom-44 right-6 z-[170] w-[340px] max-w-[calc(100vw-3rem)] glass-strong rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-2">
                <HiSparkles className="text-blue-400 w-5 h-5" />
                <span className="font-display font-semibold text-sm">AI Guide</span>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-zinc-500 hover:text-theme-heading cursor-pointer"
                aria-label="Close chat"
              >
                <HiXMark className="w-5 h-5" />
              </button>
            </div>
            <div className="h-64 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`text-sm px-3 py-2 rounded-xl max-w-[85%] ${
                    msg.role === 'user'
                      ? 'ml-auto bg-blue-500/20 text-blue-100'
                      : 'bg-white/5 text-zinc-300'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <motion.div className="p-3 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask about projects..."
                className="flex-1 bg-white/5 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500/50"
              />
              <button
                type="button"
                onClick={send}
                className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium cursor-pointer"
              >
                Send
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
