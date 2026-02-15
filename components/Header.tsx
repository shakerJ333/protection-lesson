
import React from 'react';
import { Shield, Home, Menu, X } from 'lucide-react';
import { playSound, SOUNDS } from '../audio';

interface HeaderProps {
  activeSection: string;
  onNavigate: (s: any) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'intro', label: 'الانطلاق' },
    { id: 'concepts', label: 'المفاهيم' },
    { id: 'citizenship', label: 'المواطنة' },
    { id: 'mindmap', label: 'الخريطة' },
    { id: 'comparison', label: 'المقارنة' },
    { id: 'activities', label: 'الأنشطة' },
    { id: 'evaluation', label: 'التقويم' },
    { id: 'homework', label: 'الواجبات' },
  ];

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
  };

  const toggleMenu = () => {
    playSound(SOUNDS.POP);
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-white/10 shadow-2xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-white font-black group text-right"
        >
          <div className="p-2 bg-blue-600 rounded-xl text-white group-hover:rotate-12 transition-transform shadow-[0_0_15px_#0066CC] shrink-0">
            <Shield fill="currentColor" size={24} />
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-xl md:text-2xl tracking-tight">وسائل حماية البيانات</span>
            <span className="text-[10px] md:text-xs text-blue-400 font-bold hidden sm:block">مدرسة حي مشهور الاساسية المختلطة</span>
          </div>
        </button>

        <nav className="hidden xl:flex items-center gap-2">
          <button 
            onClick={() => handleNavClick('home')}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all ${activeSection === 'home' ? 'bg-blue-600 text-white shadow-[0_0_15px_#0066CC]' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <Home size={20} />
          </button>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-black transition-all ${activeSection === item.id ? 'bg-blue-600 text-white shadow-[0_0_15px_#0066CC]' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button 
          className="xl:hidden p-3 bg-white/5 rounded-2xl text-white shadow-sm border border-white/10"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden glass-card border-b border-white/10 animate-fade-in absolute top-20 left-4 right-4 rounded-3xl overflow-hidden shadow-2xl z-50">
          <div className="flex flex-col p-4 gap-2">
            <div className="p-4 border-b border-white/10 mb-2">
               <p className="text-xs text-blue-400 font-black text-center mb-1">مدرسة حي مشهور الاساسية المختلطة</p>
            </div>
            <button 
              onClick={() => { handleNavClick('home'); setIsMenuOpen(false); }}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 text-right font-black text-white"
            >
              <div className="p-2 bg-white/5 rounded-lg"><Home size={18} /></div> الرئيسية
            </button>
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => { handleNavClick(item.id); setIsMenuOpen(false); }}
                className={`p-4 rounded-2xl text-right font-black transition-all ${activeSection === item.id ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5 text-slate-300'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
