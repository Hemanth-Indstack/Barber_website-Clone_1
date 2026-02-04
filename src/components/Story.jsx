import { motion } from "framer-motion"
import { fadeUp } from "../animations/variants"

export default function Story() {
  return (
    <section id="story" className="relative py-36 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section title */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading mb-24 text-center"
        >
          Our Story
        </motion.h2>

        {/* Timeline wrapper */}
        <div className="relative flex flex-col md:flex-row md:items-start gap-20">

          {/* Vertical line (visual anchor) */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-px bg-gold/40"></div>

          {/* ITEM 1 */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:w-1/3 md:pr-20 md:text-right"
          >
            <h3 className="text-gold text-3xl mb-4">2007</h3>
            <p className="text-white/70 leading-relaxed">
              Our journey began with a small studio, traditional tools, and a
              passion for classic barbering techniques.
            </p>
          </motion.div>

          {/* ITEM 2 (offset DOWN) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:w-1/3 md:pt-24 md:px-10"
          >
            <h3 className="text-gold text-3xl mb-4">2014</h3>
            <p className="text-white/70 leading-relaxed">
              As our reputation grew, we expanded our services while preserving
              the craftsmanship that defined our identity.
            </p>
          </motion.div>

          {/* ITEM 3 */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:w-1/3 md:pl-20"
          >
            <h3 className="text-gold text-3xl mb-4">2024</h3>
            <p className="text-white/70 leading-relaxed">
              Today, we blend tradition with modern style, offering a refined
              grooming experience trusted by generations.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
