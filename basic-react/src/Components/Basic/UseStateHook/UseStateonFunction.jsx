import React, { useState } from 'react'

const UseStateonFunction = () => {
  const [random,setRandom] = useState(()=>{
    let value = Math.floor( Math.random()*100 ) 
    return value
  })

  function UpdateValue(){
    setRandom((prev)=>prev+1)
  }

  function GenerateRandomNumber(){
    let g = Math.floor(Math.random()*100)
    setRandom(g)
  }

  return (
    <div>
      <h1>{random}</h1>
      <button onClick={UpdateValue}>Increase</button>
      <button onClick={GenerateRandomNumber}>GenerateRandomNumber</button>
    </div>
  )
}

export default UseStateonFunction