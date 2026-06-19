'use client'
import React, { useState } from 'react'
import { motion, MotionStyle, scale, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { div } from 'framer-motion/client';


function page() {
  return (
    <div>
      <Foldableimg />
    </div>
  )
}

export default page


const Foldableimg = () => {
  const xDrag = useMotionValue(0);
  const [isFolded, setIsFolded] = useState(true);
  const leftsection = useTransform(xDrag, [0, 300], ["100%", "0%"]);
  const rightsection = useTransform(xDrag, [0, 300], ["-100%", "0%"]);
  const mid = useTransform(xDrag, [150, 300], [0, 1]);
  const centreBrightness = useTransform(xDrag, [150, 300], [0.2, 1]);

useMotionValueEvent(xDrag, "change" ,(currentX) => {
  if (currentX > 250) {
    setIsFolded(false);
  }
    else {
      setIsFolded(true);
    }
  
}
)

  return(
    <div className='overflow-x-clip'>
<motion.div
whileHover={{scale:1}}
animate= {isFolded ? "folded" : "open"}
variants={{ open: {scale:1}, folded: {scale:0.9}}}>
    <div className='overflow-x-clip'>
    <motion.div 
  
    className='aspect-video mx-auto p-8 max-h-[80vh] grid'>
      <div className='aspect-video grid grid-cols-3 h-full w-full [grid-area:1/1]'>
        <motion.div style={{x: leftsection, skewY: "0deg"}} className='shadow-2xl border-r -skew-y-1 border-[rgba(255,255,255,0.1)] map-image origin-bottom-right'></motion.div>
        <motion.div
         style={{scaleX: mid,
           "--brightness": centreBrightness,
           } as MotionStyle
           }
            className='map-image brightness-[--brightness]'></motion.div>
        <motion.div style={{x: rightsection, skewY: "0deg"}} className='shadow-2xl border-l skew-y-1 border-[rgba(255,255,255,0.1)] map-image origin-bottom-left'></motion.div>
      </div>
      <motion.div
       drag="x"
       _dragX={xDrag}
       dragConstraints={{left: 0, right: 300}}
       dragTransition={{
        modifyTarget: (target) => {
          return target > 150 ? 300 : 0;
        },
        timeConstant: 45,
       }}
        className="relative z-10 [grid-area:1/1] cursor-grab active:cursor-grabbing" />
    </motion.div>
    <motion.div
    variants={{
      folded: {scale:0.9, opacity:0, y: 30},
      open: {scale:1, opacity:1, y:0}
    }}
    className='flex w-full items-center justify-center tracking-tight text-[28px] font-medium'>
      <p className='rounded-2xl px-12 py-4 text-neutral-500 mt-5'>Foldable elden ring map</p>

    </motion.div>
    
    </div>
    </motion.div>
     
    </div>
  )
}