// src/components/Services.js
import React from 'react';

const serviceData = [
  {
    icon: '🔬',
    title: 'Constitutional Treatment',
    description: 'Treating the patient as a whole, addressing both physical and mental symptoms for deep, lasting recovery.',
  },
  {
    icon: '🌿',
    title: 'Chronic Disease Management',
    description: 'Providing gentle, effective support for long-term conditions like allergies, arthritis, and digestive issues.',
  },
  {
    icon: '🧘',
    title: 'Acute Care & First Aid',
    description: 'Quick remedies for common ailments such as colds, flu, injuries, and minor infections.',
  },
  {
    icon: '👪',
    title: 'Women & Child Health',
    description: 'Specialized care for pregnancy, menstrual disorders, behavioral issues, and childhood illnesses.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-green-800 mb-4">
          Our Holistic Approach
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          Personalized remedies designed for your unique path to wellness.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceData.map((service, index) => (
            <div
              key={index}
              className="bg-green-50 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 transform hover:-translate-y-1 border-t-4 border-green-600"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;