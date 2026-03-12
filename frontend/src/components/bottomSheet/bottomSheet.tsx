import { useEffect, useState, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './bottomSheet.module.css';

type BottomSheetProps = {
  isOpen: boolean;
  onClose?: () => void;
  title?: string;
  children?: ReactNode;
  className?: string;
};

export const BottomSheet = ({
  isOpen,
  onClose,
  children,
  className,
  title,
}: BottomSheetProps) => {
  const [isVisible, setIsVisible] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isVisible, onClose]);

  useEffect(() => {
    if (isVisible) {
      const timeoutId = window.setTimeout(() => {
        setIsVisible(false);
        setIsClosing(false);
      }, 220);

      return () => window.clearTimeout(timeoutId);
    }
  }, [isOpen, isVisible]);

  if (isOpen && (!isVisible || isClosing)) {
    setIsVisible(true);
    setIsClosing(false);
    return null;
  }

  if (!isOpen && isVisible && !isClosing) {
    setIsClosing(true);
    return null
  }

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={clsx(styles.container, isClosing && styles.closing)}
      aria-modal="true"
      role="dialog"
    >
      <button
        className={styles.overlay}
        onClick={onClose}
        aria-label="Close bottom sheet"
      />
      <section className={clsx(styles.sheet, className)}>
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close bottom sheet"
        >
          ✕
        </button>
        {title && <header className={styles.header}>{title}</header>}
        <div className={styles.content}>{children}</div>
      </section>
    </div>
  );
};
