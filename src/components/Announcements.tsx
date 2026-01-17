import React from 'react'

const Announcements = () => {
  return (
    <div className='bg-white p-4 rounded-md text-yellow-400'>
      <div className="flex justify-between items-center">
    <h1 className='font-semibold text-2xl '>Announcements</h1>
<span className='text-xs text-gray-400'>View More</span>      </div>
<div>
    <div className="flex flex-col justify-center gap-4 mt-4">
<div className="bg-blue-100 rounded-md p-4">
    <div className="flex items-center justify-between">
        <h2>Lorem ipsum dolor sit</h2>
 <span className='text-xs text-gray-400 bg-white px-1 py-1 rounded '>2025-01-01</span>
    </div>
    <p className='text-sm text-gray-400 mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi veniam ex possimus natus quam.</p>
</div>
<div className="bg-purple-100 rounded-md p-4">
    <div className="flex items-center justify-between">
        <h2>Lorem ipsum dolor sit</h2>
 <span className='text-xs text-gray-400 bg-white px-1 py-1 rounded '>2025-01-01</span>
    </div>
        <p className='text-sm text-gray-400 mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi veniam ex possimus natus quam.</p>

</div>
<div className="bg-blue-100 rounded-md p-4">
    <div className="flex items-center justify-between">
        <h2>Lorem ipsum dolor sit</h2>
 <span className='text-xs text-gray-400 bg-white px-1 py-1 rounded '>2025-01-01</span>
    </div>
        <p className='text-sm text-gray-400 mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi veniam ex possimus natus quam.</p>

</div>
    </div>
</div>
    </div>
  )
}

export default Announcements
