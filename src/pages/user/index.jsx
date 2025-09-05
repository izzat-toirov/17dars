import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const User = () => {
  const [data, setData] = useState(null)
  const navigate = useNavigate()

  useEffect(() =>{
    axios.get("https://dummyjson.com/users")
      .then(res => setData(res.data))
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold text-center py-5">USER</h2>
      
      <div className="container mx-auto grid grid-cols-4 gap-6">
        { 
          data?.users?.map((user) => (
            <div 
              key={user.id} 
              className="bg-[#ddd] rounded-xl p-4 cursor-pointer flex gap-2"
              onClick={() => navigate(`/userdetil/${user.id}`)}
            >
              <img src={user.image} alt="" className="w-full h-48 object-cover rounded-lg mb-3"/>
              <h3 className="text-lg font-semibold text-gray-800">
                {user.firstName} {user.lastName}
              </h3>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default User
