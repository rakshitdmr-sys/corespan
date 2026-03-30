export default function Values() {
  return (
    <section className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        
        <h2 className="text-4xl font-bold mb-12">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          
          <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-bold mb-3">Innovation</h3>
            <p className="text-gray-600">
              We push boundaries to deliver cutting-edge engineering solutions.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-bold mb-3">Quality</h3>
            <p className="text-gray-600">
              Excellence is at the heart of everything we build.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <h3 className="text-xl font-bold mb-3">Integrity</h3>
            <p className="text-gray-600">
              We believe in transparency, trust, and long-term partnerships.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}