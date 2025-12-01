// src/components/Contact.js
import React, { useState } from 'react';

const Contact = () => {
    // Form data state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    // Clinic Details
    const clinicNumber = "917488976235";
    const clinicEmail = "sachinsingh2722000@gmail.com";
    const clinicAddress = "Sarairanjan, Samastipur, Bihar";
    const doctorName = "Dr. Sachin Singh";

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Form Submit → WhatsApp Redirect
    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, message } = formData;

        if (!name || !email || !message) {
            alert("Please fill out all fields before submitting.");
            return;
        }

        // WhatsApp Message with correct formatting
        const whatsappBody =
`*New Inquiry for ${doctorName}*%0A(Clinic recently started)%0A%0A
*Name:* ${name}%0A
*Email:* ${email}%0A
*Message:* ${message}`;

        // Correct WhatsApp link
        const whatsappLink = `https://wa.me/${clinicNumber}?text=${whatsappBody}`;

        window.open(whatsappLink, "_blank");

        // Reset Form
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center text-green-800 mb-12">
                    Get in Touch
                </h2>

                <div className="flex flex-col lg:flex-row gap-12">
                    
                    {/* Contact Form */}
                    <div className="lg:w-2/3 p-8 bg-white shadow-xl rounded-lg">
                        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
                            Send Us a Message
                        </h3>
                        
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                required
                                className="w-full p-3 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 transition"
                            />

                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                required
                                className="w-full p-3 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 transition"
                            />

                            <textarea 
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="How can we help you?"
                                rows="4"
                                required
                                className="w-full p-3 border border-gray-300 rounded-md resize-none focus:ring-green-500 focus:border-green-500 transition"
                            ></textarea>
                            
                            <button 
                                type="submit" 
                                className="w-full bg-green-600 text-white font-bold py-3 rounded-md hover:bg-green-700 transition"
                            >
                                Send Inquiry via WhatsApp
                            </button>
                        </form>
                    </div>

                    {/* Clinic Info */}
                    <div className="lg:w-1/3 p-8 bg-green-700 text-white rounded-lg shadow-xl">
                        <h3 className="text-2xl font-semibold mb-6">Clinic Details</h3>

                        <div className="space-y-4">
                            <p>
                                <strong className="block">Doctor:</strong>
                                {doctorName}
                                <br />
                                <span className="text-green-200 text-sm">(Clinic recently started)</span>
                            </p>

                            <p>
                                <strong className="block">Address:</strong>
                                {clinicAddress}
                            </p>

                            <p>
                                <strong className="block">Phone:</strong>
                                <a href={`tel:+${clinicNumber}`} className="hover:underline">{clinicNumber}</a>
                            </p>

                            <p>
                                <strong className="block">Email:</strong>
                                <a href={`mailto:${clinicEmail}`} className="hover:underline">{clinicEmail}</a>
                            </p>

                            <p>
                                <strong className="block">Hours:</strong>
                                Mon - Fri: 9:00 AM - 5:00 PM
                            </p>
                        </div>

                        {/* Map Placeholder */}
                        <div className="mt-8 h-48 bg-green-800 rounded-md flex items-center justify-center text-center text-green-300 text-sm px-4">
                            Map of clinic location will appear here
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
