// import React from 'react'

// const Navbar = () => {
//   return (
//     <div className='h-12 w-full bg-blue-300 flex justify-between items-center px-10'>
//       <h1>Logo</h1>
//       <div className="btns">
//         <button className='cursor-pointer'>Home</button>
//         <button>ABout</button>
//         <button>service</button>
//       </div>
//     </div>
//   )
// }

// export default Navbar
import React from 'react'
import { useNavigate } from 'react-router-dom'


const Navbar = () => {
    const navigate = useNavigate()


  return (
    <div className='h-12 w-full bg-red-200 flex justify-between px-10 items-center '>
        <h1 className='font-bold text-xl'>Logo</h1>
        <div className="btns flex gap-8">
            <button
            onClick={()=>{
                navigate("/")
            }}
            className='cursor-pointer'>Home</button>
            <button
              onClick={()=>{
                navigate("/about")
            }}
            >About</button>
            <button
              onClick={()=>{
                navigate("/card")
            }}
            >Card</button>
        </div>
    </div>
  )
}

export default Navbar
