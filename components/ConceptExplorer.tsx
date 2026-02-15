
import React, { useState } from 'react';
import { CONCEPTS } from '../constants';
import { Concept } from '../types';
import { ChevronDown, ChevronUp, Lock, RefreshCw, Users, Fingerprint, ShieldEllipsis, ShieldCheck, Info } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

const ConceptExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(CONCEPTS[0].id);

  const handleSelectConcept = (id: string) => {
    playSound(SOUNDS.CLICK);
    setSelectedId(id);
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="bg-blue-600 p-8 rounded-3xl text-white">
        <h2 className="text-3xl font-extrabold mb-4">خريطة المفاهيم الأساسية</h2>
        <p className="text-blue-100 opacity-90 leading-relaxed">
          تعرف على الأدوات والوسائل التي تحمي بياناتك من الضياع أو الاختراق. كل وسيلة لها دور محدد ومكمل للآخر.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          {CONCEPTS.map((concept) => (
            <button
              key={concept.id}
              onClick={() => handleSelectConcept(concept.id)}
              className={`w-full p-4 rounded-2xl text-right flex items-center justify-between transition-all border-2 ${
                selectedId === concept.id 
                  ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-md' 
                  : 'bg-white border-slate-100 hover:border-slate-300 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{concept.icon}</span>
                <div>
                  <div className="font-bold">{concept.title}</div>
                  <div className="text-xs opacity-60 font-medium">{concept.titleEn}</div>
                </div>
              </div>
              {selectedId === concept.id && <ChevronLeft size={18} />}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm min-h-[500px]">
          {selectedId ? (
            <ConceptDetail concept={CONCEPTS.find(c => c.id === selectedId)!} />
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">
              اختر مفهوماً من القائمة لاستكشافه
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ConceptDetail: React.FC<{ concept: Concept }> = ({ concept }) => (
  <div className="animate-fade-in space-y-8">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
      <div>
        <h3 className="text-3xl font-black text-slate-900">{concept.title}</h3>
        <p className="text-blue-600 font-bold uppercase tracking-wider">{concept.titleEn}</p>
      </div>
      <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-bold text-sm">
        المرجع: الكتاب المدرسي
      </div>
    </div>

    <div className="space-y-6">
      <section>
        <h4 className="text-sm font-bold text-slate-400 uppercase mb-2">التعريف</h4>
        <p className="text-xl text-slate-700 leading-relaxed font-medium">
          {concept.definition}
        </p>
      </section>

      <section className="bg-slate-50 p-6 rounded-2xl border-l-4 border-blue-400">
        <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">مثال توضيحي</h4>
        <p className="text-slate-700 italic">
          "{concept.example}"
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-green-50 rounded-2xl flex items-center gap-4">
          <div className="bg-green-100 p-2 rounded-lg text-green-600">
            <ShieldCheck size={20} />
          </div>
          <div>
            <div className="text-xs font-bold text-green-700">الفعالية</div>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map(v => (
                <div key={v} className={`h-2 w-6 rounded-full ${v <= concept.efficiency ? 'bg-green-500' : 'bg-green-200'}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="p-4 bg-orange-50 rounded-2xl flex items-center gap-4">
          <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
            <RefreshCw size={20} />
          </div>
          <div>
            <div className="text-xs font-bold text-orange-700">الجدوى</div>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map(v => (
                <div key={v} className={`h-2 w-6 rounded-full ${v <= concept.feasibility ? 'bg-orange-500' : 'bg-orange-200'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="p-6 border border-slate-100 rounded-2xl">
        <h4 className="text-sm font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
          <Info size={16} /> التأثير الأخلاقي
        </h4>
        <p className="text-slate-600 text-sm leading-relaxed">
          {concept.ethics}
        </p>
      </section>

      {concept.id === 'backup' && (
        <div className="bg-blue-900 text-white p-6 rounded-2xl space-y-4">
          <h4 className="font-bold text-blue-300">طريقة 3-2-1 للنسخ الاحتياطي:</h4>
          <div className="flex justify-between items-center text-center">
            <div>
              <div className="text-3xl font-black">3</div>
              <div className="text-[10px] opacity-70">نسخ من البيانات</div>
            </div>
            <div className="h-0.5 w-8 bg-blue-700" />
            <div>
              <div className="text-3xl font-black">2</div>
              <div className="text-[10px] opacity-70">على أجهزة مختلفة</div>
            </div>
            <div className="h-0.5 w-8 bg-blue-700" />
            <div>
              <div className="text-3xl font-black">1</div>
              <div className="text-[10px] opacity-70">في موقع خارجي</div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);

const ChevronLeft = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6"/>
  </svg>
);

export default ConceptExplorer;
