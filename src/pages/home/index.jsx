import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [data, setData] = useState(null)
  const navigate = useNavigate()

  useEffect(() =>{
    axios.get("https://dummyjson.com/recipes")
        .then(res => setData(res.data))
      }, [])

      return (
        <div>
          <h2 className="text-2xl font-bold text-center py-5">Home</h2>
          
          <div className="container mx-auto grid grid-cols-4 gap-6">
            {
              data?.recipes?.map((food) =>(
                <div key={food.id} className="bg-green-100 rounded-xl p-4"onClick={() => navigate(`/product/${food.id}`)}>
                  <img src={food.image} alt="" className="w-full h-48 object-cover rounded-lg mb-3"/>
                  <h3 className="text-lg font-semibold text-gray-800">{food.name}</h3>
                </div>
              ))
            }
          </div>
        </div>
  )
}

export default Home
