import React from "react";
import Title from "./Title";
import { blogItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Blog = () => {
  return (
    <section className="section bg-zinc-100">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          title="News that helps"
          text="Stay informed with career tips, hiring trends,and workplace insights to help you grow professionally."
          classes="text-center mx-auto"
        />

        {/* Card wrapper */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14 lg:mt-18">
          {blogItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="bg-white rounded-md overflow-hidden"
            >
              {/* Image */}
              <div>
                <img
                  src={item.img}
                  alt={item.title}
                  width={350}
                  height={301}
                  className="w-full h-auto"
                />
              </div>

              {/* content */}
              <div className="px-8 py-7 space-y-2.5">
                <p>{item.subtitle}</p>
                <h3>
                  <a
                    href="#"
                    className="hover:text-primaryClr transition-colors"
                  >
                    {item.title}
                  </a>
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Blog;
