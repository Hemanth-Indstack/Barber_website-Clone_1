import { motion } from "framer-motion"
import { fadeUp } from "../animations/variants"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-cover bg-center pt-20"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?fm=jpg&q=80)",
      }}
    >
      {/* Dark shading */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-white font-heading text-5xl md:text-6xl font-bold tracking-tight"
        >
          About Us
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-6 text-white/80 text-lg max-w-2xl mx-auto"
        >
          We build our passion for the art of barbering through our commitment to our customers.
        </motion.p>

        <motion.button
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 px-8 py-3 bg-gold text-black font-semibold uppercase tracking-wide hover:bg-white transition"
        >
          Book an Appointment
        </motion.button>
      </div>
    </section>
  )
}
