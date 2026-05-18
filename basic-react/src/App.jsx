import React from 'react'
import Working from './Components/Basic/Working'
import UseStateHookWithBasic from './Components/Basic/UseStateHook/UseStateHookWithBasic'
import UseStateHookWithArray from './Components/Basic/UseStateHook/UseStateHookWithArray'
import UseStateHookObjec from './Components/Basic/UseStateHook/UseStateHookObjec'
import UseStateHookinArrayofObject from './Components/Basic/UseStateHook/UseStateHookinArrayofObject'
import UseStateonFunction from './Components/Basic/UseStateHook/UseStateonFunction'

const App = () => {
  return (
    <div>
      <Working></Working>
      <UseStateHookWithBasic></UseStateHookWithBasic>
      <UseStateHookWithArray></UseStateHookWithArray>
      <UseStateHookObjec></UseStateHookObjec>
      <UseStateHookinArrayofObject></UseStateHookinArrayofObject>
      <UseStateonFunction></UseStateonFunction>
    </div>
  )
}

export default App