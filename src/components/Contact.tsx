const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-12 px-6 bg-white">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-6">
        Get in Touch
      </h2>
      <form className="max-w-lg mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="border p-3 rounded h-32"
        ></textarea>
        <button className="bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
