import Announcements from "@/components/Announcements";
import BigCalender from "@/components/BigCalender";
import Preformance from "@/components/Preformance";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SingleTeacherpage = () => {
  return (
    <div className="flex-1 p-4 flex flex-col gap-4 xl:flex-row">
      {/* left */}
      <div className="w-full xl:w-2/3">
        {/* top */}
        <div className="flex  flex-col lg:flex-row gap-4">
          {/* card info */}
          <div className="bg-purple-200 py-6 rounded-md flex  gap-4 px-4">
            <div className="w-1/3">
              <Image
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=mperess&cs=tinysrgb&w-1200"
                alt=""
                width={144}
                height={144}
                className="w-36 h-36 rounded-full object-cover"
              />
            </div>
            <div className="w-2/3  flex flex-col justify-between gap-4">
              <h1 className="text-xl font-semibold">toni kadt</h1>
              {/* <FormModal table="teacher" type="update" data={ {id: 1 , username:"toni kadt "}}/> */}
              <p className="text-sm text-gray-500">
               Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt, dignissimos? Consequatur corporis suscipit libero?
              </p>
              <div className="flex flex-wrap justify-between gap-2">
                <div className="w-full md:w-1/3 flex  lg:w-full xl:w-1/3  items-center gap-2">
                  <Image src="/blood.png" alt="" width={14} height={14} />
                  <span>A</span>
                </div>
                <div className="w-full md:w-1/3 lg:w-full xl:w-1/3  flex items-center gap-2">
                  <Image src="/date.png" alt="" width={14} height={14} />
                  <span>july 2025</span>
                </div>
                <div className="w-full md:w-1/3  lg:w-full xl:w-1/3 flex items-center gap-2">
                  <Image src="/mail.png" alt="" width={14} height={14} />
                  <span>tony@hotmial.cm</span>
                </div>
                <div className="w-full md:w-1/3  lg:w-full xl:w-1/3 flex items-center gap-2">
                  <Image src="/phone.png" alt="" width={14} height={14} />
                  <span> +235-21</span>
                </div>
              </div>
            </div>
          </div>
          {/* smal card */}
          <div className="flex-1 flex gap-4 justify-between flex-wrap">
            {/* cards */}
            <div className=" w-full rounded-md flex p-4 gap-4 bg-white md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
              <Image
                src="/singleAttendance.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <h4>90%</h4>
              <span>Attendance</span>
            </div>
            <div className=" w-full rounded-md flex p-4 gap-4 bg-white md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
              <Image
                src="/singleLesson.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <h1>6</h1>
              <span>Lessones</span>
            </div>
            <div className=" w-full rounded-md flex p-4 gap-4 bg-white md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
              <Image
                src="/singleClass.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <h1>6</h1>
              <span>Classes</span>
            </div>
            <div className=" w-full rounded-md flex p-4 gap-4 bg-white md:w-[48%] xl:w-[45%] 2xl:w-[48%]">
              <Image
                src="/singleBranch.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <h1>2</h1>
              <span>Branches</span>
            </div>
          </div>
        </div>
        {/* bottom */}
        <div className=" mt-4 rounded-md p-4 h-[800px]">
          <h1>Teachers  Schedual</h1>
          <BigCalender/>
        </div>
      </div>
      {/* right */}
      <div className="w-full xl:w-1/3 flex flex-col gap-4" >
      <div className="bg-white p-4 rounded-md">
        <h1 className="font-semibold tet-xl">
          Shortcuts
        </h1>
        <div className="flex flex-wrap gap-4 mt-4 text-xs">
          <Link className="bg-purple-300 rounded-md "  href="/">Teachers Lessones </Link>
          <Link className="bg-yellow-300 rounded-md " href="/">Classes</Link>
          <Link className="bg-blue-300 rounded-md " href="/">Students</Link>
          <Link className="bg-purple-300 rounded-md " href="/">Exames </Link>
          <Link className="bg-pink-300 rounded-md " href="/">Assignments</Link>
        </div>
      </div>
      <Preformance/>
      <Announcements/>
      </div>
    </div>
  );
};

export default SingleTeacherpage;
