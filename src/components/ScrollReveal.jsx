import React from 'react'
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const ScrollReveal = ({children, delay = 0}) => {
  const controls = useAnimation();
    const [ref, inView] = useInView({
      threshold: 0.02,
      triggerOnce: true,
    });

    useEffect(() => {
        if(inView) {
            controls.start("visible");
        }
    },[controls, inView]);

    const variants = {
    hidden: { opacity: 0, y: 100, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // smooth ease
      },
    },
  };
  return (
    <motion.div
       initial={{ opacity: 0, y: 5, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 60,
        damping: 15,
        
      }}
      viewport={{ once: true, amount: 0.05 }}
      style={{ willChange: "transform, opacity" }}
      >
          {children}
      </motion.div>
  );
};

export default ScrollReveal
