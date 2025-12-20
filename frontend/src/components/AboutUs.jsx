import React from "react";
import img1 from '../assets/images/pexels-brett-sayles-2881232.svg'
import img2 from '../assets/images/pexels-brett-sayles-2881232-3.svg'
import img3 from '../assets/images/pexels-brett-sayles-2881232-2.svg'

const AboutUs = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-white">
      {/* Decorative background shapes */}
      <div className="absolute top-10 left-10 h-32 w-32 bg-blue-50 rounded-full" />
      <div className="absolute bottom-20 right-20 h-40 w-40 bg-blue-50 rounded-full" />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        {/* Images Row */}
        <div className="relative flex justify-center items-center gap-10 mb-16">
          {/* Left Image */}
          <div className="relative">
            <img
              src={img1}
              alt="about"
              className="w-40 h-32 object-cover rounded-md shadow-md"
            />
            <div className="absolute -bottom-3 -right-3 h-6 w-6 border-4 border-orange-500" />
          </div>

          {/* Center Image (Main) */}
          <div className="relative">
            <img
              src={img2}
              alt="about"
              className="w-64 h-44 object-cover rounded-md shadow-lg"
            />
            <div className="absolute -top-4 -left-4 h-8 w-8 bg-blue-600" />
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src={img3}
              alt="about"
              className="w-40 h-32 object-cover rounded-md shadow-md"
            />
            <div className="absolute -top-3 -left-3 h-6 w-6 border-4 border-blue-600" />
          </div>
        </div>

        {/* Text Content */}
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-700 mb-3">
          About Us
        </h2>

        <div className="w-12 h-1 bg-blue-600 mx-auto mb-6 rounded" />

        <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base leading-relaxed mb-8">
          We bring years of experience in real estate consultation, design, and
          marketing. Our mission is to help clients achieve the best outcomes by
          combining strategy, creativity, and transparent communication.
        </p>

        <button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-md hover:bg-blue-600 hover:text-white transition">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default AboutUs;


// import React from 'react'

// const AboutUs = () => {
//   return (
//     <>
//       <h2 className="text-center text-2xl font-semibold text-blue-700 mb-6">
//           About Us
//         </h2>
//         <p className="max-w-3xl mx-auto text-center text-gray-600 mb-10">
//           We are a full-service real estate team focused on building long-term
//           relationships and delivering exceptional results.
//         </p>
//         <div className="flex justify-center">
//           <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md">
//             Learn More
//           </button>
//         </div>
//     </>
//   )
// }

// export default AboutUs
