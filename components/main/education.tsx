"use client";

import { motion } from "framer-motion";
import { RxArrowRight } from "react-icons/rx";

import { slideInFromLeft, slideInFromTop } from "@/lib/motion";

export const Education = () => {
  return (
    <section
      id="education"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
      >
        <h1 className="Welcome-text text-[13px]">Education</h1>
      </motion.div>

      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-4xl font-bold text-center text-white mb-8"
      >
        Academic{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Background
        </span>
      </motion.div>

      <div className="flex flex-col gap-8 w-full max-w-4xl px-4">
        {/* MCA */}
        <motion.div
          variants={slideInFromLeft(0.8)}
          className="flex flex-col md:flex-row items-start gap-6 p-6 rounded-lg border border-[#2A0E61] bg-[#030014] hover:border-[#7042F88B] transition-all duration-300"
        >
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
              <RxArrowRight className="text-white text-2xl" />
            </div>
          </div>
          <div className="flex-1">
                         <h3 className="text-xl font-semibold text-white mb-2">
               MCA (Master&apos;s In Computer Application)
             </h3>
            <p className="text-gray-300 mb-2">IGNTU UNIVERSITY</p>
            <p className="text-gray-400 text-sm">
              Indira Gandhi National Tribal University
            </p>
            <p className="text-purple-400 font-medium mt-2">
              MCA 3rd SEM - 7.4 CGPA (2023-2025)
            </p>
          </div>
        </motion.div>

        {/* BCA */}
        <motion.div
          variants={slideInFromLeft(1.0)}
          className="flex flex-col md:flex-row items-start gap-6 p-6 rounded-lg border border-[#2A0E61] bg-[#030014] hover:border-[#7042F88B] transition-all duration-300"
        >
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
              <RxArrowRight className="text-white text-2xl" />
            </div>
          </div>
          <div className="flex-1">
                         <h3 className="text-xl font-semibold text-white mb-2">
               BCA (Bachelor&apos;s In Computer Application)
             </h3>
            <p className="text-gray-300 mb-2">University</p>
            <p className="text-purple-400 font-medium mt-2">
              7.8 CGPA (2019-2022)
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
