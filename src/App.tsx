import React, { useState } from 'react';
import { CoverHero } from './components/CoverHero';
import { EventIntroAndProfile } from './components/EventIntroAndProfile';
import { EventDetailsSection } from './components/EventDetailsSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { RsvpAndGuestbookSection } from './components/RsvpAndGuestbookSection';
import { CountdownSection } from './components/CountdownSection';
import { ClosingSection } from './components/ClosingSection';
import { MusicToggleButton } from './components/MusicToggleButton';
import { audioController } from './utils/audioPlayer';
import { invitationData } from './data/invitationData';

export const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Play soothing background audio
    const audioSrc = invitationData.media?.audioUrl || invitationData.audio?.src;
    audioController.play(audioSrc);

    // Smooth scroll to top of content
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="invitation-wrapper">
      <main className="invitation-container">
        {/* Fullscreen Cover Hero (Disappears/animates once opened) */}
        {!isOpened ? (
          <CoverHero onOpen={handleOpenInvitation} onOpenInvitation={handleOpenInvitation} isOpen={isOpened} />
        ) : (
          <div className="fade-in">
            {/* 1. Main Photo Banner & Family Profile with Sacred Sloka */}
            <EventIntroAndProfile />

            {/* 2. Event Details (Waktu & Tempat + Map Link) */}
            <EventDetailsSection />

            {/* 3. Interactive Photo Gallery */}
            <PhotoGallerySection />

            {/* 4. RSVP & Guestbook "Ucapan Doa" Chat Bubbles */}
            <RsvpAndGuestbookSection />

            {/* 5. Closing Prayer & Real-time Countdown Timer ("Menuju Acara") */}
            <CountdownSection />

            {/* 6. Closing Signature ("Matur Suksma" & Socials) */}
            <ClosingSection />

            {/* Floating Music Toggle Button */}
            <MusicToggleButton />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
