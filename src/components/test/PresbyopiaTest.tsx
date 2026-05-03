import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { BookOpen, Check } from 'lucide-react';

interface PresbyopiaTestProps {
  onComplete: (add: number) => void;
}

const TEXTS = [
  { size: 24, text: 'A saúde visual é fundamental para o bem-estar.' },
  { size: 20, text: 'Este aplicativo utiliza algoritmos para triagem.' },
  { size: 16, text: 'O uso prolongado de telas pode causar fadiga ocular.' },
  { size: 14, text: 'Mantenha seus olhos lubrificados e faça pausas.' },
  { size: 12, text: 'Consulte regularmente um médico oftalmologista.' },
  { size: 10, text: 'OptiTest AI: Sua visão em primeiro lugar sempre.' },
  { size: 8,  text: 'Texto de verificação de precisão para presbiopia.' },
  { size: 6,  text: 'Este é o menor texto legível para teste ADD.' },
];

export function PresbyopiaTest({ onComplete }: PresbyopiaTestProps) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < TEXTS.length - 1) {
      setIndex(index + 1);
    } else {
      onComplete(3.00); // Max ADD
    }
  };

  const stop = () => {
    // Estimating ADD based on where they stopped
    // 0 -> 0.00, 7 -> 3.50
    const add = Math.max(0, (TEXTS.length - 1 - index) * 0.5);
    onComplete(add);
  };

  return (
    <div className="flex flex-col h-full items-center space-y-8 py-4">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-bold text-slate-800">Teste de Perto (Presbiopia)</h2>
        <p className="text-sm text-slate-500">Segure o celular na distância de leitura confortável (aprox. 35cm).</p>
      </div>

      <div className="flex-1 flex items-center justify-center bg-white w-full rounded-3xl p-6 border-2 border-dashed border-slate-200">
        <motion.p
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-slate-900 text-center font-medium leading-relaxed"
          style={{ fontSize: `${TEXTS[index].size}px` }}
        >
          {TEXTS[index].text}
        </motion.p>
      </div>

      <div className="w-full space-y-4">
        <Button 
          className="w-full h-16 bg-emerald-600 rounded-2xl text-lg font-bold"
          onClick={handleNext}
          variant={index === TEXTS.length - 1 ? 'outline' : 'default'}
        >
          Consigo ler claramente
        </Button>
        <Button 
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-red-100 text-red-600 hover:bg-red-50 hover:border-red-200"
          onClick={stop}
        >
          Começou a embaçar
        </Button>
      </div>

      <div className="flex gap-1">
        {TEXTS.map((_, i) => (
          <div key={i} className={`h-1 w-4 rounded-full ${i <= index ? 'bg-emerald-500' : 'bg-slate-200'}`} />
        ))}
      </div>
    </div>
  );
}
