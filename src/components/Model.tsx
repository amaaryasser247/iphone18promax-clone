import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

import ModelView from './ModelView';
import { models, sizes } from '../constants';
import { animateWithGsapTimeline } from '../utils/animations';
import type { ModelSize, PhoneModel } from '../types';

const Model: React.FC = () => {
  const [size, setSize] = useState<ModelSize>('large');
  const [model, setModel] = useState<PhoneModel>(models[0]);

  // camera control for the model view
  const cameraControlSmall = useRef<OrbitControlsImpl | null>(null);
  const cameraControlLarge = useRef<OrbitControlsImpl | null>(null);

  // 3D model groups
  const small = useRef<THREE.Group>(new THREE.Group());
  const large = useRef<THREE.Group>(new THREE.Group());

  // rotation state
  const [smallRotation, setSmallRotation] = useState<number>(0);
  const [largeRotation, setLargeRotation] = useState<number>(0);

  const tlRef = useRef<gsap.core.Timeline>(gsap.timeline());
  const isFirstRender = useRef<boolean>(true);
  const modelRootRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      gsap.set(['#view1', '#view2'], { xPercent: size === 'large' ? -100 : 0 });
      return;
    }

    if (size === 'large') {
      animateWithGsapTimeline(tlRef.current, small, smallRotation, '#view1', '#view2', {
        xPercent: -100,
        duration: 0.9,
      });
    } else {
      animateWithGsapTimeline(tlRef.current, large, largeRotation, '#view2', '#view1', {
        xPercent: 0,
        duration: 0.9,
      });
    }
  }, [size]);

  useGSAP(() => {
    gsap.to('#heading', {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#heading', start: 'top 85%' },
    });
    gsap.to('.model_picker', {
      opacity: 1,
      y: 0,
      delay: 0.15,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.model_picker', start: 'top 95%' },
    });
  }, []);

  const activeTitle = `iPhone ${size === 'large' ? '18 Pro Max' : '18 Pro'} in ${model.name}`;

  return (
    <section id="closer-look" className="scroll-mt-12 common-padding relative overflow-hidden">
      {/* color-reactive backdrop glow */}
      <div
        className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[55vh] rounded-full blur-[130px] opacity-50 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: model.color[0] }}
      />

      <div className="screen-max-width relative">
        <p className="eyebrow mb-2">Design</p>
        <h2 id="heading" className="section-heading">
          Take a closer look.
        </h2>

        <div className="flex flex-col items-center mt-4">
          <div
            className="w-full h-[52vh] md:h-[60vh] max-h-[540px] min-h-[360px] overflow-hidden relative"
            ref={modelRootRef}
          >
            <ModelView
              index={1}
              groupRef={small}
              gsapType="view1"
              controlRef={cameraControlSmall}
              setRotationState={setSmallRotation}
              item={model}
              size={size}
            />

            <ModelView
              index={2}
              groupRef={large}
              gsapType="view2"
              controlRef={cameraControlLarge}
              setRotationState={setLargeRotation}
              item={model}
              size={size}
            />

            <Canvas
              className="w-full h-full"
              style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
              }}
              eventSource={modelRootRef}
              dpr={[1, 2]}
            >
              <View.Port />
            </Canvas>

            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-gray-200/75 tracking-wide pointer-events-none">
              Drag to rotate 360°
            </p>
          </div>

          <div className="model_picker opacity-0 translate-y-8 mx-auto w-full mt-3">
            <p className="text-center mb-1 text-xs uppercase tracking-[0.25em] text-rose-gold/90">
              {model.name}
            </p>
            <p className="text-sm md:text-base font-medium text-center mb-5 text-white">
              {activeTitle}
            </p>

            <div className="flex-center flex-wrap gap-4">
              <ul className="color-container">
                {models.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-label={`Select ${item.name}`}
                      title={item.name}
                      className={`model-color-btn ${
                        model.id === item.id ? 'model-color-btn-active' : ''
                      }`}
                      style={{
                        background: `radial-gradient(circle at 30% 25%, ${item.color[1]} 0%, ${item.color[0]} 55%, ${item.color[2]} 100%)`,
                      }}
                      onClick={() => setModel(item)}
                    />
                  </li>
                ))}
              </ul>

              <div className="size-btn-container">
                {sizes.map(({ label, value }) => (
                  <button
                    key={label}
                    type="button"
                    className={`size-btn ${
                      size === value
                        ? 'bg-white text-ink shadow-lg font-semibold'
                        : 'bg-transparent text-white hover:bg-white/10'
                    }`}
                    onClick={() => setSize(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Model;
