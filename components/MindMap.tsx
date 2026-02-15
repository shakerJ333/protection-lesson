
import React, { useState } from 'react';
import { Lock, RefreshCw, Key, ShieldCheck, FileText, ExternalLink, Info } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

interface NodeProps {
  title: string;
  icon: React.ReactNode;
  color: string;
  details: string[];
  link?: string;
  isActive: boolean;
  onClick: () => void;
}

const MindMapNode: React.FC<NodeProps> = ({ title, icon, color, details, link, isActive, onClick }) => {
  return (
    <div className="relative flex flex-col items-center group">
      {/* Connector Line (Vertical) */}
      <div className={`w-1 h-12 bg-white/10 group-first:hidden transition-all duration-700 ${isActive ? 'bg-blue-500 h-16 shadow-[0_0_10px_#0066CC]' : ''}`} />
      
      <button 
        onClick={onClick}
        className={`relative z-10 p-5 rounded-[2rem] border-2 transition-all duration-500 flex flex-col items-center gap-3 w-52 text-center shadow-2xl
          ${isActive 
            ? `bg-slate-900 border-blue-500 scale-110 shadow-[0_0_20px_rgba(0,102,204,0.4)]` 
            : `glass-card border-white/5 hover:border-blue-500/50 hover:scale-105`}`}
      >
        <div className={`p-4 rounded-2xl transition-all duration-500 ${isActive ? 'bg-blue-600 text-white shadow-[0_0_15px_#0066CC]' : 'bg-white/5 text-slate-500 -rotate-6'}`}>
          {icon}
        </div>
        <span className={`font-black text-sm tracking-tight transition-colors duration-500 ${isActive ? 'text-blue-400' : 'text-slate-400'}`}>{title}</span>
      </button>

      {/* Details Panel */}
      <div 
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] w-72
          ${isActive ? 'grid-rows-[1fr] opacity-100 mt-6 translate-y-0' : 'grid-rows-[0fr] opacity-0 mt-0 -translate-y-4'}`}
      >
        <div className="overflow-hidden">
          <div className="glass-card p-6 rounded-[2.5rem] border-blue-500/20 shadow-2xl text-right space-y-4 mb-2">
            <div className={`h-1 bg-blue-500 rounded-full mx-auto transition-all duration-700 delay-150 ${isActive ? 'w-12 opacity-80 shadow-[0_0_10px_#0066CC]' : 'w-0 opacity-0'}`} />
            <ul className="space-y-3">
              {details.map((detail, i) => (
                <li 
                  key={i} 
                  className={`text-xs text-slate-300 flex items-start gap-3 font-medium leading-relaxed transition-all duration-500 
                    ${isActive ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}
                  style={{ transitionDelay: `${200 + i * 100}ms` }}
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0 shadow-[0_0_5px_#0066CC]" />
                  {detail}
                </li>
              ))}
            </ul>
            {link && (
              <div className={`transition-all duration-700 delay-500 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <a 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => { e.stopPropagation(); playSound(SOUNDS.CLICK); }}
                  className="neon-button flex items-center justify-center gap-3 text-xs font-black py-3 rounded-2xl transition-all"
                >
                  استكشاف المصادر <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const MindMap: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const handleNodeClick = (id: string) => {
    playSound(id === activeNode ? SOUNDS.CLICK : SOUNDS.POP);
    setActiveNode(activeNode === id ? null : id);
  };

  const branches = [
    {
      id: 'enc',
      title: 'التشفير (Encryption)',
      icon: <Lock size={28} />,
      color: 'blue',
      details: [
        'تحويل البيانات لصيغة غير قابلة للقراءة تماماً.',
        'استخدام خوارزميات رياضية ومفاتيح سرية.',
        'الدرع الحصين للبيانات أثناء النقل والتخزين.'
      ],
      link: 'https://ar.wikipedia.org/wiki/تشفير'
    },
    {
      id: 'back',
      title: 'النسخ الاحتياطي (Backup)',
      icon: <RefreshCw size={28} />,
      color: 'green',
      details: [
        'قاعدة 3-2-1 الذهبية المعتمدة عالمياً.',
        'ضمان استمرارية العمل والتعافي السريع.',
        'توزيع النسخ في أماكن جغرافية مختلفة.'
      ],
      link: 'https://ar.wikipedia.org/wiki/نسخ_احتياطي'
    },
    {
      id: 'access',
      title: 'صلاحيات الوصول (Access)',
      icon: <Key size={28} />,
      color: 'purple',
      details: [
        'منح الوصول حصراً للأشخاص المصرح لهم.',
        'مبدأ "أقل الصلاحيات" لتقليل المخاطر.',
        'تدرج وظيفي دقيق في الوصول للمعلومات.'
      ],
      link: 'https://ar.wikipedia.org/wiki/تحكم_في_الوصول'
    },
    {
      id: 'auth',
      title: 'المصادقة (Authentication)',
      icon: <ShieldCheck size={28} />,
      color: 'teal',
      details: [
        'طبقات حماية متعددة (MFA/2FA/3FA).',
        'القياسات الحيوية (بصمة الوجه والإصبع).',
        'التوقيع الرقمي لتوثيق هوية المرسل.'
      ],
      link: 'https://ar.wikipedia.org/wiki/مصادقة'
    },
    {
      id: 'policy',
      title: 'سياسات الخصوصية (Policies)',
      icon: <FileText size={28} />,
      color: 'orange',
      details: [
        'ميثاق يوضح جمع واستخدام البيانات.',
        'الالتزام بالقوانين الوطنية والدولية.',
        'حق المستخدم الكامل في السيادة على بياناته.'
      ],
      link: 'https://www.modee.gov.jo'
    }
  ];

  return (
    <div className="animate-fade-in space-y-16 pb-24 text-right">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-white neon-title">الخريطة الذهنية التفاعلية</h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto font-medium">نظام متكامل من وسائل الحماية. اضغط لاستكشاف قوة الترابط بين المفاهيم.</p>
      </div>

      <div className="relative flex flex-col items-center">
        {/* Main Root Node */}
        <div className="security-card p-10 md:p-14 rounded-[3.5rem] shadow-2xl border-4 border-blue-500/50 relative z-20 group">
          <div className="absolute inset-0 bg-blue-600/20 rounded-[3.5rem] blur-2xl group-hover:scale-110 transition-transform duration-700" />
          <div className="relative z-10 text-center">
            <h1 className="text-3xl md:text-4xl font-black">⭐️ مركز الدرس ⭐️</h1>
            <div className="h-1 w-24 bg-blue-500 mx-auto my-4 rounded-full shadow-[0_0_10px_#0066CC]" />
            <p className="text-blue-200 font-black text-xl tracking-[0.2em] uppercase">وسائل حماية البيانات</p>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex w-full justify-between items-start mt-20 px-4 relative">
          <div className="absolute top-0 left-20 right-20 h-1 bg-white/5 -translate-y-20 rounded-full overflow-hidden">
             <div className="h-full bg-blue-500 transition-all duration-1000 w-full opacity-20" />
          </div>
          
          {branches.map((branch) => (
            <div key={branch.id} className="relative flex flex-col items-center">
               <div className={`absolute top-0 w-1 h-20 bg-white/5 -translate-y-20 transition-all duration-500 ${activeNode === branch.id ? 'bg-blue-500 h-24 -translate-y-24 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : ''}`} />
               <MindMapNode 
                  {...branch} 
                  isActive={activeNode === branch.id}
                  onClick={() => handleNodeClick(branch.id)}
               />
            </div>
          ))}
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden flex flex-col items-center mt-12 w-full gap-8">
          {branches.map((branch) => (
            <MindMapNode 
              key={branch.id} 
              {...branch} 
              isActive={activeNode === branch.id}
              onClick={() => handleNodeClick(branch.id)}
            />
          ))}
        </div>
      </div>

      <div className="glass-card p-8 rounded-[2.5rem] border-blue-500/20 flex flex-col md:flex-row items-center gap-6 text-blue-200 shadow-xl">
        <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-[0_0_15px_rgba(0,102,204,0.5)] animate-pulse">
          <Info size={28} />
        </div>
        <p className="text-lg font-bold leading-relaxed text-center md:text-right">
          تم تصميم هذه الخريطة لتعزيز التفكير المنظومي. تذكر أن قوة أمان أي نظام تقاس بأضعف حلقاته؛ لذا يجب استخدام هذه الوسائل بشكل متكامل.
        </p>
      </div>
    </div>
  );
};

export default MindMap;
