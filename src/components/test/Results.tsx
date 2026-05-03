import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TestResult, AnamnesisData, AcuityResult, RefractionResult } from '@/types';
import { saveTestResult } from '@/services/db';
import { useAuth } from '@/components/auth/AuthContext';
import { analyzeTestResults } from '@/lib/gemini';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Share2, AlertCircle, CheckCircle2, ChevronLeft, RefreshCw, Sparkles } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { toast } from 'sonner';
import { motion } from 'motion/react';

interface ResultsProps {
  anamnesis: AnamnesisData;
  acuity: AcuityResult;
  refraction: RefractionResult;
  onRestart: () => void;
}

export function Results({ anamnesis, acuity, refraction, onRestart }: ResultsProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [aiReport, setAiReport] = useState<any>(null);
  const [finalResult, setFinalResult] = useState<TestResult | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const processResults = async () => {
      // 1. Determine Condition
      let condition = "Visão Normal";
      if (refraction.od.sph < -0.5 || refraction.oe.sph < -0.5) condition = "Miopia";
      else if (refraction.od.sph > 0.5 || refraction.oe.sph > 0.5) condition = "Hipermetropia";
      
      if (refraction.od.cyl < -0.25 || refraction.oe.cyl < -0.25) {
        condition += condition === "Visão Normal" ? "Astigmatismo" : " com Astigmatismo";
      }
      
      if (refraction.add && refraction.add > 0) {
        condition += condition === "Visão Normal" ? "Presbiopia" : " e Presbiopia";
      }

      // 2. Call AI
      const aiData = await analyzeTestResults({ anamnesis, acuity, refraction });
      setAiReport(aiData);

      // 3. Save to DB
      if (user) {
        const testData: Omit<TestResult, 'id'> = {
          userId: user.uid,
          timestamp: new Date().toISOString(),
          anamnesis,
          acuity,
          refraction,
          reliability: aiData?.reliabilityScore || 85,
          condition: aiData?.suggestedCondition || condition
        };
        try {
          const id = await saveTestResult(testData);
          setFinalResult({ ...testData, id });
        } catch (e) {
          toast.error("Erro ao salvar resultado.");
        }
      }
      setLoading(false);
    };

    processResults();
  }, []);

  const exportPDF = () => {
    if (!finalResult) return;
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.text('Relatório OptiTest AI', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Data: ${new Date(finalResult.timestamp).toLocaleString()}`, 20, 30);
    doc.text(`Condição Estimada: ${finalResult.condition}`, 20, 40);
    doc.text(`Confiabilidade: ${finalResult.reliability}%`, 20, 45);
    
    doc.text('Resultados Ópticos:', 20, 60);
    doc.text(`Olho Direito: SPH ${finalResult.refraction.od.sph.toFixed(2)} | CYL ${finalResult.refraction.od.cyl.toFixed(2)} | Eixo ${finalResult.refraction.od.axis}°`, 30, 70);
    doc.text(`Olho Esquerdo: SPH ${finalResult.refraction.oe.sph.toFixed(2)} | CYL ${finalResult.refraction.oe.cyl.toFixed(2)} | Eixo ${finalResult.refraction.oe.axis}°`, 30, 80);
    if (finalResult.refraction.add) doc.text(`ADD: +${finalResult.refraction.add.toFixed(2)}`, 30, 90);

    doc.setFontSize(10);
    doc.setTextColor(150, 0, 0);
    doc.text('AVISO LEGAL: Este resultado é uma estimativa educacional e de triagem.', 20, 110);
    doc.text('Não substitui uma consulta médica oficial.', 20, 115);

    doc.save(`OptiTest_Relatorio_${finalResult.id}.pdf`);
    toast.success("PDF gerado!");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6">
        <RefreshCw className="w-12 h-12 text-emerald-600 animate-spin" />
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Processando sua visão...</h2>
          <p className="text-slate-500 text-sm">Nossa IA está analisando seus padrões.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-2 mb-2">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ChevronLeft />
        </Button>
        <h1 className="text-xl font-bold">Resultado Estimado</h1>
      </div>

      <Card className="bg-emerald-600 text-white border-none shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8" />
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-3xl font-black">{finalResult?.condition}</CardTitle>
            <Badge className="bg-white text-emerald-700 border-none">{finalResult?.reliability}% Confiável</Badge>
          </div>
          <CardDescription className="text-emerald-50 text-sm">Análise inteligente baseada em seus testes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-4 border-t border-white/20">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase opacity-70">Olho Direito</p>
              <p className="text-xl font-mono font-bold leading-tight">
                {finalResult?.refraction.od.sph.toFixed(2)} SPH<br/>
                <span className="text-sm opacity-80">{finalResult?.refraction.od.cyl.toFixed(2)} CYL</span>
              </p>
            </div>
            <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase opacity-70">Olho Esquerdo</p>
              <p className="text-xl font-mono font-bold leading-tight">
                {finalResult?.refraction.oe.sph.toFixed(2)} SPH<br/>
                <span className="text-sm opacity-80">{finalResult?.refraction.oe.cyl.toFixed(2)} CYL</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none bg-white shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-emerald-600">
            <Sparkles className="w-4 h-4 fill-current" />
            <CardTitle className="text-sm font-bold uppercase tracking-wider">Insights da IA</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-600 text-sm leading-relaxed italic">
            "{aiReport?.analysis || 'Padrão visual equilibrado com leve indicação de correção.'}"
          </p>
          <div className="flex gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500">
              Padrão detectado: <strong>{aiReport?.suggestedCondition}</strong>
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex gap-3">
        <AlertCircle className="text-amber-500 shrink-0" />
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase mb-1">Aviso Legal Importante</p>
          <p className="text-[10px] text-amber-700 leading-tight">
            ESTE RESULTADO NÃO É UMA PRESCRIÇÃO MÉDICA. Trata-se de uma estimativa preliminar baseada em sua auto-avaliação. 
            Consulte um oftalmologista ou optometrista para exames clínicos.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" className="h-14 rounded-2xl gap-2 border-slate-200" onClick={exportPDF}>
          <Download className="w-4 h-4" /> PDF
        </Button>
        <Button className="h-14 rounded-2xl gap-2 bg-emerald-600" onClick={onRestart}>
          <RefreshCw className="w-4 h-4" /> Novo Teste
        </Button>
      </div>

      <Button variant="ghost" className="w-full text-slate-400 text-xs" onClick={() => navigate('/')}>
        Voltar ao Dashboard
      </Button>
    </div>
  );
}
