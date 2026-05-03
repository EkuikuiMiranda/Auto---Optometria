import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, Minus, Plus } from 'lucide-react';

interface ComparisonTestProps {
  onComplete: (odSph: number, oeSph: number) => void;
}

export function ComparisonTest({ onComplete }: ComparisonTestProps) {
  const [side, setSide] = useState<'OD' | 'OE'>('OD');
  const [sph, setSph] = useState(0);
  const [step, setStep] = useState(0);
  const [results, setResults] = useState({ OD: 0, OE: 0 });

  const handleChoice = (isBetterWithMoreMinus: boolean) => {
    const adjustment = isBetterWithMoreMinus ? -0.5 : 0.5;
    const newSph = sph + adjustment;
    
    if (step < 5) {
      setSph(newSph);
      setStep(prev => prev + 1);
    } else {
      finishSide(newSph);
    }
  };

  const finishSide = (finalSph: number) => {
    if (side === 'OD') {
      setResults(prev => ({ ...prev, OD: finalSph }));
      setSide('OE');
      setSph(0);
      setStep(0);
    } else {
      onComplete(results.OD, finalSph);
    }
  };

  return (
    <div className="flex flex-col h-full items-center space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800">Comparação Visual ({side})</h2>
        <p className="text-sm text-slate-500">Qual das imagens parece mais nítida ou confortável?</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full flex-1 min-h-[300px]">
        {/* Option A: Current Estimate */}
        <button 
          onClick={() => handleChoice(true)}
          className="flex flex-col items-center justify-center bg-red-500/10 rounded-3xl border-2 border-red-500/20 hover:border-red-500 transition-all p-4"
        >
          <div className="w-full aspect-square bg-white rounded-2xl flex items-center justify-center p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-red-500/5" />
            <div 
              className="text-4xl font-bold text-slate-900 transition-all"
              style={{ filter: `blur(${Math.abs(sph - 0.5)}px)` }}
            >
              8 5 0
            </div>
          </div>
          <p className="mt-4 font-bold text-red-700">OPÇÃO A</p>
        </button>

        {/* Option B: Alternative Estimate */}
        <button 
          onClick={() => handleChoice(false)}
          className="flex flex-col items-center justify-center bg-emerald-500/10 rounded-3xl border-2 border-emerald-500/20 hover:border-emerald-500 transition-all p-4"
        >
          <div className="w-full aspect-square bg-white rounded-2xl flex items-center justify-center p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-emerald-500/5" />
            <div 
              className="text-4xl font-bold text-slate-900 transition-all"
              style={{ filter: `blur(${Math.abs(sph + 0.5)}px)` }}
            >
              8 5 0
            </div>
          </div>
          <p className="mt-4 font-bold text-emerald-700">OPÇÃO B</p>
        </button>
      </div>

      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-emerald-500 transition-all duration-500" 
          style={{ width: `${(step / 6) * 100}%` }}
        />
      </div>

      <div className="flex gap-4 w-full">
         <Button 
          variant="outline" 
          className="flex-1 h-12 rounded-xl"
          onClick={() => handleChoice(sph === 0)}
        >
          Iguais
        </Button>
      </div>
    </div>
  );
}
