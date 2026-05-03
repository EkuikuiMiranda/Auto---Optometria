import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';

interface AcuityTestProps {
  distance: number;
  onComplete: (od: string, oe: string) => void;
}

const LINES = [
  { label: '20/200', text: 'E', size: 100 },
  { label: '20/100', text: 'F P', size: 50 },
  { label: '20/70', text: 'T O Z', size: 35 },
  { label: '20/50', text: 'L P E D', size: 25 },
  { label: '20/40', text: 'P E C F D', size: 20 },
  { label: '20/30', text: 'E D F C Z P', size: 15 },
  { label: '20/25', text: 'F E L O P Z D', size: 12 },
  { label: '20/20', text: 'D E F P O T E C', size: 10 },
];

export function AcuityTest({ distance, onComplete }: AcuityTestProps) {
  const [side, setSide] = useState<'OD' | 'OE'>('OD');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [results, setResults] = useState({ OD: '20/200', OE: '20/200' });
  const [isTestStarted, setIsTestStarted] = useState(false);

  const handleNext = (correct: boolean) => {
    if (correct) {
      const currentLine = LINES[currentLineIndex];
      setResults(prev => ({ ...prev, [side]: currentLine.label }));
      if (currentLineIndex < LINES.length - 1) {
        setCurrentLineIndex(prev => prev + 1);
      } else {
        finishSide();
      }
    } else {
      finishSide();
    }
  };

  const finishSide = () => {
    if (side === 'OD') {
      setSide('OE');
      setCurrentLineIndex(0);
      setIsTestStarted(false);
    } else {
      onComplete(results.OD, results.OE);
    }
  };

  if (!isTestStarted) {
    return (
      <div className="flex flex-col items-center justify-center space-y-8 py-12">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center animate-pulse">
          <Eye className="w-12 h-12 text-emerald-600" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">
            Teste: Olho {side === 'OD' ? 'Direito' : 'Esquerdo'}
          </h2>
          <p className="text-slate-500 max-w-[250px]">
            Tampe o olho {side === 'OD' ? 'esquerdo' : 'direito'} com a mão. Mantenha a distância de {distance}m.
          </p>
        </div>
        <Button onClick={() => setIsTestStarted(true)} className="w-64 bg-emerald-600 rounded-2xl h-14 text-lg font-bold">
          Estou Pronto
        </Button>
      </div>
    );
  }

  const currentLine = LINES[currentLineIndex];

  return (
    <div className="flex flex-col h-full space-y-8 items-center bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="w-full flex justify-between items-center text-xs font-bold text-slate-400">
        <span>TAMPE O OLHO {side === 'OD' ? 'ESQUERDO' : 'DIREITO'}</span>
        <span className="text-emerald-600">{currentLine.label}</span>
      </div>

      <div className="flex-1 flex items-center justify-center bg-slate-50 w-full rounded-2xl p-8 min-h-[200px]">
        <motion.div
          key={currentLineIndex}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-bold tracking-[0.5em] text-slate-900 break-words text-center"
          style={{ fontSize: `${currentLine.size * (distance / 1)}px` }}
        >
          {currentLine.text}
        </motion.div>
      </div>

      <div className="w-full space-y-4">
        <p className="text-center font-medium text-slate-600">Você consegue ler esta linha?</p>
        <div className="grid grid-cols-2 gap-4">
          <Button 
            variant="outline" 
            className="h-20 rounded-2xl border-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
            onClick={() => handleNext(false)}
          >
            <XCircle className="w-6 h-6 mr-2" /> Não
          </Button>
          <Button 
            className="h-20 rounded-2xl bg-emerald-600 hover:bg-emerald-700"
            onClick={() => handleNext(true)}
          >
            <CheckCircle2 className="w-6 h-6 mr-2" /> Sim
          </Button>
        </div>
      </div>
    </div>
  );
}
