import React, {useEffect, useState} from 'react'

const UseStateOne = () => {
  const [count, setCount] = useState(0)
  console.log("count", count)//0

  useEffect(()=>{
    alert("button clicked");
  },[count])

  function increase(){
    //count=count+1
    // setCount(count+1);
    setCount((prev)=>prev+1);

  }

  function decrease(){
    //count=count-1
    setCount(count-1);
  }

  return (
    <>
    <div>UseStateOne</div>
    <h1>Count: {count}</h1>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    </>
  )
}

export default UseStateOne