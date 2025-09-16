import React, { useContext, useEffect, useState } from "react";
import { LuUserRoundX } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";

import { MyGarage } from "../../Context/AuthContext";
import { _DB } from "../../Backend/Firebase";

const MyAccount = () => {
  let { authuser } = useContext(MyGarage);

  let { uid } = authuser || "";

  let [profile, setProfile] = useState();
  
  useEffect(()=>{//return one time 
    function fetchdata() {
      if (authuser?.uid) {
        let user_profile_collection = doc(_DB, "user_profile", uid);
        onSnapshot(user_profile_collection, (userInfo) => {
          if (userInfo.exists()) {
            setProfile(userInfo.data());
          } else {
            console.log("userInfo not found");
            setProfile(null);
          }
        });
      } else {
        console.log("userId not found");
      }
    }
    fetchdata();
  },[])
  console.log(profile)
  return (
    <section className="h-full w-full flex flex-col items-center  text-white bg-slate-800 ">
      <header className="w-[60%] h-40 bg-slate-900 relative mt-8 ">
        <div>
          <div className="flex justify-center">
            <img
              src={authuser?.photoURL}
              alt=""
              className="w-[130px] h-[130px] rounded-full absolute top-[-25px]"
            />
            <div className="text-white mt-[110px] font-bold leading-4 text-center">
              <h1>{authuser?.displayName}</h1>
              <br />
              <h1>{authuser?.email}</h1>
            </div>
          </div>
        </div>
      </header>
      <main className="w-[60%] bg-slate-950">
        {profile ? (
          <>
           <section className="w-full p-5">
            <div className="flex gap-10 py-2">
              <div className="flex bg-slate-500 w-[50%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">FullName:</h1>
                </span>
                <span>
                  <span>{profile?.firstname} </span>
                  <span>{profile?.lastname}</span>
                </span>
              </div>
              <div className="flex bg-slate-500 w-[50%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">DOB:</h1>
                </span>
                <span>
                  <span>{profile?.dob} </span>
                </span>
              </div>
            </div>
            <div className="flex gap-10 py-2">
              <div className="flex bg-slate-500 w-[50%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Gender:</h1>
                </span>
                <span>
                  <span>{profile?.gender} </span>
                </span>
              </div>
              <div className="flex bg-slate-500 w-[50%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Age:</h1>
                </span>
                <span>
                  <span>{profile?.age} </span>
                </span>
              </div>
            </div>
            <div className="flex gap-10 py-2">
              <div className="flex bg-slate-500 w-[100%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Address:</h1>
                </span>
                <span>
                  <span>{profile?.address} </span>
                </span>
              </div>
            </div>
            <div className="flex gap-10 py-2">
              <div className="flex bg-slate-500 w-[33.3%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Language:</h1>
                </span>
                <span>
                  <span>{profile?.language} </span>
                </span>
              </div>
              <div className="flex bg-slate-500 w-[33.3%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">State:</h1>
                </span>
                <span>
                  <span>{profile?.state} </span>
                </span>
              </div>
              <div className="flex bg-slate-500 w-[33.3%] px-3 py-3 rounded-md gap-2 items-center">
                <span>
                  <h1 className="font-bold text-xl">Phone No:</h1>
                </span>
                <span>
                  <span>{profile?.phoneno} </span>
                </span>
              </div>
            </div>
           </section>
          </>
        ) : (
          <>
            <div className="flex items-center flex-col p-5">
              <h2 className="text-3xl">User Information Not Updated</h2>
              <div className="text-red-600 text-[200px] font-thin">
                <LuUserRoundX />
              </div>
              <NavLink to="/profile/addprofile">
                <button className="px-4 py2- mt-4 bg-green-400 rounded-md">
                  Add Data
                </button>
              </NavLink>
            </div>
          </>
        )}
      </main>
    </section>
  );
};

export default MyAccount;