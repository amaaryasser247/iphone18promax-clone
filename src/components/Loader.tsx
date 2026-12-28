import React from 'react';
import { Html } from '@react-three/drei';

const Loader: React.FC = () => {
  return (
    <Html center>
      <div className="flex justify-center items-center">
        <div className="px-4 py-2 rounded-full glass text-xs tracking-wider uppercase text-rose-gold">
          Loading 3D…
        </div>
      </div>
    </Html>
  );
};

export default Loader;
