import React, { useState } from 'react'

const ProfileUpdate = () => {
  const [profile,setProfile] = useState({
    name:"",
    age:""
  })

  const [show,showProfile] = useState({
    name:"",
    age:""
  })

  function ChangeHandler(e){
    const {name,value} = e.target
    setProfile((prev)=>({...prev,[name]:value}))
  }
  function SubmitHandler(e){
    e.preventDefault()
    showProfile(profile)
  }
  return (
    <div>
      <div>
        <h1>
          Name:{show.name}
        </h1>
        <h1>
          Age:{show.age}
        </h1>
      </div>
      <form onSubmit={SubmitHandler}>
        <input onChange={ChangeHandler}  value={profile.name} name='name'  placeholder='Enter the Name'></input>
        <input onChange={ChangeHandler}  value={profile.age} name='age'  placeholder='Enter the Age'></input>
        <button type='submit'>Update</button>
      </form>
    </div>
  )
}

export default ProfileUpdate