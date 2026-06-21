'use client'
import { Bars } from "./sidebar"
import Text from "./text"


function page() {
  return (
    <div className="bg-gray-200 h-[220vh] pt-20 flex items-start gap-20">
      <Bars />
      <Text />

    </div>
  )
}

export default page