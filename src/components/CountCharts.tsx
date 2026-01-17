"use client";
import Image from "next/image";
import React from "react";

import { RadialBarChart, RadialBar, Legend } from "recharts";

// #region Sample data
const data = [
  {
    name: "total",
    count: 106,
    fill: "white",
  },
  {
    name: "Girls",
    count: 50,
    fill: "#c084fc",
  },
  {
    name: "Boyes",
    count: 50,
    fill: "#facc15",
  },
];

// #endregion
const style = {
  top: "50%",
  right: 0,
  transform: "translate(0, -50%)",
  lineHeight: "24px",
};

const CountCharts = () => {
  return (
    <div className="bg-white rounded-xl w-full h-full p-4 ">
      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-2xl">student</h1>
        <Image src="/moreDark.png" alt=" " width={20} height={20} />
      </div>
      <div className="retative w-full  ">
          
        <RadialBarChart
          style={{
            width: "100%",
            maxWidth: "700px",
            maxHeight: "80vh",
            aspectRatio: 1.618,
          }}
          responsive
          cx="50%"
          barSize={32}
          data={data}
        >
          <RadialBar
            // label={{ position: "insideStart", fill: "#fff" }}
          background
        dataKey="count"
          />
           {/* <Legend
            iconSize={10}
            layout="vertical"
            verticalAlign="middle"
            wrapperStyle={style}
          />  */}
        </RadialBarChart>
     
      </div>
      {/* bottom */}
      <div className="flex justify-center gap-16 pt-2">
        <div className="flex flex-col gap-1">
          <div className="w-5 h-5 bg-purple-400 rounded-full"></div>
          <h1>1.234</h1>
          <h2>Boys (55%)</h2>
        </div>
        <div className="flex flex-col gap-1">
          <div className="w-5 h-5 bg-yellow-200 rounded-full"></div>
          <h1>1.234</h1>
          <h2>Boys (55%)</h2>
        </div>
      </div>
    </div>
  );
};

export default CountCharts;
