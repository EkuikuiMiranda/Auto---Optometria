import React, { useState } from 'react';
import { Anamnesis } from './Anamnesis';
import { Calibration } from './Calibration';
import { AcuityTest } from './AcuityTest';
import { ComparisonTest } from './ComparisonTest';
import { AstigmatismTest } from './AstigmatismTest';
import { PresbyopiaTest } from './PresbyopiaTest';
import { Results } from './Results';
import { AnamnesisData, AcuityResult, RefractionResult } from '@/types';
import { motion, AnimatePresence } from 'motion/react';

type TestStep = 'anamnesis' | 'calibration' | 'acuity' | 'comparison' | 'astigmatism' | 'presbyopia' | 'results';

export function TestFlow() {
  const [step, setStep] = useState<TestStep>('anamnesis');
  const [data, setData] = useState<{
    anamnesis?: AnamnesisData;
    distance?: number;
    acuity?: AcuityResult;
    refraction?: RefractionResult;
  }>({});

  const handleAnamnesisComplete = (anamnesis: AnamnesisData) => {
    setData(prev => ({ ...prev, anamnesis }));
    setStep('calibration');
  };

  const handleCalibrationComplete = (distance: number) => {
    setData(prev => ({ ...prev, distance }));
    setStep('acuity');
  };

  const handleAcuityComplete = (od: string, oe: string) => {
    setData(prev => ({ ...prev, acuity: { od, oe, binocular: '20/20', distance: data.distance || 1 } }));
    setStep('comparison');
  };

  const handleComparisonComplete = (odSph: number, oeSph: number) => {
    setData(prev => ({ 
      ...prev, 
      refraction: { 
        od: { sph: odSph, cyl: 0, axis: 0 }, 
        oe: { sph: oeSph, cyl: 0, axis: 0 } 
      } 
    }));
    setStep('astigmatism');
  };

  const handleAstigmatismComplete = (odCyl: number, odAxis: number, oeCyl: number, oeAxis: number) => {
    setData(prev => ({
      ...prev,
      refraction: {
        ...prev.refraction!,
        od: { ...prev.refraction!.od, cyl: odCyl, axis: odAxis },
        oe: { ...prev.refraction!.oe, cyl: oeCyl, axis: oeAxis },
      }
    }));
    
    // Skip presbyopia if young and no signs
    if (data.anamnesis && (parseInt(data.anamnesis.ageRange) < 40 && !data.anamnesis.needsAwayText)) {
      setStep('results');
    } else {
      setStep('presbyopia');
    }
  };

  const handlePresbyopiaComplete = (add: number) => {
    setData(prev => ({
      ...prev,
      refraction: {
        ...prev.refraction!,
        add
      }
    }));
    setStep('results');
  };

  const restart = () => {
    setData({});
    setStep('anamnesis');
  };

  return (
    <div className="h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {step === 'anamnesis' && <Anamnesis onComplete={handleAnamnesisComplete} />}
          {step === 'calibration' && <Calibration onComplete={handleCalibrationComplete} />}
          {step === 'acuity' && <AcuityTest distance={data.distance || 1} onComplete={handleAcuityComplete} />}
          {step === 'comparison' && <ComparisonTest onComplete={handleComparisonComplete} />}
          {step === 'astigmatism' && <AstigmatismTest onComplete={handleAstigmatismComplete} />}
          {step === 'presbyopia' && <PresbyopiaTest onComplete={handlePresbyopiaComplete} />}
          {step === 'results' && (
            <Results 
              anamnesis={data.anamnesis!} 
              acuity={data.acuity!} 
              refraction={data.refraction!} 
              onRestart={restart}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
