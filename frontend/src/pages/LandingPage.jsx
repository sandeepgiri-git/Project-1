import { useState } from "react";
import AboutUs from "../components/AboutUs";
import HappyClients from "../components/HappyClients";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import NotAvg from "../components/NotAvg";
import OurProject from "../components/OurProject";
import WhyChoose from "../components/WhyChoose";
import axios from "axios";
import { backendURL } from "../main";
import img1 from '../assets/images/Rectangle.svg'
export default function LandingPage() {
  // const [formData, setFormData] = useState({email: ""});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({ email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubs = async () => {
    console.log(formData)
    if (formData.email) {
      setLoading(true);
      const res = await axios.post(`${backendURL}/addsubscriber`, formData);
      console.log(res.data);
      if (res.data.success) {
        alert("Subscribed Successfully");
      }else {
        alert(res.data.message);
      }
    }
    setLoading(false);
    // clear formdata
    setFormData({ email: "" });
  };

  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative h-[90vh] w-full">
        <HeroSection />
      </section>

      {/* Section: Not Your Average Realtor */}
      <section id="notavg" className="px-8 md:px-16 py-20 bg-white">
        <NotAvg />
      </section>

      {/* Section: Why Choose Us */}
      <section id="whychooseus" className="px-8 md:px-16 py-20 bg-gray-50">
        <WhyChoose />
      </section>

      {/* Section: About Us */}
      <section id="about" className="px-8 md:px-16 py-20 bg-white">
        <AboutUs />
      </section>

      {/* Section: Our Projects (Horizontal Scroll) */}
      <section id="ourprojects" className="px-8 md:px-16 py-20 bg-gray-50">
        <OurProject />
      </section>

      {/* Section: Happy Clients (Horizontal Scroll) */}
      <section id="happyclient" className="px-8 md:px-16 py-20 bg-white">
        <HappyClients />
      </section>

      {/* Section: CTA + Footer */}
      <section className="relative h-[55vh] w-full">
        <img
          src={img1}
          alt="Living Room"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <h2 className="max-w-2xl text-xl md:text-2xl font-medium mb-6 leading-relaxed">
            Learn more about our listing process, as well as our additional
            staging and design work.
          </h2>
          <button className="bg-white text-gray-800 px-8 py-3 rounded-md text-sm font-medium">
            LEARN MORE
          </button>
        </div>
      </section>

      {/* Footer Top Navigation */}
      <div className="bg-blue-600 px-5 text-white flex flex-row justify-between px-8 py-4">
        <div className="flex flex-row gap-6 text-sm font-medium items-center">
          <span className="cursor-pointer hover:text-blue-200 transition-colors">
            Home
          </span>
          <span className="cursor-pointer hover:text-blue-200 transition-colors">
            Services
          </span>
          <span className="cursor-pointer hover:text-blue-200 transition-colors">
            Projects
          </span>
          <span className="cursor-pointer hover:text-blue-200 transition-colors">
            Testimonials
          </span>
          <span className="cursor-pointer hover:text-blue-200 transition-colors">
            Contact
          </span>
        </div>

        <div className="flex flex-row gap-2 items-center">
          <div className="flex flex-row gap-2 justify-between items-center">
            Subscribe us
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="px-3 bg-blue-400 py-2 rounded-l text-white text-sm focus:outline-none focus:ring-2 focus:ring-white w-48"
            />
            <button
              onClick={handleSubs}
              className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded-r text-sm font-medium transition-colors"
            >
              {loading ? "Loading" : "Subscribe"}
            </button>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <footer className="bg-slate-900 text-white px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">© 2025 Real Trust. All Rights Reserved</p>
          <div className="flex items-center gap-2 font-semibold">
            <span className="text-blue-500">🏠</span>
            <span>Real Trust</span>
          </div>
          <div className="flex gap-4 text-sm">
            <span>🌐</span>
            <span>📘</span>
            <span>🐦</span>
            <span>📸</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
