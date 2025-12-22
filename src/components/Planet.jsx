import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';

const Planet = ({ planet, onPlanetSelect, innerRef }) => {
    const meshRef = useRef();

    // Expose ref to parent
    React.useEffect(() => {
        if (innerRef && meshRef.current) {
            innerRef(meshRef.current);
        }
    }, [innerRef]);

    const orbitRef = useRef();
    // Random start angle so planets aren't all aligned
    const angleRef = useRef(Math.random() * Math.PI * 2);
    const [hovered, setHover] = useState(false);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // Orbit Animation
            angleRef.current += planet.speed * 0.5; // Adjust speed multiplier as needed
            const x = Math.cos(angleRef.current) * planet.distance;
            const z = Math.sin(angleRef.current) * planet.distance;
            meshRef.current.position.set(x, 0, z);

            // Self Rotation
            meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <group>
            {/* Orbit Path */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[planet.distance - 0.1, planet.distance + 0.1, 64]} />
                <meshBasicMaterial color="#444" side={THREE.DoubleSide} transparent opacity={0.3} />
            </mesh>

            {/* Planet Mesh */}
            <mesh
                ref={meshRef}
                onClick={(e) => {
                    e.stopPropagation();
                    onPlanetSelect(planet);
                }}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
            >
                <sphereGeometry args={[planet.size, 32, 32]} />
                <meshStandardMaterial
                    color={planet.color}
                    roughness={0.7}
                    emissive={hovered ? planet.color : '#000000'}
                    emissiveIntensity={hovered ? 0.5 : 0}
                />

                {/* Simple Label on Hover (World Space) */}
                {hovered && (
                    <Html position={[0, planet.size + 1, 0]} center distanceFactor={15}>
                        <div className="bg-black/80 text-brand-neon px-2 py-1 rounded border border-brand-neon text-xs whitespace-nowrap backdrop-blur-sm pointer-events-none">
                            {planet.name}
                        </div>
                    </Html>
                )}
            </mesh>
        </group>
    );
};

export default Planet;
