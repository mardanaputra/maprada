import React, { useState, useEffect } from 'react';
import { invitationData, GuestbookEntry } from '../data/invitationData';
import { OrnamentDivider } from './OrnamentDivider';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'balinese_invitation_greetings_v3';

/**
 * RsvpAndGuestbookSection Component:
 * - "Mohon Doa Restu" RSVP form with name, message, attendance radio selection
 * - Real-time celebration confetti upon submission
 * - "Ucapan Doa" list displaying authentic speech bubble messages matching the reference design
 * - LocalStorage persistence
 */
export const RsvpAndGuestbookSection: React.FC = () => {
  const [greetings, setGreetings] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not read greetings from localStorage', e);
    }
    return invitationData.initialGreetings || invitationData.initialWishes;
  });

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState<'Hadir' | 'Tidak Hadir' | 'Masih Ragu'>('Hadir');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(greetings));
    } catch (e) {
      console.warn('Could not save greetings to localStorage', e);
    }
  }, [greetings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      alert('Mohon isi nama dan ucapan doa Anda.');
      return;
    }

    setIsSubmitting(true);

    const newGreeting: GuestbookEntry = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      attendance:
        attendance === 'Hadir'
          ? 'Saya akan hadir'
          : attendance === 'Tidak Hadir'
          ? 'Maaf tidak bisa hadir'
          : 'Masih ragu untuk hadir',
      timestamp: 'Baru saja',
    };

    // Add to top of list
    setGreetings((prev) => [newGreeting, ...prev]);

    // Trigger golden/earthy confetti celebration
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#85664B', '#C5A880', '#533E2D', '#FAF8F5'],
      });
    } catch {
      // ignore
    }

    setName('');
    setMessage('');
    setIsSubmitting(false);
    setShowSuccessToast(true);

    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4000);
  };

  return (
    <section className="relative px-5 pt-12 pb-10 bg-[#FAF8F5] border-t border-[#85664B]/10">
      <div className="max-w-md mx-auto">
        {/* Form Title "Mohon Doa Restu" */}
        <div className="text-center mb-6">
          <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-1.5 leading-tight">
            Mohon Doa Restu
          </h3>
          <OrnamentDivider className="mb-5 scale-90" />
        </div>

        {/* RSVP Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label
              htmlFor="guest-name"
              className="block font-serif-elegant text-xs sm:text-sm text-[#3D2E24] mb-1"
            >
              Masukan namamu
            </label>
            <input
              id="guest-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className="w-full bg-[#EFE8DC] border border-[#DFD6C9] rounded-lg px-3 py-2 font-serif-elegant text-xs sm:text-sm text-[#34261B] outline-none focus:border-[#85664B] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="guest-message"
              className="block font-serif-elegant text-xs sm:text-sm text-[#3D2E24] mb-1"
            >
              Berikan ucapanmu
            </label>
            <textarea
              id="guest-message"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan doa dan restu untuk adik Baskara..."
              className="w-full bg-[#EFE8DC] border border-[#DFD6C9] rounded-lg px-3 py-2 font-serif-elegant text-xs sm:text-sm text-[#34261B] outline-none focus:border-[#85664B] resize-y transition-colors"
            />
          </div>

          {/* Attendance Radio Options */}
          <div className="pt-0.5">
            <p className="font-serif-elegant text-xs sm:text-sm text-[#3D2E24] mb-1.5 font-normal">
              Kamu akan hadir?
            </p>
            <div className="space-y-1.5">
              {(['Hadir', 'Tidak Hadir', 'Masih Ragu'] as const).map((opt) => (
                <label
                  key={opt}
                  className="flex items-center gap-2 cursor-pointer font-serif-elegant text-xs sm:text-sm text-[#3D2E24]"
                >
                  <input
                    type="radio"
                    name="attendance"
                    value={opt}
                    checked={attendance === opt}
                    onChange={() => setAttendance(opt)}
                    className="w-3.5 h-3.5 text-[#85664B] accent-[#85664B] cursor-pointer"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-8 rounded-full bg-[#85664B] text-[#FAF8F5] font-serif-elegant text-xs sm:text-sm font-medium shadow-md hover:bg-[#6E5038] active:scale-[0.98] transition-all duration-300"
            >
              <Send size={14} />
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Ucapan'}</span>
            </button>
          </div>

          {/* Success Toast */}
          {showSuccessToast && (
            <div className="flex items-center justify-center gap-2 bg-[#EAE1D5] border border-[#85664B] rounded-lg p-2.5 text-[#533E2D] font-serif-elegant text-xs animate-fade-in">
              <CheckCircle2 size={16} className="text-[#85664B]" />
              <span>Matur Suksma! Ucapan &amp; konfirmasi doa Anda telah tersimpan.</span>
            </div>
          )}
        </form>

        {/* Ucapan Doa Header */}
        <div className="mt-10 text-center">
          <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-0.5 leading-tight">
            Ucapan Doa
          </h3>
          <OrnamentDivider className="mb-4 scale-90" />

          {/* List of Chat Bubbles */}
          <div className="space-y-4 text-left">
            {greetings.map((item) => (
              <div key={item.id} className="flex flex-col items-start">
                {/* Speech Bubble */}
                <div className="relative w-full bg-[#85664B] text-white rounded-xl px-4 py-3 shadow-sm">
                  <span className="font-serif-elegant text-base opacity-85 mr-0.5">&ldquo;</span>
                  <span className="font-serif-elegant italic text-xs sm:text-sm leading-relaxed text-[#FFFDF9]">
                    {item.message}
                  </span>
                  <span className="font-serif-elegant text-base opacity-85 ml-0.5">&rdquo;</span>

                  {/* Speech Bubble Arrow Tail */}
                  <div className="absolute -bottom-2 left-5 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[9px] border-t-[#85664B]" />
                </div>

                {/* Sender Name & Attendance Status */}
                <div className="mt-2 pl-2 font-serif-elegant text-xs sm:text-sm text-[#3D2E24]">
                  <strong className="font-semibold">{item.name}</strong>,{' '}
                  <span className="italic text-[#574639]">
                    {item.attendance.includes('hadir') || item.attendance.includes('ragu')
                      ? item.attendance
                      : `Saya akan ${item.attendance.toLowerCase()}`}
                  </span>
                  {item.timestamp && (
                    <span className="text-[11px] text-[#887768] ml-1.5">
                      • {item.timestamp}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
