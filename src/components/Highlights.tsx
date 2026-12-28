import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { rightImg, watchImg } from '../utils';
import VideoCarousel from './VideoCarousel';

const Highlights: React.FC = () => {
  useGSAP(() => {
    gsap.to('#title', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#highlights', start: 'top 82%' },
    });
    gsap.to('.link', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.16,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#highlights', start: 'top 82%' },
    });
  }, []);

  return (
    <section
      id="highlights"
      className="scroll-mt-12 relative w-screen overflow-hidden h-full common-padding bg-gradient-to-b from-ink via-burgundy-950 to-ink"
    >
      <div className="hairline absolute top-0 inset-x-0" />
      <div className="screen-max-width">
        <div className="mb-10 w-full md:flex items-end justify-between">
          <h2 id="title" className="section-heading">
            Get the <span className="text-gradient-soft">highlights.</span>
          </h2>

          <div className="flex flex-wrap items-end gap-6">
            <p className="link">
              Watch the film
              <img src={watchImg} alt="Watch film" className="ml-2" />
            </p>
            <p className="link">
              Watch the event
              <img src={rightImg} alt="Watch event" className="ml-2" />
            </p>
          </div>
        </div>

        <VideoCarousel />
      </div>
    </section>
  );
};

export default Highlights;
