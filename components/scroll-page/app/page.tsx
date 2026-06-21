'use client'
import { motion, spring } from "framer-motion";
import { button } from "framer-motion/client";
import { useState } from "react";


const tabs = [
  { id: "tokyo", label: "Tokyo" },
  {id: "new york city", label: "New York City"},
  {id: "kyoto", label: "Kyoto"},
  {id: "toronto", label: "Toronto"},
  {id: "kerala", label:"Mumbai"},
]



function page() {
  const [layoutTab, setLayoutTab] = useState("tabs[0].id");
  return (
    <div>
      <div className="flex space-x-4 items-center justify-center h-screen bg-gray-100">
        {tabs.map((tab) => (
          <motion.button
            whileTap={{z: -80,}}
          key={tab.id}
            onClick = {() => setLayoutTab(tab.id)}
            className={`${layoutTab === tab.id ? "" : ""}
            relative rounded-[25px] px-3 py-1.5 text-[19px] transition font-normal cursor-pointer`}
            >
              {layoutTab === tab.id && (
            <motion.div
            
            layoutId="lund-pill"
            className="bg-black absolute inset-0"
            style={{ borderRadius: 9999 }}
            transition={{ type: spring, duration: 0.3,}}
            ></motion.div>
              )}
              <motion.span
            
              className="relative z-10 font-sans mix-blend-exclusion">{tab.label}</motion.span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export default page