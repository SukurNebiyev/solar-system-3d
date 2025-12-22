import React, { useState } from 'react';
import Scene from './components/Scene';
import UIOverlay from './components/UIOverlay';

function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  const handlePlanetSelect = (planet) => {
    setSelectedPlanet(planet);
  };

  const handleReset = () => {
    setSelectedPlanet(null);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <Scene
        selectedPlanet={selectedPlanet}
        onPlanetSelect={handlePlanetSelect}
      />
      <UIOverlay
        selectedPlanet={selectedPlanet}
        onReset={handleReset}
      />
    </div>
  );
}

export default App;
