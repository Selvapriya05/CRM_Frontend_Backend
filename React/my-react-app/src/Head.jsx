import { useEffect, useState } from 'react'


function Head() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count+1)
  }
  useEffect(() => {
    console.log("count has changed:", count);
  }, [count]);


  return (

  <div>
      <h1>Hello React</h1>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}> Reset </button>
    </div>
  )
}
export default Head;
