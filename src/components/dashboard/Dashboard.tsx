import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/auth/AuthContext';
import { getUserTests } from '@/services/db';
import { TestResult } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Play, History, Download, Settings, HelpCircle, Activity, ShieldCheck, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Dashboard() {
  const { user, profile } = useAuth();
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

  const lastTest = tests[0];

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-sm text-slate-400 font-medium italic">Olá, {profile?.name.split(' ')[0]}</h2>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Status Visual</h1>
        </div>
        <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
          <Activity className="text-emerald-600 w-6 h-6" />
        </div>
      </div>

      {/* Hero Card */}
      <Card className="bg-slate-900 text-white border-none shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl -mr-16 -mt-16" />
        <CardHeader className="relative z-10">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            Novo Auto Teste
            <Badge variant="secondary" className="bg-emerald-500 text-white border-none text-[10px]">IA Ativa</Badge>
          </CardTitle>
          <CardDescription className="text-slate-300">Inicie uma triagem visual inteligente em menos de 5 minutos.</CardDescription>
        </CardHeader>
        <CardContent className="relative z-10">
          <Button 
            className="w-full bg-emerald-500 hover:bg-emerald-600 h-14 rounded-2xl text-lg font-bold gap-2 shadow-lg shadow-emerald-500/30"
            onClick={() => navigate('/test')}
          >
            <Play className="fill-current" /> Iniciar Agora
          </Button>
        </CardContent>
      </Card>

      {/* Last Result summary */}
      {lastTest && (
        <Card className="border-none shadow-md">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-slate-500">Último Resultado</CardTitle>
              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">{lastTest.reliability}% Confiável</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Olho Direito</p>
                <p className="text-lg font-mono font-bold text-slate-800">
                  {lastTest.refraction.od.sph > 0 ? '+' : ''}{lastTest.refraction.od.sph.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Olho Esquerdo</p>
                <p className="text-lg font-mono font-bold text-slate-800">
                  {lastTest.refraction.oe.sph > 0 ? '+' : ''}{lastTest.refraction.oe.sph.toFixed(2)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-amber-50 p-3 rounded-xl border border-amber-100">
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <span>Condição Provável: <strong className="text-slate-800">{lastTest.condition}</strong></span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Button variant="outline" className="h-24 flex flex-col items-start p-4 rounded-3xl bg-white border-slate-100" onClick={() => navigate('/history')}>
          <History className="text-emerald-500 mb-2" />
          <span className="font-bold text-slate-800">Histórico</span>
          <span className="text-[10px] text-slate-400 font-medium">Ver testes antigos</span>
        </Button>
        <Button variant="outline" className="h-24 flex flex-col items-start p-4 rounded-3xl bg-white border-slate-100" onClick={() => navigate('/profile')}>
          <ShieldCheck className="text-emerald-500 mb-2" />
          <span className="font-bold text-slate-800">Relatório</span>
          <span className="text-[10px] text-slate-400 font-medium">Exportar PDF</span>
        </Button>
      </div>

      {/* History List Mini */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-bold text-slate-800">Atividade Recente</h3>
          <Button variant="ghost" size="sm" className="text-emerald-600 font-bold text-xs" onClick={() => navigate('/history')}>Ver Tudo</Button>
        </div>
        {tests.length === 0 && !loading && (
          <div className="text-center p-8 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-sm text-slate-500">Nenhum teste realizado ainda.</p>
          </div>
        )}
        {tests.slice(0, 3).map((test) => (
          <div key={test.id} className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-50 active:scale-95 transition-transform">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-400 text-xs">
                {format(new Date(test.timestamp), 'dd', { locale: ptBR })}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800 capitalize">
                  {format(new Date(test.timestamp), 'eeee', { locale: ptBR })}
                </p>
                <p className="text-xs text-slate-400">{test.condition}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-600">{test.reliability}%</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
