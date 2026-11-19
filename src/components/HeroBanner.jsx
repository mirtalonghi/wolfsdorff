import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Obras elegidas para el banner (serie "Algunos Clásicos").
// Para cambiar la selección, basta con editar esta lista.
const WORKS = [
  '/galleries/clasicos/P115021079.jpg',
  '/galleries/clasicos/P115019620.jpg',
  '/galleries/clasicos/P115021431.jpg',
  '/galleries/clasicos/P115020731.jpg',
  '/galleries/clasicos/P115019497.jpg',
];

const INTERVAL_MS = 6500;
const EASE = [0.22, 1, 0.36, 1];

// Posición de cada obra respecto de la activa: centro, izquierda, derecha u oculta
const SLOT_STYLES = {
  center: { x: '0%', scale: 1, rotate: 0, opacity: 1, zIndex: 30, filter: 'brightness(1)' },
  left: { x: '-52%', scale: 0.74, rotate: -7, opacity: 0.85, zIndex: 20, filter: 'brightness(0.7)' },
  right: { x: '52%', scale: 0.74, rotate: 7, opacity: 0.85, zIndex: 20, filter: 'brightness(0.7)' },
  hidden: { x: '0%', scale: 0.6, rotate: 0, opacity: 0, zIndex: 10, filter: 'brightness(0.5)' },
};

const slotFor = (index, active, total) => {
  const diff = (index - active + total) % total;
  if (diff === 0) return 'center';
  if (diff === 1) return 'right';
  if (diff === total - 1) return 'left';
  return 'hidden';
};

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const HeroBanner = () => {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = WORKS.length;

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % total), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, reduceMotion, total]);

  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-stone-950 pb-20 pt-32 md:pt-36">
      {/* Fondo ambiental: la obra activa, difuminada, tiñe toda la escena */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={WORKS[active]}
            src={WORKS[active]}
            alt=""
            className="absolute inset-0 h-full w-full scale-125 object-cover blur-3xl saturate-150"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/55 to-stone-950/30" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white dark:to-stone-950" />
      </div>

      {/* Líneas decorativas */}
      <div className="absolute left-10 top-1/4 hidden h-40 w-px bg-white/15 lg:block" />
      <div className="absolute right-10 top-1/3 hidden h-60 w-px bg-white/15 lg:block" />

      <div className="container-custom relative grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Texto */}
        <motion.div
          className="text-center lg:col-span-6 lg:text-left"
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.span
            variants={fadeInUp}
            className="mb-6 block text-xs uppercase tracking-[0.3em] text-stone-300"
          >
            {t('home.label')}
          </motion.span>
          <motion.h1
            variants={fadeInUp}
            className="mb-8 font-serif text-4xl leading-tight text-white md:text-5xl xl:text-6xl"
          >
            {t('home.quote')}
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-stone-300 lg:mx-0"
          >
            {t('home.intro')}
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 bg-white px-8 py-3 text-sm font-medium uppercase tracking-widest text-stone-950 transition-all duration-300 hover:bg-stone-200 hover:shadow-lg"
            >
              {t('home.cta')}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Obras en abanico */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative mx-auto h-[360px] w-full max-w-[560px] md:h-[460px]">
            {WORKS.map((src, i) => {
              const slot = slotFor(i, active, total);
              const isCenter = slot === 'center';
              return (
                <motion.button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  tabIndex={slot === 'hidden' ? -1 : 0}
                  aria-label={t('home.bannerGoTo', { n: i + 1 })}
                  className={`absolute left-1/2 top-0 -ml-[130px] w-[260px] md:-ml-[160px] md:w-[320px] ${
                    isCenter ? 'cursor-default' : 'cursor-pointer'
                  } ${slot === 'hidden' ? 'pointer-events-none' : ''}`}
                  animate={SLOT_STYLES[slot]}
                  transition={{ duration: reduceMotion ? 0 : 1.1, ease: EASE }}
                >
                  {/* Marco con paspartú */}
                  <div className="bg-stone-100 p-2.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] ring-1 ring-black/20 md:p-3">
                    <div className="overflow-hidden bg-stone-900">
                      <motion.img
                        src={src}
                        alt={isCenter ? t('home.heroAlt') : ''}
                        className="block aspect-[3/4] h-auto w-full object-cover"
                        animate={isCenter && !reduceMotion ? { scale: [1, 1.06] } : { scale: 1 }}
                        transition={{ duration: INTERVAL_MS / 1000 + 1, ease: 'linear' }}
                        draggable={false}
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Pie: serie y navegación */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-stone-400">
              {t('home.bannerCaption')} · {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              {WORKS.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={t('home.bannerGoTo', { n: i + 1 })}
                  aria-current={i === active}
                  className="group p-1.5"
                >
                  <span
                    className={`block h-px transition-all duration-500 ${
                      i === active ? 'w-10 bg-white' : 'w-5 bg-white/35 group-hover:bg-white/70'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
