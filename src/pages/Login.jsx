import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc"; // Google Icon from React Icons

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Both fields are required!");
      return;
    }
    console.log("Logging in with:", { email, password, rememberMe });
    setError("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-tr from-blue-900 via-purple-800 to-gray-900 text-white">
      <div className="bg-opacity-60 bg-gray-900 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-sm border border-gray-700">
        <h2 className="text-3xl font-bold text-center mb-5 tracking-wide text-white drop-shadow-lg">Login</h2>

        {error && <p className="text-red-500 text-sm text-center mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-600 bg-gray-800/50 rounded-lg p-3 mt-1 text-white outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-600 bg-gray-800/50 rounded-lg p-3 mt-1 text-white outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="accent-blue-500 w-4 h-4"
              />
              <span className="text-gray-400">Remember Me</span>
            </label>
            <Link to="/forgot-password" className="text-blue-400 hover:underline font-medium">Forgot Password?</Link>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 hover:from-purple-600 hover:to-blue-600 transition-all p-3 rounded-lg font-bold text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Login
          </button>
        </form>

        <div className="text-center my-5 text-gray-300 font-bold tracking-wide">— OR —</div>

        {/* Google Login Button with React Icon */}
        <button className="w-full flex items-center justify-center gap-2 bg-gray-800/70 hover:bg-gray-700/80 transition-all p-3 rounded-lg font-bold text-lg shadow-md backdrop-blur">
          <FcGoogle className="text-2xl" />
          Login with Google
        </button>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-300">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-400 font-semibold hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
