"use client"

import Image from 'next/image';
import React from 'react'
import { Pie, PieChart } from 'recharts';
const data =[
    {name: "Group A" , value: 92 , fill: "purple"},{

   name: "GroupB" , value: 8 , fill: "pink" }
]
const Preformance = ({ isAnimationActive = true }: { isAnimationActive?: boolean }) => {
  return (
    <div className=' bg-white rounded-md p-4 h-80 relative'>
   <div className="flex justify-between items-center">
      <h1>Prefoemance</h1>
     <Image  src="/moreDark.png"  alt='hello' width={16} height={16}/>
     
   </div>
          <PieChart style={{ width: '100%', aspectRatio: 2 }} responsive>
      <Pie
        dataKey="value"
        startAngle={180}
        endAngle={0}
        data={data}
        cx="50%"
        cy="100%"
       innerRadius="50"
        fill="#8884d8"
        label
        isAnimationActive={isAnimationActive}
      />
    </PieChart>
    <div className='absolute top-1/5 left-1/2 transform -translate-x-1/2 -translate-y-1/4 text-center '>
      <h1 className=' text-3xl font-semibold'>9.2</h1>
    <p className='text-gray-300  text-sm'>of 10 Max List</p>
    </div>
  <div className="absolute bottom-4  left-0 right-0  text-center">
    Teacher
  </div>
    </div>
  )
}

export default Preformance
