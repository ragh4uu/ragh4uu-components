import { div } from "framer-motion/client";
import { cn } from "./lib/utils";
import { motion ,MotionValue, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const SPRING_CONFIG = {
    stiffness: 300,
    damping: 30,
}

const SPRING_CONFIG2 = {
    stiffness: 200,
    damping: 25,
}

export const Bars = () => {
    const bars = new Array(25).fill(0).map((_, i) => i);
    let mouseY = useMotionValue(Infinity);

    const barsHeight = bars.length * 1 + (bars.length -1) * 12;
    const { scrollYProgress } = useScroll();
    const translate =   useSpring(useTransform(scrollYProgress, [0, 1], [0, barsHeight]), {...SPRING_CONFIG2})

    
    return <div
    onMouseMove={(e) => mouseY.set(e.clientY)}
    onMouseLeave={() => mouseY.set(Infinity)}
    className="flex flex-col gap-3 top-1/2 -translate-y-1/2 w-fit px-10 fixed">
        {bars.map((bar, idx) => 
            <Bar mouseY={mouseY} key={`bar-${idx}`} isLarger={idx % 5===0}
            
          
                />
                
        )}
        <motion.div
        style={{y: translate}}
        className="h-px w-screen bg-linear-to-b from-[#0052a2] via-[#004182] to-[#00264d] absolute top-0 left-0"></motion.div>
    </div>
}

const Bar = ({ mouseY, isLarger }: { mouseY: MotionValue<number>; isLarger: boolean }) => {
const ref = useRef<HTMLDivElement>(null);

let distance = useTransform(mouseY, (val) =>{
let bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0};

return val - bounds.y - bounds.height /2
})

const width = useSpring(useTransform(distance, [50, 0, -50], isLarger ? [50, 130, 50] : [40, 100, 40]), {...SPRING_CONFIG})

    return <motion.div

    ref = {ref}
    style={{ width }}
    className={cn("h-px w-30 bg-neutral-500", isLarger && "w-35 bg-neutral-800")} />
}