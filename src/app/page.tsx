
import Link from 'next/link';

const Homepage = () => {
  return (
  <div className ="bg-blue-400  p-5 w-full h-screen">
 <div>
  <h1 className="text-white text-2xl font-bold">welcome to our schoole</h1>

   </div>
    <div className=' w-full  flex justify-between items-center p-32 gap-45'>
   <Link className="text-white" href="/admin"> Admin Dashboard</Link>
   <Link className="text-white" href="/parents"> parent Dashboard</Link>
         <Link className="text-white" href="/student"> Student Dashboard</Link>

      <Link className="text-white" href="/teacher"> Teacher Dashboard</Link>
    </div>
    </div>
  )
}

export default Homepage