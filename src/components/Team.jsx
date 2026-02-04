import { motion } from "framer-motion"
import { flipInX } from "../animations/variants"

export default function Team() {
  return (
    <section id="team" className="py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section title */}
        <motion.h2
          variants={flipInX}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading mb-24 text-center"
        >
          Our Barbers
        </motion.h2>

        {/* Editorial layout */}
        <div className="flex flex-col md:flex-row gap-12 items-start">

          {/* LEFT BARBER */}
          <motion.div
            variants={flipInX}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:w-1/3"
          >
            <img
              src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?fm=jpg&q=80"
              className="h-[360px] w-full object-cover"
              alt="Senior Barber"
            />
            <p className="mt-4 text-sm uppercase tracking-wide text-neutral-500">
              Senior Barber
            </p>
            <h4 className="mt-1 text-xl font-semibold">
              Alex Morgan
            </h4>
          </motion.div>

          {/* CENTER BARBER (OFFSET + DOMINANT) */}
          <motion.div
            variants={flipInX}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:w-1/3 md:-mt-20"
          >
            <img
              src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?fm=jpg&q=80"
              className="h-[440px] w-full object-cover"
              alt="Master Barber"
            />
            <p className="mt-4 text-sm uppercase tracking-wide text-neutral-500">
              Master Barber
            </p>
            <h4 className="mt-1 text-xl font-semibold">
              Daniel Brooks
            </h4>
          </motion.div>

          {/* RIGHT BARBER */}
          <motion.div
            variants={flipInX}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="md:w-1/3"
          >
            <img
              src="https://images.unsplash.com/photo-1521119989659-a83eee488004?fm=jpg&q=80"
              className="h-[340px] w-full object-cover"
              alt="Barber Stylist"
            />
            <p className="mt-4 text-sm uppercase tracking-wide text-neutral-500">
              Barber Stylist
            </p>
            <h4 className="mt-1 text-xl font-semibold">
              Ethan Cole
            </h4>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
