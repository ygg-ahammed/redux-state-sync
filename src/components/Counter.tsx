'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { increment, decrement, incrementByAmount, reset } from '@/store/counterSlice';
import { useState } from 'react';

export default function Counter() {
  const dispatch = useAppDispatch();
  const counter = useAppSelector((state) => state.counter);
  const [amount, setAmount] = useState<string>('5');

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Counter Example</h2>
      <div className="mb-4">
        <div className="text-4xl font-bold text-blue-600 mb-2">{counter.value}</div>
        <div className="text-sm text-gray-500">
          Last updated: {new Date(counter.lastUpdated).toLocaleTimeString()}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => dispatch(increment())}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
        >
          Increment
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
        >
          Decrement
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
        >
          Reset
        </button>
      </div>

      <div className="flex gap-2">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-24 text-gray-800"
        />
        <button
          onClick={() => dispatch(incrementByAmount(Number(amount)))}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition"
        >
          Add Amount
        </button>
      </div>
    </div>
  );
}
