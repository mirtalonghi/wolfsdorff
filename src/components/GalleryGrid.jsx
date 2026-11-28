import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageItem from './ImageItem';
import imageSizes from '../data/imageSizes.json';

const BATCH = 24;
const DEFAULT_RATIO = 4 / 3;

const ratioOf = (src) => {
  const s = imageSizes[src];
  return s ? s[0] / s[1] : DEFAULT_RATIO;
};

// Misma cantidad de columnas que antes: 2 / md:3 / lg:4
const getColumnCount = () => {
  if (typeof window === 'undefined') return 2;
  if (window.matchMedia('(min-width: 1024px)').matches) return 4;
  if (window.matchMedia('(min-width: 768px)').matches) return 3;
  return 2;
};

const useColumnCount = () => {
  const [count, setCount] = useState(getColumnCount);
  useEffect(() => {
    const onResize = () => setCount(getColumnCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
};

const GalleryGrid = ({ images, galleryKey, onImageClick }) => {
  const [visibleCount, setVisibleCount] = useState(BATCH);
  const sentinelRef = useRef(null);
  const columnCount = useColumnCount();

  // Al cambiar de categoría se vuelve al primer lote (sin efecto extra)
  const [prevKey, setPrevKey] = useState(galleryKey);
  if (prevKey !== galleryKey) {
    setPrevKey(galleryKey);
    setVisibleCount(BATCH);
  }

  const hasMore = visibleCount < images.length;

  useEffect(() => {
    if (!hasMore || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibleCount(n => Math.min(n + BATCH, images.length));
      },
      { rootMargin: '300px' }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, images.length]);

  // Reparto "masonry": cada foto va a la columna más baja.
  // Es determinístico y secuencial, así que al sumar un lote nuevo
  // las fotos que ya estaban NO cambian de columna.
  const columns = useMemo(() => {
    const cols = Array.from({ length: columnCount }, () => ({ height: 0, items: [] }));
    images.slice(0, visibleCount).forEach((src, index) => {
      const ratio = ratioOf(src);
      let target = cols[0];
      for (const c of cols) if (c.height < target.height) target = c;
      target.items.push({ src, index, ratio });
      target.height += 1 / ratio; // alto relativo con ancho de columna = 1
    });
    return cols;
  }, [images, visibleCount, columnCount]);

  return (
    <>
      <p className="text-center text-xs text-stone-400 dark:text-stone-500 uppercase tracking-widest mb-8">
        {Math.min(visibleCount, images.length)} / {images.length} obras
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={galleryKey}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="flex gap-3 items-start"
        >
          {columns.map((col, ci) => (
            <div key={ci} className="flex-1 min-w-0">
              {col.items.map(({ src, index, ratio }) => (
                <ImageItem
                  key={src}
                  src={src}
                  ratio={ratio}
                  onClick={() => onImageClick(images, index)}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {hasMore && (
        <div ref={sentinelRef} className="flex justify-center py-12">
          <div className="w-6 h-6 border-2 border-stone-300 border-t-stone-600 dark:border-stone-600 dark:border-t-stone-300 rounded-full animate-spin" />
        </div>
      )}
    </>
  );
};

export default GalleryGrid;
