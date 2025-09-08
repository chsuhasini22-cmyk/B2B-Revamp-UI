"use client";

import { useState } from "react";
import { useDispatch } from 'react-redux';
import api from '../../api/http';
import { setAuth, setAuthError } from '../../store/authSlice';
import { useRouter } from "next/navigation";

export default function LoginMenuForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touchedEmail, setTouchedEmail] = useState(false);
  const [touchedPassword, setTouchedPassword] = useState(false);
  const [error, setError] = useState("");

  const isEmailValid = /^\S+@\S+\.\S+$/.test(email);
  const isPasswordValid = password.length > 0;

  // Step 1: Verify email/username with backend
  const handleNext = async () => {
    setTouchedEmail(true);
    setError("");
    if (isEmailValid) {
      try {
        // Step 1: Call /auth/login with only username/email for verification
        const res = await api.post('/auth/login', { username: email });
        const data = res.data;
        if (data.success && data.step === "username_verification" && data.username_exists) {
          setStep(2); // Show password input
        } else {
          setError(data.message || "User not found");
        }
      } catch (err: unknown) {
        const errorMessage = err && typeof err === 'object' && 'response' in err && 
          err.response && typeof err.response === 'object' && 'data' in err.response &&
          err.response.data && typeof err.response.data === 'object' && 'message' in err.response.data
          ? (err.response.data as { message: string }).message
          : "User verification failed";
        setError(errorMessage);
      }
    }
  };

  // Step 2: Submit password
  const handleLogin = async () => {
    setTouchedPassword(true);
    setError("");
    if (isPasswordValid) {
      try {
        // Step 2: Call /auth/login with username/email and password
        const res = await api.post('/auth/login', { username: email, password });
        const data = res.data;
        if (data.success && data.step === "login_complete" && data.token && data.user) {
          dispatch(setAuth({ token: data.token, user: data.user }));
          router.push("/home");
        } else {
          setError(data.message || "Login failed");
          dispatch(setAuthError(data.message || "Login failed"));
        }
      } catch (err: unknown) {
        const errorMessage = err && typeof err === 'object' && 'response' in err && 
          err.response && typeof err.response === 'object' && 'data' in err.response &&
          err.response.data && typeof err.response.data === 'object' && 'message' in err.response.data
          ? (err.response.data as { message: string }).message
          : "Login failed";
        setError(errorMessage);
        dispatch(setAuthError(errorMessage));
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      void (step === 1 ? handleNext() : handleLogin());
    }
  };

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        void (step === 1 ? handleNext() : handleLogin());
      }}
    >
      {/* Step 1: Email */}
      {step === 1 && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1 text-black">
            Email
          </label>
          <input
            type="text"
            className={`w-full px-4 py-2 border rounded text-black placeholder-gray-400 focus:outline-none ${
              touchedEmail && !isEmailValid
                ? "border-red-500"
                : "border-gray-300"
            }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Email address"
          />
          {touchedEmail && !isEmailValid && (
            <p className="text-red-500 text-sm mt-1">Enter a valid email.</p>
          )}
          {error && (
            <p className="text-red-500 text-sm mt-1">{error}</p>
          )}
          <div className="mt-2 text-sm">
            <span className="text-blue-500 hover:underline cursor-pointer">
              Forgot email?
            </span>
          </div>
        </div>
      )}

      {/* Step 2: Password */}
      {step === 2 && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1 text-black">
            Password
          </label>
          <input
            type="password"
            className={`w-full px-4 py-2 border rounded text-black placeholder-gray-400 focus:outline-none ${
              touchedPassword && !isPasswordValid
                ? "border-red-500"
                : "border-gray-300"
            }`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Password"
          />
          {touchedPassword && !isPasswordValid && (
            <p className="text-red-500 text-sm mt-1">Password is required.</p>
          )}
          {error && (
            <p className="text-red-500 text-sm mt-1">{error}</p>
          )}
          <div className="mt-2 text-sm">
            <span className="text-blue-500 hover:underline cursor-pointer">
              Forgot password?
            </span>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition cursor-pointer"
      >
        {step === 1 ? "Next" : "Login"}
      </button>

      {/* Sign up Link */}
      <div className="mt-4 text-sm text-center">
        <span className="text-gray-600">Don’t have an account? </span>
        <span className="text-blue-500 hover:underline cursor-pointer">
          Create one
        </span>
      </div>
    </form>
  );
}
