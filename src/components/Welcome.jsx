import { motion } from "framer-motion"
import { fadeLeft } from "../animations/variants"

export default function Welcome() {
  return (
    <section id="about" className="relative py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Editorial wrapper */}
        <div className="flex flex-col md:flex-row gap-20 items-start">

          {/* IMAGE BLOCK (DOMINANT, OFFSET) */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:w-3/5 md:-mt-24"
          >
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?fm=jpg&q=80"
              alt="Barbershop interior"
              className="h-[520px] w-full object-cover"
            />
          </motion.div>

          {/* TEXT BLOCK (SECONDARY) */}
          <div className="md:w-2/5 md:pt-32">
            <h2 className="text-4xl md:text-5xl font-heading mb-6 leading-tight">
              Welcome to the <br /> Best Barbershop in Manhattan
            </h2>

            <p className="text-neutral-600 leading-relaxed mb-6">
              We combine traditional barbering techniques with modern style to
              create a grooming experience built on precision, comfort, and
              confidence.
            </p>

            {/* Subtle visual separator (NOT a card) */}
            <div className="w-24 h-px bg-gold mb-6"></div>

            <p className="text-neutral-500 text-sm leading-relaxed">
              From classic cuts to refined detailing, our barbers focus on
              craftsmanship that stands the test of time.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
