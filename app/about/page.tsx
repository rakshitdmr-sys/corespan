import Navbar from "../components/Navbar";

export default function About() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          About Our Company
        </h1>
        <p className="text-lg text-gray-600">
          We are a multidisciplinary engineering firm delivering innovative,
          high-quality solutions worldwide.
        </p>
      </section>

      {/* Section 1 */}
      <section className="py-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
          className="w-full md:w-1/2 rounded-2xl shadow-lg"
        />

        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600">
            Founded with a passion for engineering excellence, we have grown into
            a trusted partner for complex projects across industries.
          </p>
        </div>

      </section>

      {/* Section 2 */}
      <section className="py-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-12 items-center">
        
        <img
          src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
          className="w-full md:w-1/2 rounded-2xl shadow-lg"
        />

        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            We aim to deliver sustainable, innovative, and efficient solutions
            that shape the future of engineering.
          </p>
        </div>

      </section>

    </main>
  );
}