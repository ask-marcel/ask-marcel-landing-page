import type { RefObject } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Navigation state for the page shell. The site is English only, so the mobile menu
 * is the only navigation state there is.
 *
 * The open panel covers the page, so it owns the two exits a covering surface needs:
 * the Escape key, and closing when the visitor picks a destination. Without the
 * second one, tapping a nav link scrolls the page to an anchor sitting behind a panel
 * that is still on top of it.
 */
export const useNavState = (): {
  mobileMenuOpen: boolean;
  /** The menu button gets the focus back after Escape, because the focused link is gone. */
  menuButton: RefObject<HTMLButtonElement | null>;
  handleMobileMenuToggle: () => void;
  closeMobileMenu: () => void;
} => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Functional update: the callback is memoised, so reading the previous value from
  // the setter keeps it correct rather than closing over a stale render's boolean.
  const handleMobileMenuToggle = useCallback((): void => {
    setMobileMenuOpen((isOpen) => !isOpen);
  }, []);

  const closeMobileMenu = useCallback((): void => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return (): void => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return {
    mobileMenuOpen,
    menuButton,
    handleMobileMenuToggle,
    closeMobileMenu,
  };
};
