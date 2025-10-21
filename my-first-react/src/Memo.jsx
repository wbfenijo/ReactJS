import React from "react";
import "./App.css";
import { useState, useMemo } from "react";

export const Memo = () => {
  const [number, setNumber] = useState(0);
  const [counter, setCounter] = useState(0);
  const squaredNum = useMemo(() => squareNum(number), [number]);
  const onChangeHandler = (e) => {
    setNumber(e.target.value);
  };
  const counterHander = () => {
    setCounter(counter + 1);
  };
  return (
    <div className="Memo">
      <div className="memo-output">
        <input
          type="number"
          placeholder="Enter a number"
          value={number}
          onChange={onChangeHandler}
        ></input>
        OUTPUT: {squaredNum}
      </div>
      <button onClick={counterHander}>Counter ++</button>
      <div>Counter : {counter}</div>
    </div>
  );
};

function squareNum(number) {
  console.log("Squaring will be done!");
  return Math.pow(number, 2);
}
