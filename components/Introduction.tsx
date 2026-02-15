
import React, { useState } from 'react';
import { SCENARIOS } from '../constants';
import { Info, MessageSquare } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

const Introduction: React.FC = () => {
  const [selections, setSelections] = useState<Record<number, number>>({});

  const handleSelect = (scenarioId: number, index: number) => {
    playSound(SOUNDS.SELECT);
    if (selections[scenarioId] === undefined) {
      setTimeout(() => playSound(SOUNDS.NOTIFICATION), 150);
    }
    setSelections(prev => ({ ...prev, [scenarioId]: index }));
  };

  return (
    <div className="animate-fade-in space-y-8 text-right">
      <div className="bg-orange-900/30 border-r-4 border-orange-500 p-6 rounded-l-2xl">
        <h2 className="text-2xl font-bold text-orange-200 mb-2 underline decoration-orange-500/50 underline-offset-8">نشاط: ماذا أفعل لو؟</h2>
        <p className="text-orange-100 opacity-80">تخيل نفسك في السيناريوهات التالية المستمدة من مواقف حقيقية. فكر بعمق قبل اختيار التصرف الصحيح.</p>
      </div>

      <div className="space-y-12">
        {SCENARIOS.map((scenario) => (
          <div key={scenario.id} className="glass-card p-8 rounded-3xl shadow-xl border border-white/10">
            <h3 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-3">
              <span className="bg-orange-500/20 text-orange-400 w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 font-black">
                {scenario.id}
              </span>
              {scenario.text}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scenario.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(scenario.id, idx)}
                  className={`p-4 rounded-xl text-right border-2 transition-all ${
                    selections[scenario.id] === idx 
                      ? 'border-blue-500 bg-blue-600/20 text-blue-300 shadow-glow' 
                      : 'border-white/5 hover:border-white/20 bg-white/5 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selections[scenario.id] === idx ? 'border-blue-500' : 'border-slate-500'}`}>
                      {selections[scenario.id] === idx && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />}
                    </div>
                    {option}
                  </div>
                </button>
              ))}
            </div>

            {selections[scenario.id] !== undefined && (
              <div className="mt-6 p-4 bg-blue-600/10 rounded-xl flex gap-3 items-start animate-fade-in border border-blue-500/20">
                <Info size={20} className="text-blue-400 shrink-0 mt-1" />
                <div className="text-blue-200 text-sm">
                  <span className="font-bold block mb-1">توجيه تعليمي:</span>
                  {scenario.feedback}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="security-card p-8 rounded-3xl flex items-center gap-6 shadow-2xl">
        <div className="hidden md:block">
          <MessageSquare size={48} className="text-blue-300 opacity-50" />
        </div>
        <div className="space-y-2">
          <h4 className="text-xl font-bold">مناقشة جماعية</h4>
          <p className="text-blue-100 opacity-80 leading-relaxed">
            شارك إجاباتك مع زملائك. هل اختلفت آراؤكم؟ لماذا يرى البعض أن التجاهل أفضل من التحقق؟ ناقش العواقب المحتملة لكل اختيار.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Introduction;
