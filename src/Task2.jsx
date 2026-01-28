import { useState } from "react";

const Task2 = () => {
  const [user, setUser] = useState({
    name: "",
    age: ""
  });

//   const updateWrong = () => {
//     user.name = "Rubini";
//     setUser(user);
//   };

  const updateCorrect = () => {
    setUser({
      ...user,
      name: "Rubini"
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 space-y-6">

        <h1 className="text-2xl font-bold text-center text-indigo-700">
Task 2        </h1>

        <div className="bg-gray-100 p-4 rounded-lg text-center">
          <p className="text-lg">
            <span className="font-semibold">Name:</span>{" "}
            <span className="text-indigo-600">{user.name}</span>
          </p>
          <p className="text-lg">
            <span className="font-semibold">Age:</span>{" "}
            <span className="text-indigo-600">{user.age}</span>
          </p>
        </div>

        {/* <button
          onClick={updateWrong}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
        >
          Mutate State (Wrong ❌)
        </button> */}

        <button
          onClick={updateCorrect}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition"
        >
          Update
        </button>

       

      </div>
    </div>
  );
};

export default Task2;
