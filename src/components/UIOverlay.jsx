import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const UIOverlay = ({ selectedPlanet, onReset }) => {
    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none p-6 flex justify-between items-start">

            {/* Title / Header */}
            <div className="pointer-events-auto">
                <h1 className="text-4xl font-bold text-white tracking-widest uppercase drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]">
                    Solar System
                </h1>
                <p className="text-brand-neon text-sm tracking-widest mt-1">Interactive 3D Visualizer</p>
            </div>

            {/* Reset Button */}
            <div className="pointer-events-auto">
                <button
                    onClick={onReset}
                    className="bg-brand-dark/50 border border-brand-neon text-brand-neon px-4 py-2 rounded hover:bg-brand-neon hover:text-black transition-all duration-300 uppercase text-xs tracking-wider backdrop-blur-md"
                >
                    Reset View
                </button>
            </div>

            {/* Sidebar - Planet Details */}
            <AnimatePresence>
                {selectedPlanet && (
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 100, opacity: 0 }}
                        className="absolute top-0 right-0 h-full w-80 bg-brand-dark/30 backdrop-blur-xl border-l border-white/10 p-8 pointer-events-auto flex flex-col justify-center"
                    >
                        <h2 className="text-5xl font-bold text-white mb-2" style={{ color: selectedPlanet.color }}>
                            {selectedPlanet.name}
                        </h2>
                        <div className="h-1 w-20 bg-white/20 mb-6"></div>

                        <p className="text-gray-300 leading-relaxed mb-8">
                            {selectedPlanet.description}
                        </p>

                        <div className="space-y-4 text-sm font-mono text-gray-400">
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Distance from Sun</span>
                                <span className="text-white">{selectedPlanet.distance} AU</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Orbital Speed</span>
                                <span className="text-white">{selectedPlanet.speed}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span>Size (Relative)</span>
                                <span className="text-white">{selectedPlanet.size}x</span>
                            </div>
                        </div>

                        <button
                            onClick={onReset}
                            className="mt-10 text-xs text-white/50 hover:text-white transition-colors text-left"
                        >
                            ← Back to Solar System
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UIOverlay;
