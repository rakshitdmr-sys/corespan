import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <main>
      <Navbar />

      <section className="py-32 px-6 max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Contact Us</h1>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border rounded-lg"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 border rounded-lg"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-4 border rounded-lg h-40"
          ></textarea>

          <button className="bg-black text-white px-8 py-4 rounded-lg">
            Send Message
          </button>

        </form>
      </section>
    </main>
  );
}