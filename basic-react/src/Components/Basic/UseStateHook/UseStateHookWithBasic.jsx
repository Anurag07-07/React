import React, { useState } from 'react'

const UseStateHookWithBasic = () => {
  const [counter,SetCounter] =  useState(0)
  return (
    <div>
      <h1>Count :{counter}</h1>
      <button onClick={()=>SetCounter(counter+1)}>+</button>
      <button onClick={()=>SetCounter(counter-1)}>-</button>
    </div>
  )
}

export default UseStateHookWithBasic