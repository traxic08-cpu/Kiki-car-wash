import React, { useState } from 'react';
import { MapPin, Mail, Phone, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="kontakt" className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Kontakt
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Kontaktinformationen
            </h3>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-yellow-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Adresse</p>
                  <p className="text-gray-300">Babelsbergerstraße 16</p>
                  <p className="text-gray-300">14473 Potsdam</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-yellow-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">E-Mail</p>
                  <a 
                    href="mailto:wash.hour.bahnhofspassage@gmail.com"
                    className="text-yellow-500 hover:text-yellow-600 transition-colors duration-300"
                  >
                    wash.hour.bahnhofspassage@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-yellow-500 mt-1 mr-4 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Telefon</p>
                  <a 
                    href="tel:017661017094"
                    className="text-yellow-500 hover:text-yellow-600 transition-colors duration-300"
                  >
                    017661017094
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-800">
              <h4 className="font-bold text-white mb-2">Öffnungszeiten</h4>
              <div className="space-y-1">
                <p className="text-gray-300">Montag bis Samstag: 9-18 Uhr</p>
                <p className="text-gray-300">Sonntag: Termin auf Anfrage</p>
                <p className="text-yellow-600 font-medium mt-2">
                  Scheibenfolierung: Freitag & Samstag
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-900 rounded-xl shadow-lg p-8 border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-6">
              Nachricht senden
            </h3>

            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-green-600 mb-2">
                  Vielen Dank!
                </h4>
                <p className="text-gray-600">
                  Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns bald bei Ihnen!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2">
                      Vorname *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2">
                      Nachname *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300"
                    placeholder="Teilen Sie uns Ihre Wünsche mit..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                >
                  Senden
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;