import React from 'react';
import { Clock, Euro } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Classic',
      image: 'https://i.imgur.com/veQqd6A.jpg',
      services: [
        'Außenwäsche von Hand',
        'Scheibenreinigung',
        'Insekten- & Felgenreinigung',
        'Türfalzen',
        'Aussaugen',
        'Innen- und Außenreinigung'
      ],
      price: 'ab 59 €'
    },
    {
      name: 'Premium',
      image: 'https://i.imgur.com/sFRx82O.jpg',
      services: [
        'inkl. Classic',
        'Polster-/Lederreinigung oder Hochglanzversiegelung',
        'Gummipflege',
        'Harzentfernung'
      ],
      price: 'ab 129 €',
      popular: true
    },
    {
      name: 'High End',
      image: 'https://i.imgur.com/vwp3lJY.jpg',
      services: [
        'inkl. Classic & Premium',
        'Maschinelle Lackaufbereitung',
        '3 Schleifgänge',
        'High-End-Versiegelung'
      ],
      price: 'ab 229 €'
    }
  ];

  const scrollToContact = () => {
    document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pakete" className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Jetzt unkompliziert Termin buchen
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div key={index} className={`relative bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-800 ${
              pkg.popular ? 'ring-2 ring-yellow-500' : ''
            }`}>
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-yellow-500 text-white px-4 py-1 text-sm font-medium">
                  Beliebt
                </div>
              )}
              
              <div className="h-48 overflow-hidden">
                <img 
                  src={pkg.image}
                  alt={`${pkg.name} package`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {pkg.name}
                </h3>

                <ul className="space-y-2 mb-6">
                  {pkg.services.map((service, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {service}
                    </li>
                  ))}
                </ul>

                <div className="flex justify-center mb-6">
                  <div className="text-2xl font-bold text-yellow-500">
                    {pkg.price}
                  </div>
                </div>

                <button
                  onClick={scrollToContact}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                >
                  Buchung anfragen
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;