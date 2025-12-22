import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const Sun = () => {
    const sunRef = useRef();

    useFrame((state, delta) => {
        if (sunRef.current) {
            sunRef.current.rotation.y += delta * 0.05;
        }
    });

    return (
        <group>
            {/* Main Sun Body */}
            <mesh ref={sunRef}>
                <sphereGeometry args={[4, 32, 32]} />
                <meshStandardMaterial
                    emissive="#fbff00"
                    emissiveIntensity={2}
                    color="#ffcc00"
                    roughness={1}
                />
            </mesh>

            {/* Light Source */}
            <pointLight position={[0, 0, 0]} intensity={3000} distance={200} decay={2} color="#fff" />

            {/* Glow Effect (using a larger inverted sphere or simplified bloom expectation) */}
            <mesh scale={[1.2, 1.2, 1.2]}>
                <sphereGeometry args={[4, 32, 32]} />
                <meshBasicMaterial color="#ffaa00" transparent opacity={0.1} side={2} />
            </mesh>
        </group>
    );
};

export default Sun;
