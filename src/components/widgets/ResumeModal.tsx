import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { ResumeViewer } from '../ResumeViewer';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    if (!isOpen || !node) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    node.showModal();
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <dialog ref={dialog} onCancel={onClose} aria-label="Résumé" data-lenis-prevent
      className="m-auto h-[88dvh] max-h-[860px] w-[94vw] max-w-5xl rounded-3xl bg-white text-[#111820] shadow-2xl backdrop:bg-black/60">
      <div className="flex h-full flex-col p-3 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-bold sm:text-xl">Gopiprakan S · Résumé</h2>
          <button aria-label="Close résumé" onClick={onClose} className="p-2 rounded-xl bg-[#F7F5F1] hover:text-[#FF5722]">
            <X size={20} />
          </button>
        </div>
        <ResumeViewer />
      </div>
    </dialog>
  );
}
