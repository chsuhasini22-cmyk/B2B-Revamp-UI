"use client";

import LoginMenuIcon from "./LoginMenuIcon";
import LoginMenuText from "./LoginMenuText";
import LoginMenuForm from "./LoginMenuForm";

export default function LoginMenuMain() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <LoginMenuIcon />
        <LoginMenuText />
        <LoginMenuForm />
      </div>
    </div>
  );
}
