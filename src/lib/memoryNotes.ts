import { useState, useEffect, useCallback } from 'react';

const STORAGE_PREFIX = 'reconnect:notes:';
const EVENT_NAME = 'reconnect:notes_changed';

export function getStoredNotes(personId: string): string[] {
  if (!personId) return [];
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${personId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredNotes(personId: string, notes: string[]): void {
  if (!personId) return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${personId}`, JSON.stringify(notes));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { personId, notes } }));
    }
  } catch (e) {
    console.warn('Failed to save memory notes:', e);
  }
}

export function addStoredNote(personId: string, noteText: string): string[] {
  const trimmed = noteText.trim();
  if (!trimmed || !personId) return getStoredNotes(personId);
  const current = getStoredNotes(personId);
  if (current.includes(trimmed)) return current;
  const next = [...current, trimmed];
  saveStoredNotes(personId, next);
  return next;
}

export function removeStoredNote(personId: string, noteText: string): string[] {
  if (!personId) return [];
  const current = getStoredNotes(personId);
  const next = current.filter((n) => n !== noteText);
  saveStoredNotes(personId, next);
  return next;
}

export function useMemoryNotes(personId: string, initialNotes?: string[]) {
  const [notes, setNotes] = useState<string[]>(() => {
    const stored = getStoredNotes(personId);
    if (stored.length > 0) return stored;
    if (initialNotes && initialNotes.length > 0) {
      saveStoredNotes(personId, initialNotes);
      return initialNotes;
    }
    return [];
  });

  useEffect(() => {
    setNotes(getStoredNotes(personId));

    const handleNotesChanged = (e: Event) => {
      const custom = e as CustomEvent<{ personId: string; notes: string[] }>;
      if (custom.detail && custom.detail.personId === personId) {
        setNotes(custom.detail.notes);
      }
    };

    window.addEventListener(EVENT_NAME, handleNotesChanged);
    return () => window.removeEventListener(EVENT_NAME, handleNotesChanged);
  }, [personId]);

  const addNote = useCallback(
    (text: string) => {
      const next = addStoredNote(personId, text);
      setNotes(next);
    },
    [personId]
  );

  const removeNote = useCallback(
    (text: string) => {
      const next = removeStoredNote(personId, text);
      setNotes(next);
    },
    [personId]
  );

  return {
    notes,
    addNote,
    removeNote,
    hasNotes: notes.length > 0,
  };
}
