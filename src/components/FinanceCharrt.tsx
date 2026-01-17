"use client"
import Image from 'next/image'
import React from 'react'


import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// #region Sample data
const data = [
  {
    name: 'jan',
    income: 4000,
    expense: 2400,
  },
  {
    name: 'feb',
    income: 3000,
    expense: 1398,

  },
  {
    name: 'Mar',
    income: 2000,
    expense: 9800,

  },
  {
    name: 'apr',
    income: 2780,
    expense: 3908,

  },
  {
    name: 'may',
    income: 1890,
    expense: 4800,

  },
  {
    name: 'jun',
    income: 2390,
    expense: 3800,

  },
  {
    name: 'jul',
    income: 3490,
    expense: 4300,
    
  },{
    name: 'aug',
    income: 3490,
    expense: 4300,
    
  },{
    name: 'sep',
    income: 3490,
    expense: 4300,
    
  },{
    name: 'oct',
    income: 3490,
    expense: 4300,
    
  },{
    name: 'nov',
    income: 3490,
    expense: 4300,
    
  },
  {
    name: 'dec',
    income: 3490,
    expense: 4300,
    
  },
];

const FinanceCharrt = () => {
  return (
    <div className='bg-white w-full h-full p-4'>
      <div className="flex justify-between items-center mb-2">
              <h1 className="font-semibold text-2xl">student</h1>
              <Image src="/moreDark.png" alt=" " width={20} height={20} />
            </div>
             <LineChart
      style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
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
      <Legend />
      <Line type="monotone"   dataKey="expense" stroke="#c084fc" activeDot={{ r: 8 }} />
      <Line type="monotone"  dataKey="income" stroke="#facc15" />
    </LineChart>
    </div>
  )
}

export default FinanceCharrt
