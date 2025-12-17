
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { ImageInterface } from './components/ImageInterface';
import { VideoInterface } from './components/VideoInterface';
import { LiveInterface } from './components/LiveInterface';
import { SimulationInterface } from './components/SimulationInterface';
import { StrategistInterface } from './components/StrategistInterface';
import { MentalPalace } from './components/MentalPalace';
import { TacticalMap } from './components/TacticalMap';
import { NeuralStudio } from './components/NeuralStudio';
import { NeuralNetworkVisualizer } from './components/NeuralNetworkVisualizer';
import { AppBuilder } from './components/AppBuilder';
import { About } from './components/About';
import { StarField } from './components/StarField';
import { AppMode } from './types';
import { Menu, X } from 'lucide-react';
import { RuntimeEngine } from './services/runtimeEngine';

const App: React.FC = () => {
  const [currentMode, setMode] = useState<AppMode>(AppMode.CHAT);
  const [activePayload, setActivePayload] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Gestion des vues actives pour la persistance (Lazy Loading + Keep-Alive)
  // On initialise directement avec le CHAT pour un affichage immédiat
  const [activeViews, setActiveViews] = useState<Set<AppMode>>(new Set([AppMode.CHAT]));

  // Initialisation silencieuse du moteur d'exécution (sans écran de chargement)
  useEffect(() => {
    RuntimeEngine.initialize();
  }, []);

  useEffect(() => {
      setActiveViews(prev => {
          const newSet = new Set(prev);
          newSet.add(currentMode);
          return newSet;
      });
  }, [currentMode]);

  const handleNavigate = (mode: AppMode, payload?: string) => {
      setMode(mode);
      if (payload) setActivePayload(payload);
      setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Helper pour garder les vues actives dans le DOM (display: none quand inactives)
  // Cela permet aux processus (génération vidéo, chat) de continuer en arrière-plan
  const renderView = (mode: AppMode, component: React.ReactNode) => {
      if (!activeViews.has(mode)) return null;
      return (
          <div className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${currentMode === mode ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'}`}>
              <div className={`h-full w-full ${currentMode === mode ? 'block' : 'hidden'}`}> 
                  {component}
              </div>
          </div>
      );
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30 overflow-hidden relative">
      
      {/* ANIMATED BACKGROUND (Non-intrusif) */}
      <StarField />
      
      {/* RADIAL GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,0)_0%,rgba(2,6,23,0.8)_100%)] pointer-events-none z-0"></div>

      {/* Desktop Sidebar */}
      <Sidebar currentMode={currentMode} setMode={(m) => handleNavigate(m)} />

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 md:hidden flex flex-col p-6 backdrop-blur-xl animate-in fade-in slide-in-from-left-10 duration-200">
          <div className="flex justify-end mb-8">
            <button onClick={toggleMobileMenu} className="p-2 text-slate-400 hover:text-white">
              <X size={28} />
            </button>
          </div>
          <div className="space-y-4">
             {Object.values(AppMode).map((mode) => (
                <button 
                    key={mode}
                    onClick={() => handleNavigate(mode)}
                    className={`w-full text-left p-5 rounded-xl font-medium text-lg transition-all ${currentMode === mode ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
                >
                {mode === 'VIDEO' ? 'Studio Vidéo' : mode === 'LIVE' ? 'Live Vocal' : mode === 'SIMULATION' ? 'Moteur Simulation' : mode === 'STRATEGIST' ? 'Stratège Suprême' : mode === 'MENTAL_PALACE' ? 'Palais Mental' : mode === 'TACTICAL_MAP' ? 'Carte Tactique' : mode === 'STUDIO' ? 'Laboratoire IA' : mode === 'APP_BUILDER' ? 'L\'Architecte (Apps)' : mode === 'NEURAL_NETWORK' ? 'Cortex Neural' : mode.charAt(0) + mode.slice(1).toLowerCase()}
                </button>
             ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        {/* Mobile Header */}
        <div className="md:hidden h-16 border-b border-white/5 flex items-center justify-between px-4 bg-slate-950/80 backdrop-blur-md z-40 sticky top-0">
           <span className="font-bold text-lg text-white tracking-tight flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
             Triumvirat OS
           </span>
           <button onClick={toggleMobileMenu} className="p-2 text-slate-400">
             <Menu size={24} />
           </button>
        </div>

        <main className="flex-1 overflow-hidden relative">
          {renderView(AppMode.CHAT, <ChatInterface onModeChange={handleNavigate} initialInput={activePayload} onConsumeInput={() => setActivePayload('')} />)}
          {renderView(AppMode.STRATEGIST, <StrategistInterface initialInput={activePayload} onConsumeInput={() => setActivePayload('')} />)}
          {renderView(AppMode.MENTAL_PALACE, <MentalPalace onNavigate={handleNavigate} />)}
          {renderView(AppMode.TACTICAL_MAP, <TacticalMap onNavigate={handleNavigate} />)}
          {renderView(AppMode.SIMULATION, <SimulationInterface initialScenario={activePayload} onConsumeInput={() => setActivePayload('')} />)}
          {renderView(AppMode.STUDIO, <NeuralStudio onNavigate={handleNavigate} />)}
          {renderView(AppMode.APP_BUILDER, <AppBuilder initialPrompt={activePayload} onConsumeInput={() => setActivePayload('')} />)}
          {renderView(AppMode.NEURAL_NETWORK, <NeuralNetworkVisualizer onNavigate={handleNavigate} />)}
          {renderView(AppMode.IMAGE, <ImageInterface />)}
          {renderView(AppMode.VIDEO, <VideoInterface />)}
          {renderView(AppMode.LIVE, <LiveInterface />)}
          {renderView(AppMode.ABOUT, <About />)}
        </main>
      </div>
    </div>
  );
};

export default App;
