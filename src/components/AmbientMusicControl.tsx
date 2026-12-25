import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ambientAudio } from '../utils/ambientAudio';

export function AmbientMusicControl() {
  const [playing, setPlaying] = useState(false);

  const handleToggle = async () => {
    const nextState = await ambientAudio.toggle();
    setPlaying(nextState);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      title={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      className={`fixed bottom-5 left-5 z-40 inline-flex cursor-pointer items-center gap-2.5 border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 backdrop-blur-xl transition-all duration-200 ${
        playing
          ? 'border-[#D294A5] bg-gradient-to-r from-[#8C1830] to-[#1638A8] text-white'
          : 'border-white/25 bg-[#0B0A0D]/80 text-[#F4F1EC] hover:border-[#D294A5]'
      }`}
    >
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
      )}
      <span className="hidden sm:inline">
        {playing ? 'Đang phát nhạc' : 'Nhạc nền'}
      </span>
    </button>
  );
}
