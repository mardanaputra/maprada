import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioController } from '../utils/audioPlayer';
import { invitationData } from '../data/invitationData';

/**
 * MusicToggleButton Component:
 * Floating circular button in the bottom right corner for background music toggle (play/pause/mute).
 */
export const MusicToggleButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(audioController.isPlaying);

  useEffect(() => {
    const unsubscribe = audioController.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return unsubscribe;
  }, []);

  const handleToggle = () => {
    const audioSrc = invitationData.media?.audioUrl || invitationData.audio?.src;
    audioController.toggle(audioSrc);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleToggle}
        type="button"
        aria-label={isPlaying ? 'Matikan Musik' : 'Putar Musik'}
        title={isPlaying ? 'Matikan Musik' : 'Putar Musik'}
        className={`w-12 h-12 rounded-full bg-[#85664B] text-white flex items-center justify-center border-2 border-white/40 shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
          isPlaying ? 'animate-pulse' : 'opacity-85'
        }`}
      >
        {isPlaying ? <Volume2 size={22} /> : <VolumeX size={22} className="opacity-80" />}
      </button>
    </div>
  );
};
