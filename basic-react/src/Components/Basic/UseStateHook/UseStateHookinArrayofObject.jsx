import React, { useState } from 'react'

const UseStateHookinArrayofObject = () => {
  const [movie,setMovie] = useState([
    {id:1,name:"Transformers The Last Knight",rating:10},
    {id:2,name:"Transformers The Rise of Beast",rating:10},
    {id:3,name:"Transformers One",rating:10},
  ])

  function UpdateMovie(){
    let setting = movie.map((m)=>m.id===3 ? {...m,name:"Harry Potter"} : m)
    setMovie(setting) 
  }

  return (
    <div>
      <div>
        {
          movie.map(({id,name,rating})=>(
            <div key={id}>
              <h1>{name}</h1>
              <h1>Rating {rating}</h1>
            </div>
          ))
        }
      </div>
      <button onClick={UpdateMovie}>UpdateMovie</button>
    </div>
  )
}

export default UseStateHookinArrayofObject