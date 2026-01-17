"use client"
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; 

const schema = z.object({
useraname: z.string().min(3, {message: "required must be three"}).max(20, "username must be at least 20 letter "),
email: z.string().email({message: "Invalid email address"}),
password: z.string().min(20 , {message :" pass must be atleast 8 characters"}),
firstName : z.string().min(1 ,{message: "required firstname"}),
lastName : z.string().min(1 ,{message: "required lastName"}),
PhoneNumber : z.string().min(1 ,{message: "required phone"}),
address : z.string().min(1 ,{message: "required address"}),
birthday : z.date({message: "requird birthdaye"}),
sex: z.enum(["male" , "female"] , {message: "sex is required"}),
img: z.instanceof(File,{message:"Image is required"})
})
type Inputs = z.infer<typeof schema>;

const TeacherForm = ({type , data}:{type: "create" | "update" , data?: any}) => {
      const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
  resolver: zodResolver(schema)
  });
  const onsubmit = handleSubmit(data=>{
console.log(data)

  })
  
    return (
        
  <form className=" flex flex-col gap-7 w-44" onSubmit={onsubmit}>
    <h1 className='text-xl font-semibold'>create new teacher</h1>
    <span className="text-xs text-gray-300">Authentication Information</span>
    <div className="flex flex-col gap-2" >
    <label className='text-xs text-gray-400'> username</label>
    <input type='text' {...register("useraname")} className='ring-[1.5px] ring-gray-300 rounded-md text-sm' />

<p>              {errors.useraname?.message && <p className='text-xs text-red-500'>{errors.useraname?.message.toString()}</p>}
</p>
     


    </div>


        <span className="text-xs text-gray-300">Presonal Information</span>
<button className='bg-blue-400 text-black rounded-md p-2'>{ type === "create" ? "crate" : "update"}</button>
  </form>
  )
}

export default TeacherForm
