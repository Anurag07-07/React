import React, { useState } from 'react'

const UseStateHookObjec = () => {
  const [movie,setMovie] = useState({
    name:"Transformers Age of Extinction",
    rating:5
  })

  function UpdateRating(){
    // setMovie({...movie,rating:movie.rating+1})
    setMovie({...movie,rating:10})
  }

  return (
    <div>
      <h1>{movie.name}</h1>
      <h1>Rating : {movie.rating}</h1>
      <button onClick={UpdateRating}>Increase Rating</button>
    </div>
  )
}

export default UseStateHookObjec