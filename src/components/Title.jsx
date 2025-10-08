import React from "react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Title = ({ title, text, classes }) => {
  return (
    <div className={`${classes} space-y-4 max-w-[589px]`}>
      <motion.h2 variants={variants.fadeInUp}>{title}</motion.h2>
      <motion.p variants={variants.fadeInUp}>{text}</motion.p>
    </div>
  );
};

export default Title;
