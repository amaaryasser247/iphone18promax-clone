import React, { Suspense, useCallback, useMemo, useState } from 'react';
import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import { OrbitControls, PerspectiveCamera, View } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

import Lights from './Lights';
import Loader from './Loader';
import IPhone from './IPhone';
import type { ModelSize, PhoneModel } from '../types';

export interface ModelViewProps {
  index: number;
  groupRef: MutableRefObject<THREE.Group>;
  gsapType: string;
  controlRef: MutableRefObject<OrbitControlsImpl | null>;
  setRotationState: Dispatch<SetStateAction<number>>;
  size: ModelSize;
  item: PhoneModel;
}

const ModelView: React.FC<ModelViewProps> = ({
  index,
  groupRef,
  gsapType,
  controlRef,
  setRotationState,
  size,
  item,
}) => {
  const [trackEl, setTrackEl] = useState<HTMLElement | null>(null);
  const handleTrackRef = useCallback((el: THREE.Group | HTMLElement | null) => {
    setTrackEl(el instanceof HTMLElement ? el : null);
  }, []);
  const target = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const mouseButtons = useMemo(
    () => ({
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: -1 as unknown as THREE.MOUSE,
      RIGHT: -1 as unknown as THREE.MOUSE,
    }),
    []
  );

  return (
    <View
      ref={handleTrackRef}
      index={index}
      id={gsapType}
      className={`w-full h-full absolute top-0 cursor-grab active:cursor-grabbing select-none ${
        index === 2 ? 'left-full' : 'left-0'
      }`}
    >
      <ambientLight intensity={0.45} />

      <PerspectiveCamera makeDefault position={[0, 0, 4]} />

      <Lights />

      {trackEl && (
        <OrbitControls
          makeDefault
          ref={controlRef}
          domElement={trackEl}
          enableRotate
          enableZoom={false}
          enablePan={false}
          enableDamping={false}
          autoRotate={false}
          rotateSpeed={0.65}
          mouseButtons={mouseButtons}
          target={target}
          onEnd={() => {
            if (controlRef.current) {
              setRotationState(controlRef.current.getAzimuthalAngle());
            }
          }}
        />
      )}

      <group
        ref={groupRef}
        name={index === 1 ? 'small' : 'large'}
        position={[0, 0, 0]}
      >
        <Suspense fallback={<Loader />}>
          <IPhone
            scale={index === 1 ? [14.5, 14.5, 14.5] : [16.5, 16.5, 16.5]}
            item={item}
            size={size}
          />
        </Suspense>
      </group>
    </View>
  );
};

export default ModelView;
