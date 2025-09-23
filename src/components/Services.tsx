import React from "react";
import { motion, easeOut } from "framer-motion";

interface Service {
  title: string;
  desc: string;
}

const services: Service[] = [
  {
    title: "Planning",
    desc: "Crafting seamless strategies for flawless events.",
  },
  { title: "Venue Selection", desc: "Helping you find the perfect location." },
  { title: "Hospitality", desc: "Providing comfort & care for your guests." },
  { title: "Logistics", desc: "Managing schedules, travel & event flow." },
  { title: "Vendor Sourcing", desc: "Connecting with trusted partners." },
  {
    title: "Production",
    desc: "Designing and executing immersive experiences.",
  },
  { title: "Food & Beverages", desc: "Delicious menus & premium catering." },
  {
    title: "Artist Management",
    desc: "Bringing talent to elevate your event.",
  },
  {
    title: "Client Service Management",
    desc: "Ensuring stress-free coordination.",
  },
];

// Animation Variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // 👈 one by one
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 px-6 bg-gray-50">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-center mb-12"
      >
        Our Services
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {services.map((service, i) => (
          <motion.div
            key={i}
            variants={card}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
          >
            <h3 className="font-semibold text-xl mb-3 text-pink-600">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;
