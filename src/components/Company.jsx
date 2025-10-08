import React from "react";
import { companyImages } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Company = () => {
  return (
    <section className="section">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container text-center"
      >
        <motion.h2 variants={variants.fadeInUp}>
          Big companies are here
        </motion.h2>
        <motion.p
          variants={variants.fadeInUp}
          className="max-w-2xl mx-auto mt-4 lg:mt-7 mb-11 lg:mb-12"
        >
          Explore career opportunities with some of the world's most recognized
          companies.start your journey with employers who hire talent across
          industries and locations.
        </motion.p>

        {/* Logos */}
        <motion.div
          variants={variants.fadeInUp}
          className="flex items-center justify-center flex-wrap gap-6 md:gap-10"
        >
          {companyImages.map((item) => (
            <div key={item.id}>
              <img src={item.img} alt={`logo ${item.id}`} />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Company;
