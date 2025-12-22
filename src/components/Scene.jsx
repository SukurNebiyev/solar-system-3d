import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import Sun from './Sun';
import Planet from './Planet';
import { solarSystemData } from '../data/planets';

// Component to handle Camera animation
const CameraController = ({ selectedPlanet, planetRefs }) => {
    const { camera, controls } = useThree();
    const targetPos = useRef(new THREE.Vector3());

    useFrame((state, delta) => {
        if (!controls) return;

        if (selectedPlanet) {
            const planetMesh = planetRefs.current[selectedPlanet.name];
            if (planetMesh) {
                // Get current world position of the planet
                planetMesh.getWorldPosition(targetPos.current);

                // Smoothly move controls target to planet
                controls.target.lerp(targetPos.current, 0.1);

                // Calculate desire camera position (offset from planet)
                // We want to be somewhat removed from the planet to see it
                const offset = new THREE.Vector3(10, 5, 10);
                // Ideally we keep the current relative angle but just zoom in? 
                // For simplicity, fixed offset or relative to current camera pos.

                // Let's just create a target camera position relative to the planet
                // But we don't want to lock rotation.
                // Just setting target and letting user zoom/rotate is often enough, 
                // but let's ensure we are close enough.

                const dist = camera.position.distanceTo(targetPos.current);
                if (dist > 20) {
                    // Move camera closer if too far
                    const direction = camera.position.clone().sub(targetPos.current).normalize();
                    const newPos = targetPos.current.clone().add(direction.multiplyScalar(15));
                    camera.position.lerp(newPos, 0.1);
                }

                controls.update();
            }
        } else {
            // Reset logic could go here or just leave it
            // If we want to return to center
            const center = new THREE.Vector3(0, 0, 0);
            controls.target.lerp(center, 0.1);

            // Optional: Move camera back to initial overview if desired
            // if (camera.position.length() < 50) {
            //    // Zoom out
            // }
            controls.update();
        }
    });

    return null;
};

const Scene = ({ selectedPlanet, onPlanetSelect }) => {
    const planetRefs = useRef({});

    return (
        <Canvas camera={{ position: [0, 60, 120], fov: 45 }}>
            <color attach="background" args={['#050510']} />

            <ambientLight intensity={0.2} />
            <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <Sun />

            {solarSystemData.map((planet) => (
                <Planet
                    key={planet.name}
                    planet={planet}
                    onPlanetSelect={onPlanetSelect}
                    innerRef={(el) => (planetRefs.current[planet.name] = el)}
                />
            ))}

            <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                maxDistance={300}
                minDistance={5}
                makeDefault // Important for useThree().controls to work
            />

            <CameraController selectedPlanet={selectedPlanet} planetRefs={planetRefs} />
        </Canvas>
    );
};

export default Scene;
