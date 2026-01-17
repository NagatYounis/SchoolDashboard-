import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { resultsData, role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const columns = [
  {
    header: "subject name",
    accessor: "name",
  },
  {
    header: "student name",
    accessor: "student",
    className: "hidden md:table-cell",
  },
  {
    header: "score",
    accessor: "score",
    className: "hidden md:table-cell",
  },
  {
    header: "class name",
    accessor: "class",
    className: "hidden md:table-cell",
  },
  {
    header: "teacher",
    accessor: "teacher",
    className: "hidden md:table-cell",
  },

  {
    header: " Date",
    accessor: "date",
    className: "hidden md:table-cell",
  },

  { header: " Actions", accessor: "action", className: "hidden md:table-cell" },
];
interface assign {
  id: number;
  subject: string;
  student: string;
  score: number;
  teacher: string;
  class: string;
  Date: string;
}
const Resultspage = () => {
  const renderRow = (item: assign) => (
    <tr
      key={item.id}
      className="border-b even:bg-slate-50 border-gray-200 hover:bg-purple-400"
    >
      <td className="flex items-center gap-4 p-2">
        <div className="flex flex-col ">
          <h3 className="font-semibold text-teal-700">{item.subject}</h3>
        </div>
      </td>
      <td>
        <p className="text-sm text-gray-400 hidden md:table-cell">
          {item.subject}
        </p>
      </td>
      <td>
        <p className="text-sm text-gray-400 hidden md:table-cell">
          {item.class}
        </p>
      </td>
      <td>
        <p className="text-sm text-gray-400 hidden md:table-cell">
          {item.teacher}
        </p>
      </td>
      <td>
        <p className="text-sm text-gray-400 hidden md:table-cell">
          {item.Date}
        </p>
      </td>

      <td>
        <div className="flex items-center gap-4">
          <Link href={`/list/teachers/${item.id}`}>
            <button className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-300">
              <Image src="/view.png" alt=" " width={16} height={16} />
            </button>
          </Link>
          {role === "admin" && (
            <button className="w-7 h-7 flex items-center justify-center rounded-full bg-purple-400">
              <Image src="/delete.png" alt=" " width={16} height={16} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
  return (
    <div className="rounded-md bg-white p-2  mt-0 m-4 flex-1">
      <div className=" flex items-center justify-between">
        <h1 className="hidden md:block text-lg font-semibold">All students</h1>
        <div className="flex flex-col md:flex-row items-center  w-full md:w-auto">
          <TableSearch />
          <div className="flex items-center gap-4 self-end ml-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500">
              <Image src="/filter.png" alt="" width={20} height={20} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500">
              <Image src="/sort.png" alt="" width={20} height={20} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500">
              <Image src="/plus.png" alt="" width={20} height={20} />
            </button>
          </div>
        </div>
      </div>

      {/* {/list*  */}
      <Table columns={columns} renderRow={renderRow} data={resultsData} />
      <div className="list"></div>
      {/* pagination */}

      <Pagination />
    </div>
  );
};

export default Resultspage;
