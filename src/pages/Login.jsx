import React from "react";
import ThreeBackground from "../components/ThreeBackground";

const Login = () => {
  return (
    <div className="relative flex items-center justify-center h-screen bg-black text-white">
      
      {/* Three.js Background */}
     
 <ThreeBackground />
      {/* Login Card */}
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-[350px] border border-white/20">
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <form className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-500"
          />

          <button className="bg-purple-600 hover:bg-purple-700 transition p-3 rounded-lg font-semibold">
            Sign In
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-300">
          Don't have an account? <span className="text-purple-400 cursor-pointer">Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;