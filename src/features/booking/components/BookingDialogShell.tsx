import { useEffect, useRef } from "react";

import sadBalloon from "@/assets/booking-feedback/sad-balloon.webp";

interface DialogShellProps {
  open: boolean;
  title: string;
  label: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function DialogShell({ open, title, label, onClose, children }: DialogShellProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="booking-feedback"
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <img src={sadBalloon} alt="" className="booking-feedback-icon" />
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}
