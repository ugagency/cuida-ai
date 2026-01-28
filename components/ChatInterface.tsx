
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, TriageLevel } from '../types';
import { sendMessage, generateTTS } from '../services/geminiService';
import { decodeBase64, playPCM } from '../services/audioService';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioCtx = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const extractTriage = (text: string): TriageLevel => {
    if (text.includes('🔴') || text.toLowerCase().includes('urgente')) return 'high';
    if (text.includes('🟡') || text.toLowerCase().includes('atenção')) return 'medium';
    if (text.includes('🟢') || text.toLowerCase().includes('baixo')) return 'low';
    return 'unknown';
  };

  const handleSpeak = async (text: string) => {
    try {
      setIsSpeaking(true);
      if (!audioCtx.current) {
        audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const audioData = await generateTTS(text);
      if (audioData) {
        await playPCM(decodeBase64(audioData), audioCtx.current);
      }
    } catch (error) {
      console.error("Audio error", error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const responseText = await sendMessage(userMsg.text, history);
      
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "Desculpe, tive um probleminha. Pode repetir?",
        triage: extractTriage(responseText || ""),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-130px)]">
      {/* Disclaimer */}
      <div className="bg-blue-50 p-2 text-xs text-center text-blue-700 font-medium border-b">
        ⚠️ Lembre-se: Este app não substitui a consulta com um médico.
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 px-6">
            <div className="w-20 h-20 bg-cimed-yellow rounded-full flex items-center justify-center text-3xl shadow-lg">👋</div>
            <h2 className="text-xl font-bold text-cimed-blue">Olá! Eu sou o assistente da CIMED.</h2>
            <p className="text-gray-600">Como você está se sentindo hoje? Pode escrever ou falar comigo.</p>
            <div className="grid grid-cols-1 gap-2 w-full">
              {["Tô com dor de cabeça", "Meu filho está com febre", "Posso tomar Cimegripe?"].map((t) => (
                <button 
                  key={t}
                  onClick={() => { setInputText(t); handleSubmit(); }}
                  className="bg-white border p-3 rounded-xl text-sm text-left hover:bg-gray-100 transition shadow-sm"
                >
                  "{t}"
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
              m.role === 'user' 
                ? 'bg-cimed-blue text-white rounded-tr-none' 
                : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
            }`}>
              {m.role === 'model' && m.triage && m.triage !== 'unknown' && (
                <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase mb-2 ${
                  m.triage === 'high' ? 'bg-red-100 text-red-700' :
                  m.triage === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  Nível de Atenção: {m.triage}
                </div>
              )}
              <div className="text-sm whitespace-pre-wrap leading-relaxed">{m.text}</div>
              {m.role === 'model' && (
                <button 
                  onClick={() => handleSpeak(m.text)}
                  disabled={isSpeaking}
                  className="mt-2 text-cimed-blue p-1 hover:bg-gray-100 rounded transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t">
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-2xl mx-auto items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Conte o que está sentindo..."
            className="flex-1 bg-gray-100 border-none rounded-full py-3 px-6 focus:ring-2 focus:ring-cimed-yellow outline-none text-sm"
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="bg-cimed-yellow text-cimed-blue p-3 rounded-full shadow-md hover:scale-105 active:scale-95 transition disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
