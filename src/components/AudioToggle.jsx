import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const CUSTOM_MUSIC_SRC = '/audio/wedding-music.mp3';

export function AudioToggle({ lang }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const htmlAudioRef = useRef(null);
  const synthRef = useRef(null);

  const stopSynth = () => {
    if (!synthRef.current) return;
    const { ctx, master, intervalId } = synthRef.current;
    if (intervalId) clearInterval(intervalId);
    try {
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
    } catch {
      // Ignore audio context state errors during cleanup
    }
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 250);
    synthRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
        htmlAudioRef.current = null;
      }
      stopSynth();
    };
  }, []);

  const startSynth = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.setTargetAtTime(0.06, ctx.currentTime, 0.6);
    master.connect(ctx.destination);

    // Gentle Sa-Pa-Sa tanpura-inspired warm drone
    const freqs = [146.83, 220.0, 293.66];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(idx === 2 ? 0.25 : 0.4, ctx.currentTime);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
    });

    const notes = [293.66, 329.63, 369.99, 440.0, 587.33];
    let step = 0;
    const playChime = () => {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(notes[step % notes.length], now);
      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.linearRampToValueAtTime(0.28, now + 0.08);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      bell.connect(bellGain);
      bellGain.connect(master);
      bell.start(now);
      bell.stop(now + 2.5);
      step += 1;
    };

    playChime();
    const intervalId = setInterval(playChime, 2600);
    synthRef.current = { ctx, master, intervalId };
    return true;
  };

  const toggleAudio = async () => {
    if (isPlaying) {
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
      return;
    }

    // Try user's custom MP3 track at public/audio/wedding-music.mp3 first
    try {
      if (!htmlAudioRef.current) {
        const audio = new Audio();
        audio.src = CUSTOM_MUSIC_SRC;
        audio.loop = true;
        audio.preload = 'none';
        audio.volume = 0.65;
        htmlAudioRef.current = audio;
      }
      await htmlAudioRef.current.play();
      setIsPlaying(true);
      return;
    } catch {
      // Custom file not found or unsupported; fall back to built-in chime
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
        htmlAudioRef.current = null;
      }
    }

    const started = await startSynth();
    if (started) {
      setIsPlaying(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={isPlaying}
      aria-label={
        lang === 'gu'
          ? isPlaying
            ? 'મંગલ સંગીત બંધ કરો'
            : 'મંગલ સંગીત વગાડો'
          : isPlaying
            ? 'Mute auspicious music'
            : 'Play auspicious music'
      }
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gold/40 bg-navy-soft px-3 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold-light focus-visible:outline-gold-light"
    >
      {isPlaying ? (
        <Volume2 className="size-4 text-gold-light" aria-hidden="true" />
      ) : (
        <VolumeX className="size-4 text-gold" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">
        {lang === 'gu'
          ? isPlaying
            ? 'સંગીત ચાલુ'
            : 'મંગલ સંગીત'
          : isPlaying
            ? 'Music On'
            : 'Music'}
      </span>
    </button>
  );
}
