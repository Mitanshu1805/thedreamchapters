interface Testimonial {
  text: string;
  author: string;
}

const testimonials: Testimonial[] = [
  {
    text: "They made our wedding magical! Couldn’t have asked for better.",
    author: "Priya & Arjun",
  },
  {
    text: "The DreamChapters handled our corporate event flawlessly.",
    author: "Infosys Team",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-12 px-6 bg-white">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">
        What Our Clients Say
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-gray-100 p-6 rounded-lg shadow">
            <p className="text-gray-700 mb-4">{t.text}</p>
            <h4 className="font-semibold">— {t.author}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
