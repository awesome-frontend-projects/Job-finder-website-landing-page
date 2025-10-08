import React from "react";
import Title from "./Title";
import { RiMailFill } from "@remixicon/react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const NewsLetter = () => {
  return (
    <section className="section">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-xl mx-auto px-5 w-full space-y-6 lg:space-y-10"
      >
        {/* Icon */}
        <motion.span
          variants={variants.fadeInUp}
          className="w-18 h-18 bg-green-600/60 flex items-center justify-center rounded-full mx-auto"
        >
          <RiMailFill size={28} />
        </motion.span>
        {/* Title */}
        <Title
          title="Get our latest updates"
          text="Subscribe to receive job alerts,career advice, and updates straight to your inbox."
          classes="text-center"
        />
        <div>
          <motion.div
            variants={variants.fadeIn}
            className="bg-zinc-100 h-13 w-full flex justify-between items-center"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="h-full w-full outline-none indent-5 focus:border focus:border-primaryClr rounded-sm"
            />
            <button
              type="submit"
              className="bg-primaryClr text-white px-5 py-2.5 rounded-sm hover:bg-primaryClr/86 transition-colors"
            >
              Subscribe
            </button>
          </motion.div>

          <motion.p
            variants={variants.fadeInUp}
            className="max-w-sm text-center mx-auto mt-6"
          >
            We’ll never share your details with third parties. View our Privacy
            Policy for more info.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsLetter;
