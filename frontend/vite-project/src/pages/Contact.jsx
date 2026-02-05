import React from 'react'
import { useState } from 'react';
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'


function Contact() {
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        message:"",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }

  return (
    <>
     <Navbar/>
     {/* HERO */}
     <section className='bg-blue-50 px-10 py-16 text-center'>
        <h1 className='text-4xl font-bold text-blue-700 mb-4'>
            Contact Us
        </h1 >
        <p className='text-gray-600 max-w-2xl mx-auto'>
            Have questions or need support? Reach out to us and we'll be happy to help.
        </p>
     </section>
     {/* CONTACT */}
     <section className="px-10 py-16 max-w-6xl mx-auto">
        <div className='grid md:grid-cols-2 gap-10'>
            {/* CONTACT INFO */}
            <div>
                <h2 className='text-2xl font-bold mb-4'>
                    Get in Touch
                </h2>
                <p>
                    You can contact us using the form or through the details below.
                </p>
                <div className='space-y-4 text-gray-700'>
                    <p>Email:support@eduplan.com</p>
                    <p>+91 123456789</p>
                    <p>Address: Ludhiana, Punjab</p>

                </div>
            </div>

            {/*CONTACT FORM */}
            <div className='bg-white p8 rounded shadow'>
                <form onSubmit = {handleSubmit} className="space-y-4">

                <input 
                type="text"
                name="name"
                placeholder='Your Name'
                onChange={handleChange}
                className="input"
                required
                />

                <input 
                type="email"
                name="name"
                placeholder='Your Email'
                onChange={handleChange}
                className="input"
                required
                />

                <textarea
                type="message"
                rows="4"
                placeholder='Your Message'
                onChange={handleChange}
                className="input resize-none "
                required
                />

                <button
                 type="submit"
                 className="bg-blue-600 text-white px-6 py-3 rounded w-full">
                 Send Message

                </button>


                </form>


            </div>

        </div>

     </section>
      
    </>
  )
}

export default Contact
