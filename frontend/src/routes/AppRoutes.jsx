import React from 'react'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'

import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import FoodPatnerLogin from '../pages/FoodPatnerLogin'
import FoodPatnerRegister from '../pages/FoodPatnerRegister'
import CreateFood from '../foodPatner/CreateFood'
import Home from '../general/Home'
import Profile from '../foodPatner/Profile'
import Saved from '../general/Saved' // added missing import


function AppRoutes() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/user/login' element={ <UserLogin />}/>
          <Route path='/user/register' element={ <UserRegister />}/>
          <Route path='/foodPatner/login' element={ <FoodPatnerLogin />}/>
          <Route path='/foodPatner/register' element={ <FoodPatnerRegister />}/>


        <Route path='/' element={ <Home />}/>
        <Route path='/createFood' element={<CreateFood />}/>
        <Route path='/foodPatner/:id' element={<Profile />}/>
          <Route path='/profile' element={<Profile />}/>
          <Route path='/saved' element={<Saved />}/>
        
        </Routes>
      </Router>
    </div>
  )
}

export default AppRoutes
