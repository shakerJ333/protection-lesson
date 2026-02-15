
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MessageCircle, X, Send, Bot, Loader2, User } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

const AiTutor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { role: 'ai', text: 'مرحباً بك! أنا مساعدك الذكي لدرس حماية البيانات. هل لديك أي استفسار حول التشفير أو النسخ الاحتياطي؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const toggleTutor = (state: boolean) => {
    playSound(SOUNDS.POP);
    setIsOpen(state);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    playSound(SOUNDS.CLICK);
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'أنت معلم خبير في أمن المعلومات لطلاب المرحلة الثانوية. أجب باختصار ووضوح وباللغة العربية الفصحى حول درس "وسائل حماية البيانات". ركز على التشفير، النسخ الاحتياطي، ضبط الصلاحيات، والمصادقة.'
        }
      });
      
      const aiText = response.text || "عذراً، لم أتمكن من معالجة طلبك حالياً.";
      playSound(SOUNDS.NOTIFICATION);
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      playSound(SOUNDS.FAIL);
      setMessages(prev => [...prev, { role: 'ai', text: "حدث خطأ أثناء الاتصال بالخادم. حاول لاحقاً." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => toggleTutor(true)}
        className="fixed bottom-6 left-6 z-50 bg-blue-600 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all md:bottom-24"
      >
        <MessageCircle size={32} />
        <span className="absolute -top-1 -right-1 bg-red-500 w-4 h-4 rounded-full border-2 border-white" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 z-50 w-[90vw] md:w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col border border-slate-200 overflow-hidden animate-fade-in md:bottom-24">
          <div className="bg-blue-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">المعلم الذكي</h4>
                <div className="flex items-center gap-1 text-[10px] opacity-70">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  متصل الآن
                </div>
              </div>
            </div>
            <button onClick={() => toggleTutor(false)} className="hover:bg-white/10 p-1 rounded">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-end">
                <div className="bg-white p-3 rounded-2xl border border-slate-100 rounded-tl-none">
                  <Loader2 className="animate-spin text-blue-600" size={18} />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب سؤالك هنا..."
              className="flex-grow bg-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              onClick={handleSend}
              className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              <Send size={20} className="rotate-180" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AiTutor;
