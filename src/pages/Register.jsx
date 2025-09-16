import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { _Auth } from "../Backend/Firebase";
import toast from "react-hot-toast";
import {  NavLink, useNavigate } from "react-router-dom";
const Register = () => {
  let navi=useNavigate();

  let [data, setdata] = useState({
    username: "",
    useremail: "",
    password: "",
    cpass: "",
  });
  function handleChange(e) {
    setdata({ ...data, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    // setdata({username:"",
    //   useremail:"",
    //   password:"",
    //   cpass:""})
    try {
      if (password == cpass) {
        let userdata = await createUserWithEmailAndPassword(
          _Auth,
          useremail,
          password
        );

        sendEmailVerification(userdata.user);
        console.log(userdata.user);
        toast.success("Verification has been sent to your "+userdata.user.email);

        updateProfile(userdata.user,{
          displayName:username,
          photoURL:"https://tse2.mm.bing.net/th?id=OIP.TJnee9m8snDXdz-0UjFC6gHaHa&pid=Api&P=0&h=180"
        })

        navi("/Login")
      } else {
        toast.error("Incorrect Password");
      }
    } catch (err) {
      toast.error("ERROR"+err.code);
    }
  }
  let { username, useremail, password, cpass } = data;
  let [eye1, seteye1] = useState(false);
  let [eye2, seteye2] = useState(false);
  return (
    <section className="flex flex-col items-center h-[calc(100vh-70px)] bg-slate-800">
      <header className=" mt-10">
        <h1 className="tracking-widest text-3xl font-bold text-purple-300">
          Register
        </h1>
      </header>
      <main className=" bg-slate-900 w-[400px] mt-3 pt-2">
        <form className="p-4" onSubmit={handleSubmit}>
          <div className="py-2">
            <label
              htmlFor="name"
              className="text-white  font-bold tracking-widest"
            >
              Username:
            </label>
            <input
              type="text"
              placeholder="Enter Your Username"
              id="name"
              name="username"
              value={username}
              onChange={handleChange}
              className="border-1 border-white outline-0 w-full p-2 rounded-md placeholder:text-white  text-white"
            />
          </div>
          <div className="py-2">
            <label
              htmlFor="email"
              className="text-white  font-bold tracking-widest"
            >
              Email:
            </label>
            <input
              type="email"
              placeholder="Enter Your Email"
              id="email"
              className="border-1 border-white outline-0 w-full p-2 rounded-md placeholder:text-white text-white"
              name="useremail"
              value={useremail}
              onChange={handleChange}
            />
          </div>
          <div className="py-2 relative">
            <label
              htmlFor="pass"
              className="text-white  font-bold tracking-widest"
            >
              Password:
            </label>
            <input
              type={eye1 ? "text" : "password"}
              placeholder="Enter Your Password"
              id="pass"
              className="border-1 border-white outline-0 w-full p-2 rounded-md placeholder:text-white text-white"
              name="password"
              value={password}
              onChange={handleChange}
            />
            <div
              className="absolute top-11 right-5"
              onClick={() => seteye1(!eye1)}
            >
              {eye1 ? (
                <FaEye className="text-white" />
              ) : (
                <FaEyeSlash className="text-white" />
              )}
            </div>
          </div>
          <div className="py-2 relative">
            <label
              htmlFor="confpass"
              className="text-white  font-bold tracking-widest"
            >
              Confirm Password:
            </label>
            <input
              type={eye2 ? "text" : "password"}
              placeholder="Enter Your Password again"
              id="confpass"
              className="border-1 border-white outline-0 w-full p-2 rounded-md placeholder:text-white text-white"
              name="cpass"
              value={cpass}
              onChange={handleChange}
            />
            <div
              className="absolute top-11 right-5"
              onClick={() => seteye2(!eye2)}
            >
              {eye2 ? (
                <FaEye className="text-white" />
              ) : (
                <FaEyeSlash className="text-white" />
              )}
            </div>
          </div>
          <div className="flex text-white gap-2 justify-between my-3">
            <h1 >Already Have an Account?</h1>
            <NavLink to="/login" className=" hover:text-blue-500 underline ">Login</NavLink>
          </div>
          <div>
            <button className=" w-full text-center bg-purple-600 hover:bg-purple-700 text-white rounded-md p-2 mt-2">
              Register
            </button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default Register;