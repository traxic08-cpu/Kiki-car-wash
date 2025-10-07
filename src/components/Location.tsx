import React from 'react';
import { MapPin, Calendar, Phone } from 'lucide-react';

const Location = () => {
  const scrollToContact = () => {
    document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="standort" className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Standort
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-xl shadow-lg p-8 border border-gray-800">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  wash-hour Potsdam
                </h3>
                
                <div className="flex items-start mb-4">
                  <MapPin className="w-5 h-5 text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Babelsbergerstraße 16</p>
                    <p className="text-gray-300">14473 Potsdam</p>
                  </div>
                </div>

                <div className="flex items-start mb-4">
                  <Phone className="w-5 h-5 text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Telefon</p>
                    <a href="tel:017661017094" className="text-yellow-500 hover:text-yellow-600 transition-colors duration-300">
                      017661017094
                    </a>
                  </div>
                </div>

                <div className="flex items-start mb-6">
                  <Calendar className="w-5 h-5 text-yellow-500 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium">Öffnungszeiten</p>
                    <p className="text-gray-300">Montag bis Samstag: 9-18 Uhr</p>
                    <p className="text-gray-300">Sonntag: Termin auf Anfrage</p>
                    <p className="text-yellow-600 font-medium mt-2">Scheibenfolierung: Freitag & Samstag</p>
                  </div>
                </div>

                <button
                  onClick={scrollToContact}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                >
                  Beratungstermin anfragen
                </button>
              </div>

              <div className="h-64 bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.123456789!2d13.0647!3d52.3988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a851c5b1234567%3A0x1234567890abcdef!2sBabelsbergerstra%C3%9Fe%2016%2C%2014473%20Potsdam%2C%20Germany!5e0!3m2!1sen!2sde!4v1234567890123!5m2!1sen!2sde"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="wash-hour Hauptbahnhof Potsdam Standort"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;