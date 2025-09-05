import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {useNavigate, useParams } from 'react-router-dom'

const Userdeteil = () => {
  const navigate = useNavigate()
  const {id} = useParams()  
  const [data, setData] = useState(null)

  useEffect(() =>{
    const fetchData = async () =>{
      try {
        const response = await axios.get(`https://dummyjson.com/users/${id}`)
        setData(response?.data)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])
      
  return (
    <div className="container mx-auto p-8">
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
              alt=""
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              {data?.firstName} {data?.lastName}
            </h2>
  
            <div className="grid gap-2 text-gray-700">
              <p><span className="font-semibold">Age:</span> {data?.age}</p>
              <p><span className="font-semibold">Gender:</span> {data?.gender}</p>
              <p><span className="font-semibold">Email:</span> {data?.email}</p>
              <p><span className="font-semibold">Phone:</span> {data?.phone}</p>
              <p><span className="font-semibold">Username:</span> {data?.username}</p>
              <p><span className="font-semibold">Birth Date:</span> {data?.birthDate}</p>
              <p><span className="font-semibold">Blood Group:</span> {data?.bloodGroup}</p>
              <p><span className="font-semibold">Height:</span> {data?.height} cm</p>
              <p><span className="font-semibold">Role:</span> {data?.role}</p>
            </div>
          </div>
        </div>
    </div>
  )
  
}

export default Userdeteil
