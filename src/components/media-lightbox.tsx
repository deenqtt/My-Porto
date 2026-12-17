'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useAppShell } from './theme-provider';

export function MediaLightbox() {
  const { lightboxItem, closeLightbox } = useAppShell();

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem, closeLightbox]);

  return (
    <AnimatePresence>
      {lightboxItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[1120px] rounded-2xl border border-white/15 bg-[#0a0a0c] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#f5f5f7] truncate">{lightboxItem.title}</p>
                {lightboxItem.caption && (
                  <p className="text-xs text-[#a1a1aa] truncate">{lightboxItem.caption}</p>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close media preview"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#a1a1aa] hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-[#050505] flex items-center justify-center p-2 sm:p-4 max-h-[82vh]">
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.src}
                  poster={lightboxItem.poster}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[76vh] w-full rounded-lg object-contain bg-black"
                />
              ) : (
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  width={lightboxItem.width ?? 1440}
                  height={lightboxItem.height ?? 900}
                  className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
