import Announcements from "@/components/Announcements";
import AttendenceChart from "@/components/AttendenceChart";
import CountCharts from "@/components/CountCharts";
import EventCalender from "@/components/EventCalender";
import FinanceCharrt from "@/components/FinanceCharrt";
import UserCards from "@/components/UserCards";
import React from "react";

const Page = () => {
  return (
    <div className="flex p-4 gap-4 flex-col md:flex-row">
      {/* left */}
      <div className="w-full lg:w-2/3 flex flex-col gap-8">
        {/* usercards */}
        <div className="flex justify-between gap-4  flex-wrap">
          <UserCards type="student" />
          <UserCards type="Teacher" />
          <UserCards type="Parents" />
          <UserCards type="Admin" />
        </div>
        {/* middlecharts */}
        <div className=" flex gap-4 flex-col lg:flex-row">
          {/* chart1 */}
          <div className=" w-full lg:w-1/3 h-[450px]">
            <CountCharts />
          </div>
          {/* chart2 */}
          <div className="w-full lg:w-2/3 h-[450px]">
            <AttendenceChart />
          </div>
        </div>
        {/* bottom charts */}
        <div className="w-ful h-[500px]">
          <FinanceCharrt/>
        </div>
      </div>
      {/* right */}
      <div className="w-full lg:w-1/3 flex flex-col gap-8">

      <EventCalender/>
      <Announcements/>
      </div>
    </div>
  );
};

export default Page;
