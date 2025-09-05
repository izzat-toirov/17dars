import React from 'react'
import { Route, Routes,  } from 'react-router-dom'
import Home from "./home"
import Login from "./login"
import MainLayout from './layout'
import ProductDeteail from './productDtail'
import User from './user'
import Userdeteil from './UserDtail'

const AppRouter = () => {
  return (
    <React.Fragment>
        <Routes>
            <Route path='/' element={<MainLayout/>}>
              <Route path='/' element={<Home/>}/>
              <Route path='/user' element={<User/>}/> 
              <Route path='/userdetil/:id' element={<Userdeteil/>}/> 
              <Route path='/product/:id' element={<ProductDeteail/>}/>
              <Route path='*' element={<div>404</div>}/>
            </Route>
            
            <Route path='/login' element={<Login/>}/>
        </Routes>
    </React.Fragment>
  )
}

export default AppRouter