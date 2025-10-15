import React from 'react';

export default function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="fixed top-0 left-1/2 -translate-x-1/2 mt-8 flex flex-col items-center p-6 bg-gray-100 rounded-lg shadow-md w-64">
      <span className="text-2xl font-medium mb-4">Count: {count}</span>
      <div className="flex gap-4">
        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          onClick={() => setCount((c) => c + 1)}
        >
          Increment
        </button>
        <button
          className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-500 transition"
          onClick={() => setCount((c) => c - 1)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
