import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

import weddingImage from "../assets/wedding-image.webp";
import socialEvent from "../assets/social-event.webp";
import corporateEvent from "../assets/corporate-event.jpg";
import weddingEvent from "../assets/wedding-event.jpg";
import weddingBouquet from "../assets/wedding-bouquet.jpg";
import dinningTable from "../assets/wedding-dinningtable.avif";
import suit from "../assets/wedding-suit.jpg";
import hands from "../assets/wedding-hands.jpg";

interface EventCard {
  title: string;
  description: string;
  image: string;
}

const eventCards: EventCard[] = [
  {
    title: "Social Event",
    description:
      "Wedding, Birthday, Baby Shower, Anniversary, House Warming, Reunion Party, Festival Celebration and much more...",
    image: socialEvent,
  },
  {
    title: "Corporate Event",
    description:
      "Conference, Product Launch, Exhibition, Dealer Meet, Motivational Activity, Award Function, and much more...",
    image: corporateEvent,
  },
  {
    title: "Wedding",
    description:
      "Destination Wedding, Ring Ceremony, Reception, Haldi, Bachelor Party, Sangeet Sandhya, Haldi, Mayra, and much more...",
    image: weddingEvent,
  },
];

const offers: EventCard[] = [
  {
    title: "Tailored Solutions",
    description:
      "We provide personalized solutions to meet your unique needs. Our team works with you to ensure optimal results from start to finish.",
    image: weddingBouquet,
  },
  {
    title: "Eco-Friendly Solutions",
    description:
      "Customer satisfaction is our priority. Our support team is always ready to assist, ensuring you have a smooth and successful experience.",
    image: dinningTable,
  },
  {
    title: "Quality and Excellence",
    description:
      "With extensive experience and deep industry knowledge, we provide insights and solutions that keep you ahead of the curve.",
    image: hands,
  },
  {
    title: "Expertise and Knowledge",
    description:
      "We offer cutting-edge products and services to tackle modern challenges. Leveraging the latest technology, we help you achieve your goals.",
    image: suit,
  },
];

const Hero: React.FC = () => {
  // Scroll animation setup
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center bg-cover bg-center px-6 relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac')",
        }}
      >
        <div className="absolute inset-0 bg-opacity-50"></div>
        <motion.div
          className="relative z-10 bg-black bg-opacity-50 p-6 rounded-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Relax & Celebrate
          </h1>
          <p className="text-white mb-6 max-w-md">
            The ultimate event experience, crafted with creativity and
            precision.
          </p>
          <a
            href="#services"
            className="bg-pink-500 text-white px-6 py-3 rounded-full font-medium hover:bg-pink-600 transition"
          >
            Explore Services
          </a>
        </motion.div>
      </section>

      {/* What We Do */}
      <motion.section
        ref={ref}
        className="py-12 px-6 text-center max-w-3xl mx-auto"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-4">What We Do?</h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>The Dream Chapters</strong> is your all-in-one destination for
          exceptional event management services. We bring your vision to life
          with creativity, precision, and professionalism. From corporate events
          and exhibitions to social celebrations like birthdays and weddings,
          our offerings include event planning, production, and custom stall
          design. With innovative concepts and seamless execution, we ensure
          your event is not only memorable—but effortlessly managed.
        </p>
      </motion.section>

      {/* Wedding Image */}
      <motion.div
        className="px-6 py-6 flex justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={weddingImage}
          alt="Wedding"
          className="w-full max-w-4xl rounded-lg shadow-lg"
        />
      </motion.div>

      {/* Type of Events */}
      <section className="py-12 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Type of Events</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {eventCards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="pt-4 px-6 pb-6">
                <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                <p className="text-gray-700 mb-2">{card.description}</p>
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-48 object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-12 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          What we offer to our customers
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {offers.map((card, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="pt-4 px-6 pb-6">
                <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                <p className="text-gray-700 mb-2">{card.description}</p>
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-48 object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;
