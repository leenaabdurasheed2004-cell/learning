import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const toggleShowPassword = () => setShowPassword(!showPassword);

  const validateForm = () => {
    const newErrors = {};

    if (isSignUp && !name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const userData = { name, email, password };
    localStorage.setItem("userData", JSON.stringify(userData));
    localStorage.setItem("isLoggedIn", "false");

    alert("✅ Account created successfully! You can now sign in.");
    setIsSignUp(false);
    setName("");
    setEmail("");
    setPassword("");
    setErrors({});
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const storedUser = JSON.parse(localStorage.getItem("userData"));
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (isLoggedIn) {
      alert("⚠️ You're already signed in. Please sign out first.");
      return;
    }

    if (!storedUser) {
      alert("⚠️ No account found. Please sign up first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      alert(`👋 Welcome back, ${storedUser.name}!`);
      navigate("/");
    } else {
      alert("❌ Invalid email or password.");
    }
  };

  const handleSignOut = () => {
    localStorage.setItem("isLoggedIn", "false");
    alert("👋 You have been signed out.");
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-white pt-24">
      <div className="max-w-md w-full bg-neutral-50 border border-neutral-200 shadow-sm rounded-xl p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="text-2xl text-neutral-800 font-bold">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-sm text-neutral-600">
            {isSignUp ? "Sign up to get started" : "Sign in to access your account"}
          </p>
        </div>

        <form onSubmit={isSignUp ? handleSignUp : handleSignIn} className="space-y-4">
          {isSignUp && (
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm text-neutral-600 font-medium block">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full rounded-lg px-3 h-12 bg-transparent border ${
                  errors.name ? "border-red-500" : "border-neutral-300"
                } focus:bg-sky-500/5 focus:border-sky-500 outline-none transition duration-300`}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm text-neutral-600 font-medium block">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full rounded-lg px-3 h-12 bg-transparent border ${
                errors.email ? "border-red-500" : "border-neutral-300"
              } focus:bg-sky-500/5 focus:border-sky-500 outline-none transition duration-300`}
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm text-neutral-600 font-medium block">
              Password
            </label>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded-lg px-3 h-12 bg-transparent border ${
                  errors.password ? "border-red-500" : "border-neutral-300"
                } focus:bg-sky-500/5 focus:border-sky-500 outline-none transition duration-300`}
              />
              <button
                type="button"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-600 hover:text-sky-700"
                onClick={toggleShowPassword}
              >
                {showPassword ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-tr from-indigo-500 via-sky-600 to-purple-700 text-white font-semibold py-3 rounded-lg hover:scale-105 transition duration-300"
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-600">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsSignUp(false)}
                className="text-sky-700 font-semibold hover:underline"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setIsSignUp(true)}
                className="text-sky-700 font-semibold hover:underline"
              >
                Sign Up
              </button>
            </>
          )}
        </p>

        {/* Sign Out Button */}
        {!isSignUp && (
          <button
            onClick={handleSignOut}
            className="w-full text-sm text-red-600 font-medium mt-2 hover:underline"
          >
            Sign Out
          </button>
        )}
      </div>
    </div>
  );
};

export default SignIn;