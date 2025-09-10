import React, { useEffect, useState } from 'react'

const App = () => {

  const[first,setFirst]=useState(1);
  const[second,setSecont]=useState(100);

  console.log('outer')

  useEffect(()=>{
    console.log("useEffect")
  },[second])

  return (
    <div>
      <h1 >First: {first}</h1>
      <h1>Second: {second}</h1>
      <button onClick={()=>{setFirst((state)=>state+1)}}>first</button>
      <button onClick={()=>{setSecont((state)=>state+1)}}>second</button>
    </div>
  )
}

export default App