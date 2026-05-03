import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { AnamnesisData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'motion/react';

interface AnamnesisProps {
  onComplete: (data: AnamnesisData) => void;
}

export function Anamnesis({ onComplete }: AnamnesisProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<AnamnesisData>>({
    ageRange: '19–39',
    visionDiff: 'ambos',
    headaches: 'nunca',
    eyeBurn: false,
    screenTime: '3–5h',
    wearsGlasses: false,
    nightBlur: false,
    familyHistory: false,
    needsAwayText: false,
  });

  const next = () => {
    if (step < 5) setStep(step + 1);
    else onComplete(data as AnamnesisData);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800">Anamnese</h2>
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">Passo {step}/5</span>
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        {step === 1 && (
          <div className="space-y-4">
            <Label className="text-lg font-semibold">1. Qual sua idade?</Label>
            <RadioGroup value={data.ageRange} onValueChange={(v) => setData({ ...data, ageRange: v })}>
              {['0–18', '19–39', '40–55', '56+'].map((age) => (
                <div key={age} className="flex items-center space-x-2 p-3 rounded-xl border border-slate-200">
                  <RadioGroupItem value={age} id={age} />
                  <Label htmlFor={age} className="flex-1 cursor-pointer">{age}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Label className="text-lg font-semibold">2. Dificuldade para enxergar:</Label>
            <RadioGroup value={data.visionDiff} onValueChange={(v: any) => setData({ ...data, visionDiff: v })}>
              {[
                { id: 'longe', label: 'De Longe' },
                { id: 'perto', label: 'De Perto' },
                { id: 'ambos', label: 'Ambos' },
              ].map((item) => (
                <div key={item.id} className="flex items-center space-x-2 p-3 rounded-xl border border-slate-200">
                  <RadioGroupItem value={item.id} id={item.id} />
                  <Label htmlFor={item.id} className="flex-1 cursor-pointer">{item.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Label className="text-lg font-semibold">3. Sintomas Frequentes</Label>
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-500">Dores de cabeça?</Label>
              <RadioGroup value={data.headaches} onValueChange={(v: any) => setData({ ...data, headaches: v })}>
                {['nunca', 'as-vezes', 'frequente'].map((val) => (
                  <div key={val} className="flex items-center space-x-2 p-3 rounded-xl border border-slate-200">
                    <RadioGroupItem value={val} id={val} />
                    <Label htmlFor={val} className="capitalize flex-1 cursor-pointer">{val.replace('-', ' ')}</Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 mt-4">
                <Label htmlFor="eyeBurn" className="font-medium">Sente ardor ocular?</Label>
                <Switch id="eyeBurn" checked={data.eyeBurn} onCheckedChange={(v) => setData({ ...data, eyeBurn: v })} />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <Label className="text-lg font-semibold">4. Hábitos e Histórico</Label>
            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-500">Tempo diário de tela?</Label>
              <RadioGroup value={data.screenTime} onValueChange={(v) => setData({ ...data, screenTime: v })}>
                {['1–2h', '3–5h', '6–8h', '8h+'].map((val) => (
                  <div key={val} className="flex items-center space-x-2 p-3 rounded-xl border border-slate-200">
                    <RadioGroupItem value={val} id={val} />
                    <Label htmlFor={val} className="flex-1 cursor-pointer">{val}</Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 mt-4">
                <Label htmlFor="familyHistory" className="font-medium">Histórico familiar de problemas?</Label>
                <Switch id="familyHistory" checked={data.familyHistory} onCheckedChange={(v) => setData({ ...data, familyHistory: v })} />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <Label className="text-lg font-semibold">5. Uso de Correção</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200">
                <Label htmlFor="wearsGlasses" className="font-medium">Usa óculos ou lentes?</Label>
                <Switch id="wearsGlasses" checked={data.wearsGlasses} onCheckedChange={(v) => setData({ ...data, wearsGlasses: v })} />
              </div>

              {data.wearsGlasses && (
                <div className="pt-4 space-y-3">
                  <Label className="text-sm font-medium text-slate-500">Eles melhoram a visão?</Label>
                  <RadioGroup value={data.glassesImprove} onValueChange={(v: any) => setData({ ...data, glassesImprove: v })}>
                    {['muito', 'pouco', 'não'].map((val) => (
                      <div key={val} className="flex items-center space-x-2 p-3 rounded-xl border border-slate-200">
                        <RadioGroupItem value={val} id={val} />
                        <Label htmlFor={val} className="capitalize flex-1 cursor-pointer">{val}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 mt-4">
                <Label htmlFor="needsAwayText" className="font-medium">Precisa afastar textos para ler?</Label>
                <Switch id="needsAwayText" checked={data.needsAwayText} onCheckedChange={(v) => setData({ ...data, needsAwayText: v })} />
              </div>
            </div>
          </div>
        )}

        <Button onClick={next} className="w-full bg-emerald-600 h-12 rounded-xl mt-6">
          {step === 5 ? 'Finalizar Anamnese' : 'Próximo'}
        </Button>
      </motion.div>
    </div>
  );
}
