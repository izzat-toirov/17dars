import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {useLocation, useNavigate, useParams } from 'react-router-dom'

const ProductDeteail = () => {
    
  const navigate = useNavigate()

    const {id} = useParams()  
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() =>{

      const fetchData = async () =>{
        try {
          const response = await axios.get(`https://dummyjson.com/recipes/${id}`)
          setData(response?.data)
          } catch (error) {
          setError(err)
        }finally{
          setLoading(false)
        }
      }
      fetchData()
      }, [])
      
// return (
//   <div className="container mx-auto p-8">

//     <h2 onClick={()=> navigate(-1)} className=" bg-gray-300 text-[20px] font-bold text-center mb-6 w-40 justify-center rounded-[7px] hover:bg-gray-200">⬅️ Go back</h2>

//     <div className="grid grid-cols-2 gap-8 bg-gray-300 rounded-2xl p-6">
//       <div className="flex justify-center">
//         <img className="rounded-[10px] w-full max-w-md" src={data?.image} alt=""/>
//       </div>

//       <div className="space-y-4">  {/* organim kk bolgan joy*/}
//         <h2 className="text-3xl font-bold text-gray-800">{data?.name}</h2>
//         <div className="flex flex-wrap gap-2">
//           {data?.tags?.map((tag, inx) => (
//             <span key={inx} className="bg-slate-100 text-slate-700 px-[12px] py-[4px] rounded-full">#{tag}</span>
//           ))}
//         </div>

//         <div className="grid gap-3 text-gray-700">
//           <p><span className="font-semibold">Cuisine:</span> {data?.cuisine}</p>
//           <p><span className="font-semibold">difficulty:</span> {data?.difficulty}</p>
//           <p><span className="font-semibold">prep Time Minutes:</span> {data?.prepTimeMinutes}</p>
//           <p><span className="font-semibold">cook Time Minutes:</span> {data?.cookTimeMinutes}</p>
//           <p><span className="font-semibold">Servings:</span> {data?.servings}</p>
//           <p><span className="font-semibold">calories Per Serving:</span> {data?.caloriesPerServing}</p>
//         </div>

//         <div className="flex items-center gap-2">
//           <span>raiting: {data?.rating}</span>
//         </div>
//       </div>
//     </div>
//   </div>
// )
return (
  <div className="container mx-auto p-8">

    {/* Back button */}
    <h2
      onClick={() => navigate(-1)}
      className="bg-gray-300 text-[20px] font-bold text-center mb-6 w-40 justify-center rounded-[7px] hover:bg-gray-200 cursor-pointer"
    >
      Goback
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-200 rounded-2xl p-6">
  
      <div className="flex justify-center">
        <img
          className="rounded-[10px] w-full max-w-md"
          src={data?.image}
          alt={data?.name}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">{data?.name}</h2>

        <div className="flex flex-wrap gap-2">
          {data?.tags?.map((tag, inx) => (
            <span
              key={inx}
              className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="grid gap-2 text-gray-700">
          <p><span className="font-semibold">Cuisine:</span> {data?.cuisine}</p>
          <p><span className="font-semibold">Difficulty:</span> {data?.difficulty}</p>
          <p><span className="font-semibold">Prep Time:</span> {data?.prepTimeMinutes} min</p>
          <p><span className="font-semibold">Cook Time:</span> {data?.cookTimeMinutes} min</p>
          <p><span className="font-semibold">Servings:</span> {data?.servings}</p>
          <p><span className="font-semibold">Calories:</span> {data?.caloriesPerServing}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">Rating:</span> {data?.rating}
        </div>
      </div>
    </div>
  </div>
)


}

export default ProductDeteail