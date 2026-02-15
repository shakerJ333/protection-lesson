
import React from 'react';
import { CONCEPTS } from '../constants';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer, 
  Legend, 
  Tooltip 
} from 'recharts';
import { Users, LayoutDashboard, BrainCircuit } from 'lucide-react';

const ComparisonSection: React.FC = () => {
  // Transformation of data for multi-dimensional analysis
  const chartData = CONCEPTS.map(c => ({
    subject: c.title,
    efficiency: c.efficiency,
    feasibility: c.feasibility,
    ethics: c.ethicsScore,
    fullMark: 5,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 rounded-2xl border border-blue-500/30 text-right shadow-2xl">
          <p className="font-black text-white mb-2 border-b border-white/10 pb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex justify-between gap-6 text-xs mb-1" style={{ color: entry.color }}>
              <span className="font-bold">{entry.value} / 5</span>
              <span>{entry.name}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="animate-fade-in space-y-12 text-right">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-white neon-title">المقارنة والتحليل المعمق</h2>
        <p className="text-slate-400 max-w-xl mx-auto font-medium">نحلل هنا التوازن الدقيق بين القوة التقنية، وسهولة التطبيق، والالتزام الأخلاقي لكل وسيلة.</p>
      </div>

      {/* نشاط جماعي من الصورة */}
      <div className="security-card p-8 rounded-[2.5rem] border-r-8 border-blue-500 shadow-2xl flex flex-col md:flex-row items-center gap-8 group">
        <div className="bg-blue-600/20 p-6 rounded-full text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shrink-0">
          <Users size={48} />
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-black text-white flex items-center gap-3">
             نَشاط جماعي تحليلي
             <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/30">منهجية الكتاب</span>
          </h3>
          <p className="text-blue-100 font-bold leading-relaxed text-lg">
            مناقشة العلاقة الجدلية بين فعالية وسائل حماية البيانات وتحليلها، وجدواها وأثرها الأخلاقي.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 shadow-[0_0_5px_#0066CC]" />
              استكشاف التوازن بين الأمان القصوى وتجربة المستخدم اليومية.
            </div>
            <div className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 shadow-[0_0_5px_#0066CC]" />
              تقييم الأثر المجتمعي لتبني تقنيات الحماية المتقدمة.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Table View */}
        <div className="glass-card rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col">
          <div className="p-6 bg-white/5 border-b border-white/10 flex items-center gap-3">
            <LayoutDashboard size={20} className="text-blue-400" />
            <h3 className="font-black text-white">جدول التقييم الشامل</h3>
          </div>
          <div className="overflow-x-auto flex-grow">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-blue-600/20 text-blue-100 font-bold text-xs uppercase tracking-wider">
                  <th className="p-4 border-l border-white/10">الوسيلة</th>
                  <th className="p-4 border-l border-white/10">الفعالية</th>
                  <th className="p-4">الأثر الأخلاقي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {CONCEPTS.map(c => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4 font-bold text-white border-l border-white/10">
                      <div className="flex items-center gap-2">
                        <span>{c.icon}</span>
                        <span className="text-sm">{c.title}</span>
                      </div>
                    </td>
                    <td className="p-4 border-l border-white/10">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(v => (
                          <div key={v} className={`h-1 w-3 rounded-full ${v <= c.efficiency ? 'bg-blue-500 shadow-[0_0_5px_#0066CC]' : 'bg-white/10'}`} />
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-xs text-blue-200 italic">
                      {c.ethics}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Improved Data Analysis: Radar Chart */}
        <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl flex flex-col items-center justify-center">
          <div className="w-full mb-8 text-center">
            <h3 className="text-2xl font-black text-white flex items-center justify-center gap-4">
               <BrainCircuit size={28} className="text-emerald-400" />
               رادار توازن الوسائل
            </h3>
            <p className="text-xs text-slate-400 mt-2">مقارنة بصرية متعددة الأبعاد لكافة الوسائل</p>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#ffffff22" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 5]} hide />
                
                <Radar
                  name="الفعالية"
                  dataKey="efficiency"
                  stroke="#0066CC"
                  fill="#0066CC"
                  fillOpacity={0.3}
                />
                <Radar
                  name="الجدوى"
                  dataKey="feasibility"
                  stroke="#00A86B"
                  fill="#00A86B"
                  fillOpacity={0.3}
                />
                <Radar
                  name="الأثر الأخلاقي"
                  dataKey="ethics"
                  stroke="#FFB800"
                  fill="#FFB800"
                  fillOpacity={0.3}
                />
                
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px', fontSize: '10px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10 text-[10px] text-slate-400 leading-relaxed text-center">
             يساعدك هذا الرسم البياني على فهم أن كل وسيلة حماية هي حل وسط (Trade-off)؛ فمثلاً التشفير عالي الفعالية لكنه قد يتطلب جهداً تقنياً أكبر (جدوى متوسطة).
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonSection;
