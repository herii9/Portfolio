import { useEffect } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

// Hook focus trap agar navigasi Tab/Shift+Tab terkunci di dalam modal dan fokus kembali ke pemicu saat ditutup
export function useFocusTrap(containerRef, isOpen, returnFocusRef) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = returnFocusRef?.current ?? document.activeElement;
    const container = containerRef.current;

    const focusTimer = window.requestAnimationFrame(() => {
      const target = containerRef.current;
      if (!target) return;
      const focusable = target.querySelectorAll(FOCUSABLE_SELECTOR);
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        target.focus();
      }
    });

    // Memutar fokus antara elemen focusable pertama dan terakhir saat menekan Tab
    const handleKeyDown = (event) => {
      if (event.key !== 'Tab') return;
      const currentContainer = containerRef.current;
      if (!currentContainer) return;

      const focusable = [...currentContainer.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !currentContainer.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !currentContainer.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        window.requestAnimationFrame(() => {
          previouslyFocused.focus();
        });
      }
    };
  }, [containerRef, isOpen, returnFocusRef]);
}
