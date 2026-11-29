import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const ZoomInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

const ZoomOutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    <line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
);

/**
 * ImageLightbox — visor unificado con zoom, arrastrar, navegación y teclado.
 *
 * Props:
 *   images        string[]   array de src
 *   initialIndex  number     índice inicial (default 0)
 *   onClose       () => void
 *   dots          boolean    mostrar indicadores en vez de "x / total" (default false)
 *   fill          boolean    todas las fotos ocupan el mismo marco, agrandando las chicas (default false)
 *   autoplay      number     ms entre fotos para pasarlas solas; 0 = apagado (default 0)
 *
 * El padre debe envolver la renderización condicional en <AnimatePresence>.
 */
const ImageLightbox = ({ images, initialIndex = 0, onClose, dots = false, fill = false, autoplay = 0 }) => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(false);
  const x = useMotionValue(0);
  // Si el gesto fue un arrastre, el "toque" que dispara al soltar no debe hacer zoom
  const dragged = useRef(false);
  const y = useMotionValue(0);

  // Si el padre cambia la lista de imágenes, se vuelve al índice inicial
  // (ajuste durante el render, sin efecto extra)
  const [prevImages, setPrevImages] = useState(images);
  if (prevImages !== images) {
    setPrevImages(images);
    setIndex(initialIndex);
    setZoom(false);
  }

  // Toda navegación pasa por acá: quita el zoom y recentra antes de cambiar
  const resetView = useCallback(() => {
    setZoom(false);
    x.set(0);
    y.set(0);
  }, [x, y]);

  const goPrev = useCallback(() => {
    resetView();
    setIndex(i => (i - 1 + images.length) % images.length);
  }, [images.length, resetView]);

  const goNext = useCallback(() => {
    resetView();
    setIndex(i => (i + 1) % images.length);
  }, [images.length, resetView]);

  const toggleZoom = () => {
    if (zoom) {
      animate(x, 0, { duration: 0.3, ease: 'easeOut' });
      animate(y, 0, { duration: 0.3, ease: 'easeOut' });
      setZoom(false);
    } else {
      setZoom(true);
    }
  };

  // Pase automático: se reprograma en cada cambio de foto (así un toque manual
  // reinicia la cuenta) y se frena con pausa o con zoom.
  const [playing, setPlaying] = useState(autoplay > 0);
  const autoOn = autoplay > 0 && playing && !zoom && images.length > 1;
  useEffect(() => {
    if (!autoOn) return;
    const id = setTimeout(goNext, autoplay);
    return () => clearTimeout(id);
  }, [autoOn, autoplay, index, goNext]);

  // Precarga la siguiente para que el cambio no parpadee
  useEffect(() => {
    if (images.length < 2) return;
    const img = new Image();
    img.src = images[(index + 1) % images.length];
  }, [index, images]);

  const navigate = (fn) => {
    resetView();
    fn();
  };

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (!zoom && e.key === 'ArrowLeft') goPrev();
      if (!zoom && e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, zoom, goPrev, goNext]);

  const multiple = images.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-stone-950/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors z-10"
        aria-label={t('lightbox.close')}
      >
        <X size={22} />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="relative flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.img
            src={images[index]}
            alt=""
            draggable={false}
            className={`${fill
              ? 'h-[min(78vh,720px)] w-[min(88vw,960px)]'
              : 'max-h-[88vh] max-w-[88vw]'} object-contain select-none ${
              zoom || multiple ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
            }`}
            style={{ x, y }}
            animate={{ scale: zoom ? 3 : 1 }}
            transition={{ duration: 0.35 }}
            // Con zoom: arrastrar para recorrer la foto.
            // Sin zoom: deslizar a los lados (dedo o mouse) para pasar de foto.
            drag={zoom ? true : (multiple ? 'x' : false)}
            dragElastic={zoom ? 0.05 : 0.5}
            dragConstraints={zoom
              ? { left: -1200, right: 1200, top: -800, bottom: 800 }
              : { left: 0, right: 0 }}
            onPointerDown={() => { dragged.current = false; }}
            onDragStart={() => { dragged.current = true; }}
            onDragEnd={(_, info) => {
              if (zoom) return;
              const swipe = Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 500;
              if (!swipe) return;
              if (info.offset.x < 0) goNext(); else goPrev();
            }}
            onTap={() => { if (!dragged.current) toggleZoom(); }}
          />
          <button
            className="absolute bottom-3 right-3 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); toggleZoom(); }}
            title={zoom ? t('lightbox.zoomOut') : t('lightbox.zoomIn')}
          >
            {zoom ? <ZoomOutIcon /> : <ZoomInIcon />}
          </button>
        </motion.div>
      </AnimatePresence>

      {multiple && autoplay > 0 && (
        <button
          onClick={(e) => { e.stopPropagation(); setPlaying(p => !p); }}
          className="absolute top-5 left-5 flex items-center gap-2 text-white/60 hover:text-white transition-colors z-10 text-xs uppercase tracking-[0.2em]"
          aria-label={playing ? t('lightbox.pause') : t('lightbox.play')}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
          <span className="hidden sm:inline">{playing ? t('lightbox.pause') : t('lightbox.play')}</span>
        </button>
      )}

      {multiple && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(goPrev); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full text-white transition-colors z-10"
            aria-label={t('lightbox.prev')}
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(goNext); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full text-white transition-colors z-10"
            aria-label={t('lightbox.next')}
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}

      {multiple && (
        dots ? (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-x-2 gap-y-2 sm:gap-3 w-max max-w-[90vw] z-10">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); navigate(() => setIndex(i)); }}
                aria-label={`${i + 1} / ${images.length}`}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-colors ${
                  i === index ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        ) : (
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/40 text-xs uppercase tracking-[0.2em] z-10">
            {index + 1} / {images.length}
          </p>
        )
      )}
    </motion.div>
  );
};

export default ImageLightbox;
