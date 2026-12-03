import { useState, useEffect, useMemo } from 'react';
import { invitationData, GuestbookEntry } from '../data/invitationData';

const USER_GREETINGS_STORAGE_KEY = 'balinese_invitation_user_greetings_v1';

/**
 * Manages guestbook entries:
 * - Only newly submitted user greetings are persisted in localStorage.
 * - Initial greetings from invitationData are merged live so edits in invitationData.ts always reflect immediately.
 */
export const useGuestbook = () => {
  const [userGreetings, setUserGreetings] = useState<GuestbookEntry[]>(() => {
    try {
      const saved = localStorage.getItem(USER_GREETINGS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not read user greetings from localStorage', e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(USER_GREETINGS_STORAGE_KEY, JSON.stringify(userGreetings));
    } catch (e) {
      console.warn('Could not save user greetings to localStorage', e);
    }
  }, [userGreetings]);

  const greetings = useMemo(() => {
    const initial = invitationData.initialGreetings || invitationData.initialWishes;
    return [...userGreetings, ...initial];
  }, [userGreetings]);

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

    setUserGreetings((prev) => [newEntry, ...prev]);
  };

  return { greetings, addGreeting };
};
