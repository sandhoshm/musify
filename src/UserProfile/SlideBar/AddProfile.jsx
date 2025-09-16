import React, { useContext, useState } from "react";
import { MyGarage } from "../../Context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { _DB } from "../../Backend/Firebase";

const Addprofile = () => {
  let { authuser } = useContext(MyGarage);
  let { uid, email, photoURL, displayName } = authuser || "";

  let [data, setData] = useState({
    firstname: "",
    lastname: "",
    dob: "",
    gender: "",
    age: "",
    address: "",
    language: "",
    state: "",
    phoneno: "",
    role: "user",
  });
  let {
    firstname,
    lastname,
    dob,
    gender,
    age,
    address,
    language,
    state,
    phoneno,
    role,
  } = data;

  let obj = {
    firstname,
    lastname,
    dob,
    gender,
    age,
    address,
    language,
    state,
    phoneno,
    role,
  };

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function hansub(e) {
    e.preventDefault();
    console.log(data);

    let user_profile_collection = doc(_DB, "user_profile", uid);

    setDoc(user_profile_collection, {
      email,
      displayName,
      photoURL,
      uid,
      ...obj,
      role
    });
  }
  return (
    <>
      <section className="w-full h-[calc(100vh-70px)] bg-slate-800 flex flex-col items-center ">
        <header>
          <h1 className="mt-8 text-3xl text-purple-300 font-bold tracking-wider">
            Add Profile
          </h1>
        </header>
        <main>
          <form
            className="w-[600px] bg-slate-900 border-b-2 mt-4 p-5"
            onSubmit={hansub}
            onChange={handleChange}
          >
            <div className="py-2 flex justify-between gap-2">
              <div>
                <label
                  htmlFor="firstname"
                  className="text-white font-bold tracking-widest"
                >
                  Firstname:
                </label>
                <input
                  id="firstname"
                  type="text"
                  className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                  placeholder="Enter your firstname"
                  name="firstname"
                  onChange={handleChange}
                  value={firstname}
                />
              </div>
              <div>
                <label
                  htmlFor="lastname"
                  className="text-white font-bold tracking-widest"
                >
                  Lastname:
                </label>
                <input
                  id="lastname"
                  type="text"
                  className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                  placeholder="Enter your lastname"
                  name="lastname"
                  onChange={handleChange}
                  value={lastname}
                />
              </div>
              <div>
                <label
                  htmlFor="dob"
                  className="text-white font-bold tracking-widest"
                >
                  DOB:
                </label>
                <input
                  id="dob"
                  type="date"
                  className="focus:outline-0 w-full border-1 border-white rounded-md text-white p-2 "
                  name="dob"
                  onChange={handleChange}
                  value={dob}
                />
              </div>
            </div>
            <div
              className="py-2 flex justify-center gap-2"
              onChange={handleChange}
            >
              <div>
                <label
                  name="gender"
                  value={gender}
                  className="text-white font-bold tracking-widest"
                >
                  Gender:
                </label>
                <br />
                <input type="radio" name="gender" value="Male" />
                <label className="text-white font-bold tracking-widest">
                  Male
                </label>
                <input type="radio" name="gender" value="Female" />
                <label className="text-white font-bold tracking-widest">
                  Female
                </label>
                <input type="radio" name="gender" value="Others" />
                <label className="text-white font-bold tracking-widest">
                  Others
                </label>
              </div>
              <div>
                <label
                  htmlFor="age"
                  className="text-white font-bold tracking-widest"
                >
                  Age:
                </label>
                <input
                  id="age"
                  type="number"
                  className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                  placeholder="Enter your age"
                  name="age"
                  onChange={handleChange}
                  value={age}
                />
              </div>
            </div>
            <div className="py-2">
              <label
                htmlFor="address"
                className="text-white font-bold tracking-widest"
              >
                Address:
              </label>
              <input
                id="address"
                type="text"
                className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                placeholder="Enter your address"
                name="address"
                onChange={handleChange}
                value={address}
              />
            </div>
            <div className="py-2 flex justify-between gap-2">
              <div>
                <label
                  htmlFor="language"
                  className="text-white font-bold tracking-widest"
                >
                  Language:
                </label>
                <input
                  id="language"
                  type="text"
                  className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                  placeholder="Enter your language"
                  name="language"
                  onChange={handleChange}
                  value={language}
                />
              </div>
              <div>
                <label
                  htmlFor="state"
                  className="text-white font-bold tracking-widest"
                >
                  State:
                </label>
                <input
                  id="state"
                  type="text"
                  className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                  placeholder="Enter your state"
                  name="state"
                  onChange={handleChange}
                  value={state}
                />
              </div>
              <div>
                <label
                  htmlFor="phoneno"
                  className="text-white font-bold tracking-widest"
                >
                  Phone No:
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="focus:outline-0 placeholder-white w-full border-1 border-white rounded-md text-white p-2 "
                  placeholder="Enter your phone number"
                  name="phoneno"
                  onChange={handleChange}
                  value={phoneno}
                />
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-purple-600 p-2 mt-2 text-white"
              >
                Add Profile
              </button>
            </div>
          </form>
        </main>
      </section>
    </>
  );
};

export default Addprofile;