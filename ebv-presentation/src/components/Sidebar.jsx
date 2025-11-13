import { sections } from '../data/content';

export default function Sidebar({ activeSection, onSectionChange }) {
  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen overflow-y-auto shadow-2xl">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          EBV Presentation
        </h1>
        <p className="text-sm text-gray-400 mb-6">Interactive 3D Visualization</p>
        
        <nav className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg transform scale-105'
                  : 'hover:bg-gray-700 hover:transform hover:translate-x-1'
              }`}
            >
              <span className="text-2xl">{section.icon}</span>
              <span className="font-medium">{section.title}</span>
            </button>
          ))}
        </nav>
      </div>
      
      <div className="p-6 border-t border-gray-700">
        <div className="text-xs text-gray-500 space-y-2">
          <p className="font-semibold text-gray-400">Controls:</p>
          <p>🖱️ Click & Drag: Rotate</p>
          <p>🔍 Scroll: Zoom</p>
          <p>👆 Click Virus: Info</p>
        </div>
      </div>
    </div>
  );
}
