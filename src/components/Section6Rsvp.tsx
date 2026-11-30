import React, { useState } from 'react';
import { OrnamentDivider } from './OrnamentDivider';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2 } from 'lucide-react';

interface Section6RsvpProps {
  onAddGreeting: (name: string, message: string, attendanceChoice: string) => void;
}

export const Section6Rsvp: React.FC<Section6RsvpProps> = ({ onAddGreeting }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState<'Hadir' | 'Tidak Hadir' | 'Masih Ragu'>('Hadir');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      alert('Mohon isi nama dan ucapan doa Anda.');
      return;
    }

    setIsSubmitting(true);

    // Call callback to add greeting to shared state
    onAddGreeting(name, message, attendance);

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
    }, 4500);
  };

  return (
    <section
      id="section-6"
      className="relative px-6 py-12 sm:py-16 bg-[#FAF8F5] text-[#3D2E24] border-t border-[#85664B]/10"
    >
      <div className="max-w-md mx-auto">
        {/* Title "Mohon Doa Restu" */}
        <div className="text-center mb-6">
          <h3 className="font-calligraphy text-3xl sm:text-4xl text-[#85664B] mb-1.5 leading-tight">
            Mohon Doa Restu
          </h3>
          <OrnamentDivider className="mb-5 scale-90" />
        </div>

        {/* RSVP Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
              className="w-full bg-[#EFE8DC] border border-[#DFD6C9] rounded-lg px-3.5 py-2.5 font-serif-elegant text-xs sm:text-sm text-[#34261B] outline-none focus:border-[#85664B] transition-colors"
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
              className="w-full bg-[#EFE8DC] border border-[#DFD6C9] rounded-lg px-3.5 py-2.5 font-serif-elegant text-xs sm:text-sm text-[#34261B] outline-none focus:border-[#85664B] resize-y transition-colors"
            />
          </div>

          {/* Attendance Radio Options */}
          <div className="pt-1">
            <p className="font-serif-elegant text-xs sm:text-sm text-[#3D2E24] mb-2 font-normal">
              Kamu akan hadir?
            </p>
            <div className="space-y-2">
              {(['Hadir', 'Tidak Hadir', 'Masih Ragu'] as const).map((opt) => (
                <label
                  key={opt}
                  className="flex items-center gap-2.5 cursor-pointer font-serif-elegant text-xs sm:text-sm text-[#3D2E24]"
                >
                  <input
                    type="radio"
                    name="attendance"
                    value={opt}
                    checked={attendance === opt}
                    onChange={() => setAttendance(opt)}
                    className="w-4 h-4 text-[#85664B] accent-[#85664B] cursor-pointer"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-3 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-8 rounded-full bg-[#85664B] text-[#FAF8F5] font-serif-elegant text-xs sm:text-sm font-medium shadow-md hover:bg-[#6E5038] active:scale-[0.98] transition-all duration-300"
            >
              <Send size={14} />
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Ucapan'}</span>
            </button>
          </div>

          {/* Success Toast Notification */}
          {showSuccessToast && (
            <div className="flex items-center justify-center gap-2 bg-[#EAE1D5] border border-[#85664B] rounded-lg p-3 text-[#533E2D] font-serif-elegant text-xs animate-fade-in mt-3">
              <CheckCircle2 size={16} className="text-[#85664B]" />
              <span>Matur Suksma! Ucapan &amp; konfirmasi doa Anda telah tersimpan.</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
