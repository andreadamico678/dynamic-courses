import React, { useRef } from 'react';
import MathText from './MathText';

interface ProofModalProps {
  title: string;
  label?: string;
  lang?: 'en' | 'it';
  children?: React.ReactNode;
}

export default function ProofModal({
  title,
  label,
  lang = 'en',
  children,
}: ProofModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isIt = lang === 'it';
  const triggerLabel = label ?? (isIt ? 'Dimostrazione rigorosa' : 'Show Proof');

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  };

  return (
    <div className="dc-proof-trigger-wrap not-content">
      <button
        type="button"
        className="dc-proof-trigger"
        onClick={openModal}
      >
        <span className="dc-proof-trigger-badge">
          {isIt ? 'Dimostrazione' : 'Proof'}
        </span>
        <span className="dc-proof-trigger-title">
          <MathText text={title} />
        </span>
        <span className="dc-proof-trigger-action">{triggerLabel} ↗</span>
      </button>

      <dialog
        ref={dialogRef}
        className="dc-proof-dialog"
        aria-label={title}
        onClick={handleBackdropClick}
      >
        <div className="dc-proof-dialog-card">
          <div className="dc-proof-dialog-header">
            <div className="dc-proof-dialog-title">
              <MathText text={title} />
            </div>
            <button
              type="button"
              className="dc-proof-close"
              onClick={closeModal}
              aria-label={isIt ? 'Chiudi' : 'Close'}
            >
              ✕
            </button>
          </div>
          <div className="dc-proof-dialog-body sl-markdown-content">
            {children}
          </div>
        </div>
      </dialog>
    </div>
  );
}
