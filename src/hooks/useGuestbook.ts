import { useState, useEffect } from 'react';
import { invitationData, GuestbookEntry } from '../data/invitationData';

const STORAGE_KEY = 'balinese_invitation_greetings_gavin_v1';

export const useGuestbook = () => {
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(greetings));
    } catch (e) {
      console.warn('Could not save greetings to localStorage', e);
    }
  }, [greetings]);

  const addGreeting = (name: string, message: string, attendanceChoice: string) => {
    const formattedAttendance =
      attendanceChoice === 'Hadir'
        ? 'Saya akan hadir'
        : attendanceChoice === 'Tidak Hadir'
        ? 'Maaf tidak bisa hadir'
        : 'Masih ragu untuk hadir';

    const newEntry: GuestbookEntry = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      attendance: formattedAttendance,
      timestamp: 'Baru saja',
    };

    setGreetings((prev) => [newEntry, ...prev]);
  };

  return { greetings, addGreeting };
};
