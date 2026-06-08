import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send } from 'lucide-react';
import { findAnswer } from '@/data/chatResponses';
import './AIChatWidget.css';

interface Msg { role: 'user' | 'bot'; text: string; }

const QUICK_CHIPS = ['Gold Rate', 'Store Hours', 'Gold Scheme', 'Making Charges', 'Directions'];

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'bot', text: 'Namaste! 🙏 Welcome to New Prakash Jewellers.\n\nHow can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: 'user', text: text.trim() };
    setMsgs(p => [...p, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const answer = findAnswer(text);
      setMsgs(p => [...p, { role: 'bot', text: answer }]);
      setTyping(false);
    }, 600 + Math.random() * 600);
  };

  return (
    <>
      <button className={`chat-toggle ${open ? 'chat-toggle--open' : ''}`}
        onClick={() => setOpen(!open)} aria-label="Chat assistant">
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="chat-window"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}>
            <div className="chat-window__header">
              <Bot size={20} />
              <div>
                <strong>Jewellery Assistant</strong>
                <span>Ask about rates, schemes & more</span>
              </div>
            </div>
            <div className="chat-window__body">
              {msgs.map((m, i) => (
                <div key={i} className={`chat-msg chat-msg--${m.role}`}>
                  <div className="chat-msg__bubble">{m.text}</div>
                </div>
              ))}
              {typing && (
                <div className="chat-msg chat-msg--bot">
                  <div className="chat-msg__bubble chat-typing">
                    <span /><span /><span />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
            <div className="chat-window__chips">
              {QUICK_CHIPS.map(c => (
                <button key={c} className="chat-chip" onClick={() => send(c)}>{c}</button>
              ))}
            </div>
            <form className="chat-window__input" onSubmit={e => { e.preventDefault(); send(input); }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                placeholder="Type your question..." />
              <button type="submit" disabled={!input.trim()}><Send size={18} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
