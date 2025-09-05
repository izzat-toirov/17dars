import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate() // HOF
  return (
    <div>
      <button onClick={()=> navigate("/")}>Go Home</button>
      <button onClick={()=> navigate(-1)} className='m-5'>Go Back</button>


      <div className="bg-slate-950 text-white pt-4 min-h-screen">
      <div className="container mx-auto ">
        <h2 className="text-2xl font-bold my-4">Create content</h2>
        <form  action="" className="flex gap-4">
          <input 
            type="text"
            className="border border-gray-700 py-2 px-4  rounded-xl"
            placeholder="title"
          />
          <input 
            type="text"
            className="border border-gray-700 py-2 px-4  rounded-xl"
            placeholder="desciption"
          />
          <button className="border border-gray-700 py-2 px-4  rounded-xl">
            Submit
          </button>
        </form>


        </div>
      </div>
    </div>
  )
}

export default Login