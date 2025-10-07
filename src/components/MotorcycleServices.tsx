import React from 'react';
import { Bike, Clock, Euro } from 'lucide-react';

const MotorcycleServices = () => {
  const motorcyclePackages = [
    {
      name: 'Motorräder Premium',
      services: ['Reinigung & Versiegelung'],
      price: 'ab 49 €'
    },
    {
      name: 'Motorräder High End',
      services: ['inkl. Lackaufbereitung & Versiegelung'],
      price: 'ab 199 €'
    }
  ];

  const additionalServices = [
    'Himmelreinigung',
    'Teppich shampoonieren',
    'Tierhaarentfernung',
    'Felgenreinigung',
    'Cabrioverdeckreinigung',
    'Aufkleber- & Emblem-Entfernung',
    'Keramikversiegelung',
    'Lackdoktor',
    'Beulendoktor',
    'Felgenreparatur',
    'Scheibentönung',
    'Leasingrückläufer-Aufbereitung',
    'Hol- & Bringservice'
  ];

  const scrollToContact = () => {
    document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Motorcycle Services */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Bike className="w-12 h-12 text-yellow-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Motorräder & Sonderleistungen
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {motorcyclePackages.map((pkg, index) => (
              <div key={index} className="bg-gray-900 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-800">
                <h3 className="text-xl font-bold text-white mb-4">
                  {pkg.name}
                </h3>
                
                <ul className="space-y-2 mb-4">
                  {pkg.services.map((service, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {service}
                    </li>
                  ))}
                </ul>

                <div className="flex justify-center mb-4">
                  <div className="text-xl font-bold text-yellow-500">
                    {pkg.price}
                  </div>
                </div>

                <button
                  onClick={scrollToContact}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-full font-medium transition-all duration-300 hover:scale-105"
                >
                  Buchung anfragen
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Weitere Leistungen
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {additionalServices.map((service, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-800 rounded-lg border border-gray-700">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3 flex-shrink-0"></span>
                <span className="text-gray-300 text-sm">{service}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={scrollToContact}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
            >
              Anfrage stellen
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MotorcycleServices;