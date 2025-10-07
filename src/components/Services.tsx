import React from 'react';
import { Car, Palette, Star } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Car className="w-12 h-12 text-yellow-500" />,
      title: 'Fahrzeugaufbereitung',
      description: 'Professionelle Innen- und Außenreinigung für Ihren PKW',
      buttonText: 'Pakete ansehen',
      buttonAction: () => document.querySelector('#pakete')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      icon: <Palette className="w-12 h-12 text-yellow-500" />,
      title: 'Carwrapping',
      description: 'Individuelle Folierung und Scheibentönung vom Profi',
      buttonText: 'Mehr erfahren',
      buttonAction: () => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      icon: <Star className="w-12 h-12 text-yellow-500" />,
      title: 'Sonderleistungen',
      description: '',
      features: ['Beste Materialien', 'Preiswert', 'Schonende Verarbeitung'],
      buttonText: 'Kontakt aufnehmen',
      buttonAction: () => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })
    }
  ];

  return (
    <section id="leistungen" className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Leistungen
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Wir bieten ein umfassendes Angebot für PKW und Motorräder.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800 rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-700">
              <div className="mb-6 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {service.title}
              </h3>
              {service.description && (
                <p className="text-gray-300 mb-6">
                  {service.description}
                </p>
              )}
              {service.features && (
                <ul className="text-gray-300 mb-6 space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={service.buttonAction}
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105"
              >
                {service.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;