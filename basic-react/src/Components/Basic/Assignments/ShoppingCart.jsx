import React, { useState } from 'react'

const ShoppingCart = () => {
  const [store,setStore] = useState([])
  const [item,setItem] = useState({
    id:store.length,
    name:"",
    quantity:""
  })
  function SubmitHandler(e){
    e.preventDefault()
    let obj = {id:store.length+1,...item}
    setStore([...store,obj])
    setItem({
      id:store.length,
      name:"",
      quantity:""
   })
  }

  function ChangeHandler(e){
    const {name,value} = e.target
    if (value && value.trim()) {
      setItem((prev)=>({
        ...prev,
        [name]:value
      }))
    }
  }
  return (
    <div>
      <form onSubmit={SubmitHandler}>
        <label>Add Item</label>
        <input value={item.name} name='name' onChange={ChangeHandler} ></input>
        <label>Add Quantity</label>
        <input value={item.quantity} name='quantity' onChange={ChangeHandler} ></input>
        <button type='submit'>Add Item</button>
      </form>
      <div>
        <h1>Store</h1>
        <div>
          {
            store.map(({id,name,quantity})=>(
              <div key={id}>
                <h2>Item {name}</h2>
                <h2>Quantity {quantity}</h2>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default ShoppingCart