import React, { useState } from 'react';

function Counter({ label, onCountChange }) {

  const [count, setCount] = useState(0);

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);

    if(onCountChange){
      onCountChange(newCount);
    }
  };

  const decrement = () => {
    const newCount = count - 1;
    setCount(newCount);

    if(onCountChange){
      onCountChange(newCount);
    }
  };

  return (
    <div>
      <h2>{label}: {count}</h2>

      <button onClick={increment}>
        +
      </button>

      <button onClick={decrement}>
        -
      </button>

    </div>
  );
}

export default Counter;