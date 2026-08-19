import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  maxWidth?: 'sm' | 'md' | 'lg';
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  maxWidth = 'md',
}) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#242321]/40 backdrop-blur-[2px] z-40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={`
              fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4
              pointer-events-none
            `}
          >
            <div
              className={`
                relative w-full ${maxWidthClasses[maxWidth]}
                bg-[#F7F4EE] rounded-xl border border-[#DDD8CF]
                shadow-[0_24px_64px_-12px_rgba(36,35,33,0.2)]
                pointer-events-auto
                max-h-[90vh] overflow-y-auto
              `}
              onClick={(e) => e.stopPropagation()}
            >
              {title && (
                <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#EFE9DE]">
                  <h2 className="font-sans font-semibold text-[#242321] text-base">{title}</h2>
                  <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="w-7 h-7 flex items-center justify-center rounded text-[#7A756D] hover:text-[#242321] hover:bg-[#EFE9DE] transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              {!title && (
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded text-[#7A756D] hover:text-[#242321] hover:bg-[#EFE9DE] transition-colors z-10"
                >
                  <X size={16} />
                </button>
              )}
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
