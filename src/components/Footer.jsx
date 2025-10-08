import React from "react";
import { footerItems, socialIcons } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Footer = () => {
  return (
    <footer className="py-20 bg-gray-900 text-gray-300">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container text-center sm:text-left space-y-14"
      >
        {/* Footer top */}
        <div className="space-y-10 grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-[1fr_0.7fr_0.7fr_0.8fr] lg:gap-6 xl:grid-cols-[1fr_0.7fr_0.7fr_0.8fr_0.8fr] xl:gap-8">
          {/* Footer brand */}
          <div className="space-y-5">
            <motion.p
              variants={variants.fadeInUp}
              className="text-2xl font-bold"
            >
              Juvo
            </motion.p>
            <motion.p
              variants={variants.fadeInUp}
              className="max-w-xs mx-auto sm:max-w-none sm:mx-0"
            >
              Connecting Talent with Opportunity worldwide.
            </motion.p>

            {/* Social profiles */}
            <motion.div
              variants={variants.fadeInUp}
              className="flex items-center gap-6 justify-center sm:justify-start"
            >
              {socialIcons.map((icon) => (
                <a
                  href="#"
                  key={icon.id}
                  className="hover:text-emerald-600 transition-colors"
                >
                  <icon.icon size={26} />
                </a>
              ))}
            </motion.div>
          </div>
          {/* Footer list */}
          {footerItems.map((item) => (
            <motion.div variants={variants.fadeInUp} key={item.id}>
              <p className="text-lg font-semibold mb-2.5">{item.title}</p>
              <ul className="space-y-1.5">
                {item.links.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="font-light hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        {/* Footer bottom */}
        <motion.p variants={variants.fadeInUp}>
          &copy; {new Date().getFullYear()} Juvo.All rights Reserved
        </motion.p>
      </motion.div>
    </footer>
  );
};

export default Footer;
