import React from "react";
import Title from "./Title";
import { categoryItems } from "../constant/data";
import { RiArrowRightLine, RiArrowRightUpLine } from "@remixicon/react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Category = () => {
  return (
    <section className="section bg-gray-900 text-gray-50">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <div className="flex justify-between items-end flex-wrap gap-7">
          {/* Title */}
          <Title
            title="Jobs by category"
            text="Browse jobs across popular industries and discover roles that match your skills and interests."
          />
          <motion.a
            variants={variants.fadeInUp}
            href="#"
            className="text-emerald-500 flex items-center gap-1 hover:text-white transition-colors"
          >
            Explore all categories
            <RiArrowRightLine />
          </motion.a>
        </div>
        {/* Wrapper */}
        <div className="grid gap-6 mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {categoryItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="bg-white py-6 px-8 rounded-md text-gray-700 hover:bg-primaryClr transition-colors flex justify-between items-center group"
            >
              <div className="group-hover:text-white space-y-1.5">
                <h3>{item.title}</h3>
                <p>{item.jobs}</p>
              </div>
              <button className="bg-zinc-200 h-11 w-11 rounded-full flex items-center justify-center">
                <RiArrowRightUpLine />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Category;
