// import React from "react";
import { DollarSign, House, Pin } from "lucide-react";
import img1 from "../assets/images/Ellipse 28.svg";
import img2 from "../assets/images/Ellipse 29.svg";
import img3 from "../assets/images/Ellipse 31.svg";


const WhyChoose = () => {
  return (
    <>
      <h2 className="text-center text-2xl font-semibold text-blue-700 mb-12">
        Why Choose Us?
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* {[
          {
            title: "Potential ROI",
          },
          {
            title: "Design",
          },
          {
            title: "Marketing",
          },
        ] */}
          <div
            className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition"
          >
            {/* Image */}
            <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <House/>
            </div>

            <h3 className="font-semibold mb-2">Potential ROI</h3>

            <p className="text-sm text-gray-600">
              Strategic approach to deliver maximum results.
            </p>
          </div>
          <div
            className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition"
          >
            {/* Image */}
            <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <Pin />
            </div>

            <h3 className="font-semibold mb-2">Design</h3>

            <p className="text-sm text-gray-600">
              Strategic approach to deliver maximum results.
            </p>
          </div>
          <div
            className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition"
          >
            {/* Image */}
            <div className="h-12 w-12 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <DollarSign />
            </div>

            <h3 className="font-semibold mb-2">Marketing</h3>

            <p className="text-sm text-gray-600">
              Strategic approach to deliver maximum results.
            </p>
          </div>
      </div>
    </>
  );
};

export default WhyChoose;
