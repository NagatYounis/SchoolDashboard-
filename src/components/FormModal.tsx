"use client"

import Image from "next/image";
import { useState } from "react";
import TeacherForm from "./forms/TeacherForm";

const FormModal = ({table , type , data , id} :{
table:"teacher" | "student" | "admin" | "parent" |
 "subject" |"class" | "lesson" |"exam" |"assignment" 
 | "result" |"attendance" | "event" | "announcement" ;
 type: "create" | "delete" | "update";
 data?: any;
id?:number;

}

) => {
    const [open , setopen] = useState(false);

const size = type === "create" ? "w-4 h-8" : "w-4 h-7";
const bgcolor = type === "create" ? "bg-yellow-300" : type === "update" ? "bg-blue-300" : "bg-purple-300"
const Form = ()=>{
    return type === "delete" && id ? <form className="flex flex-col gap-4" action="">
<span> all data will be deleted  are you sure want to delete {table}</span>
   <button className="bg-red-700 text-white rounded-md border-none py-2 px-4 w-max self-center" >delete</button>
   
    </form> :
    (
<TeacherForm type="create"/>    )
}
  return (
  <>
   <button className={`${size} flex items-center justify-center rounded-full w-6  ${bgcolor}`} onClick={()=>setopen(true)}>
    <Image  src={`/${type}.png`} alt="" width={16} height={16}/>
   </button>
   {open && (
    <div className="w-screen h-screen absolute top-0 left-0 z-50 flex flex-col justify-center items-center bg-black bg-opacity-65 overflow-hidden"> 
     <div className="bg-white p-4   rounded-md relative w-[90%] md:w-[60%] lg:w-[40%]">
        
<Form/>
<div className="absolute top-4 right-4 cursor-pointer overflow-hidden" onClick={()=>setopen(false)}>
     <Image src="/close.png" alt="" width={14} height={14}/>

    </div>  
</div>

    
    </div>
   )
    }
   </>
  )
}

export default FormModal;
