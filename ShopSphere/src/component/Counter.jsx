import React,{ useState } from 'react'

const Counter = () => {
   // const [state,setState] = useState(initialValue);
   const [count,setCount] = useState(0);

   const handleincrement = ()=>{
    setCount(count => count+1);
    setCount(count => count+1);
    setCount(count => count+1);
   }
    
    const handlereset = ()=>{
    setCount(0);
   }


  return (
    <div>
        <h1>Counter application</h1>
        <p>Count is {count} .</p>
        <button onClick={handleincrement}>Increment</button>
        <button onClick={()=>setCount(count-1)}>Decrement</button>
        <p></p>
        <button onClick={handlereset}>Reset</button><br/><br/>
    </div>
  )
}

export default Counter