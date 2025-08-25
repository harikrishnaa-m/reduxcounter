import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementCounter,
  incrementByAmount,
  incrementCounter,
  reset,
} from "../redux/counterSlice";

function Counter() {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();
  console.log(amount);
  const handleSubmition = () => {
    if (amount) {
      dispatch(incrementByAmount(amount));
    } else {
      alert("enter amount");
    }
  };
  return (
    <div>
      <div className="min-h-screen flex flex-col items-center  space-y-20 ">
        <h1 className="text-7xl text-blue-800 font-bold mt-40">Counter App</h1>
        <h2 className="text-7xl text-red-600">{count}</h2>
        <div className="flex gap-50">
          <button
            onClick={() => dispatch(incrementCounter())}
            className="btn bg-red-500 text-xl text-white font-bold rounded-full p-2 cursor-pointer"
          >
            Increment
          </button>
          <button
            onClick={() => dispatch(reset())}
            className="btn bg-red-500 text-xl cursor-pointer text-white font-bold rounded-full p-2"
          >
            Reset
          </button>
          <button
            onClick={() => dispatch(decrementCounter())}
            className="btn bg-red-500 text-xl cursor-pointer text-white font-bold rounded-full p-2"
          >
            Decrement
          </button>
        </div>
        <div className="flex gap-5">
          <input
            onChange={(e) => setAmount(Number(e.target.value))}
            className="border rounded p-2"
            type="text"
            placeholder="Enter Amount"
          />
          <button
            onClick={handleSubmition}
            className="bg-red-500 rounded text-white p-2 font-bold"
          >
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
