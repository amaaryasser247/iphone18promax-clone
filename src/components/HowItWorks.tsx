import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { frameImg, frameVideo } from '../utils';
import { animateWithGsap } from '../utils/animations';
import { chipStats } from '../constants';
import Chip from './Chip';

const HowItWorks: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useGSAP(() => {
    gsap.from('#chip', {
      scrollTrigger: {
        trigger: '#chip',
        start: '20% bottom',
      },
      opacity: 0,
      scale: 1.7,
      rotate: -8,
      duration: 1.8,
      ease: 'power3.out',
    });

    animateWithGsap('.g_fadeIn', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    });
  }, []);

  return (
    <section className="common-padding relative overflow-hidden">
      <div className="screen-max-width">
        <div id="chip" className="flex-center w-full my-16">
          <Chip className="w-[240px] md:w-[320px]" />
        </div>

        <div className="flex flex-col items-center">
          <p className="eyebrow mb-4">Performance</p>
          <h2 className="hiw-title">
            A20 Pro chip.
            <br /> <span className="text-gradient">A monster in burgundy.</span>
          </h2>

          <p className="hiw-subtitle">
            Built on 2-nanometer technology for console-class ray tracing, Apple Intelligence, and all-day efficiency.
          </p>
        </div>

        {/* stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
          {chipStats.map((s) => (
            <div key={s.label} className="g_fadeIn glass rounded-3xl p-7 text-center">
              <p className="bento-stat !text-5xl md:!text-6xl">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-2xl md:text-3xl">{s.suffix}</span>
              </p>
              <p className="mt-3 text-gray-200 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-24 mb-14">
          <div className="relative h-full flex-center">
            <div className="absolute w-[70%] h-[70%] rounded-full bg-burgundy-600/40 blur-[120px] pointer-events-none" />
            <div className="overflow-hidden">
              <img
                src={frameImg}
                alt="iPhone 18 Pro Max display frame"
                className="bg-transparent relative z-10"
              />
            </div>
            <div className="hiw-video">
              <video
                className="pointer-events-none"
                playsInline
                preload="none"
                muted
                autoPlay
                loop
                ref={videoRef}
              >
                <source src={frameVideo} type="video/mp4" />
              </video>
            </div>
          </div>
          <p className="text-gray-200 font-medium text-center mt-4">Honkai: Star Rail</p>
        </div>

        <div className="hiw-text-container">
          <div className="flex flex-1 justify-center flex-col gap-6">
            <p className="hiw-text g_fadeIn">
              A20 Pro is the engine behind iPhone 18 Pro Max, delivering{' '}
              <span className="text-white font-semibold">
                pro-class graphics with next-generation hardware ray tracing
              </span>
              .
            </p>

            <p className="hiw-text g_fadeIn">
              Mobile{' '}
              <span className="text-white font-semibold">
                games, 8K edits, and on-device intelligence feel instant
              </span>
              , even when the workload gets heavy.
            </p>
          </div>

          <div className="flex-1 flex justify-center flex-col g_fadeIn md:pl-10 md:border-l md:border-white/15">
            <p className="hiw-text">New</p>
            <p className="hiw-bigtext text-gradient">A20 Pro</p>
            <p className="hiw-text">with 6-core GPU</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
