import React, { useState, useEffect, useMemo } from 'react';
import { ALL_GAMES } from './constants';
import { GameMetadata, GameCategory } from './types';
import { getZenWisdom } from './geminiService';

// Game Components
import BubblePop from './components/games/BubblePop';
import SandArt from './components/games/SandArt';
import BreathingCircle from './components/games/BreathingCircle';
import RainMaker from './components/games/RainMaker';
import FidgetSpinner from './components/games/FidgetSpinner';
import SlimeStretch from './components/games/SlimeStretch';
import ZenGarden from './components/games/ZenGarden';
import MandalaMirror from './components/games/MandalaMirror';
import FluidFlow from './components/games/FluidFlow';
import StarWarp from './components/games/StarWarp';
import KoiPond from './components/games/KoiPond';
import SingingBowl from './components/games/SingingBowl';
import PaperShredder from './components/games/PaperShredder';
import FoggyMirror from './components/games/FoggyMirror';
import NeonTrails from './components/games/NeonTrails';
import Orbitals from './components/games/Orbitals';
import LotusBloom from './components/games/LotusBloom';
import FireEmbers from './components/games/FireEmbers';
import BambooChime from './components/games/BambooChime';
import GlacierMelt from './components/games/GlacierMelt';
import CrystalChimes from './components/games/CrystalChimes';
import SilkRibbon from './components/games/SilkRibbon';
import BonsaiPruner from './components/games/BonsaiPruner';
import DewDrop from './components/games/DewDrop';
import MagneticSand from './components/games/MagneticSand';
import FractalZoom from './components/games/FractalZoom';
import RainWindow from './components/games/RainWindow';
import PebbleStack from './components/games/PebbleStack';
import LavaLamp from './components/games/LavaLamp';
import AuraPulse from './components/games/AuraPulse';
import SootSprites from './components/games/SootSprites';
import WindChimes from './components/games/WindChimes';
import JellyfishFlow from './components/games/JellyfishFlow';
import SandDune from './components/games/SandDune';
import NebulaPainter from './components/games/NebulaPainter';
import OrigamiUnfold from './components/games/OrigamiUnfold';
import InkWash from './components/games/InkWash';
import GrassSway from './components/games/GrassSway';
import SoundBath from './components/games/SoundBath';
import ZenStones from './components/games/ZenStones';
import WindFlow from './components/games/WindFlow';
import PolarizedLight from './components/games/PolarizedLight';
import MountainMist from './components/games/MountainMist';
import RainDrums from './components/games/RainDrums';
import KineticMobile from './components/games/KineticMobile';
import StarCapture from './components/games/StarCapture';
import ShadowPuppets from './components/games/ShadowPuppets';
import RipplePond from './components/games/RipplePond';
import PaperPlane from './components/games/PaperPlane';
import MoonPhase from './components/games/MoonPhase';
import ForestBreath from './components/games/ForestBreath';
import ZenGong from './components/games/ZenGong';
import StarPainter from './components/games/StarPainter';
import WaterLilies from './components/games/WaterLilies';
import SwarmFlow from './components/games/SwarmFlow';
import GravitySketch from './components/games/GravitySketch';
import RainLeaves from './components/games/RainLeaves';
import CandleFlicker from './components/games/CandleFlicker';
import RiverBoat from './components/games/RiverBoat';
import AuroraGlow from './components/games/AuroraGlow';
import CrystalCave from './components/games/CrystalCave';
import FeatherDrift from './components/games/FeatherDrift';
import InkMarble from './components/games/InkMarble';
import BiolumeDeep from './components/games/BiolumeDeep';
import SucculentArranger from './components/games/SucculentArranger';
import CloudSculptor from './components/games/CloudSculptor';
import SolarOrbs from './components/games/SolarOrbs';
import IceShaper from './components/games/IceShaper';
import GrassWhistler from './components/games/GrassWhistler';
import WishingLanterns from './components/games/WishingLanterns';
import CoralGrowth from './components/games/CoralGrowth';
import PrismRefraction from './components/games/PrismRefraction';
import AutumnSweep from './components/games/AutumnSweep';
import SilkThreads from './components/games/SilkThreads';
import ShadowForest from './components/games/ShadowForest';
import FrostGrow from './components/games/FrostGrow';
import ZenMarble from './components/games/ZenMarble';
import SandWaterfall from './components/games/SandWaterfall';
import BellGarden from './components/games/BellGarden';
import NebulaSwirl from './components/games/NebulaSwirl';
import LightWeaver from './components/games/LightWeaver';
import CherryBlossom from './components/games/CherryBlossom';
import CelestialStrings from './components/games/CelestialStrings';
import KintsugiRepair from './components/games/KintsugiRepair';
import AuroraChimes from './components/games/AuroraChimes';
import InkTrails from './components/games/InkTrails';
import PolyBloom from './components/games/PolyBloom';
import MistReveal from './components/games/MistReveal';
import GravityChimes from './components/games/GravityChimes';
import TidalRhythm from './components/games/TidalRhythm';
import FluidSilk from './components/games/FluidSilk';
import ZenPendulum from './components/games/ZenPendulum';
import RainOnTin from './components/games/RainOnTin';
import OrigamiFall from './components/games/OrigamiFall';
import FireflyJar from './components/games/FireflyJar';
import ClaySmooth from './components/games/ClaySmooth';
import ConstellationHarp from './components/games/ConstellationHarp';
import MossyStones from './components/games/MossyStones';
import GlassChimes from './components/games/GlassChimes';
import UltimateZen from './components/games/UltimateZen';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameMetadata | null>(null);
  const [wisdom, setWisdom] = useState<{ quote: string; author: string } | null>(null);
  const [loadingWisdom, setLoadingWisdom] = useState(false);
  const [filter, setFilter] = useState<GameCategory | 'All'>('All');

  useEffect(() => {
    fetchWisdom();
  }, []);

  const fetchWisdom = async () => {
    setLoadingWisdom(true);
    const data = await getZenWisdom();
    setWisdom(data);
    setLoadingWisdom(false);
  };

  const filteredGames = useMemo(() => {
    if (filter === 'All') return ALL_GAMES;
    return ALL_GAMES.filter(g => g.category === filter);
  }, [filter]);

  const renderGame = () => {
    if (!activeGame) return null;

    switch (activeGame.id) {
      case 'bubble-pop': return <BubblePop />;
      case 'sand-painting': return <SandArt />;
      case 'breathing': return <BreathingCircle />;
      case 'rain-maker': return <RainMaker />;
      case 'fidget-spinner': return <FidgetSpinner />;
      case 'slime-stretch': return <SlimeStretch />;
      case 'zen-garden': return <ZenGarden />;
      case 'mandala': return <MandalaMirror />;
      case 'fluid-flow': return <FluidFlow />;
      case 'star-warp': return <StarWarp />;
      case 'koi-pond': return <KoiPond />;
      case 'singing-bowl': return <SingingBowl />;
      case 'paper-shredder': return <PaperShredder />;
      case 'foggy-mirror': return <FoggyMirror />;
      case 'neon-trails': return <NeonTrails />;
      case 'orbitals': return <Orbitals />;
      case 'lotus-bloom': return <LotusBloom />;
      case 'fire-embers': return <FireEmbers />;
      case 'bamboo-wind': return <BambooChime />;
      case 'glacier-melt': return <GlacierMelt />;
      case 'crystal-chimes': return <CrystalChimes />;
      case 'silk-ribbon': return <SilkRibbon />;
      case 'bonsai-pruner': return <BonsaiPruner />;
      case 'dew-drop': return <DewDrop />;
      case 'magnetic-sand': return <MagneticSand />;
      case 'fractal-zoom': return <FractalZoom />;
      case 'rain-window': return <RainWindow />;
      case 'pebble-stack': return <PebbleStack />;
      case 'lava-lamp': return <LavaLamp />;
      case 'aura-pulse': return <AuraPulse />;
      case 'soot-sprites': return <SootSprites />;
      case 'wind-chimes': return <WindChimes />;
      case 'jellyfish-flow': return <JellyfishFlow />;
      case 'sand-dune': return <SandDune />;
      case 'nebula-painter': return <NebulaPainter />;
      case 'origami-unfold': return <OrigamiUnfold />;
      case 'ink-wash': return <InkWash />;
      case 'grass-sway': return <GrassSway />;
      case 'sound-bath': return <SoundBath />;
      case 'zen-stones': return <ZenStones />;
      case 'wind-flow': return <WindFlow />;
      case 'polarized-light': return <PolarizedLight />;
      case 'mountain-mist': return <MountainMist />;
      case 'rain-drums': return <RainDrums />;
      case 'kinetic-mobile': return <KineticMobile />;
      case 'star-capture': return <StarCapture />;
      case 'shadow-puppets': return <ShadowPuppets />;
      case 'ripple-pond': return <RipplePond />;
      case 'paper-plane': return <PaperPlane />;
      case 'moon-phase': return <MoonPhase />;
      case 'forest-breath': return <ForestBreath />;
      case 'tibetan-gong': return <ZenGong />;
      case 'star-painter': return <StarPainter />;
      case 'water-lilies': return <WaterLilies />;
      case 'swarm-flow': return <SwarmFlow />;
      case 'gravity-sketch': return <GravitySketch />;
      case 'rain-on-leaves': return <RainLeaves />;
      case 'candle-flicker': return <CandleFlicker />;
      case 'river-boat': return <RiverBoat />;
      case 'aurora-glow': return <AuroraGlow />;
      case 'crystal-cave': return <CrystalCave />;
      case 'feather-drift': return <FeatherDrift />;
      case 'ink-marble': return <InkMarble />;
      case 'biolume-deep': return <BiolumeDeep />;
      case 'succulent-arranger': return <SucculentArranger />;
      case 'cloud-sculptor': return <CloudSculptor />;
      case 'solar-orbs': return <SolarOrbs />;
      case 'ice-shaper': return <IceShaper />;
      case 'grass-whistler': return <GrassWhistler />;
      case 'wishing-lanterns': return <WishingLanterns />;
      case 'coral-growth': return <CoralGrowth />;
      case 'prism-refraction': return <PrismRefraction />;
      case 'autumn-sweep': return <AutumnSweep />;
      case 'silk-threads': return <SilkThreads />;
      case 'shadow-forest': return <ShadowForest />;
      case 'frost-grow': return <FrostGrow />;
      case 'zen-marble': return <ZenMarble />;
      case 'sand-waterfall': return <SandWaterfall />;
      case 'bell-garden': return <BellGarden />;
      case 'nebula-swirl': return <NebulaSwirl />;
      case 'light-weaver': return <LightWeaver />;
      case 'cherry-blossom': return <CherryBlossom />;
      case 'celestial-strings': return <CelestialStrings />;
      case 'kintsugi-repair': return <KintsugiRepair />;
      case 'aurora-chimes': return <AuroraChimes />;
      case 'ink-trails': return <InkTrails />;
      case 'poly-bloom': return <PolyBloom />;
      case 'mist-reveal': return <MistReveal />;
      case 'gravity-chimes': return <GravityChimes />;
      case 'tidal-rhythm': return <TidalRhythm />;
      case 'fluid-silk': return <FluidSilk />;
      case 'zen-pendulum': return <ZenPendulum />;
      case 'rain-on-tin': return <RainOnTin />;
      case 'origami-fall': return <OrigamiFall />;
      case 'firefly-jar': return <FireflyJar />;
      case 'clay-smooth': return <ClaySmooth />;
      case 'constellation-harp': return <ConstellationHarp />;
      case 'mossy-stones': return <MossyStones />;
      case 'glass-chimes': return <GlassChimes />;
      case 'ultimate-zen': return <UltimateZen />;

      default:
        return (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="text-8xl mb-8 animate-zen-float">🧘</div>
            <h2 className="text-3xl font-bold text-slate-700">Peace is Coming</h2>
            <p className="text-slate-400 mt-4 max-w-md">This corner of the Hub is still being tranquilized. Return to the center of your being.</p>
            <button 
              onClick={() => setActiveGame(null)}
              className="mt-12 px-10 py-4 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition shadow-xl font-bold uppercase tracking-widest text-xs"
            >
              Back to Hub
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen zen-gradient text-slate-900 font-sans selection:bg-rose-100 no-scrollbar">
      <header className="fixed top-0 left-0 right-0 z-[100] glass-panel px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => {setActiveGame(null); window.scrollTo(0,0);}}>
          <div className="w-10 h-10 bg-rose-500 rounded-[35%] flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:rotate-12 transition-transform">
            Z
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-slate-800 leading-none">ZenHub</h1>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Stillness Engine</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={fetchWisdom}
            className="hidden md:block px-6 py-2 rounded-full bg-white/40 border border-white/60 text-[10px] uppercase tracking-[0.2em] text-rose-500 hover:bg-rose-500 hover:text-white transition-all font-black shadow-sm"
          >
            {loadingWisdom ? 'SEEKING...' : 'NEW WISDOM'}
          </button>
        </div>
      </header>

      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        {!activeGame ? (
          <div className="animate-in fade-in duration-1000">
            <div className="mb-20 text-center flex flex-col items-center">
              {wisdom && (
                <div className="inline-block glass-panel p-12 rounded-[4rem] max-w-3xl shadow-2xl border-white/80 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-right from-transparent via-rose-300 to-transparent opacity-40" />
                  <p className="text-2xl md:text-3xl italic text-slate-800 leading-relaxed mb-8 font-light tracking-tight">"{wisdom.quote}"</p>
                  <p className="text-xs font-black text-rose-500 uppercase tracking-[0.4em]">✦ {wisdom.author} ✦</p>
                </div>
              )}
              
              <div className="mt-16 flex flex-wrap justify-center gap-2">
                {['All', ...Object.values(GameCategory)].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setFilter(cat as any)}
                    className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === cat ? 'bg-slate-800 text-white shadow-lg' : 'bg-white/40 text-slate-500 hover:bg-white/60'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredGames.map((game) => (
                <div 
                  key={game.id}
                  onClick={() => setActiveGame(game)}
                  className={`${game.color} zen-card rounded-[3rem] p-10 flex flex-col items-center text-center group border border-white/40 cursor-pointer`}
                >
                  <div className="text-7xl mb-8 group-hover:scale-110 group-hover:-translate-y-3 transition-all duration-700 drop-shadow-xl animate-zen-float" style={{ animationDelay: `${Math.random() * 2}s` }}>
                    {game.icon}
                  </div>
                  <h3 className="font-black text-xl text-slate-800 mb-4 tracking-tight group-hover:text-black transition-colors">{game.name}</h3>
                  <p className="text-sm text-slate-600/70 leading-relaxed font-medium line-clamp-2 px-4 group-hover:text-slate-700">{game.description}</p>
                  <div className="mt-10">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black bg-white/50 px-5 py-2 rounded-full text-slate-500 border border-white/30 group-hover:bg-rose-500 group-hover:text-white transition-all">
                      {game.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="fixed inset-0 z-[110] bg-white/95 backdrop-blur-2xl flex flex-col animate-in fade-in duration-700">
            <nav className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white/40">
               <button 
                onClick={() => setActiveGame(null)}
                className="flex items-center gap-4 text-slate-400 hover:text-slate-900 transition-all font-black uppercase tracking-[0.3em] text-[10px]"
              >
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-50">←</div>
                <span>Return</span>
              </button>
              <div className="flex items-center gap-4">
                <span className="text-3xl animate-pulse">{activeGame.icon}</span>
                <span className="font-black text-lg tracking-tight text-slate-800 uppercase">{activeGame.name}</span>
              </div>
              <div className="hidden md:flex gap-4">
                <button onClick={fetchWisdom} className="text-[10px] font-black uppercase tracking-widest text-rose-400">Insight</button>
              </div>
            </nav>
            <div className="flex-1 overflow-hidden relative">
              {renderGame()}
            </div>
          </div>
        )}
      </main>

      {!activeGame && (
        <footer className="py-24 border-t border-slate-200/50 mt-32 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px:24px]" />
          <p className="text-slate-400 text-xs font-black uppercase tracking-[1.5em] mb-6">Internal Peace</p>
          <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">Designed for Stillness • 100 Moments of Clarity</p>
        </footer>
      )}
    </div>
  );
};

export default App;