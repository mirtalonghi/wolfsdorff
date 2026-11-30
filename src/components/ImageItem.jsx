import React, { useState } from 'react';

// `ratio` = ancho / alto. El contenedor reserva ese espacio desde el inicio,
// así la grilla no se reacomoda cuando la foto termina de cargar.
const ImageItem = ({ src, alt = '', ratio = 4 / 3, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className="relative mb-3 cursor-pointer overflow-hidden group bg-stone-200 dark:bg-stone-700"
      style={{ aspectRatio: ratio }}
      onClick={onClick}
    >
      {!loaded && <div className="absolute inset-0 animate-pulse bg-stone-300/40 dark:bg-stone-600/40" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

export default ImageItem;
