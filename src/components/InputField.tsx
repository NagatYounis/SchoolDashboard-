import React from 'react'
import { FieldError } from 'react-hook-form';

type inputFieldprops ={
    label : string;
    type? : string;
 register :any;
 name : string;
 defaultValue? : string;
 error? :FieldError;
 inputprops: React.InputHTMLAttributes<HTMLInputElement>;
}
const InputField = ({
    label, type = "text" , register , name , defaultValue, error , inputprops,

} : inputFieldprops) => {
  return (
    <div className='flex flex-col gap-2 w-full md:w-1/4'>
         <label className='text-xs text-gray-400'> {label}</label>
    <input type={type} {...register({name})} className='ring-[1.5px] ring-gray-300 rounded-md text-sm' 
    
        {  ...inputprops}
        defaultValue={defaultValue}
    />      
     {error?.message && <p>{error.message.toString()}</p>}
    </div>
  )
}

export default InputField
