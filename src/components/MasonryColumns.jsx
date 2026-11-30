import React, { useState, useEffect, useMemo } from 'react';
import ImageItem from './ImageItem';

// Misma cantidad de columnas en todo el sitio: 2 / md:3 / lg:4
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

/**
 * Grilla tipo "masonry" estable.
 * items: [{ src, ratio (ancho/alto), alt?, onClick }]
 * Cada foto va a la columna más baja, en orden. Como el espacio de cada
 * foto se reserva con su proporción, nada salta mientras cargan, y al
 * agregar más fotos al final las anteriores no cambian de columna.
 */
const MasonryColumns = ({ items }) => {
  const columnCount = useColumnCount();

  const columns = useMemo(() => {
    const cols = Array.from({ length: columnCount }, () => ({ height: 0, items: [] }));
    items.forEach((item) => {
      let target = cols[0];
      for (const c of cols) if (c.height < target.height) target = c;
      target.items.push(item);
      target.height += 1 / item.ratio; // alto relativo con ancho de columna = 1
    });
    return cols;
  }, [items, columnCount]);

  return (
    <div className="flex gap-3 items-start">
      {columns.map((col, ci) => (
        <div key={ci} className="flex-1 min-w-0">
          {col.items.map((item) => (
            <ImageItem
              key={item.src}
              src={item.src}
              alt={item.alt}
              ratio={item.ratio}
              onClick={item.onClick}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default MasonryColumns;
