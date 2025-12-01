// src/components/About.js
import React from 'react';
import doctorPic from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        <h2 className="text-4xl font-bold text-center text-green-800 mb-12">
          Healing the Person, Not Just the Disease
        </h2>

        {/* --- Clinic Philosophy Section --- */}
        <div className="bg-green-50 p-8 rounded-xl shadow-lg mb-16">
          <h3 className="text-3xl font-semibold text-green-700 mb-4">Our Core Philosophy</h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            At <strong>Bharat Bandhu Homoeo Clinic</strong>, we focus on treating the
            **whole person**, not just the symptoms. Homeopathy believes that the
            mind, body, and emotions are deeply connected—and true healing happens
            when all three are addressed together.  
            <br /><br />
            Our mission is to provide gentle, natural, and effective care that helps your
            body restore its own balance. We take time to understand each patient
            individually and select the remedy that best fits their unique condition.
          </p>
        </div>

        {/* --- Meet the Doctor --- */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Doctor Image */}
          <div className="lg:w-1/3 flex flex-col items-center">
            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-green-600 shadow-2xl">
              <img
                src={doctorPic}
                alt="Dr. Sachin Singh - Homeopathic Practitioner"
                className="w-full h-full object-cover"
              />
            </div>

            <h4 className="text-2xl font-bold text-gray-800 mt-4">Dr. Sachin Singh</h4>
            <p className="text-green-600 font-medium">B.H.M.S. (Homeopathy)</p>
            <p className="text-sm text-gray-500 mt-1">Founder & Consultant</p>
          </div>

          {/* Doctor Bio */}
          <div className="lg:w-2/3">
            <h3 className="text-3xl font-semibold text-gray-800 mb-4">A Message from Dr. Singh</h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              “Bharat Bandhu Homoeo Clinic has been started with a simple but powerful
              purpose—providing accessible, genuine, and compassionate Homeopathic
              care to every individual. My aim is to offer treatments that are natural,
              safe, and focused on long-term healing rather than temporary relief.”
            </p>

            <p className="text-gray-700 leading-relaxed">
              As a newly established clinic, we are committed to building trust through
              sincere consultation, ethical practice, and personalized remedies.  
              Every patient is unique, and so is every treatment we provide.
            </p>

            <a
              href="#contact"
              className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition duration-300 shadow-lg font-semibold"
            >
              Consult Dr. Singh Today
            </a>
          </div>
        </div>

        {/* --- Why Choose Us --- */}
        <div className="mt-20 border-t pt-12">
          <h3 className="text-3xl font-semibold text-center text-green-800 mb-8">
            Why Choose Us?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="p-6 bg-gray-50 rounded-lg shadow-md border-b-4 border-green-500">
              <div className="text-4xl mb-3">💚</div>
              <h4 className="font-bold text-lg text-gray-800">Personalized Care</h4>
              <p className="text-gray-600 text-sm">
                Every treatment is tailored to your emotional & physical needs.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-lg shadow-md border-b-4 border-green-500">
              <div className="text-4xl mb-3">🌿</div>
              <h4 className="font-bold text-lg text-gray-800">Natural Healing</h4>
              <p className="text-gray-600 text-sm">
                Safe, gentle remedies with no harmful side effects.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-lg shadow-md border-b-4 border-green-500">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="font-bold text-lg text-gray-800">Trust & Honesty</h4>
              <p className="text-gray-600 text-sm">
                A newly started clinic built on transparency and ethical practice.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
