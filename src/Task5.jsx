import { useState } from "react";

const Task5 = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLogin = () => {
    setIsLoggedIn(prev => !prev); // toggle boolean
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80 text-center space-y-6">

        <h1 className="text-2xl font-bold text-indigo-600">
          {isLoggedIn && "Welcome User"}
          {!isLoggedIn && "Please Login"}
        </h1>

        <button
          onClick={toggleLogin}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {isLoggedIn ? "Logout" : "Login"}
        </button>

      </div>
    </div>
  );
};

export default Task5;
