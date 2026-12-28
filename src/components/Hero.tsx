import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { iphone18HeroImg, rightImg } from '../utils';

const Hero: React.FC = () => {
  const phoneRef = useRef<HTMLImageElement | null>(null);

  useGSAP(() => {
    const phoneEl = phoneRef.current;
    if (!phoneEl) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-orb', { opacity: 0, duration: 2.0 })
      .from('.hero-eyebrow', { opacity: 0, y: 18, duration: 0.75 }, 0.2)
      .from('.hero-title', { opacity: 0, y: 34, duration: 1.0 }, 0.3)
      .from('.hero-tagline', { opacity: 0, y: 20, duration: 0.85 }, 0.55)
      .from(phoneEl, { opacity: 0, y: 64, scale: 0.93, duration: 1.4 }, 0.45)
      .from('.hero-cta > *', { opacity: 0, y: 18, duration: 0.75, stagger: 0.1 }, 0.95);

    gsap.to('.hero-title', {
      backgroundPosition: '200% 50%',
      duration: 8,
      ease: 'none',
      repeat: -1,
    });
  }, []);

  return (
    <section
      id="top"
      className="w-full nav-height relative overflow-hidden flex flex-col items-center justify-between pt-20 md:pt-24 pb-8 md:pb-10"
    >
      {/* ambient backdrop */}
      <div className="hero-orb absolute w-[68vw] h-[68vw] max-w-[860px] max-h-[860px] top-[26%] left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="glow-orb inset-0 animate-glow" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent pointer-events-none z-[1]" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p className="hero-eyebrow eyebrow mb-3">New · Deep Burgundy</p>
        <h1 className="hero-title text-gradient text-5xl sm:text-7xl lg:text-[92px] font-bold tracking-tightest leading-[0.96]">
          iPhone 18 Pro Max
        </h1>
        <p className="hero-tagline mt-4 text-lg md:text-2xl text-gray-200 font-medium tracking-apple">
          Deep Burgundy. Deeper power.
        </p>
      </div>

      <div className="relative z-10 flex-1 w-full flex-center px-6 my-4 md:my-6">
        <img
          ref={phoneRef}
          src={iphone18HeroImg}
          alt="iPhone 18 Pro Max in Deep Burgundy, front and back"
          className="pointer-events-none select-none w-auto max-w-[68vw] md:max-w-[400px] max-h-[42vh] md:max-h-[44vh] object-contain drop-shadow-[0_40px_80px_rgba(142,27,50,0.58)]"
        />
      </div>

      <div id="buy" className="hero-cta scroll-mt-16 relative z-10 flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <a href="#closer-look" className="btn">Buy</a>
          <a href="#highlights" className="btn-ghost">
            Learn more
            <img src={rightImg} alt="Arrow right" className="w-3 h-3 opacity-80" />
          </a>
        </div>
        <p className="text-sm md:text-base text-gray-200">From $54.12/mo. or $1299</p>
      </div>
    </section>
  );
};

export default Hero;
