
import React from 'react';
import { CITIZENSHIP_POINTS } from '../constants';
import { Lock, Shield, Users, AlertOctagon, Eye, Scale } from 'lucide-react';

const IconMap: Record<string, any> = {
  Lock: <Lock size={32} />,
  Shield: <Shield size={32} />,
  Users: <Users size={32} />,
  AlertOctagon: <AlertOctagon size={32} />,
  Eye: <Eye size={32} />,
  Scale: <Scale size={32} />
};

const CitizenshipSection: React.FC = () => {
  return (
    <div className="animate-fade-in space-y-12 text-right">
      <div className="bg-blue-600 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-4xl font-black mb-4 relative z-10 neon-title">المواطنة الرَّقمية</h2>
        <p className="text-blue-100 text-lg opacity-90 max-w-2xl relative z-10 leading-relaxed font-bold">
          مجموعة من المبادئ والقيم التي تضمن استخداماً مسؤولاً، آمناً، وأخلاقياً للتكنولوجيا.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CITIZENSHIP_POINTS.map((point, idx) => (
          <div key={idx} className="glass-card p-8 rounded-[2.5rem] border border-white/10 group hover:border-blue-500/50 transition-all hover:scale-105 shadow-xl">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
              {IconMap[point.icon]}
            </div>
            <h3 className="text-xl font-black text-white mb-4 group-hover:text-blue-400 transition-colors">
              {point.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              {point.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="security-card p-10 rounded-[3rem] border border-blue-500/20 shadow-2xl mt-12">
        <h3 className="text-2xl font-black mb-6 flex items-center gap-4">
          <div className="w-3 h-10 bg-blue-500 rounded-full shadow-[0_0_10px_#0066CC]" />
          لماذا المواطنة الرقمية؟
        </h3>
        <p className="text-blue-100 text-lg leading-relaxed font-medium">
          في عصرنا الحالي، أصبحت هويتنا الرقمية لا تقل أهمية عن هويتنا الواقعية. حماية البيانات ليست مجرد إجراء تقني، بل هي ممارسة أخلاقية ومسؤولية قانونية تقع على عاتق كل مواطن رقمي لضمان بيئة آمنة للجميع.
        </p>
      </div>
    </div>
  );
};

export default CitizenshipSection;
