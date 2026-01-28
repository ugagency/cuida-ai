
import React from 'react';
import { HealthTip } from '../types';

const HealthTips: React.FC = () => {
  const tips: HealthTip[] = [
    {
      id: '1',
      title: 'Beber água salva vidas',
      content: 'Muitas dores de cabeça e cansaço são apenas falta de água. Tente beber 8 copos por dia.',
      category: 'Prevenção',
      icon: '💧'
    },
    {
      id: '2',
      title: 'Febre em crianças',
      content: 'Se a criança estiver brincando e comendo, a febre baixa geralmente não é urgente. Mas se estiver caidinha, procure o médico.',
      category: 'Crianças',
      icon: '🧒'
    },
    {
      id: '3',
      title: 'Uso de Antibióticos',
      content: 'Nunca pare o antibiótico antes do tempo, mesmo se já estiver se sentindo bem. Isso evita que as bactérias fiquem mais fortes.',
      category: 'Medicamentos',
      icon: '💊'
    },
    {
      id: '4',
      title: 'Higiene das mãos',
      content: 'Lavar as mãos antes de comer evita 80% das doenças de barriga comuns em crianças.',
      category: 'Higiene',
      icon: '🧼'
    }
  ];

  return (
    <div className="p-4 bg-gray-50 h-[calc(100vh-130px)] overflow-y-auto">
      <h2 className="text-xl font-bold text-cimed-blue mb-4">Dicas de Saúde CIMED</h2>
      <div className="grid gap-4">
        {tips.map((tip) => (
          <div key={tip.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{tip.icon}</span>
              <div>
                <span className="text-[10px] font-bold text-cimed-blue uppercase tracking-wider">{tip.category}</span>
                <h3 className="font-bold text-gray-800">{tip.title}</h3>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{tip.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthTips;
