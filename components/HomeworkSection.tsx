
import React, { useState } from 'react';
import { Search, PenTool, Layout, Globe, ArrowUpRight, Share2, X, CheckCircle2, List, Zap, MessageSquareQuote } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

interface TaskDetail {
  id: string;
  title: string;
  content: React.ReactNode;
}

const HomeworkSection: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<TaskDetail | null>(null);

  const taskDetails: Record<string, TaskDetail> = {
    'mission-1': {
      id: 'mission-1',
      title: 'البحث الرقمي: حماية البيانات في الأردن',
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl border-r-4 border-blue-500">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <Search size={18} /> متطلبات البحث:
            </h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              ابحث في المواقع الرسمية والآمنة عن "القانون الأردني لحماية البيانات الشخصية". استخرج أهم 4 نقاط يركز عليها القانون.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <Zap size={18} className="text-orange-500" /> مشروع التصميم (CANVA):
            </h4>
            <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside bg-slate-50 p-4 rounded-xl">
              <li>صمم بوستر توعوي يحتوي على عنوان جذاب.</li>
              <li>أضف أهم نقاط القانون التي استخرجتها.</li>
              <li>استخدم صوراً معبرة عن الخصوصية والأمان.</li>
              <li>أضف شعار وزارة الاقتصاد الرقمي والريادة.</li>
              <li>انشر البوستر على صفحة المدرسة بعد موافقة المعلم.</li>
            </ul>
          </div>
        </div>
      )
    },
    'mission-2': {
      id: 'mission-2',
      title: 'استشراف المستقبل: البيانات والذكاء الاصطناعي',
      content: (
        <div className="space-y-6">
          <div className="bg-purple-50 p-4 rounded-xl border-r-4 border-purple-500">
            <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
              <MessageSquareQuote size={18} /> التفكير الناقد:
            </h4>
            <p className="text-sm text-purple-700 leading-relaxed italic">
              "مع التطور المتسارع وظهور الذكاء الاصطناعي، كيف سيتغير مفهوم الأمان؟"
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-slate-800">المهام المطلوبة:</h4>
            <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600 space-y-3">
              <p>اكتب مقالاً قصيراً (5-10 أسطر) يتناول النقاط التالية:</p>
              <ul className="space-y-2 list-decimal list-inside">
                <li>كيف تتخيل مستقبل التعامل مع البيانات الرقمية؟</li>
                <li>هل تتوقع ظهور طرق تشفير جديدة تفهم لغة البشر؟</li>
                <li>كيف سيساعد الذكاء الاصطناعي في كشف الاختراقات قبل وقوعها؟</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    'mission-3': {
      id: 'mission-3',
      title: 'القيم والأخلاقيات في الأمن السيبراني',
      content: (
        <div className="space-y-6">
          <div className="bg-teal-50 p-4 rounded-xl border-r-4 border-teal-500">
            <h4 className="font-bold text-teal-800 mb-2">المهمة التقنية:</h4>
            <p className="text-sm text-teal-700">استخدم برنامج Microsoft Word لتصميم جدول المقارنة الأخلاقي.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
              <h5 className="font-bold text-green-800 mb-2">قيم متوافقة:</h5>
              <ul className="text-xs text-green-700 space-y-1">
                <li>• الأمانة في حفظ البيانات.</li>
                <li>• احترام خصوصية الآخرين.</li>
                <li>• الشفافية والوضوح.</li>
              </ul>
            </div>
            <div className="p-4 bg-red-50 rounded-xl border border-red-100">
              <h5 className="font-bold text-red-800 mb-2">قيم متعارضة:</h5>
              <ul className="text-xs text-red-700 space-y-1">
                <li>• التجسس والاختراق.</li>
                <li>• انتحال الشخصية.</li>
                <li>• التعدي على حقوق الملكية.</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    'mission-4': {
      id: 'mission-4',
      title: 'المشروع الختامي: خريطة ذهنية تفاعلية',
      content: (
        <div className="space-y-6">
          <div className="bg-orange-50 p-5 rounded-2xl border-r-4 border-orange-500">
            <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
              <Layout size={18} /> الأداة المستخدمة: Coggle
            </h4>
            <p className="text-sm text-orange-700">الهدف: إنتاج خريطة ذهنية شاملة لكامل الدرس قابلة للمشاركة بصيغة PDF.</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800">خطوات العمل:</h4>
            <div className="grid grid-cols-1 gap-3">
              {[
                { step: 1, text: 'العنوان الرئيسي: "وسائل حماية البيانات"' },
                { step: 2, text: 'الفروع الرئيسية: التشفير، النسخ الاحتياطي، ضبط الصلاحيات، المصادقة، سياسات الخصوصية.' },
                { step: 3, text: 'تحت كل فرع: أضف شرحاً مختصراً، صورة توضيحية، ورابطاً لمصدر موثوق.' },
                { step: 4, text: 'التصميم: استخدم ألواناً مختلفة لكل فرع لسهولة التمييز.' }
              ].map(item => (
                <div key={item.step} className="flex gap-3 items-center bg-slate-50 p-3 rounded-xl">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold shrink-0">{item.step}</span>
                  <p className="text-xs text-slate-600 font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }
  };

  const handleOpenTask = (task: TaskDetail) => {
    playSound(SOUNDS.POP);
    setSelectedTask(task);
  };

  const handleCloseTask = () => {
    playSound(SOUNDS.CLICK);
    setSelectedTask(null);
  };

  return (
    <div className="animate-fade-in space-y-12">
      <div className="bg-teal-600 p-8 rounded-3xl text-white">
        <h2 className="text-3xl font-extrabold mb-4">الواجبات والمشاريع الختامية</h2>
        <p className="text-teal-100 opacity-90 leading-relaxed">
          انتقل من مرحلة التعلم إلى مرحلة التطبيق والإنتاج. اختر إحدى المهام التالية لتنفيذها والارتقاء بمهاراتك الرقمية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProjectCard 
          icon={<Globe className="text-blue-500" />}
          title="مهمة 1: البحث الرقمي"
          desc="ابحث عن 'القانون الأردني لحماية البيانات الشخصية' وصمم بوستر توعوي باستخدام Canva."
          tags={['بحث', 'تصميم', 'قانون']}
          color="blue"
          onClick={() => handleOpenTask(taskDetails['mission-1'])}
        />
        <ProjectCard 
          icon={<PenTool className="text-purple-500" />}
          title="مهمة 2: استشراف المستقبل"
          desc="تخيل مستقبل التعامل مع البيانات في ظل الذكاء الاصطناعي واكتب توقعاتك في 10 أسطر."
          tags={['تفكير ناقد', 'تعبير', 'ذكاء اصطناعي']}
          color="purple"
          onClick={() => handleOpenTask(taskDetails['mission-2'])}
        />
        <ProjectCard 
          icon={<Layout className="text-teal-500" />}
          title="مهمة 3: القيم والأخلاقيات"
          desc="صمم جدولاً على Word للمبادئ الأخلاقية التي تتوافق أو تتعارض مع الأمن السيبراني."
          tags={['أخلاقيات', 'Word', 'تصنيف']}
          color="teal"
          onClick={() => handleOpenTask(taskDetails['mission-3'])}
        />
        <ProjectCard 
          icon={<Share2 className="text-orange-500" />}
          title="المشروع الختامي: خريطة تفاعلية"
          desc="استخدم أداة Coggle لإنتاج خريطة ذهنية تفاعلية شاملة لوسائل حماية البيانات."
          tags={['Coggle', 'مشروع جماعي', 'خريطة ذهنية']}
          color="orange"
          featured
          onClick={() => handleOpenTask(taskDetails['mission-4'])}
        />
      </div>

      <div className="bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10 space-y-6 text-center">
          <h3 className="text-3xl font-black">رسالة ختامية</h3>
          <p className="text-xl text-slate-400 italic max-w-2xl mx-auto">
            "بياناتك الشخصية هي هويتك الرقمية، احمها كما تحمي هويتك الحقيقية!"
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <span className="px-4 py-2 bg-slate-800 rounded-full text-xs font-bold border border-slate-700">#المواطنة_الرقمية</span>
            <span className="px-4 py-2 bg-slate-800 rounded-full text-xs font-bold border border-slate-700">#الأمن_السيبراني</span>
            <span className="px-4 py-2 bg-slate-800 rounded-full text-xs font-bold border border-slate-700">#الأردن_الرقمي</span>
          </div>
        </div>
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-slate-50 p-6 flex items-center justify-between border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">{selectedTask.title}</h3>
              <button 
                onClick={handleCloseTask}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto">
              {selectedTask.content}
              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={handleCloseTask}
                  className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  فهمت المهمة
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface ProjectCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tags: string[];
  color: string;
  featured?: boolean;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ icon, title, desc, tags, color, featured, onClick }) => (
  <div className={`p-8 rounded-3xl border bg-white transition-all flex flex-col justify-between h-full ${featured ? 'ring-4 ring-orange-500/20 border-orange-200 lg:col-span-2 shadow-lg shadow-orange-500/5' : 'border-slate-100 hover:shadow-xl'}`}>
    <div className="space-y-4">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${color}-50`}>
        {React.cloneElement(icon as React.ReactElement<any>, { size: 32 })}
      </div>
      <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-lg">{desc}</p>
      <div className="flex flex-wrap gap-2 pt-2">
        {tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">#{tag}</span>
        ))}
      </div>
    </div>
    <div className="mt-8 flex justify-end">
      <button 
        onClick={onClick}
        className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${featured ? 'bg-orange-600 text-white hover:bg-orange-700' : 'text-slate-600 hover:bg-slate-50'}`}
      >
        تفاصيل المهمة <ArrowUpRight size={18} />
      </button>
    </div>
  </div>
);

export default HomeworkSection;
