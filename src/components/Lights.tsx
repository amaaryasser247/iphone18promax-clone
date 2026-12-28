import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * Studio lighting tuned for anodized burgundy & dark finishes: crisp edge rim
 * strips so every finish (including Graphite and Midnight Navy) pops cleanly.
 */
const Lights: React.FC = () => {
  return (
    <group name="lights">
      <Environment resolution={256}>
        <group>
          <Lightformer
            form="rect"
            intensity={12}
            position={[-1, 0, -10]}
            scale={10}
            color="#6e5a60"
          />
          <Lightformer
            form="rect"
            intensity={11}
            position={[-10, 2, 1]}
            scale={10}
            rotation-y={Math.PI / 2}
            color="#f6ddd3"
          />
          <Lightformer
            form="rect"
            intensity={12}
            position={[10, 0, 1]}
            scale={10}
            rotation-y={Math.PI / 2}
            color="#ffffff"
          />
          {/* warm rose-gold overhead rim strip */}
          <Lightformer
            form="rect"
            intensity={8}
            position={[0, 6, -4]}
            scale={[12, 1.4, 1]}
            rotation-x={Math.PI / 2}
            color="#E8B9A6"
          />
        </group>
      </Environment>

      <spotLight
        position={[-2, 10, 5]}
        angle={0.18}
        penumbra={1}
        decay={0}
        intensity={Math.PI * 0.35}
        color="#fff1ec"
      />
      <spotLight
        position={[0, -25, 10]}
        angle={0.18}
        penumbra={1}
        decay={0}
        intensity={Math.PI * 0.3}
        color="#E8B9A6"
      />
      <spotLight
        position={[0, 15, 5]}
        angle={0.18}
        penumbra={1}
        decay={0.1}
        intensity={Math.PI * 3.2}
      />
    </group>
  );
};

export default Lights;
