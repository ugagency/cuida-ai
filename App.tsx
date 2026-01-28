
import React, { useState } from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import HealthTips from './components/HealthTips';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CHAT);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-2xl mx-auto w-full bg-white shadow-sm overflow-hidden flex flex-col">
        {activeTab === AppTab.CHAT && <ChatInterface />}
        {activeTab === AppTab.TIPS && <HealthTips />}
        {activeTab === AppTab.ABOUT && (
          <div className="p-8 text-center space-y-6">
            <div className="bg-cimed-yellow/10 p-6 rounded-3xl">
              <div className="bg-cimed-blue text-white inline-block px-4 py-2 rounded font-bold text-2xl mb-4">CIMED</div>
              <h2 className="text-2xl font-bold text-cimed-blue">CUIDA AI</h2>
              <p className="text-gray-600 mt-2">Nossa missão é levar saúde e informação de qualidade para todo o Brasil.</p>
            </div>
            
            <div className="space-y-4 text-left">
              <h3 className="font-bold text-lg border-b pb-2">O que fazemos?</h3>
              <p className="text-sm text-gray-600">Ajudamos você a entender seus sintomas e orientamos se é preciso procurar um médico ou se medidas simples em casa resolvem.</p>
              
              <h3 className="font-bold text-lg border-b pb-2">Segurança</h3>
              <p className="text-sm text-gray-600">Nossa IA segue protocolos básicos de saúde, mas não dá receitas médicas nem diagnósticos finais.</p>
            </div>

            <div className="pt-8 opacity-50 text-xs">
              Versão 1.0.0 - CIMED Grupo 2025
            </div>
          </div>
        )}
      </main>

      {/* Navigation Bar */}
      <nav className="bg-white border-t border-gray-100 p-2 pb-6 flex justify-around items-center sticky bottom-0 z-50">
        <button 
          onClick={() => setActiveTab(AppTab.CHAT)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${activeTab === AppTab.CHAT ? 'text-cimed-blue font-bold' : 'text-gray-400'}`}
        >
          <svg className="w-6 h-6" fill={activeTab === AppTab.CHAT ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="text-[10px]">Orientação</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.TIPS)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${activeTab === AppTab.TIPS ? 'text-cimed-blue font-bold' : 'text-gray-400'}`}
        >
          <svg className="w-6 h-6" fill={activeTab === AppTab.TIPS ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75V19a2 2 0 11-4 0v-.25c0-.402-.15-.788-.421-1.072l-.548-.547z" />
          </svg>
          <span className="text-[10px]">Dicas</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.ABOUT)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${activeTab === AppTab.ABOUT ? 'text-cimed-blue font-bold' : 'text-gray-400'}`}
        >
          <svg className="w-6 h-6" fill={activeTab === AppTab.ABOUT ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[10px]">Sobre</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
