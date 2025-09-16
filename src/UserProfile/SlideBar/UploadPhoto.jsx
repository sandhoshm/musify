import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import { updateProfile } from "firebase/auth";
import {MyGarage} from '../../Context/AuthContext'

const UploadPhoto = () => {
let {authuser}=useContext(MyGarage)

  let [photofile,setPhotoFile]=useState();

  let [photopreview,setPhotoPreview]=useState();

  function handleChangefile(e) {
    let file=e.target.files[0];
    setPhotoFile(file);

    let data=URL.createObjectURL(file);
    setPhotoPreview(data);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    
    let data = new FormData;
    data.append("file",photofile);
    data.append("upload_preset","music_musify");
    data.append("cload_name","dah8dzgdc");

    let response = await fetch("https://api.cloudinary.com/v1_1/dah8dzgdc/image/upload",{
      method:"POST",
      body:data
    })

    let result =await response.json()
    let imageUrl =result.url;

    await updateProfile(authuser,{
      photoURL:imageUrl
    })
    toast.success("upload successfully")
    window.location.assign("/profile/myaccount")

  }
  return (
    <>
      <section className="w-full h-[calc(100vh-70px)] bg-slate-800 flex flex-col items-center ">
        <header>
          <h1 className="mt-8 text-3xl text-purple-300 font-bold tracking-wider">
            Upload Photo
          </h1>
        </header>
        <main>
          <form
            className="w-[400px] bg-slate-900 border-b-2 mt-4 p-5"
            onSubmit={handleSubmit}
          >
            <div className="py-2">
              <label
                htmlFor="file"
                className="text-white font-bold tracking-widest"
              >
                Upload Photo Here!
              </label>

              {photopreview && (
                <img src={photopreview} alt="" className="rounded-full m-auto w-[180px] h-[180px] p-2"/>
              )}
              <input
                id="file"
                type="file"
                className="w-full border rounded border-slate-300 placeholder:text-white focus:outline-0 px-3 py-2 text-white file:px-3 file:py-1 file:bg-slate-500 file:rounded-md"
                name="uploadPhoto"
                onChange={handleChangefile}
              />
            </div>

            <div>
              <button className="w-full bg-purple-600 p-2 mt-2 text-white">
                Upload
              </button>
            </div>
            <div className="text-white flex justify-center gap-2 my-2">
              <NavLink to="/login" className="hover:text-blue-400 underline">
                Back to login
              </NavLink>
            </div>
          </form>
        </main>
      </section>
    </>
  );
};
export default UploadPhoto