import { useState, useRef, useEffect } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { TRACKS } from './constants';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isGamePaused, setIsGamePaused] = useState(false);
  
  // Music State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen w-full bg-black text-glitch-cyan flex flex-col overflow-hidden relative">
      {/* Visual Effects */}
      <div className="static-overlay" />
      <div className="scanline" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />

      {/* Header */}
      <header className="p-8 flex justify-between items-center border-b-4 border-glitch-magenta bg-black z-10">
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-4xl font-heading glitch-text">
            SYSTEM://VIBE_SLITHER
          </h1>
          <div className="text-[10px] font-mono opacity-50 tracking-widest mt-2">
            STATUS: OPERATIONAL // KERNEL: 0xDEADBEEF
          </div>
        </div>
        <div className="text-right crt-frame p-4 bg-black/50">
          <div className="text-[10px] font-heading text-glitch-magenta mb-2">DATA_HARVEST</div>
          <div className="text-3xl font-heading tabular-nums glitch-text">
            {score.toString().padStart(4, '0')}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[350px_1fr] p-8 gap-8 z-10">
        {/* Playlist Sidebar */}
        <aside className="flex flex-col gap-6 crt-frame p-6 bg-black/80">
          <div className="text-xs font-heading text-glitch-magenta border-b-2 border-glitch-magenta pb-4 mb-2">
            AUDIO_STREAMS
          </div>
          <div className="flex flex-col gap-2 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
            {TRACKS.map((track, index) => (
              <div 
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
                className={`flex gap-4 p-3 border-2 cursor-pointer transition-all ${
                  currentTrackIndex === index 
                  ? 'border-glitch-cyan bg-glitch-cyan/10 text-glitch-cyan shadow-[0_0_10px_rgba(0,255,255,0.3)]' 
                  : 'border-transparent text-white/40 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className="font-mono text-xs opacity-50">[{ (index + 1).toString().padStart(2, '0') }]</div>
                <div className="flex flex-col">
                  <div className="font-heading text-[10px] tracking-tighter">{track.title}</div>
                  <div className="text-[10px] opacity-60 font-mono mt-1">SRC: {track.artist}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t-2 border-glitch-magenta/30">
             <div className="text-[10px] font-mono text-white/40 mb-4 uppercase tracking-tighter">PROCESS_CONTROL</div>
             <button 
                onClick={() => setIsGamePaused(!isGamePaused)}
                className="pixel-btn w-full"
              >
                {isGamePaused ? 'EXECUTE_RESUME' : 'EXECUTE_HALT'}
              </button>
          </div>
        </aside>

        {/* Game Viewport */}
        <section className="flex justify-center items-center">
          <div className="crt-frame p-2 bg-black relative">
            <div className="absolute -top-6 left-0 text-[8px] font-heading text-glitch-cyan opacity-50">
              VIEWPORT://ARCADE_ENGINE_v4.0
            </div>
            <SnakeGame onScoreChange={setScore} isPaused={isGamePaused} />
            <div className="absolute -bottom-6 right-0 text-[8px] font-heading text-glitch-magenta opacity-50">
              CORE_TEMP: OPTIMAL
            </div>
          </div>
        </section>
      </main>

      {/* Footer Player */}
      <footer className="h-[140px] bg-black border-t-4 border-glitch-magenta p-8 flex items-center justify-between z-10">
        {/* Now Playing */}
        <div className="flex items-center gap-6 w-[350px]">
          <div className="w-16 h-16 border-2 border-glitch-cyan p-1 relative group">
            <div className="absolute inset-0 bg-glitch-cyan/20 group-hover:bg-glitch-cyan/40 transition-all" />
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover grayscale contrast-150"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <div className="font-heading text-[10px] text-glitch-cyan glitch-text">{currentTrack.title}</div>
            <div className="text-[10px] opacity-60 font-mono mt-1">ID: {currentTrack.artist.toUpperCase()}</div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-8">
          <button onClick={skipBackward} className="text-glitch-cyan hover:text-glitch-magenta transition-colors">
            <SkipBack className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 rounded-none border-4 border-glitch-cyan flex items-center justify-center hover:bg-glitch-cyan hover:text-black transition-all shadow-[4px_4px_0px_var(--color-glitch-magenta)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_var(--color-glitch-magenta)]"
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
          </button>
          <button onClick={skipForward} className="text-glitch-cyan hover:text-glitch-magenta transition-colors">
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        {/* Progress */}
        <div className="flex flex-col w-[350px] gap-2">
          <div className="flex justify-between font-mono text-[10px] opacity-60">
            <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "00:00"}</span>
            <span className="text-glitch-magenta">STREAM_SYNC</span>
            <span>{audioRef.current ? formatTime(audioRef.current.duration) : "00:00"}</span>
          </div>
          <div className="w-full h-4 border-2 border-glitch-cyan bg-black p-0.5">
            <div 
              className="h-full bg-glitch-cyan shadow-[0_0_10px_#00FFFF]" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}


