import { useState ,useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);
   useEffect(() => {
    console.log("Counter appeared on the page");
  }, []);

  // 2) Runs every time count changes
  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <button onClick={() => setCount(0)}>Reset</button>


    </div>
  );
}

export default Counter;