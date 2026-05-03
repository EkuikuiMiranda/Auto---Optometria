import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, Link } from 'react-router-dom';
import { Home, ClipboardList, User, Settings, PlusCircle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  const location = useLocation();
  const hideNav = ['/login', '/signup', '/splash'].includes(location.pathname);

  const navItems = [
    { icon: Home, label: 'Início', path: '/' },
    { icon: ClipboardList, label: 'Histórico', path: '/history' },
    { icon: PlusCircle, label: 'Novo Teste', path: '/test', primary: true },
    { icon: User, label: 'Perfil', path: '/profile' },
    { icon: Settings, label: 'Ajustes', path: '/settings' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden shadow-2xl relative">
      {/* Status Bar Mock (iOS/Android feel) */}
      <div className="h-6 bg-slate-900 flex justify-between items-center px-4 text-[10px] b-slate-500 font-mono text-white/80">
        <span>OptiTest AI</span>
        <span>12:30</span>
      </div>

      <main className="flex-1 overflow-y-auto pb-20 pt-4 px-4 scrollbar-hide flex flex-col">
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="py-4 text-center">
          <p className="text-[10px] text-slate-400 font-medium">Desenvolvido por Ekuikui Miranda</p>
        </div>
      </main>

      {!hideNav && (
        <nav className="h-20 bg-white/80 backdrop-blur-lg border-t border-slate-200 flex items-center justify-around px-2 absolute bottom-0 w-full z-50">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-300",
                location.pathname === item.path ? "text-emerald-600" : "text-slate-400 hover:text-slate-600",
                item.primary && "relative -top-8 bg-emerald-600 text-white rounded-full p-4 shadow-lg scale-110 active:scale-95"
              )}
            >
              <item.icon className={cn(item.primary ? "w-8 h-8" : "w-6 h-6")} />
              {!item.primary && <span className="text-[10px] mt-1 font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
