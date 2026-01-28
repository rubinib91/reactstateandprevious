import { useState } from 'react'

const Task1 = ()=>{
  const [count, setCount] = useState(0);

  const increaseByThree = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-80 text-center">
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Count: <span className="text-blue-600">{count}</span>
        </h2>

        <button
          onClick={increaseByThree}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
        >
          Increase by 3
        </button>

      </div>
    </div>
    </>
  );
};


export default Task1