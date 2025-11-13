import { sections } from '../data/content';

export default function InfoPanel({ activeSection }) {
  const section = sections.find(s => s.id === activeSection);
  
  if (!section) return null;

  return (
    <div className="absolute top-0 right-0 w-96 h-screen overflow-y-auto bg-white/95 backdrop-blur-sm shadow-2xl p-8">
      <div className="space-y-6">
        <div>
          <div className="flex items-center space-x-3 mb-3">
            <span className="text-4xl">{section.icon}</span>
            <h2 className="text-3xl font-bold text-gray-900">{section.title}</h2>
          </div>
          <h3 className="text-xl text-blue-600 font-semibold mb-4">
            {section.content.subtitle}
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {section.content.description}
          </p>
        </div>

        {section.content.keyPoints && (
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Key Points</h4>
            <ul className="space-y-2">
              {section.content.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.content.components && (
          <div className="space-y-3">
            <h4 className="font-bold text-gray-900 text-lg">Structural Components</h4>
            {section.content.components.map((component, index) => (
              <div 
                key={index} 
                className="border-l-4 pl-4 py-2"
                style={{ borderColor: component.color }}
              >
                <h5 className="font-semibold text-gray-900">{component.name}</h5>
                <p className="text-sm text-gray-600">{component.description}</p>
              </div>
            ))}
          </div>
        )}

        {section.content.prevention && (
          <div className="bg-green-50 rounded-xl p-6">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Prevention</h4>
            <ul className="space-y-2">
              {section.content.prevention.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.content.associatedDiseases && (
          <div className="bg-red-50 rounded-xl p-6">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Associated Diseases</h4>
            <ul className="space-y-2">
              {section.content.associatedDiseases.map((disease, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-red-600 font-bold mt-1">⚠</span>
                  <span className="text-gray-700">{disease}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.content.treatment && (
          <div className="bg-purple-50 rounded-xl p-6">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Treatment Approach</h4>
            <ul className="space-y-2">
              {section.content.treatment.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-purple-600 font-bold mt-1">💊</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {section.content.futureDirections && (
          <div className="bg-indigo-50 rounded-xl p-6">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Future Directions</h4>
            <ul className="space-y-2">
              {section.content.futureDirections.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-indigo-600 font-bold mt-1">→</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
