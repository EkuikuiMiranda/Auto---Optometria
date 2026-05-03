import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

interface AstigmatismTestProps {
  onComplete: (odCyl: number, odAxis: number, oeCyl: number, oeAxis: number) => void;
}

const RADIAL_LINES = [
  { angle: 0, label: '3 - 9h' },
  { angle: 30, label: '2 - 8h' },
  { angle: 60, label: '1 - 7h' },
  { angle: 90, label: '12 - 6h' },
  { angle: 120, label: '11 - 5h' },
  { angle: 150, label: '10 - 4h' },
];

export function AstigmatismTest({ onComplete }: AstigmatismTestProps) {
  const [side, setSide] = useState<'OD' | 'OE'>('OD');
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [results, setResults] = useState<{ OD: { cyl: number, axis: number }, OE: { cyl: number, axis: number } }>({
    OD: { cyl: 0, axis: 0 },
    OE: { cyl: 0, axis: 0 }
  });

  const toggleLine = (index: number) => {
    setSelectedIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const calculateAxis = () => {
    if (selectedIndices.length === 0) return { cyl: 0, axis: 0 };
    if (selectedIndices.length === RADIAL_LINES.length) return { cyl: 0, axis: 0 };
    
    // Simplistic calculation: axis is average of selected angles rotated 90 deg
    const avgAngle = selectedIndices.reduce((sum, i) => sum + RADIAL_LINES[i].angle, 0) / selectedIndices.length;
    const axis = (avgAngle + 90) % 180;
    const cyl = -0.5 * selectedIndices.length; // Estimating 0.5 CYL per "step" of darkness difference
    return { cyl, axis };
  };

  const next = () => {
    const sideResult = calculateAxis();
    if (side === 'OD') {
      setResults(prev => ({ ...prev, OD: sideResult }));
      setSide('OE');
      setSelectedIndices([]);
    } else {
      const finalOE = sideResult;
      onComplete(results.OD.cyl, results.OD.axis, finalOE.cyl, finalOE.axis);
    }
  };

  return (
    <div className="flex flex-col h-full items-center space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800">Teste de Astigmatismo ({side})</h2>
        <p className="text-sm text-slate-500">Quais grupos de linhas parecem MAIS ESCUROS ou MAIS NÍTIDOS?</p>
      </div>

      <div className="relative w-64 h-64 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-2 h-2 bg-slate-900 rounded-full" />
        </div>
        
        {RADIAL_LINES.map((line, i) => (
          <button
            key={i}
            onClick={() => toggleLine(i)}
            className={`absolute h-full w-2 flex flex-col justify-between items-center transition-all duration-300`}
            style={{ transform: `rotate(${line.angle}deg)` }}
          >
            <div className={`w-1 h-24 rounded-full transition-all ${selectedIndices.includes(i) ? 'bg-emerald-600 w-2 scale-y-110 shadow-lg' : 'bg-slate-300'}`} />
            <div className={`w-1 h-24 rounded-full transition-all ${selectedIndices.includes(i) ? 'bg-emerald-600 w-2 scale-y-110 shadow-lg' : 'bg-slate-300'}`} />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
        {RADIAL_LINES.map((line, i) => (
          <Button
            key={i}
            variant={selectedIndices.includes(i) ? 'default' : 'outline'}
            className={`text-xs h-10 rounded-xl ${selectedIndices.includes(i) ? 'bg-emerald-600' : ''}`}
            onClick={() => toggleLine(i)}
          >
            {line.label}
          </Button>
        ))}
      </div>

      <div className="pt-4 w-full space-y-3">
        <Button 
          variant="outline" 
          className="w-full text-slate-500 h-12 rounded-xl"
          onClick={() => { setSelectedIndices([]); next(); }}
        >
          Todas parecem iguais
        </Button>
        <Button 
          onClick={next} 
          className="w-full bg-slate-900 h-14 rounded-2xl text-lg font-bold"
          disabled={selectedIndices.length === 0}
        >
          {side === 'OD' ? 'Próximo Olho' : 'Finalizar Teste'}
        </Button>
      </div>
    </div>
  );
}
