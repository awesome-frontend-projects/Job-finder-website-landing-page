import React from "react";
import Title from "./Title";
import { featuredJobsItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Featured = () => {
  return (
    <section className="section border-y border-zinc-200">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          title="Featured jobs"
          text="Highlighted opportunities from top employers handpicked to connect you with the best career options."
        />
        {/* wrapper */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-20">
          {featuredJobsItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="border border-zinc-200 p-8 rounded-xl flex flex-col group bg-zinc-50"
            >
              <div className="mb-14">
                <p className="text-emerald-600 text-sm uppercase font-bold group-nth-[2]:text-indigo-500 group-nth-[4]:text-red-500">
                  {item.subtitle}
                </p>
                <h3 className="mt-4 mb-1.5">{item.title}</h3>
                <p>{item.location}</p>
              </div>
              <div className="mt-auto flex items-center gap-1.5">
                <span className="group-nth-[1]:bg-sky-500 group-nth-[2]:bg-amber-600 group-nth-[3]:bg-indigo-600 group-nth-[4]:bg-green-600 w-8 h-8 flex items-center justify-center rounded-full">
                  <img
                    src={item.icon}
                    alt={item.iconLabel}
                    width={16}
                    height={16}
                  />
                </span>
                <h4 className="font-bold text-lg">{item.iconLabel}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Featured;
