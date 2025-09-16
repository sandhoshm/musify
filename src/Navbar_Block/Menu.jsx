import React, { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { MyGarage } from "../Context/AuthContext";
import toast from "react-hot-toast";
import { signOut } from "firebase/auth";
import { _Auth, _DB } from "../Backend/Firebase";
import { doc, onSnapshot } from "firebase/firestore";

const Menu = () => {
  let { authuser } = useContext(MyGarage);

  let { uid } = authuser || "";

  let [profile, setProfile] = useState();

  useEffect(() => {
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
  }, [uid]);
  console.log(profile?.role);

  async function logout() {
    await signOut(_Auth);
    showToast(); // calling the toast function
    setTimeout(() => {
      window.location.assign("/");
    }, 1000); // wait for toast before reload
  }

  function showToast() {
    toast.success("logged out successfully", { delay: 5000 });
  }

  function AuthenticatedUser() {
    return (
      <>
        {profile?.role == "admin" && (
          <>
            <li>
              <NavLink
                to="/admin"
                className="px-4 py-3 rounded-md hover:bg-blue-600 flex gap-2 items-center  "
              >
                <h1>Admin</h1>
              </NavLink>
            </li>
          </>
        )}
        <li>
          <NavLink
            to={"/Profile"}
            className="px-4 py-2 rounded-md hover:bg-blue-600 flex gap-2 items-center"
          >
            <h1>{authuser.displayName}</h1>
            <img
              src={authuser.photoURL}
              className="w-[40px] h-[40px] rounded-full"
            ></img>
          </NavLink>
        </li>

        <li className="flex items-center">
          <button
            onClick={logout}
            className="px-4 py-2 rounded-md hover:bg-blue-600 flex gap-2 items-center"
          >
            Logout
          </button>
        </li>
      </>
    );
  }

  function AnonymousUser() {
    return (
      <>
        <li className="flex items-center">
          <NavLink
            to="/Login"
            className="px-4 py-2 rounded-md hover:bg-blue-600 "
          >
            Login
          </NavLink>
        </li>
        <li className="flex items-center">
          <NavLink
            to="/Register"
            className="px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Register
          </NavLink>
        </li>
      </>
    );
  }

  return (
    <>
      <ul className="flex gap-5 text-[18px]">
        <li className="flex items-center">
          <NavLink to="/" className="px-4 py-2 rounded-md hover:bg-blue-600">
            Home
          </NavLink>
        </li>
        {authuser ? <AuthenticatedUser /> : <AnonymousUser />}
      </ul>
    </>
  );
};

export default Menu;