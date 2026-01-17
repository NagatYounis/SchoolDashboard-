import Image from 'next/image'
import React from 'react'

const UserCards = ({type}: {type: string}) => {
  return (
    <div className='rounded-2xl odd:bg-purple-400  even:bg-yellow-200 p-4 flex-1'>
    <div className='flex justify-between items-center'>
        <span className='text-10px bg-white py-1 rounded-full px-2 text-green-600'>202/25</span>
       <Image src="/more.png" alt='' width={20} height={20}/>

    </div>

    <h1 className='text-2xl font-semibold my-4'>1,324</h1>
    <h2 className='text-gray-500 capitalize text-sm '>{type}</h2>
    </div>
  )
}

export default UserCards
