'use client';

import { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/60"
        aria-label="Fechar modal"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-xl border border-red-700 bg-gray-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-700 px-5 py-4">
          <h3 className="text-lg font-bold text-white">{title || 'Modal'}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-600 px-2 py-1 text-sm text-gray-200 hover:bg-gray-800"
          >
            Fechar
          </button>
        </div>

        <div className="max-h-[70vh] overflow-auto p-5">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
