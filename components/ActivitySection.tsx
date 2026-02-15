
import React, { useState } from 'react';
import { ExternalLink, Search, FileCheck, HelpCircle, MessageSquare, ListOrdered, ShieldAlert, Lightbulb, CheckCircle2, Save, AlertCircle } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

const ActivitySection: React.FC = () => {
  const [answers, setAnswers] = useState({
    dataType: '',
    usage: '',
    sharing: '',
    rights: ''
  });

  const [situationalAnswers, setSituationalAnswers] = useState<Record<number, string>>({});
  const [situationalPriorities, setSituationalPriorities] = useState<Record<number, 'high' | 'medium' | 'low'>>({});
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [isSaved, setIsSaved] = useState(false);

  const situationalCases = [
    { id: 1, text: "استخدام شبكة Wi-Fi عامة.", hint: "التشفير (VPN)، تجنب العمليات الحساسة، المصادقة القوية." },
    { id: 2, text: "تلقي بريد إلكتروني من مصدر غير معروف.", hint: "المصادقة (التحقق من المرسل)، تجاهل الروابط، سياسات الخصوصية." },
    { id: 3, text: "تخزين معلومات حساسة على جهاز الحاسوب.", hint: "التشفير، ضبط صلاحيات الوصول، النسخ الاحتياطي الدوري." },
    { id: 4, text: "تنزيل تطبيق من الإنترنت.", hint: "التحقق من التوقيع الرقمي، مراجعة سياسة الخصوصية، استخدام مصادر موثوقة." },
    { id: 5, text: "الموظفون يعملون عن بعد.", hint: "المصادقة الثنائية (2FA)، التشفير (VPN)، ضبط صلاحيات الوصول." },
    { id: 6, text: "جمع البيانات الشخصية للعملاء لأغراض التسويق.", hint: "سياسات الخصوصية، موافقة المستخدم، التشفير، ضبط الوصول." },
    { id: 7, text: "استخدام أجهزة USB خارجية في الشركة.", hint: "ضبط صلاحيات الوصول (تعطيل المنافذ)، الفحص الأمني، التشفير." },
  ];

  const handlePrioritySelect = (id: number, priority: 'high' | 'medium' | 'low') => {
    playSound(SOUNDS.SELECT);
    setSituationalPriorities(prev => ({ ...prev, [id]: priority }));
  };

  const toggleHint = (id: number) => {
    playSound(showHints[id] ? SOUNDS.CLICK : SOUNDS.HINT);
    setShowHints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSaveAll = () => {
    playSound(SOUNDS.SUCCESS);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="animate-fade-in space-y-12">
      {/* Textbook Image Activity: Situational Analysis */}
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-2xl text-purple-600">
              <MessageSquare size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">نشاط: تحليل المواقف وترتيب الأولويات</h2>
              <p className="text-slate-500">حلل المخاطر في كل حالة، حدد مستوى الأولوية، واقترح وسائل الحماية المناسبة.</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold border border-blue-100">
            <ListOrdered size={18} />
            تمرين صفحة 62
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white font-bold">
                  <th className="p-4 w-1/4 border-l border-blue-500">الحالة</th>
                  <th className="p-4 w-1/4 border-l border-blue-500 text-center">مستوى الأولوية</th>
                  <th className="p-4">وسائل الحماية المقترحة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {situationalCases.map((item) => (
                  <tr key={item.id} className="group hover:bg-slate-50 transition-colors">
                    <td className="p-6 font-bold text-slate-700 bg-slate-50/50 group-hover:bg-transparent border-l border-slate-100">
                      <div className="flex items-start gap-3">
                        <span className="bg-blue-100 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">{item.id}</span>
                        {item.text}
                      </div>
                    </td>
                    <td className="p-6 border-l border-slate-100">
                      <div className="flex flex-col gap-2 items-center">
                        <PriorityButton 
                          label="مرتفعة" 
                          active={situationalPriorities[item.id] === 'high'} 
                          color="red"
                          onClick={() => handlePrioritySelect(item.id, 'high')} 
                        />
                        <PriorityButton 
                          label="متوسطة" 
                          active={situationalPriorities[item.id] === 'medium'} 
                          color="orange"
                          onClick={() => handlePrioritySelect(item.id, 'medium')} 
                        />
                        <PriorityButton 
                          label="منخفضة" 
                          active={situationalPriorities[item.id] === 'low'} 
                          color="blue"
                          onClick={() => handlePrioritySelect(item.id, 'low')} 
                        />
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="space-y-3">
                        <textarea 
                          className={`w-full bg-white border rounded-2xl p-4 text-sm focus:ring-2 outline-none transition-all h-24 placeholder:text-slate-300 resize-none ${
                            situationalAnswers[item.id] ? 'border-blue-200 focus:ring-blue-500' : 'border-slate-200 focus:ring-slate-400'
                          }`}
                          placeholder="اكتب الوسائل المقترحة..."
                          value={situationalAnswers[item.id] || ''}
                          onChange={(e) => setSituationalAnswers({...situationalAnswers, [item.id]: e.target.value})}
                          onFocus={() => playSound(SOUNDS.CLICK)}
                        />
                        
                        <div className="flex items-center justify-between">
                          <button 
                            onClick={() => toggleHint(item.id)}
                            className={`text-xs flex items-center gap-2 font-bold transition-all px-3 py-1.5 rounded-lg border ${
                              showHints[item.id] 
                                ? 'bg-orange-50 border-orange-200 text-orange-700 shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                            }`}
                          >
                            <Lightbulb size={14} className={showHints[item.id] ? 'text-orange-500' : ''} />
                            {showHints[item.id] ? "إخفاء التلميح" : "تلميح تعليمي"}
                          </button>
                        </div>

                        {showHints[item.id] && (
                          <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100 animate-fade-in text-xs text-orange-700 font-medium leading-relaxed">
                            {item.hint}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Existing Activity: Privacy Policy Analysis */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-2xl text-green-600">
            <Search size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">نشاط: تحليل سياسة الخصوصية</h2>
            <p className="text-slate-500">تدريب عملي على فهم الوثائق القانونية الرسمية.</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <ShieldAlert size={32} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">موقع وزارة الاقتصاد الرقمي والريادة</h3>
                <p className="text-sm text-slate-500">المملكة الأردنية الهاشمية</p>
              </div>
            </div>
            <a 
              href="https://www.modee.gov.jo" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => playSound(SOUNDS.CLICK)}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors"
            >
              زيارة الموقع <ExternalLink size={18} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField 
              label="1. ما نوع البيانات التي يتم جمعها؟" 
              value={answers.dataType}
              onChange={(v) => setAnswers({...answers, dataType: v})}
              placeholder="مثال: الاسم، البريد، عنوان IP..."
            />
            <InputField 
              label="2. كيف يتم استخدام هذه البيانات؟" 
              value={answers.usage}
              onChange={(v) => setAnswers({...answers, usage: v})}
              placeholder="مثال: لتحسين الخدمات، التواصل..."
            />
            <InputField 
              label="3. هل تتم مشاركة البيانات مع أطراف ثالثة؟" 
              value={answers.sharing}
              onChange={(v) => setAnswers({...answers, sharing: v})}
              placeholder="اقرأ قسم المشاركة والافصاح..."
            />
            <InputField 
              label="4. ما هي حقوق المستخدم فيما يتعلق ببياناته؟" 
              value={answers.rights}
              onChange={(v) => setAnswers({...answers, rights: v})}
              placeholder="حق الوصول، التصحيح، الحذف..."
            />
          </div>
        </div>
      </section>

      {/* Save Button */}
      <div className="flex justify-center">
        <button
          onClick={handleSaveAll}
          className={`px-10 py-5 rounded-3xl font-black text-xl flex items-center gap-3 transition-all shadow-xl ${
            isSaved ? 'bg-green-600 text-white' : 'bg-[#0A1F44] text-white hover:bg-blue-900'
          }`}
        >
          {isSaved ? <CheckCircle2 size={24} /> : <Save size={24} />}
          {isSaved ? 'تم حفظ إنجازك!' : 'حفظ جميع الأنشطة'}
        </button>
      </div>

      {/* Self Evaluation Table */}
      <section className="bg-blue-600 p-8 rounded-3xl text-white space-y-6 shadow-xl shadow-blue-200">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <FileCheck size={28} /> تقييم وسائل الحماية الشخصية
        </h3>
        <p className="text-blue-100 opacity-90">أي من هذه الوسائل تستخدمها فعلياً في حياتك الرقمية؟</p>
        
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="text-blue-200 text-sm border-b border-blue-500/30">
                <th className="py-4 font-bold">الوسيلة</th>
                <th className="py-4 text-center">أستخدمها؟</th>
                <th className="py-4">لماذا؟</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-500/20">
              {['التشفير', 'النسخ الاحتياطي', 'ضبط الصلاحيات', 'المصادقة الثنائية'].map(item => (
                <tr key={item}>
                  <td className="py-4 font-bold">{item}</td>
                  <td className="py-4 text-center">
                    <input 
                      type="checkbox" 
                      onChange={() => playSound(SOUNDS.SELECT)}
                      className="w-6 h-6 accent-blue-400 rounded-lg cursor-pointer" 
                    />
                  </td>
                  <td className="py-4">
                    <input 
                      type="text" 
                      className="bg-blue-700/50 border-none rounded-xl px-4 py-2 text-sm w-full placeholder:text-blue-300 outline-none focus:ring-2 focus:ring-blue-400 transition-all" 
                      placeholder="اكتب السبب هنا..." 
                      onFocus={() => playSound(SOUNDS.CLICK)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

const PriorityButton: React.FC<{ label: string; active: boolean; color: 'red' | 'orange' | 'blue'; onClick: () => void }> = ({ label, active, color, onClick }) => {
  const colorClasses = {
    red: active ? 'bg-red-600 text-white border-red-700 shadow-md' : 'bg-red-50 text-red-700 border-red-100 hover:bg-red-100',
    orange: active ? 'bg-orange-500 text-white border-orange-600 shadow-md' : 'bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100',
    blue: active ? 'bg-blue-600 text-white border-blue-700 shadow-md' : 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100',
  };

  return (
    <button 
      onClick={onClick}
      className={`w-24 py-2 rounded-xl text-xs font-black border transition-all active:scale-95 ${colorClasses[color]}`}
    >
      {label}
    </button>
  );
};

const InputField: React.FC<{ label: string; value: string; onChange: (v: string) => void; placeholder: string }> = ({ label, value, onChange, placeholder }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <label className="block text-sm font-bold text-slate-700">{label}</label>
      {value.trim().length > 0 && <CheckCircle2 size={16} className="text-green-500 animate-fade-in" />}
    </div>
    <textarea 
      className={`w-full bg-slate-50 border rounded-2xl p-4 text-sm outline-none transition-all h-24 placeholder:text-slate-300 resize-none ${
        value ? 'border-blue-200 focus:ring-2 focus:ring-blue-500' : 'border-slate-200 focus:ring-2 focus:ring-slate-400'
      }`}
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
      }}
      onFocus={() => playSound(SOUNDS.CLICK)}
      placeholder={placeholder}
    />
  </div>
);

export default ActivitySection;
