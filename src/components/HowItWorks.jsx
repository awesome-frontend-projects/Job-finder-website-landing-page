import React from "react";
import Title from "./Title";
import { howItWorksItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const HowItWorks = () => {
  return (
    <section className="section">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          title="Find jobs with 3 easy steps"
          text="Search,apply, and get hired faster with our simple three step process designed for job seekers."
          classes="text-center mx-auto"
        />

        {/* Wrapper */}
        <div className="mt-18 lg:mt-24 grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          {/* List */}
          <motion.ul
            variants={variants.fadeInUp}
            className="lg:order-1 space-y-3.5"
          >
            {howItWorksItems.map((item) => (
              <li key={item.id} className="flex items-start gap-5">
                <span className="bg-primaryClr h-11 w-11 text-white rounded-full flex items-center justify-center shrink-0">
                  {item.id}
                </span>
                <div className="space-y-2.5">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </motion.ul>
          {/* Image */}
          <motion.figure
            variants={variants.fadeInUp}
            className="max-w-max mx-auto"
          >
            <img
              src="/images/img-1.png"
              alt="how it works"
              width={459}
              height={639}
            />
          </motion.figure>
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;
