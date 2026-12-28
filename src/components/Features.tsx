import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { animateCountUp, animateWithGsap } from '../utils/animations';
import { exploreVideo, iphone18CameraImg, iphone18FrameImg } from '../utils';
import { bentoStats } from '../constants';

interface StatProps {
  value: number;
  suffix: string;
}

const Stat: React.FC<StatProps> = ({ value, suffix }) => (
  <p className="bento-stat">
    <span data-count={value}>{value}</span>
    <span className="text-3xl md:text-5xl">{suffix}</span>
  </p>
);

const Features: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useGSAP(() => {
    gsap.to('#exploreVideo', {
      scrollTrigger: {
        trigger: '#exploreVideo',
        toggleActions: 'play pause reverse restart',
        start: '-10% bottom',
      },
      onComplete: () => {
        videoRef.current?.play();
      },
    });

    animateWithGsap('#features_title', {
      y: 0,
      opacity: 1,
      duration: 0.95,
      ease: 'power3.out',
    });
    animateWithGsap('.g_statement', {
      y: 0,
      opacity: 1,
      duration: 1.1,
      ease: 'power3.out',
    });

    gsap.utils.toArray<HTMLElement>('.bento-card').forEach((card, i) => {
      gsap.to(card, {
        y: 0,
        opacity: 1,
        duration: 0.95,
        delay: (i % 3) * 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('.bento-zoom').forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.2 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });

    animateCountUp('[data-count]');
    animateWithGsap('.g_text', {
      y: 0,
      opacity: 1,
      ease: 'power2.out',
      duration: 0.9,
    });
  }, []);

  const [camera, battery, chip] = bentoStats;

  return (
    <section className="h-full common-padding relative overflow-hidden bg-gradient-to-b from-ink via-burgundy-950/60 to-ink">
      <div className="screen-max-width">
        <div className="mb-12 w-full">
          <p className="eyebrow mb-3">Features</p>
          <h2 id="features_title" className="section-heading">
            Explore the new iPhone family.
          </h2>
        </div>

        <div className="flex flex-col justify-center items-center overflow-hidden">
          <div className="g_statement opacity-0 translate-y-12 mt-14 mb-16 text-center">
            <h3 className="text-5xl lg:text-8xl font-bold tracking-tightest leading-[0.95]">
              iPhone 18 Pro Max.
            </h3>
            <h3 className="text-5xl lg:text-8xl font-bold tracking-tightest leading-[0.95] text-gradient">
              Forged in Burgundy.
            </h3>
          </div>

          <div className="relative h-[48vh] w-full rounded-[32px] overflow-hidden border border-white/10">
            <video
              playsInline
              id="exploreVideo"
              className="w-full h-full object-cover object-center"
              preload="none"
              muted
              autoPlay
              ref={videoRef}
            >
              <source src={exploreVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/80 via-transparent to-transparent pointer-events-none" />
            <p className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-xl md:text-3xl font-semibold tracking-apple max-w-md">
              Shot on iPhone 18 Pro Max.
            </p>
          </div>

          {/* ---------- Bento grid ---------- */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-5 w-full mt-5">
            <article className="bento-card md:col-span-4 md:row-span-2 min-h-[420px] md:min-h-[560px] !p-0 flex flex-col justify-end">
              <img
                src={iphone18CameraImg}
                alt="Burgundy camera plateau close-up"
                className="bento-zoom absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="relative p-7 md:p-10">
                <p className="bento-label">Camera</p>
                <h4 className="bento-title max-w-md">
                  Pro Fusion camera system. Three lenses. Zero compromises.
                </h4>
              </div>
            </article>

            <article className="bento-card md:col-span-2 flex flex-col justify-between min-h-[260px]">
              <p className="bento-label">{camera.label}</p>
              <div>
                <Stat value={camera.value} suffix={camera.suffix} />
                <p className="mt-4 text-gray-200 text-sm leading-relaxed">{camera.sub}</p>
              </div>
            </article>

            <article className="bento-card md:col-span-2 flex flex-col justify-between min-h-[260px]">
              <p className="bento-label">{battery.label}</p>
              <div>
                <Stat value={battery.value} suffix={battery.suffix} />
                <p className="mt-4 text-gray-200 text-sm leading-relaxed">{battery.sub}</p>
              </div>
            </article>

            <article className="bento-card md:col-span-3 min-h-[320px] !p-0 flex flex-col justify-end">
              <img
                src={iphone18FrameImg}
                alt="Forged burgundy aluminum unibody"
                className="bento-zoom absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
              <div className="relative p-7 md:p-9">
                <p className="bento-label">Design</p>
                <h4 className="bento-title">Heat-forged aluminum unibody.</h4>
              </div>
            </article>

            <article className="bento-card md:col-span-3 min-h-[320px] flex flex-col justify-between">
              <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-burgundy-500/30 blur-3xl pointer-events-none" />
              <p className="bento-label relative">{chip.label}</p>
              <div className="relative">
                <Stat value={chip.value} suffix={chip.suffix} />
                <h4 className="bento-title mt-4">
                  Ceramic Shield 3. Tougher than any smartphone glass.
                </h4>
              </div>
            </article>
          </div>

          <div className="w-full flex-center flex-col md:flex-row mt-14 md:mt-20 gap-8">
            <div className="flex-1 flex-center">
              <p className="feature-text g_text">
                iPhone 18 Pro Max is{' '}
                <span className="text-white font-semibold">
                  anodized in a deep, wine-dark burgundy
                </span>
                , with Ceramic Shield 3 on the front and a color-matched matte glass back.
              </p>
            </div>

            <div className="flex-1 flex-center">
              <p className="feature-text g_text">
                A redesigned vapor chamber keeps A20 Pro cool under pressure, making this{' '}
                <span className="text-white font-semibold">
                  the most powerful Pro Max ever.
                </span>{' '}
                Bigger battery. Brighter display. Serious performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
