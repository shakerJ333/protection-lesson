
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  BookOpen, 
  HelpCircle, 
  Layout, 
  FileText, 
  ClipboardCheck, 
  Home,
  ChevronLeft,
  Info,
  UserCircle,
  GraduationCap,
  School,
  Presentation,
  Network,
  Users
} from 'lucide-react';
import Header from './components/Header';
import Introduction from './components/Introduction';
import ConceptExplorer from './components/ConceptExplorer';
import ComparisonSection from './components/ComparisonSection';
import ActivitySection from './components/ActivitySection';
import EvaluationSection from './components/EvaluationSection';
import HomeworkSection from './components/HomeworkSection';
import CitizenshipSection from './components/CitizenshipSection';
import MindMap from './components/MindMap';
import AiTutor from './components/AiTutor';
import { playSound, SOUNDS, changeMusicForSection } from './audio';

type Section = 'home' | 'intro' | 'concepts' | 'mindmap' | 'comparison' | 'activities' | 'evaluation' | 'homework' | 'citizenship';

const ParticleBackground: React.FC = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${10 + Math.random() * 20}s`,
      size: `${1 + Math.random() * 3}px`
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particle-container">
      {particles.map(p => (
        <div 
          key={p.id} 
          className="particle"
          style={{ 
            left: p.left, 
            top: p.top, 
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size
          }} 
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('home');

  useEffect(() => {
    // تحديث الموسيقى التصويرية بناءً على القسم النشط
    switch (activeSection) {
      case 'home':
      case 'intro':
        changeMusicForSection('intro');
        break;
      case 'concepts':
      case 'citizenship':
      case 'mindmap':
      case 'comparison':
        changeMusicForSection('explanation');
        break;
      case 'activities':
        changeMusicForSection('activity');
        break;
      case 'evaluation':
      case 'homework':
        changeMusicForSection('assessment');
        break;
      default:
        changeMusicForSection('intro');
    }
  }, [activeSection]);

  const handleNavigate = (section: Section) => {
    if (section === 'home') {
      playSound(SOUNDS.CLICK);
    } else {
      playSound(SOUNDS.OPEN_LESSON);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeView onNavigate={handleNavigate} />;
      case 'intro':
        return <Introduction />;
      case 'concepts':
        return <ConceptExplorer />;
      case 'mindmap':
        return <MindMap />;
      case 'comparison':
        return <ComparisonSection />;
      case 'activities':
        return <ActivitySection />;
      case 'evaluation':
        return <EvaluationSection />;
      case 'homework':
        return <HomeworkSection />;
      case 'citizenship':
        return <CitizenshipSection />;
      default:
        return <HomeView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500 overflow-hidden text-right">
      <ParticleBackground />
      <Header activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main className="flex-grow container mx-auto px-4 py-12 pb-32">
        <div className="max-w-5xl mx-auto">
          {renderSection()}
        </div>
      </main>

      <AiTutor />

      <div className="fixed bottom-0 left-0 right-0 glass-card border-t border-white/10 p-2 shadow-2xl md:hidden z-40">
        <div className="flex justify-around items-center py-2">
           <NavButton icon={<Home size={22} />} label="الرئيسية" active={activeSection === 'home'} onClick={() => handleNavigate('home')} />
           <NavButton icon={<Users size={22} />} label="المواطنة" active={activeSection === 'citizenship'} onClick={() => handleNavigate('citizenship')} />
           <NavButton icon={<Network size={22} />} label="الخريطة" active={activeSection === 'mindmap'} onClick={() => handleNavigate('mindmap')} />
           <NavButton icon={<ClipboardCheck size={22} />} label="التقويم" active={activeSection === 'evaluation'} onClick={() => handleNavigate('evaluation')} />
        </div>
      </div>
    </div>
  );
};

const NavButton: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 px-4 py-1 rounded-2xl transition-all ${active ? 'text-blue-400 bg-blue-500/10 shadow-inner' : 'text-slate-400 hover:text-blue-400'}`}
  >
    {icon}
    <span className="text-[10px] font-extrabold">{label}</span>
  </button>
);

const HomeView: React.FC<{ onNavigate: (s: Section) => void }> = ({ onNavigate }) => (
  <div className="animate-fade-in space-y-16 pb-12">
    <div className="text-center space-y-6">
      <div className="inline-flex items-center justify-center p-6 bg-blue-600/10 backdrop-blur-md rounded-[2.5rem] mb-4 shadow-xl border border-blue-500/20">
        <ShieldCheck size={64} className="text-blue-400 animate-pulse" />
      </div>
      <h1 className="text-5xl md:text-6xl font-black neon-title leading-tight">
        وسائل حماية البيانات
        <span className="block text-blue-300 text-3xl md:text-4xl mt-3 font-bold opacity-90">Data Protection Means</span>
      </h1>
      <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
        رحلة تفاعلية لاستكشاف عالم الأمن الرقمي والمواطنة الصالحة في العصر الحديث.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <Card 
        title="التشويق والانطلاق" 
        desc="سيناريوهات واقعية لمواقف تواجهها يومياً في حياتك الرقمية." 
        icon={<HelpCircle size={32} />} 
        color="#FFB800"
        onClick={() => onNavigate('intro')}
      />
      <Card 
        title="عرض المفاهيم" 
        desc="تشفير، نسخ احتياطي، مصادقة، وسياسات خصوصية متقدمة." 
        icon={<BookOpen size={32} />} 
        color="#0066CC"
        onClick={() => onNavigate('concepts')}
      />
      <Card 
        title="المواطنة الرقمية" 
        desc="المبادئ الأساسية لاستخدام آمن وقانوني للتكنولوجيا." 
        icon={<Users size={32} />} 
        color="#00D2FF"
        onClick={() => onNavigate('citizenship')}
      />
      <Card 
        title="مقارنة وتقييم" 
        desc="تحليل معمق للفعالية والجدوى والأثر الأخلاقي لكل وسيلة." 
        icon={<Layout size={32} />} 
        color="#00A86B"
        onClick={() => onNavigate('comparison')}
      />
      <Card 
        title="الخريطة الذهنية" 
        desc="نظرة شاملة ومتحركة لترابط وسائل الحماية وقوة تكاملها." 
        icon={<Network size={32} />} 
        color="#6B46C1"
        onClick={() => onNavigate('mindmap')}
      />
      <Card 
        title="تقويم التعلم" 
        desc="اختبر معلوماتك وتأكد من إتقانك لمفاهيم الدرس الأساسية." 
        icon={<ClipboardCheck size={32} />} 
        color="#E53E3E"
        onClick={() => onNavigate('evaluation')}
      />
    </div>

    <div className="security-card rounded-[2.5rem] p-10 shadow-2xl flex flex-col md:flex-row items-center gap-10">
      <div className="flex-1 space-y-6 text-right">
        <h2 className="text-3xl font-black flex items-center gap-3">
          <Info size={32} className="text-blue-300" />
          مخرجات التعلم
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {[
            "وصف وسائل الحماية التي تحد من مشكلات مشاركة البيانات.",
            "تقييم وسائل الحماية من حيث فعاليتها وجدواها وتأثيرها الأخلاقي.",
            "فهم العلاقة المتبادلة بين الفعالية والجدوى والبعد الأخلاقي."
          ].map((goal, i) => (
            <div key={i} className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold shrink-0">{i+1}</div>
              <p className="font-bold text-blue-50">{goal}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden md:block">
        <ShieldCheck size={180} className="text-white opacity-20 rotate-12" />
      </div>
    </div>

    <div className="glass-card rounded-[3rem] p-10 shadow-xl mt-16 border border-white/20 text-right">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-blue-600 rounded-3xl text-white shadow-lg shadow-blue-500/20">
              <UserCircle size={32} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">إعداد الطالبة المبدعة</p>
              <h4 className="text-2xl font-black text-white">حلا ربيع المصاروة</h4>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-4 bg-slate-800 rounded-3xl text-slate-300">
              <GraduationCap size={32} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">المرحلة الدراسية</p>
              <h4 className="text-xl font-bold text-slate-200">الصف التاسع</h4>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-emerald-900/50 rounded-3xl text-emerald-400">
              <School size={32} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">صرح العلم</p>
              <h4 className="text-xl font-bold text-slate-200">مدرسة حي مشهور الاساسية المختلطة</h4>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="p-4 bg-orange-900/50 rounded-3xl text-orange-400">
              <Presentation size={32} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">بإشراف المعلمة الفاضلة</p>
              <h4 className="text-xl font-bold text-slate-100">إسراء المبيضين</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Card: React.FC<{ title: string; desc: string; icon: React.ReactNode; color: string; onClick: () => void }> = ({ title, desc, icon, color, onClick }) => (
  <button 
    onClick={onClick}
    className="security-card p-8 rounded-[2.5rem] text-right group flex flex-col h-full shadow-lg"
  >
    <div 
      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12"
      style={{ backgroundColor: `${color}33`, color: color }}
    >
      {icon}
    </div>
    <h3 className="text-2xl font-black mb-3">{title}</h3>
    <p className="text-blue-100 text-sm leading-relaxed flex-grow opacity-80">{desc}</p>
    <div className="mt-6 flex items-center gap-2 font-black text-sm text-white bg-white/10 self-start px-4 py-2 rounded-xl transition-all group-hover:bg-white/20">
      استكشف الآن <ChevronLeft size={16} />
    </div>
  </button>
);

export default App;
