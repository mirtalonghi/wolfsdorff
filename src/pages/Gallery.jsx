import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import ImageLightbox from '../components/ImageLightbox';
import MasonryColumns from '../components/MasonryColumns';

import img100 from '../assets/images/Exposiciones/100.jpg';
import img200 from '../assets/images/Exposiciones/200.jpg';
import img201 from '../assets/images/Exposiciones/201.jpg';
import img202 from '../assets/images/Exposiciones/202.jpg';
import img203 from '../assets/images/Exposiciones/203.jpg';
import img204 from '../assets/images/Exposiciones/204.jpg';
import img205 from '../assets/images/Exposiciones/205.jpg';
import img206 from '../assets/images/Exposiciones/206.jpg';
import img207 from '../assets/images/Exposiciones/207.jpg';
import img208 from '../assets/images/Exposiciones/208.jpg';
import img209 from '../assets/images/Exposiciones/209.jpg';
import img210 from '../assets/images/Exposiciones/210.jpg';
import img211 from '../assets/images/Exposiciones/211.jpg';
import img212 from '../assets/images/Exposiciones/212.jpg';
import img213 from '../assets/images/Exposiciones/213.jpg';
import img3b from '../assets/images/Exposiciones/3b.jpg';
import img5b from '../assets/images/Exposiciones/5b.jpg';
import img6b from '../assets/images/Exposiciones/6b.jpg';
import img8c from '../assets/images/Exposiciones/8c.jpg';
import imgExpo1 from '../assets/images/Exposiciones/EXPO1.jpg';
import imgExpo3 from '../assets/images/Exposiciones/EXPO3.jpg';
import imgExpo4 from '../assets/images/Exposiciones/EXPO4.jpg';
import imgFaiwelEscultora from '../assets/images/Exposiciones/FAIWEL-con-escultora-Patricia-Rodriguez-y-Aida-Caller-con-la-escultura-en-honor-de-Laura-Caller.JPG';
import imgFaiwelFrutos from '../assets/images/Exposiciones/Faiwel-con-los-artistas-de-la-exposicion-Frutos-del-Sueño.JPG';
import imgFaiwelPatricia from '../assets/images/Exposiciones/Faiwel-con-Patricia-Rodriguez-Mejia.JPG';
import imgFaiwelPatriciaEscultura from '../assets/images/Exposiciones/Faiwel-y-Patricia-Rodriguez-Mejia-con-una-de-sus-esculturas.jpg';
import imgFelipe from '../assets/images/Exposiciones/Felipe-album-13.jpg';
import imgInstantesWolfsdorf from '../assets/images/Exposiciones/Instantes de wolfsdorf.jpg';
import imgFoto004 from '../assets/images/Exposiciones/foto004.jpg';
import imgScan3 from '../assets/images/Exposiciones/SCAN_3.jpg';
import imgScan4 from '../assets/images/Exposiciones/SCAN_4.jpg';
import imgScan9 from '../assets/images/Exposiciones/SCAN_9.jpg';
import imgScan10 from '../assets/images/Exposiciones/SCAN_10.jpg';
import imgScan13 from '../assets/images/Exposiciones/SCAN_13.jpg';

// ratio = ancho / alto de cada foto, para reservar su lugar antes de que cargue
const photos = [
  { src: imgExpo1, ratio: 1775 / 1168 },
  { src: imgExpo3, ratio: 1785 / 1200 },
  { src: imgExpo4, ratio: 1785 / 1190 },
  { src: img3b, ratio: 1775 / 1181 },
  { src: img5b, ratio: 1794 / 1181 },
  { src: img6b, ratio: 1787 / 1181 },
  { src: img8c, ratio: 1781 / 1181 },
  { src: imgFoto004, ratio: 2028 / 1521 },
  { src: imgScan3, ratio: 1771 / 1179 },
  { src: imgScan4, ratio: 1764 / 1157 },
  { src: imgScan9, ratio: 1792 / 1188 },
  { src: imgScan10, ratio: 1780 / 1190 },
  { src: imgScan13, ratio: 1786 / 1190 },
  { src: imgFelipe, ratio: 337 / 221 },
  { src: imgFaiwelPatricia, ratio: 2048 / 1536 },
  { src: imgFaiwelPatriciaEscultura, ratio: 401 / 242 },
  { src: imgFaiwelEscultora, ratio: 2048 / 1536 },
  { src: imgFaiwelFrutos, ratio: 2048 / 1536 },
  { src: imgInstantesWolfsdorf, ratio: 340 / 465 },
  { src: img100, ratio: 451 / 573 },
  { src: img200, ratio: 518 / 292 },
  { src: img201, ratio: 523 / 292 },
  { src: img202, ratio: 526 / 292 },
  { src: img203, ratio: 516 / 292 },
  { src: img204, ratio: 506 / 290 },
  { src: img205, ratio: 522 / 295 },
  { src: img206, ratio: 519 / 290 },
  { src: img207, ratio: 497 / 283 },
  { src: img208, ratio: 490 / 281 },
  { src: img209, ratio: 496 / 283 },
  { src: img210, ratio: 519 / 290 },
  { src: img211, ratio: 505 / 288 },
  { src: img212, ratio: 508 / 290 },
  { src: img213, ratio: 505 / 288 },
];
const images = photos.map(p => p.src);

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.4, ease: 'easeIn' },
  },
};

const Gallery = () => {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const exhibitions = t('galleryPage.exhibitions', { returnObjects: true });

  return (
    <motion.div
      className="pt-12 pb-24 min-h-screen"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-500 dark:text-stone-400 block mb-6">
            {t('galleryPage.subtitle')}
          </span>
          <h1 className="text-4xl font-serif mb-8 text-stone-900 dark:text-stone-100">{t('galleryPage.title')}</h1>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">{t('galleryPage.intro')}</p>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl mx-auto mb-20"
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl font-serif text-stone-900 dark:text-stone-100 mb-2">
              {t('galleryPage.exhibitionsHeading')}
            </h2>
            <span className="text-xs uppercase tracking-[0.25em] text-stone-500 dark:text-stone-400">
              {t('galleryPage.exhibitionsRange')}
            </span>
          </div>
          <ul className="space-y-3 text-left border-l-2 border-stone-300 dark:border-stone-600 pl-6 md:pl-8">
            {Array.isArray(exhibitions) &&
              exhibitions.map((line, i) => (
                <li
                  key={i}
                  className="text-stone-700 dark:text-stone-300 text-sm md:text-base leading-relaxed"
                >
                  {line}
                </li>
              ))}
          </ul>
        </motion.section>

        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-500 dark:text-stone-400">
            {t('galleryPage.photosHeading')}
          </span>
        </div>

        <MasonryColumns
          items={photos.map((p, index) => ({
            ...p,
            alt: t('galleryPage.imageAlt', { n: index + 1 }),
            onClick: () => setSelectedIndex(index),
          }))}
        />
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <ImageLightbox
            images={images}
            initialIndex={selectedIndex}
            onClose={() => setSelectedIndex(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;
