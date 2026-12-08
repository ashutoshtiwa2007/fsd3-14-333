
import { useState } from 'react';

const MyButton = () => {
  const [counter, setCounter] = useState(0);

  return (
    <>
      <p>Counter: {counter}</p>

      <button onClick={() => setCounter(counter + 1)}>
        Increment
      </button>

      <button onClick={() => setCounter(0)}>
        Zero
      </button>

      <button onClick={() => setCounter(counter - 1)}>
        Decrement
      </button>

      <p>Clicked {counter} times</p>
    </>
  );
};

export default MyButton;
