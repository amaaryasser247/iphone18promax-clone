import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';

import { hightlightsSlides } from '../constants';
import { pauseImg, playImg, replayImg } from '../utils';
import Chip from './Chip';

gsap.registerPlugin(ScrollTrigger);

const ACTIVE = '#E8B9A6';
const IDLE = '#6b4a52';

interface CarouselState {
  isEnd: boolean;
  startPlay: boolean;
  videoId: number;
  isLastVideo: boolean;
  isPlaying: boolean;
}

type ProcessAction = 'video-reset' | 'pause' | 'play';

const VideoCarousel: React.FC = () => {
  const videoSpanRef = useRef<(HTMLSpanElement | null)[]>([]);
  const videoDivRef = useRef<(HTMLButtonElement | null)[]>([]);

  const [video, setVideo] = useState<CarouselState>({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false,
  });

  const { isEnd, isLastVideo, startPlay, videoId, isPlaying } = video;

  useGSAP(() => {
    gsap.to('.slider', {
      xPercent: -100 * videoId,
      duration: 1.0,
      ease: 'power3.inOut',
    });

    gsap.fromTo(
      `.slide-${videoId} .highlight-visual`,
      { scale: 1.07, opacity: 0.65 },
      { scale: 1, opacity: 1, duration: 1.4, ease: 'power3.out' }
    );

    gsap.fromTo(
      `.slide-${videoId} .highlight-caption-line`,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out', delay: 0.25 }
    );

    ScrollTrigger.create({
      trigger: '#highlights',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        setVideo((pre) => ({
          ...pre,
          startPlay: true,
          isPlaying: true,
        }));
      },
    });
  }, [isEnd, videoId]);

  const resetIndicators = () => {
    videoSpanRef.current.forEach((span) => {
      if (span) gsap.set(span, { width: '0%' });
    });
    videoDivRef.current.forEach((div) => {
      if (div) gsap.set(div, { width: '12px' });
    });
  };

  const handleNext = () => {
    const isLast = videoId === hightlightsSlides.length - 1;

    if (isLast) {
      setVideo((pre) => ({ ...pre, isLastVideo: true, isPlaying: false }));
      return;
    }

    const currentDiv = videoDivRef.current[videoId];
    const currentSpan = videoSpanRef.current[videoId];
    if (currentDiv) gsap.to(currentDiv, { width: '12px', duration: 0.3 });
    if (currentSpan) gsap.to(currentSpan, { backgroundColor: IDLE, duration: 0.3 });
    setVideo((pre) => ({ ...pre, isEnd: true, videoId: pre.videoId + 1 }));
  };

  useEffect(() => {
    if (!startPlay || !isPlaying || isLastVideo) return;

    const activeSpan = videoSpanRef.current[videoId];
    const activeDiv = videoDivRef.current[videoId];
    const currentSlide = hightlightsSlides[videoId];

    if (!activeSpan || !activeDiv || !currentSlide) return;

    gsap.set(activeSpan, { width: '0%', backgroundColor: ACTIVE });
    gsap.to(activeDiv, {
      width: window.innerWidth < 1200 ? '10vw' : '4vw',
      duration: 0.35,
    });

    const progress = gsap.to(activeSpan, {
      width: '100%',
      duration: currentSlide.videoDuration,
      ease: 'none',
      onComplete: () => handleNext(),
    });

    return () => {
      progress.kill();
    };
  }, [isLastVideo, isPlaying, startPlay, videoId]);

  const handlePrevious = () => {
    if (videoId === 0) return;
    const currentDiv = videoDivRef.current[videoId];
    const currentSpan = videoSpanRef.current[videoId];
    if (currentDiv) gsap.to(currentDiv, { width: '12px', duration: 0.3 });
    if (currentSpan) gsap.set(currentSpan, { width: '0%' });

    setVideo((pre) => ({
      ...pre,
      videoId: pre.videoId - 1,
      isEnd: true,
      isLastVideo: false,
      startPlay: true,
      isPlaying: true,
    }));
  };

  const handleProcess = (type: ProcessAction) => {
    switch (type) {
      case 'video-reset':
        resetIndicators();
        setVideo((pre) => ({
          ...pre,
          videoId: 0,
          isEnd: false,
          isLastVideo: false,
          startPlay: true,
          isPlaying: true,
        }));
        break;

      case 'pause':
      case 'play':
        setVideo((pre) => ({ ...pre, isPlaying: !pre.isPlaying }));
        break;
    }
  };

  const goToSlide = (index: number) => {
    resetIndicators();
    setVideo((pre) => ({
      ...pre,
      videoId: index,
      isEnd: true,
      isLastVideo: false,
      startPlay: true,
      isPlaying: true,
    }));
  };

  return (
    <>
      <div className="relative">
        <div className="flex items-center">
          {hightlightsSlides.map((list) => (
            <div key={list.id} className={`slider slide-${list.id - 1} sm:pr-16 pr-6`}>
              <div className="video-carousel_container">
                <div className="highlight-caption">
                  {list.textLists.map((text, i) => (
                    <p
                      key={text}
                      className={`highlight-caption-line ${
                        i === 0
                          ? 'text-gradient'
                          : i === 2
                          ? '!text-gray-200 !font-medium'
                          : ''
                      }`}
                    >
                      {text}
                    </p>
                  ))}
                </div>

                <div className="highlight-image-stage">
                  {list.type === 'chip' ? (
                    <div className="highlight-visual w-[54%] md:w-[48%] max-w-[340px]">
                      <Chip className="w-full" />
                    </div>
                  ) : (
                    <img
                      src={list.image}
                      alt={list.imageAlt}
                      className={`highlight-visual pointer-events-none ${
                        list.imageClass ?? 'carousel-full-image'
                      }`}
                    />
                  )}
                  <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-burgundy-950/70 to-transparent pointer-events-none max-md:hidden" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Apple-style bottom control bar: Prev + Progress pills + Play/Pause + Next */}
      <div className="relative flex-center gap-3 mt-9">
        <button
          type="button"
          aria-label="Previous highlight"
          onClick={handlePrevious}
          disabled={videoId === 0}
          className="control-btn"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="flex-center h-12 px-6 glass rounded-full">
          {hightlightsSlides.map((slide, i) => (
            <button
              type="button"
              aria-label={`Go to highlight ${i + 1}`}
              key={slide.id}
              className="mx-2 w-3 h-3 bg-white/25 rounded-full relative cursor-pointer overflow-hidden"
              ref={(el) => {
                videoDivRef.current[i] = el;
              }}
              onClick={() => goToSlide(i)}
            >
              <span
                className="absolute left-0 top-0 h-full w-0 rounded-full"
                ref={(el) => {
                  videoSpanRef.current[i] = el;
                }}
              />
            </button>
          ))}
        </div>

        <button
          className="control-btn"
          type="button"
          aria-label={isLastVideo ? 'Replay highlights' : !isPlaying ? 'Play highlights' : 'Pause highlights'}
          onClick={
            isLastVideo
              ? () => handleProcess('video-reset')
              : !isPlaying
              ? () => handleProcess('play')
              : () => handleProcess('pause')
          }
        >
          <img
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? 'Replay' : !isPlaying ? 'Play' : 'Pause'}
          />
        </button>

        <button
          type="button"
          aria-label="Next highlight"
          onClick={isLastVideo ? () => handleProcess('video-reset') : handleNext}
          className="control-btn"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </>
  );
};

export default VideoCarousel;
