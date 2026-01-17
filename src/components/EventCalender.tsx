'use client'
import Image from 'next/image';
import React from 'react'
import { useState } from 'react';

import Calendar from 'react-calendar';

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];
 const events=[
{
  id: 1,
  title: 'lorem ipsum dolor',
  time:"12:00 PM - 2:00 PM",
  description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. "
},
{id:2,
  title: 'lorem ipsum dolor',
  time:"12:00 PM - 2:00 PM",
  description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. "
},
{
  id: 3,
  title: 'lorem ipsum dolor',
  time:"12:00 PM - 2:00 PM",
  description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. "
}
 ]
const EventCalender = () => {
      const [value, onChange] = useState<Value>(new Date());

  return (
    <div className='bg-white p-4 rounded-md'>
    
  <Calendar onChange={onChange} value={value} />
  <div className="flex justify-between items-center">
<h1 className='font-semibold text-2xl '>Events</h1>
<Image src="/moreDark.png" alt='' width={20} height={20}/>
  </div>
  <div className="flex flex-col gap-2">
{events.map((e)=>(
  <div className="p-2 border-2 border-gray-100 border-t-4 odd:border-t-purple-400  even:border-t-yellow-200" key={e.id}>
    <div className="flex justify-between items-center">
      <h1 className='font-semibold text-gray-600'>{e.title}</h1>
      <span className='text-gray-300 text-xs'>{e.time}</span>
    </div>
<p className='mt-2 text-gray-400 text-sm'>{e.description}</p>
  </div>
))}
  </div>
    </div>
  )
}

export default EventCalender
