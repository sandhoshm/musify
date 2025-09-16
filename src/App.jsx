import React from 'react'

import { RouterProvider } from 'react-router-dom'
import { MyMap } from './Roter/Map'
import AuthContext from './Context/AuthContext'



const App = () => {
  return (
   <>
   <AuthContext>
   <RouterProvider router={MyMap}/>
   </AuthContext>
   </>
  )
}

export default App
