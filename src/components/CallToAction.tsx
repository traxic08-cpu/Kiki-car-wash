import React from 'react';
import { Phone, Calendar } from 'lucide-react';

const CallToAction = () => {
  const scrollToContact = () => {
    document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Du hast Fragen oder willst einen Termin buchen?
        </h2>
        <p className="text-xl text-gray-300 mb-8">
          Kontaktiere uns jetzt für eine professionelle Beratung!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToContact}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Termin vereinbaren
          </button>
          <button
            onClick={scrollToContact}
            className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center"
          >
            <Phone className="w-5 h-5 mr-2" />
            Kontakt aufnehmen
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;