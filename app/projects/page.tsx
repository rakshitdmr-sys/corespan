import Navbar from "../components/Navbar";

const projects = [
  {
    title: "Commercial Tower",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },
  {
    title: "Modern Bridge",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
  },
  {
    title: "Office Complex",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
  },
  {
    title: "Urban Development",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b",
  },
];

export default function Projects() {
  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-12">Our Projects</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl"
            >
              <img
                src={project.image}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>

              <h3 className="absolute bottom-6 left-6 text-white text-xl font-semibold opacity-0 group-hover:opacity-100 transition">
                {project.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}