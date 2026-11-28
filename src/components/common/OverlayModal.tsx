import React, { useEffect, useRef, useState } from "react";
import css from "../Overlay/Overlay.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { FOCUSABLE_SELECTOR, useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollLock } from "@/hooks/useScrollLock";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Extra classes for the backdrop / the animated wrapper (e.g. the lead form). */
  overlayClassName?: string;
  wrapperClassName?: string;
  /** Behave as a keyboard-modal dialog: move focus in, trap it, give it back. */
  trapFocus?: boolean;
  /** Accessible name of the dialog (with trapFocus). */
  label?: string;
};

const OverlayModal: React.FC<Props> = ({
  isOpen,
  onClose,
  children,
  overlayClassName,
  wrapperClassName,
  trapFocus = false,
  label,
}) => {
  const [mounted, setMounted] = useState(false);
  const [dialog, setDialog] = useState<HTMLDivElement | null>(null);
  // Null while closed, including during the exit animation.
  const activeDialog = trapFocus && isOpen ? dialog : null;

  useFocusTrap(activeDialog);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!activeDialog) return;
    const opener = document.activeElement as HTMLElement | null;
    const target =
      activeDialog.querySelector<HTMLElement>("[data-autofocus]") ??
      activeDialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    target?.focus();
    return () => opener?.focus();
  }, [activeDialog]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // A drag that starts on the content (selecting text) and is released over the
  // backdrop also "clicks" the backdrop, so the press has to start there too.
  const pressedBackdrop = useRef(false);

  const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    pressedBackdrop.current = e.target === e.currentTarget;
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && pressedBackdrop.current) {
      onClose();
    }
  };

  useEffect(() => {
    const handleEscPress = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (!isOpen) return;
    document.addEventListener("keydown", handleEscPress);
    return () => {
      document.removeEventListener("keydown", handleEscPress);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const content = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`${css.overlay} ${overlayClassName ?? ""}`}
          onMouseDown={handleOverlayMouseDown}
          onClick={handleOverlayClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            ref={setDialog}
            role={trapFocus ? "dialog" : undefined}
            aria-modal={trapFocus || undefined}
            aria-label={label}
            className={`${css.formWrapper} ${wrapperClassName ?? ""}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  return createPortal(content, document.getElementById("overlay-root")!);
};

export default OverlayModal;
