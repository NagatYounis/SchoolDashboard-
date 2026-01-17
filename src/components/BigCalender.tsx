'use client'

import { Calendar, momentLocalizer, View, Views } from 'react-big-calendar'
import moment from 'moment'
import { calendarEvents } from '@/lib/data';
import "react-big-calendar/lib/css/react-big-calendar.css"
import { useState } from 'react';
const localizer = momentLocalizer(moment)

const BigCalender = () => {
     const [view ,setview] = useState<View>(Views.WORK_WEEK)

 const handleChandeView =(selectedview: View)=>{
  setview(selectedview)
 }
     return (

    <Calendar
      localizer={localizer}
      events={calendarEvents}
      startAccessor="start"
      endAccessor="end"
      views={[ "work_week" , "day"]}
      view={view}
      style={{ height: "98%" }}
      onView={handleChandeView}
       defaultDate={new Date(2024, 7, 12,8,0,0)}  
min={new Date(2024,7,12,8,0,0)}
max={new Date(2024,1,0,17,0,0)}
    />
 
) 
}
export default BigCalender;
