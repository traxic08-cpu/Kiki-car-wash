import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Claudia Cusig',
      text: '...unser Auto sieht wie neu aus, es riecht mega frisch und das Team war super freundlich. Gerne wieder!',
      rating: 5
    },
    {
      name: 'Michael Weber',
      text: 'Absolut professionelle Arbeit! Die Lackaufbereitung war perfekt und der Service top. Kann ich nur weiterempfehlen.',
      rating: 5
    },
    {
      name: 'Sarah Müller',
      text: 'Mein Motorrad wurde wie versprochen behandelt. Schnell, gründlich und zu einem fairen Preis. Vielen Dank!',
      rating: 5
    }
  ];

  return (
    <section id="bewertungen" className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Das sagen unsere begeisterten Kunden
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-900 rounded-xl p-8 relative hover:shadow-lg transition-all duration-300 border border-gray-800">
              <div className="absolute top-4 right-4">
                <Quote className="w-8 h-8 text-yellow-500/30" />
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              <p className="text-gray-300 mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-700 pt-4">
                <p className="font-semibold text-white">
                  {testimonial.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;