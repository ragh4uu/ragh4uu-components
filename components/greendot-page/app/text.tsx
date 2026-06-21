import { motion } from "framer-motion"
import { Content } from "next/font/google"
import { useState } from "react"

function Text() {
    const [activeIndex, setActiveIndex] = useState("register")
  return (
    <div className="max-w-3xl mx-auto h-[200vh] bg-neutral-100 border border-neutral-200">
        <motion.div 
        onMouseEnter={() => setActiveIndex("register")}
       
        >
        <div className="flex items-center gap-4 p-6">
            <motion.div>{activeIndex === "register" && (<ActiveDot id="shared-green-dot" />)}</motion.div>
            <h1 className="text-4xl font-medium text-black font-mono">Section A</h1>
        </div>
        <p className="tracking-tight font-medium text-black text-lg p-15 font-sans">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt provident magnam placeat.
     Laborum harum repudiandae ullam adipisci? Impedit velit rem id quidem nobis totam sit possimus,
 quam dolorum obcaecati beatae! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit quisquam iste maiores eveniet architecto ratione numquam,nostrum nemo praesentium quis deleniti blanditiis rem enim tempora. Similique nesciunt ut quia. Maxime?
     Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur atque dolor laboriosam natus debiti  incidunt pariatur ipsum nemo quae omnis a, animi rem fuga aut quidem, officia nisi veritatis repellat.
Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio, dolore natus! Molestias
 harum quia velit atque sit aut sunt ipsa, esse exercitationem, at, neque accusamus vero impedit magnam reiciendis? Cupiditate.
 Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum aliquam in aperiam, at laudantium
  nam consequuntur enim placeat magni inventore commodi dolores. Porro deserunt perspiciatis pariatur rem. Neque, provident sunt!
  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta veniam, iste culpa sint recusandae rerum ipsa,
   sit repudiandae voluptatem ratione qui autem reiciendis nam fugit soluta vitae, voluptatum officiis temporibus.
         </p>
         </motion.div>
         <motion.div
         onMouseEnter={() => setActiveIndex("index")}
         >
          <div className="flex items-center gap-4 p-6">
            <motion.div>{activeIndex === "index" && (<ActiveDot id="shared-green-dot" />)}</motion.div>
            <h1 className="text-4xl font-medium text-black font-mono">Section B</h1>
        </div>
        <p
       
        className="tracking-tight font-medium text-black text-lg p-15 font-sans">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt provident magnam placeat.
     Laborum harum repudiandae ullam adipisci? Impedit velit rem id quidem nobis totam sit possimus,
 quam dolorum obcaecati beatae! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit quisquam iste maiores eveniet architecto ratione numquam,nostrum nemo praesentium quis deleniti blanditiis rem enim tempora. Similique nesciunt ut quia. Maxime?
     Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur atque dolor laboriosam natus debiti  incidunt pariatur ipsum nemo quae omnis a, animi rem fuga aut quidem, officia nisi veritatis repellat.
Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio, dolore natus! Molestias
 harum quia velit atque sit aut sunt ipsa, esse exercitationem, at, neque accusamus vero impedit magnam reiciendis? Cupiditate.
 Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum aliquam in aperiam, at laudantium
  nam consequuntur enim placeat magni inventore commodi dolores. Porro deserunt perspiciatis pariatur rem. Neque, provident sunt!
  Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur volu
         </p>
         </motion.div>
    </div>
  )
}

export default Text

const ActiveDot = ({id}:{id:string}) => {
    return (
        <motion.div
        layoutId={id}
        animate={{scale: [1, 1.2, 1]}}
        transition={{
            
            layout: {type: "spring", stiffness:200 ,damping: 25},
            scale: { ease: "easeInOut"}
        }}
        className="rounded-full bg-linear-to-b from-[#0052a2] via-[#004182] to-[#00264d] h-6 w-6"
        />
    )
}

