import { useState } from 'react';
import Scene from './components/Scene';
import Sidebar from './components/Sidebar';
import InfoPanel from './components/InfoPanel';

function App() {
  const [activeSection, setActiveSection] = useState('intro');

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 relative">
        <Scene activeSection={activeSection} onSectionClick={setActiveSection} />
        
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-6 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Epstein-Barr Virus
          </h1>
          <p className="text-sm text-gray-600">Interactive 3D Presentation</p>
        </div>

        <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-sm rounded-lg shadow-lg px-4 py-3 text-white text-sm">
          <p className="font-semibold mb-1">Legend:</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>DNA Core</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>Capsid</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-indigo-400"></div>
              <span>Envelope</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Glycoproteins</span>
            </div>
          </div>
        </div>
      </div>
      
      <InfoPanel activeSection={activeSection} />
    </div>
  );
}

export default App;
