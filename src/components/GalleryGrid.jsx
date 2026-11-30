import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MasonryColumns from './MasonryColumns';
import imageSizes from '../data/imageSizes.json';

const BATCH = 24;
const DEFAULT_RATIO = 4 / 3;

const ratioOf = (src) => {
  const s = imageSizes[src];
  return s ? s[0] / s[1] : DEFAULT_RATIO;
};

const GalleryGrid = ({ images, galleryKey, onImageClick }) => {
  const [visibleCount, setVisibleCount] = useState(BATCH);
  const sentinelRef = useRef(null);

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

  const items = useMemo(
    () => images.slice(0, visibleCount).map((src, index) => ({
      src,
      ratio: ratioOf(src),
      onClick: () => onImageClick(images, index),
    })),
    [images, visibleCount, onImageClick]
  );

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
        >
          <MasonryColumns items={items} />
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
