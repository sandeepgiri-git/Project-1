import React from 'react'
import img1 from '../assets/images/pexels-andres-ayrton-6578391.svg'
import img2 from '../assets/images/Ellipse 13.svg'
import img3 from '../assets/images/Ellipse 11.svg'

const CircleImage = ({ src, size }) => {
  return (
    <div
      className={`relative rounded-full overflow-hidden bg-gray-200 ${size}`}
    >
      <img
        src={src}
        alt="circle"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const NotAvg = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* Text */}
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-700 mb-4">
          Not Your Average Realtor
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We combine consultation, design, and marketing to deliver the best
          real estate experience and maximize your property value.
        </p>
      </div>

      {/* Images */}
      <div className="flex gap-6 justify-center">
        <CircleImage src={img1} size="h-48 w-48" />
        <CircleImage src={img2} size="h-36 w-36 self-end" />
        <CircleImage src={img3} size="h-36 w-36" />
      </div>
    </div>
  );
};

export default NotAvg;
