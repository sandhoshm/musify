import React, {  createContext, useState } from 'react'
import { _Auth } from '../Backend/Firebase';
import toast from 'react-hot-toast'
import { onAuthStateChanged } from 'firebase/auth';

export let MyGarage = createContext();

let AuthContext = ({children}) => {
    let [authuser, setAuthUser] = useState(null)

    onAuthStateChanged(_Auth,(userinfo) => {
        if (userinfo.emailVerified === true) {
          setAuthUser(userinfo)
        } else {
          setAuthUser(null)
        }
      })

    async function logout() {
      await signOut(_Auth)
      setAuthUser(null)
      toast.success('Logged out Successfully')
    }
  return (
    <MyGarage.Provider value={{authuser,logout}}>
     {children}
    </MyGarage.Provider>
  )
}

export default AuthContext