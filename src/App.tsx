import React, { useState } from 'react';
import { CoverHero } from './components/CoverHero';
import { BannerHeader } from './components/BannerHeader';
import { Section1Greeting } from './components/Section1Greeting';
import { Section2Profile } from './components/Section2Profile';
import { Section3Sloka } from './components/Section3Sloka';
import { Section4EventDetails } from './components/Section4EventDetails';
import { Section5Gallery } from './components/Section5Gallery';
import { Section6Rsvp } from './components/Section6Rsvp';
import { Section7Guestbook } from './components/Section7Guestbook';
import { Section8ClosingPrayer } from './components/Section8ClosingPrayer';
import { Section9Countdown } from './components/Section9Countdown';
import { FooterSection } from './components/FooterSection';
import { MusicToggleButton } from './components/MusicToggleButton';
import { audioController } from './utils/audioPlayer';
import { invitationData } from './data/invitationData';
import { useGuestbook } from './hooks/useGuestbook';

export const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const { greetings, addGreeting } = useGuestbook();

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Play soothing Balinese rindik background audio
    const audioSrc = invitationData.media?.audioUrl || invitationData.audio?.src;
    audioController.play(audioSrc);

    // Smooth scroll to top of content
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF8F5]">
      <main className="max-w-[480px] mx-auto w-full overflow-x-hidden min-h-screen bg-[#FAF8F5] shadow-[0_0_30px_rgba(78,54,34,0.06)] relative flex flex-col">
        {/* Fullscreen Cover Hero (Animates/disappears once opened) */}
        {!isOpened ? (
          <CoverHero onOpen={handleOpenInvitation} onOpenInvitation={handleOpenInvitation} isOpen={isOpened} />
        ) : (
          <div className="fade-in w-full">
            {/* Top Photo Banner */}
            <BannerHeader />

            {/* Section 1: Om Swastiastu & Invitation Greeting */}
            <Section1Greeting />

            {/* Section 2: Baby Profile (I Putu Baskara Yudha Mahendra, Birth Date & Parents) */}
            <Section2Profile />

            {/* Section 3: Sacred Sloka (Yajur Veda 19.9 & Translation) */}
            <Section3Sloka />

            {/* Section 4: Waktu & Tempat, Date, Time, Venue & Map Button */}
            <Section4EventDetails />

            {/* Section 5: Photo Gallery (Clean slider with photoshoot pictures) */}
            <Section5Gallery />

            {/* Section 6: RSVP Form (Mohon Doa Restu) */}
            <Section6Rsvp onAddGreeting={addGreeting} />

            {/* Section 7: Tampilan Doa (Ucapan Doa speech bubbles list) */}
            <Section7Guestbook greetings={greetings} />

            {/* Section 8: Closing Prayer, Appreciation & Big Family Signature */}
            <Section8ClosingPrayer />

            {/* Section 9: Menuju Acara, Real-time Countdown & Matur Suksma */}
            <Section9Countdown />

            {/* Footer: Social Icons & Credits */}
            <FooterSection />
          </div>
        )}

        {/* Floating Music Toggle Button */}
        {isOpened && <MusicToggleButton />}
      </main>
    </div>
  );
};

export default App;
