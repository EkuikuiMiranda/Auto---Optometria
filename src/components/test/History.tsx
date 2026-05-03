import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/auth/AuthContext';
import { getUserTests } from '@/services/db';
import { TestResult } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Calendar, Activity, Download } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { jsPDF } from 'jspdf';

export function History() {
  const { user } = useAuth();
  const [tests, setTests] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      getUserTests(user.uid).then(results => {
        setTests(results);
        setLoading(false);
      });
    }
  }, [user]);

  const exportPDF = (test: TestResult) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('Relatório OptiTest AI', 20, 20);
    doc.setFontSize(12);
    doc.text(`Data: ${new Date(test.timestamp).toLocaleString()}`, 20, 30);
    doc.text(`Condição Estimada: ${test.condition}`, 20, 40);
    doc.text(`Confiabilidade: ${test.reliability}%`, 20, 45);
    doc.text('Resultados Ópticos:', 20, 60);
    doc.text(`Olho Direito: SPH ${test.refraction.od.sph.toFixed(2)} | CYL ${test.refraction.od.cyl.toFixed(2)} | Eixo ${test.refraction.od.axis}°`, 30, 70);
    doc.text(`Olho Esquerdo: SPH ${test.refraction.oe.sph.toFixed(2)} | CYL ${test.refraction.oe.cyl.toFixed(2)} | Eixo ${test.refraction.oe.axis}°`, 30, 80);
    if (test.refraction.add) doc.text(`ADD: +${test.refraction.add.toFixed(2)}`, 30, 90);
    doc.save(`OptiTest_Relatorio_${test.id}.pdf`);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ChevronLeft />
        </Button>
        <h1 className="text-xl font-bold">Meu Histórico</h1>
      </div>

      {loading ? (
        <div className="flex justify-center py-10 text-slate-400">Carregando...</div>
      ) : tests.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <Calendar className="w-12 h-12 text-slate-200 mx-auto" />
          <p className="text-slate-500">Nenhum teste encontrado.</p>
          <Button onClick={() => navigate('/test')} className="bg-emerald-600">Iniciar Primeiro Teste</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {tests.map((test) => (
            <Card key={test.id} className="border-none shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 border-b border-slate-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">
                        {format(new Date(test.timestamp), "dd 'de' MMMM", { locale: ptBR })}
                      </p>
                      <h3 className="text-lg font-bold text-slate-800">{test.condition}</h3>
                    </div>
                    <Badge variant="outline" className="text-[10px]">{test.reliability}% Conf.</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="text-xs">
                      <span className="text-slate-400">OD:</span>
                      <span className="ml-1 font-mono font-bold text-slate-600">{test.refraction.od.sph.toFixed(2)} SPH</span>
                    </div>
                    <div className="text-xs">
                      <span className="text-slate-400">OE:</span>
                      <span className="ml-1 font-mono font-bold text-slate-600">{test.refraction.oe.sph.toFixed(2)} SPH</span>
                    </div>
                  </div>
                </div>
                <div className="flex bg-slate-50/50">
                  <Button variant="ghost" className="flex-1 rounded-none border-r border-slate-100 text-xs gap-2 text-slate-500 h-10" onClick={() => exportPDF(test)}>
                    <Download className="w-3 h-3" /> PDF
                  </Button>
                  <Button variant="ghost" className="flex-1 rounded-none text-xs gap-2 text-emerald-600 h-10" onClick={() => navigate(`/test-details/${test.id}`)}>
                    Detalhes <ChevronRight className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
