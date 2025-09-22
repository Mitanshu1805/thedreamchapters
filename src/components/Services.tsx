interface Service {
  title: string;
  desc: string;
}

const services: Service[] = [
  {
    title: "Weddings",
    desc: "Unforgettable wedding experiences with flawless execution.",
  },
  {
    title: "Corporate Events",
    desc: "Professional, impactful, and tailored business gatherings.",
  },
  {
    title: "Birthday Parties",
    desc: "Fun and creative celebrations for all ages.",
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-12 px-6 bg-gray-50">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">
        Our Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
