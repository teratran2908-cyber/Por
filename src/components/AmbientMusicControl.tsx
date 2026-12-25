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
      className={`fixed bottom-5 left-5 z-40 inline-flex cursor-pointer items-center gap-2.5 border px-3.5 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 backdrop-blur-xl transition-colors duration-200 ${
        playing
          ? 'border-[#D4BE98] bg-[#F2EDE4] text-[#070709]'
          : 'border-[#F2EDE4]/24 bg-[#070709]/82 text-[#F2EDE4] hover:border-[#D4BE98] hover:text-[#D4BE98]'
      }`}
    >
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
      )}
      <span className="hidden sm:inline">
        {playing ? 'Đang phát nhạc' : 'Nhạc nền'}
      </span>
    </button>
  );
}
