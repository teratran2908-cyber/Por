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
      className={`fixed bottom-5 left-5 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 shadow-md backdrop-blur-xl transition-all duration-200 ${
        playing
          ? 'border-[#FAEBC0]/80 bg-gradient-to-r from-[#A1182F] to-[#1D3FA8] text-[#FFF8EC]'
          : 'border-[#A1182F]/30 bg-[#FFFAF2]/92 text-[#5C1024] hover:border-[#A1182F] hover:bg-[#F9DFE6]'
      }`}
    >
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
      )}
      <span className="hidden sm:inline">
        {playing ? 'Đang phát nhạc' : 'Nhạc nền'}
      </span>
    </button>
  );
}
