import React from "react";
import { heroOptionItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Hero = () => {
  return (
    <section className="py-14 bg-heroClr lg:py-40">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-16 relative"
      >
        {/* content */}
        <div className="max-w-[731px] my-auto w-full">
          <motion.h1
            variants={variants.fadeInUp}
            className="text-3xl font-bold md:text-5xl lg:text-6xl"
          >
            Find Your Next <br /> Opportunity, Faster
          </motion.h1>
          <motion.p
            variants={variants.fadeInUp}
            className="mt-2.5 mb-10 lg:mt-4 lg:mb-7 max-w-xl"
          >
            Search by category and location to discover opportunities that match
            your skills and career goals.
          </motion.p>
          {/* Input field */}
          <motion.div
            variants={variants.fadeInUp}
            className="bg-primaryClr p-5 rounded-lg grid z-10 gap-3.5 sm:grid-cols-3"
          >
            {heroOptionItems.map((item) => (
              <div key={item.id} className="bg-white px-2.5 rounded-lg">
                <select className="inline-block min-h-[50px] w-full outline-none">
                  {item.options.map((option, index) => (
                    <option value={option.label} key={index}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <button className="bg-zinc-900 text-white py-3.5 rounded-lg hover:bg-zinc-800 transition-colors">
              Search
            </button>
          </motion.div>
          {/* Text */}
          <motion.p variants={variants.fadeInUp} className="mt-2.5">
            Try Product Designer, Software Engineer etc.
          </motion.p>
        </div>
        {/* Image */}
        <motion.figure
          variants={variants.fadeIn}
          className="hidden lg:block relative lg:absolute max-w-max mx-auto right-0 -top-27 -z-10"
        >
          <img
            src="/images/hero-img.png"
            alt="hero image"
            width={481}
            height={637}
          />

          {/* Shape 1 */}
          <img
            src="/images/shape-1.svg"
            alt="shape"
            width={107}
            height={109}
            className="absolute top-36 right-36 -z-10"
          />

          {/* Shape 2 */}
          <img
            src="/images/shape-2.svg"
            alt="shape two"
            width={170}
            height={113}
            className="absolute bottom-0 -left-10 -z-10"
          />
        </motion.figure>
      </motion.div>
    </section>
  );
};

export default Hero;
