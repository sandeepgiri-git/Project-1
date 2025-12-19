import heroImg from "../assets/hero.jpg";

export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span className="text-blue-700">🏠</span>
          <span>Real Trust</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">About Projects</a>
          <a href="#">Testimonials</a>
        </nav>
        <div className="flex flex-row gap-2">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md text-sm">
            Contact
          </button>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md text-sm">
            Admin
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[90vh] w-full">
        <img
          src={heroImg}
          alt="Consultation"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 h-full flex items-center px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-12 w-full items-center">
            {/* Left Text */}
            <div className="text-white max-w-xl">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Consultation,
                <br />
                Design,
                <br />& Marketing
              </h1>
            </div>

            {/* Form Card */}
            <div className="bg-blue-900/90 p-8 rounded-lg text-white max-w-md ml-auto">
              <h3 className="text-xl font-semibold mb-6">
                Get a Free Consultation
              </h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded bg-transparent border border-white/40 placeholder-white/70"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded bg-transparent border border-white/40 placeholder-white/70"
                />
                <input
                  type="text"
                  placeholder="Your Project"
                  className="w-full px-4 py-3 rounded bg-transparent border border-white/40 placeholder-white/70"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-medium"
                >
                  Get Quick Quote
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Not Your Average Realtor */}
      <section className="px-8 md:px-16 py-20 bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-700 mb-4">
              Not Your Average Realtor
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We combine consultation, design, and marketing to deliver the best
              real estate experience and maximize your property value.
            </p>
          </div>
          <div className="flex gap-6 justify-center">
            <div className="h-48 w-48 rounded-full bg-gray-200" />
            <div className="h-36 w-36 rounded-full bg-gray-200 self-end" />
            <div className="h-36 w-36 rounded-full bg-gray-200" />
          </div>
        </div>
      </section>

      {/* Section: Why Choose Us */}
      <section className="px-8 md:px-16 py-20 bg-gray-50">
        <h2 className="text-center text-2xl font-semibold text-blue-700 mb-12">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Potential ROI", "Design", "Marketing"].map((item) => (
            <div
              key={item}
              className="bg-white p-6 rounded-xl shadow-sm text-center"
            >
              <div className="h-12 w-12 mx-auto mb-4 bg-blue-100 rounded-full" />
              <h3 className="font-semibold mb-2">{item}</h3>
              <p className="text-sm text-gray-600">
                Strategic approach to deliver maximum results.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section: About Us */}
      <section className="px-8 md:px-16 py-20 bg-white">
        <h2 className="text-center text-2xl font-semibold text-blue-700 mb-6">
          About Us
        </h2>
        <p className="max-w-3xl mx-auto text-center text-gray-600 mb-10">
          We are a full-service real estate team focused on building long-term
          relationships and delivering exceptional results.
        </p>
        <div className="flex justify-center">
          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md">
            Learn More
          </button>
        </div>
      </section>

      {/* Section: Our Projects (Horizontal Scroll) */}
      <section className="px-8 md:px-16 py-20 bg-gray-50">
        <h2 className="text-center text-2xl font-semibold text-blue-700 mb-12">
          Our Projects
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="min-w-[260px] bg-white rounded-xl shadow-sm"
            >
              <div className="h-40 bg-gray-200 rounded-t-xl" />
              <div className="p-4">
                <h3 className="font-semibold mb-2">Project Title</h3>
                <button className="mt-2 bg-orange-500 text-white px-4 py-2 rounded text-sm">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section: Happy Clients (Horizontal Scroll) */}
      <section className="px-8 md:px-16 py-20 bg-white">
        <h2 className="text-center text-2xl font-semibold text-blue-700 mb-12">
          Happy Clients
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="min-w-[300px] bg-gray-50 p-6 rounded-xl shadow-sm"
            >
              <div className="h-10 w-10 rounded-full bg-gray-300 mb-4" />
              <p className="text-sm text-gray-600 mb-4">
                “Great service, professional team, and amazing results.”
              </p>
              <h4 className="font-semibold">Client Name</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Section: CTA + Footer */}
      <section className="relative h-[55vh] w-full">
        <img
          src="/assets/cta-bg.jpg"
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
      <div className="bg-blue-600 text-white px-8 py-4">
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <span>Home</span>
          <span>Services</span>
          <span>Projects</span>
          <span>Testimonials</span>
          <span>Contact</span>
          <span>Finance</span>
          <span>Privacy Policy</span>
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
