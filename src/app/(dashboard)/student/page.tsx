import Announcements from '@/components/Announcements'
import BigCalender from '@/components/BigCalender'
import EventCalender from '@/components/EventCalender'
import React from 'react'

const Page = () => {
  return (
    <div className="flex p-4 gap-4 flex-col md:flex-row">
      {/* left */}

<div className="w-full xl:w-2/3 flex flex-col gap-8">
<div className="h-full bg-white p-4 rounded">
  <h1 className="text-xl font-semibold">
    Scedual (4A)
  </h1>
  <BigCalender/>
</div>
</div>
      {/* left */}

      <div className="w-full lg:w-1/3 flex flex-col gap-8">

      <EventCalender/>
      <Announcements/>
      </div>
    </div>
  )
}

export default Page
