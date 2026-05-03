import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';

export function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-slate-900 text-white">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-emerald-500 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20">
          <Eye className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold tracking-tighter">OptiTest AI</h1>
        <p className="text-emerald-400 font-medium mt-2">Triagem Visual Inteligente</p>
      </motion.div>
      
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        className="mt-12 h-1 bg-emerald-500 rounded-full overflow-hidden"
      >
        <div className="h-full bg-white/20 w-full animate-pulse" />
      </motion.div>
    </div>
  );
}
