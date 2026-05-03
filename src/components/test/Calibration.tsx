import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Ruler, Monitor } from 'lucide-react';
import { motion } from 'motion/react';

interface CalibrationProps {
  onComplete: (distance: number) => void;
}

export function Calibration({ onComplete }: CalibrationProps) {
  const [distance, setDistance] = useState('1');

  return (
    <div className="space-y-6 text-center">
      <div className="bg-emerald-50 p-6 rounded-3xl flex justify-center mb-4">
        <Ruler className="w-12 h-12 text-emerald-600" />
      </div>
      
      <h2 className="text-2xl font-bold text-slate-800">Calibração</h2>
      <p className="text-sm text-slate-500">
        Para resultados precisos, selecione a distância que você pretende ficar da tela durante o teste.
      </p>

      <div className="space-y-4 py-6">
        <RadioGroup value={distance} onValueChange={setDistance}>
          {[
            { id: '1', label: '1 Metro', desc: 'Ideal para celulares e tablets' },
            { id: '2', label: '2 Metros', desc: 'Ideal para telas maiores' },
            { id: '3', label: '3 Metros', desc: 'Ambiente amplo / Smart TVs' },
          ].map((item) => (
            <div key={item.id} className="flex items-center space-x-2 p-4 rounded-2xl border border-slate-200 bg-white text-left">
              <RadioGroupItem value={item.id} id={item.id} />
              <Label htmlFor={item.id} className="flex-1 cursor-pointer">
                <p className="font-bold text-slate-800">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 mb-6 flex items-start gap-3 text-left">
        <Monitor className="w-5 h-5 text-amber-500 shrink-0" />
        <p className="text-xs text-amber-800">
          Certifique-se de que o brilho da tela está em nível confortável e não há reflexos diretos.
        </p>
      </div>

      <Button onClick={() => onComplete(parseInt(distance))} className="w-full bg-slate-900 h-14 rounded-2xl text-lg font-bold">
        Confirmar Distância
      </Button>
    </div>
  );
}
