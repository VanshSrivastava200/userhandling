import { useState } from "react";

export const Signup = () => {
    const [users,setUsers]=useState(()=>{
        const userval =localStorage.getItem("userdata")
        if(!userval) return []
        return JSON.parse(userval)
    })

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });

  const [lformData, setlFormData] = useState({
    email: "",
    password: "",
  });

  const [flag,setFlag]=useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handlelChange = (e) => {
    setlFormData({ ...lformData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("Form Data:", formData);
    setUsers([...users,formData])
    console.log(users)
    setFlag(true)
  };

  localStorage.setItem("userdata",JSON.stringify(users));

  const handleLogin=(e)=>{
    e.preventDefault();
    users.forEach((user)=>{
        if(user.email===lformData.email&&user.password===lformData.password){
            console.log("login successful")
        }
    })
  }
  
  if(!flag){
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700">
          <div className="bg-white shadow-2xl rounded-2xl p-8 w-[90%] max-w-md">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Sign Up</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Phone Number"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button
                type="submit"
                className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-lg"
              >
                Create Account
              </button>
            </form>
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <a href="#" className="text-indigo-600 font-semibold hover:underline">
                Log in
              </a>
            </p>
          </div>
        </div>
      );
    }

    if(flag){
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700">
          <div className="bg-white shadow-2xl rounded-2xl p-8 w-[90%] max-w-md">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h1>
            <form onSubmit={(e)=>{handleLogin(e)}} className="flex flex-col gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={lformData.email}
                onChange={handlelChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={lformData.password}
                onChange={handlelChange}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button
                type="submit"
                className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-lg"
              >
                Login
              </button>
            </form>
            <div className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{" "}
              <p onClick={()=>{setFlag(true)}} className="text-indigo-600 font-semibold hover:underline">
                Sign Up
              </p>
            </div>
          </div>
        </div>
      );
  }
};
