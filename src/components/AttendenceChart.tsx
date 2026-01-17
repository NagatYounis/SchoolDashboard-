"use client"
import Image from 'next/image';
import React from 'react'
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// #region Sample data
const data = [
  {
    name: 'mon',
  
    present: 24,
    absent: 60,
  },
  {
    name: 'thu',
    present: 48,
    absent: 60,
  },
  {
    name: 'wed',
    
    present: 15,
    absent: 40,
  },
  {
    name: 'thu',
    present: 44,
    absent: 78,
  },
  {
    name: 'fri',
    present: 36,
    absent: 91,
  },
  {
    name: 'str',
    present: 65,
    absent: 19,
  },
  {
    name: 'sun',
    present: 40,
    absent: 65,
  },
];

// #endregion


const AttendenceChart = () => {
  return (
    <div className='rounded-xl bg-white h-full p-3  '>
<div className='flex justify-between items-center'>
    <h1 className='font-extrabold text-2xl'>Attendence</h1>
<Image src="/moreDark.png" alt='' width={20} height={20}/>
</div>
   <BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend  align='left' verticalAlign='top' wrapperStyle={{paddingTop:"20px" , paddingBottom:"40px"}}/>
      <Bar legendType='circle'  dataKey="present" fill="#c084fc " activeBar={<Rectangle fill="pink" stroke="blue" />} />
      <Bar legendType='circle' dataKey="absent" fill="#fef08a" activeBar={<Rectangle fill="gold" stroke="purple" />} />
    </BarChart>
    </div>
  )
}

export default AttendenceChart
