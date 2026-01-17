import FormModal from "@/components/FormModal";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { role, teachersData } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const columns = [
  {
    header: "Info",
    accessor: "info",
  },
  {
    header: "Teacher ID",
    accessor: "teacherId",
    className: "hidden md:table-cell",
  },
   { header: " Subjects",
    accessor: "subjects",
    className: "hidden md:table-cell",
  },
   { header: " Classes",
    accessor: "classes",
    className: "hidden md:table-cell",
  },
   { header: " Phone",
    accessor: "phone",
    className: "hidden lg:table-cell",
  },
   { header: " Address",
    accessor: "address",
    className: "hidden lg:table-cell",
  },
   { header: " Actions",
    accessor: "action",

  },
];
interface teacher{
  
    id: number,
    teacherId: string,
    name: string,
    email?:string,
    photo:string
    phone: string,
    subjects: string[],
    classes: string[],
    address: string

}
const TeacherListpage = () => {
  const renderRow =(item: teacher)=>(
    <tr key={item.id} className="border-b even:bg-slate-50 border-gray-200 hover:bg-purple-400">
        <td className="flex items-center gap-4 p-2">
      <Image src={item.photo} width={40}height={20} alt="" className="md:hidden xl:block rounded-full
      objcet-cover"/>
      <div className="flex flex-col ">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-400">{item?.email}</p>
      </div>
    </td>
    <td className="md:table-cell hidden">{item.teacherId}</td>
    <td className="md:table-cell hidden">{item.address}</td>
    <td className="md:table-cell hidden">{item.classes.join(',')}</td>
    <td className="md:table-cell hidden">{item.subjects.join(',')}</td>
    <td className="md:table-cell hidden">{item.phone}</td>
   <td>
     <div className="flex items-center gap-4">
      <Link href={`/list/teachers/${item.id}`}><button
      className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-300"
      ><Image src="/view.png" alt=" " width={16} height={16}  /></button>
      </Link>
{role === "admin" && (
  <FormModal table="teacher" type="delete" id={item.id}/>
//  <button
//       className="w-7 h-7 flex items-center justify-center rounded-full bg-purple-400"
//       ><Image src="/delete.png" alt=" " width={16} height={16} />
// </button>
      
  )  }
    </div>
   </td>
    </tr>
  )
  return (
    <div className="rounded-md bg-white p-2  mt-0 m-4 flex-1">
      <div className=" flex items-center justify-between">
        <h1 className="hidden md:block text-lg font-semibold">All teachers</h1>
        <div className="flex flex-col md:flex-row items-center  w-full md:w-auto">
          <TableSearch />
          <div className="flex items-center gap-4 self-end ml-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500">
              <Image src="/filter.png" alt="" width={20} height={20} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500">
              <Image src="/sort.png" alt="" width={20} height={20} />
            </button>
            <FormModal table="teacher" type="create"/>
            {/* <button className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-500">
              <Image src="/plus.png" alt="" width={20} height={20} />
            </button> */}
          </div>
        </div>
      </div>

      {/* {/list*  */}
      <Table columns={columns} renderRow ={renderRow} data={teachersData}/>
      <div className="list"></div>
      {/* pagination */}

      <Pagination />
    </div>
  );
};

export default TeacherListpage;
