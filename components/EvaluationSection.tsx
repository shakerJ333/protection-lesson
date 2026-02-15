
import React, { useState } from 'react';
import { CheckCircle, XCircle, RefreshCw, Trophy, HelpCircle, ArrowLeftRight, ClipboardCheck } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

const EvaluationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terms' | 'comparison' | 'cases'>('terms');
  
  // Question 1: Scientific Terms
  const [termAnswers, setTermAnswers] = useState<Record<number, string>>({});
  const terms = [
    { id: 1, text: "عملية تحويل البيانات إلى صيغة غير قابلة للقراءة.", correct: "التشفير" },
    { id: 2, text: "إنشاء نسخ عند فقدان البيانات أو إتلافها وتخزينها في مكان آمن.", correct: "النسخ الاحتياطي" },
    { id: 3, text: "منح أذونات معينة للأشخاص أو الجهات المعنية فقط للوصول إلى البيانات.", correct: "ضبط صلاحيات الوصول" },
    { id: 4, text: "التأكد من هوية الأفراد أو الأجهزة التي تطلب الوصول إلى بيانات معينة.", correct: "المصادقة" }
  ];

  // Question 3: Cases
  const [caseAnswers, setCaseAnswers] = useState<Record<number, string>>({});
  const cases = [
    { id: 1, text: "منع وصول الأشخاص غير المصرح لهم إلى البيانات.", correct: "ضبط صلاحيات الوصول" },
    { id: 2, text: "ضمان توفير البيانات واستعادتها عند حدوث فقدان أو تلف للبيانات الأصلية.", correct: "النسخ الاحتياطي" },
    { id: 3, text: "حماية البيانات من الوصول غير المصرح به عند نقل البيانات عبر الشبكات.", correct: "التشفير" },
    { id: 4, text: "تحديد الأذونات، وتنظيم الوصول، ومنع الوصول غير المصرح به.", correct: "ضبط صلاحيات الوصول" }
  ];

  const methods = ["التشفير", "النسخ الاحتياطي", "ضبط صلاحيات الوصول", "المصادقة"];

  const handleSelectTerm = (id: number, val: string, correct: string) => {
    setTermAnswers(prev => ({ ...prev, [id]: val }));
    if (val === correct) {
      playSound(SOUNDS.SUCCESS); // Ding!
    } else {
      playSound(SOUNDS.FAIL); // Buzz!
    }
  };

  const handleSelectCase = (id: number, val: string, correct: string) => {
    setCaseAnswers(prev => ({ ...prev, [id]: val }));
    if (val === correct) {
      playSound(SOUNDS.SUCCESS); // Ding!
    } else {
      playSound(SOUNDS.FAIL); // Buzz!
    }
  };

  const handleTabChange = (tab: any) => {
    playSound(SOUNDS.POP);
    setActiveTab(tab);
  };

  return (
    <div className="animate-fade-in space-y-12 pb-24 text-right">
      <div className="bg-slate-900 p-10 rounded-[3rem] text-white text-center relative overflow-hidden shadow-2xl border border-blue-500/20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-4xl font-black mb-4 relative z-10 neon-title">أُقيّمُ تَعَلُّمي</h2>
        <p className="text-slate-400 max-w-xl mx-auto font-medium relative z-10">وظف ما تعلمته من معارف في الإجابة عن أسئلة الكتاب المدرسي (صفحة 65).</p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap justify-center gap-4 bg-white/5 p-2 rounded-[2.5rem] border border-white/10 max-w-2xl mx-auto">
        <TabButton active={activeTab === 'terms'} onClick={() => handleTabChange('terms')} label="المصطلح العلمي" icon={<HelpCircle size={18} />} />
        <TabButton active={activeTab === 'comparison'} onClick={() => handleTabChange('comparison')} label="المقارنة" icon={<ArrowLeftRight size={18} />} />
        <TabButton active={activeTab === 'cases'} onClick={() => handleTabChange('cases')} label="الحالات المناسبة" icon={<ClipboardCheck size={18} />} />
      </div>

      <div className="max-w-4xl mx-auto">
        {activeTab === 'terms' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-blue-600/10 p-6 rounded-3xl border-r-4 border-blue-500 mb-8">
              <h3 className="text-2xl font-black text-white">السؤال الأول: اكتب المصطلح العلمي</h3>
              <p className="text-blue-200 mt-2">اختر المصطلح المناسب لكل جملة من الجمل الآتية:</p>
            </div>
            <div className="space-y-6">
              {terms.map((item) => (
                <div key={item.id} className="glass-card p-6 rounded-[2rem] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                  <p className="text-slate-200 font-bold flex-1">{item.text}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {methods.map(m => (
                      <button 
                        key={m}
                        onClick={() => handleSelectTerm(item.id, m, item.correct)}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all border ${termAnswers[item.id] === m ? (m === item.correct ? 'bg-green-600 border-green-400 shadow-[0_0_10px_green]' : 'bg-red-600 border-red-400') : 'bg-white/5 border-white/10 hover:border-blue-500'}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  {termAnswers[item.id] && (
                    <div className="shrink-0">
                      {termAnswers[item.id] === item.correct ? <CheckCircle className="text-green-500" /> : <XCircle className="text-red-500" />}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-blue-600/10 p-6 rounded-3xl border-r-4 border-blue-500 mb-8">
              <h3 className="text-2xl font-black text-white">السؤال الثاني: المقارنة</h3>
              <p className="text-blue-200 mt-2">قارن بين التشفير والنسخ الاحتياطي من حيث الفعالية والجدوى والأثر الأخلاقي.</p>
            </div>
            <div className="glass-card rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-blue-600 text-white font-bold">
                    <th className="p-4 border-l border-blue-500">وجه المقارنة</th>
                    <th className="p-4 border-l border-blue-500">التشفير</th>
                    <th className="p-4">النسخ الاحتياطي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-300 text-sm">
                  <tr>
                    <td className="p-4 font-black bg-white/5 border-l border-white/10">الفعالية</td>
                    <td className="p-4 border-l border-white/10">حماية قوية للبيانات أثناء النقل والتخزين</td>
                    <td className="p-4">ضمان توفر البيانات عند الفقدان أو الكوارث</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-black bg-white/5 border-l border-white/10">الجدوى</td>
                    <td className="p-4 border-l border-white/10">تتطلب قوة معالجة وقد تبطئ النظام</td>
                    <td className="p-4">تتطلب مساحات تخزين واختبار دوري للتعافي</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-black bg-white/5 border-l border-white/10">التأثير الأخلاقي</td>
                    <td className="p-4 border-l border-white/10">يجب استخدامه وفق القانون وبموافقة المستخدمين</td>
                    <td className="p-4">يجب تخزين النسخ في مكان آمن وبتصريح رسمي</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-blue-600/10 p-6 rounded-3xl border-r-4 border-blue-500 mb-8">
              <h3 className="text-2xl font-black text-white">السؤال الثالث: اختر الطريقة المناسبة</h3>
              <p className="text-blue-200 mt-2">حدد وسيلة الحماية المثلى لكل حالة من الحالات الآتية:</p>
            </div>
            <div className="space-y-6">
              {cases.map((item) => (
                <div key={item.id} className="glass-card p-6 rounded-[2rem] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-blue-500 transition-all">
                  <p className="text-slate-200 font-bold flex-1 leading-relaxed">{item.text}</p>
                  <select 
                    onChange={(e) => handleSelectCase(item.id, e.target.value, item.correct)}
                    className="bg-slate-900 text-white border border-white/10 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-black text-xs"
                    value={caseAnswers[item.id] || ""}
                  >
                    <option value="" disabled>اختر الوسيلة...</option>
                    {methods.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  {caseAnswers[item.id] && (
                    <div className="shrink-0">
                      {caseAnswers[item.id] === item.correct ? (
                        <div className="flex items-center gap-2 text-green-500 font-black text-sm">
                          <CheckCircle size={20} /> صحيح
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-red-500 font-black text-sm">
                          <XCircle size={20} /> أعد التفكير
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center pt-12">
        <button 
          onClick={() => { playSound(SOUNDS.COMPLETE); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="neon-button px-10 py-4 rounded-[2rem] font-black text-xl flex items-center gap-3 shadow-2xl"
        >
          حفظ النتيجة وإكمال الدرس <Trophy size={24} />
        </button>
      </div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-2 transition-all ${active ? 'bg-blue-600 text-white shadow-[0_0_15px_#0066CC]' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
  >
    {icon} {label}
  </button>
);

export default EvaluationSection;
