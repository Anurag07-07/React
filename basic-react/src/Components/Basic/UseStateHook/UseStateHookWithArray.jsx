import React, { useState } from 'react'

const UseStateHookWithArray = () => {
  const [friends,setFriends] = useState(["Alex","Martin"])
  
  function AddFriend(){
    setFriends([...friends,"John"])
  }

  function RemoveFriend(){
    let left = friends.filter((f)=>f!=='John')
    setFriends(left)
  }

  function UpdateFriend(){
    let change = friends.map((f)=>f === 'Martin' ? ' San Martin' : f)
    setFriends(change)
  }

  return (
    <div>
      <div>
        {
          friends.map((f)=>(
            <h1>{f}</h1>
          ))          
        }
      </div>
      <button onClick={AddFriend}>Add Friend</button>
      <button onClick={RemoveFriend}>Remove Friend</button>
      <button onClick={UpdateFriend}>Update Friend</button>
    </div>
  )
}

export default UseStateHookWithArray